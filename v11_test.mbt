///|
test "validate catches non-adjacent and unsorted overlaps" {
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 10000, text: "long", },
    { index: 2, start_ms: 1000, end_ms: 2000, text: "a", },
    { index: 3, start_ms: 3000, end_ms: 4000, text: "b", },
    { index: 4, start_ms: 11000, end_ms: 12000, text: "c", },
  ]
  let overlaps = @moon_caption_guard.validate(cues).filter(d => {
    d.code == "overlap"
  })
  // The long cue covers both cue 2 and cue 3, not just its neighbour.
  assert_eq(overlaps.length(), 2)
  assert_eq(overlaps[0].cue_index, 1)
  assert_eq(overlaps[1].cue_index, 1)
  // Same intervals shuffled: overlap cannot hide behind input order.
  let shuffled : Array[@moon_caption_guard.Cue] = [
    { index: 3, start_ms: 3000, end_ms: 4000, text: "b", },
    { index: 1, start_ms: 0, end_ms: 10000, text: "long", },
    { index: 2, start_ms: 1000, end_ms: 2000, text: "a", },
  ]
  let codes = @moon_caption_guard.validate(shuffled).map(d => d.code)
  assert_eq(codes.filter(c => c == "overlap").length(), 2)
  assert_true(codes.contains("out_of_order"))
}

///|
test "visible count is by grapheme cluster, width by cells" {
  // e + combining acute, ZWJ family, flag pair, skin tone.
  assert_eq(@moon_caption_guard.visible_char_count("e\u{301}"), 1)
  assert_eq(
    @moon_caption_guard.visible_char_count(
      "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}",
    ),
    1,
  )
  assert_eq(@moon_caption_guard.visible_char_count("\u{1F1E8}\u{1F1F3}x"), 2)
  assert_eq(@moon_caption_guard.visible_char_count("\u{1F44D}\u{1F3FD}!"), 2)
  assert_eq(@moon_caption_guard.visible_display_width("你好a"), 5)
  assert_eq(@moon_caption_guard.visible_display_width("e\u{301}"), 1)
  assert_eq(@moon_caption_guard.visible_display_width("<b>字幕</b>"), 4)
  assert_eq(
    @moon_caption_guard.visible_display_width(
      "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}",
    ),
    2,
  )
}

///|
test "WebVTT STYLE REGION NOTE blocks round-trip" {
  let source = "WEBVTT\n" +
    "Kind: captions\n" +
    "\n" +
    "STYLE\n" +
    "::cue { color: lime }\n" +
    "\n" +
    "REGION\n" +
    "id:fred width:40% lines:3 regionanchor:0%,100% viewportanchor:10%,90% scroll:up\n" +
    "\n" +
    "NOTE first line comment\n" +
    "second line\n" +
    "\n" +
    "cue1\n" +
    "00:00:01.000 --> 00:00:02.000 region:fred\n" +
    "hello\n"
  let doc = @moon_caption_guard.parse_vtt_document(source)
  assert_eq(doc.issues.length(), 0)
  assert_eq(doc.styles, ["::cue { color: lime }"])
  assert_eq(doc.regions.length(), 1)
  assert_eq(doc.regions[0].id, "fred")
  assert_eq(doc.regions[0].width_percent_x100, Some(4000))
  assert_eq(doc.regions[0].lines, Some(3))
  assert_eq(doc.regions[0].region_anchor_x100, Some((0, 10000)))
  assert_eq(doc.regions[0].viewport_anchor_x100, Some((1000, 9000)))
  assert_eq(doc.regions[0].scroll, "up")
  assert_eq(doc.notes, ["first line comment\nsecond line"])
  assert_eq(doc.cues[0].settings.region, "fred")
  let rendered = @moon_caption_guard.to_vtt_document(doc)
  let reparsed = @moon_caption_guard.parse_vtt_document(rendered)
  assert_eq(reparsed.styles, doc.styles)
  assert_eq(reparsed.regions, doc.regions)
  assert_eq(reparsed.notes, doc.notes)
  assert_eq(reparsed.cues, doc.cues)
  assert_eq(@moon_caption_guard.to_vtt_document(reparsed), rendered)
}

///|
test "WebVTT NOTEfoo identifier and WEBVTTXYZ are not magic" {
  let doc = @moon_caption_guard.parse_vtt_document(
    "WEBVTT\n\nNOTEfoo\n00:00:01.000 --> 00:00:02.000\nkept\n",
  )
  assert_eq(doc.cues.length(), 1)
  assert_eq(doc.cues[0].identifier, "NOTEfoo")
  assert_eq(doc.notes.length(), 0)
  let bad = @moon_caption_guard.parse_vtt_document(
    "WEBVTTXYZ\n\n00:00:01.000 --> 00:00:02.000\nkept\n",
  )
  assert_true(bad.issues.contains("missing WEBVTT header"))
}

///|
test "ASS script info extras and other events round-trip" {
  let source = "[Script Info]\n" +
    "Title: Demo\n" +
    "ScriptType: v4.00+\n" +
    "WrapStyle: 0\n" +
    "ScaledBorderAndShadow: yes\n" +
    "YCbCr Matrix: TV.709\n" +
    "; a comment\n" +
    "PlayResX: 1920\n" +
    "PlayResY: 1080\n" +
    "\n[V4+ Styles]\n" +
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n" +
    "Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,40,1\n" +
    "\n[Events]\n" +
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n" +
    "Dialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,hello\n" +
    "Picture: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,logo.png\n"
  let doc = @moon_caption_guard.parse_ass_document(source)
  assert_eq(doc.script_info, [
    "WrapStyle: 0", "ScaledBorderAndShadow: yes", "YCbCr Matrix: TV.709", "; a comment",
  ])
  assert_eq(doc.other_events.length(), 1)
  assert_true(doc.other_events[0].has_prefix("Picture:"))
  let rendered = @moon_caption_guard.to_ass_document(doc)
  let reparsed = @moon_caption_guard.parse_ass_document(rendered)
  assert_eq(reparsed.script_info, doc.script_info)
  assert_eq(reparsed.other_events, doc.other_events)
  assert_eq(reparsed.events, doc.events)
  assert_eq(@moon_caption_guard.to_ass_document(reparsed), rendered)
}

///|
test "extend never shortens, shift and scale saturate" {
  // Already past max_duration and still too fast: end must not move back.
  let long_text = "字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字字"
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 8000, text: long_text, },
  ]
  let out = @moon_caption_guard.extend_for_reading_speed(
    cues,
    options=@moon_caption_guard.QcOptions::chinese_preset(),
  )
  assert_eq(out.cues[0].end_ms, 8000)
  assert_true(out.changes[0].contains("still too fast"))
  // Huge shift saturates instead of wrapping to zero.
  let shifted = @moon_caption_guard.shift(
    [{ index: 1, start_ms: 1000, end_ms: 3000, text: "x", }],
    2147483647,
  )
  assert_true(shifted[0].start_ms > 1000)
  assert_eq(shifted[0].end_ms - shifted[0].start_ms, 2000)
  let scaled = @moon_caption_guard.scale_timing(
    [{ index: 1, start_ms: 100000, end_ms: 200000, text: "x", }],
    2147483647,
    1,
  )
  assert_eq(scaled[0].end_ms, 2147483647)
}

///|
test "astral characters survive parse, strip, wrap and validate" {
  let outcome = @moon_caption_guard.parse_subtitles(
    "1\n00:00:01,000 --> 00:00:03,000\nhello 😀 world\n",
  )
  assert_eq(outcome.cues[0].text, "hello 😀 world")
  let stripped = @moon_caption_guard.strip_markup([
    { index: 1, start_ms: 0, end_ms: 9000, text: "👨👨👨", },
  ])
  assert_eq(stripped.cues[0].text, "👨👨👨")
  assert_eq(@moon_caption_guard.visible_char_count("👨👨👨"), 3)
  let ass = @moon_caption_guard.parse_subtitles(
    "[Script Info]\nTitle: 😀 Movie\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\nDialogue: 0,0:00:01.00,0:00:02.00,Default,😀Bob,0,0,0,,hello world\n",
  )
  assert_eq(ass.cues[0].text, "hello world")
}

///|
test "literal angle and brace text is not markup" {
  assert_eq(
    @moon_caption_guard.visible_text("3 < 5 > 2 and a{b}c"),
    "3 < 5 > 2 and a{b}c",
  )
  assert_eq(@moon_caption_guard.visible_text("I <3 you"), "I <3 you")
  assert_eq(
    @moon_caption_guard.visible_text("<i>hi</i> {\\b1}there"),
    "hi there",
  )
}

///|
test "format detection ignores ASS-looking cue text, missing blanks recover" {
  let srt = "1\n00:00:01,000 --> 00:00:02,000\n[Events]\n\n2\n00:00:03,000 --> 00:00:04,000\nworld\n"
  assert_eq(@moon_caption_guard.detect_format(srt), "srt")
  assert_eq(@moon_caption_guard.parse_subtitles(srt).cues.length(), 2)
  let no_blank = "1\n00:00:01,000 --> 00:00:02,000\nfirst\n2\n00:00:03,000 --> 00:00:04,000\nsecond\n"
  let parsed = @moon_caption_guard.parse_subtitles(no_blank)
  assert_eq(parsed.cues.length(), 2)
  assert_eq(parsed.cues[0].text, "first")
  assert_eq(
    @moon_caption_guard.detect_format(
      "\n\n\nWEBVTT\n\n00:00:01.000 --> 00:00:02.000\nhi\n",
    ),
    "vtt",
  )
}

///|
test "validate catches negative start, markup-only, exact CPS" {
  let diags = @moon_caption_guard.validate([
    { index: 1, start_ms: -5000, end_ms: -4000, text: "hi", },
    {
      index: 2,
      start_ms: 0,
      end_ms: 2040,
      text: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    },
    { index: 3, start_ms: 5000, end_ms: 7000, text: "<i></i>", },
  ])
  let codes = diags.map(d => d.code)
  assert_true(codes.contains("negative_start"))
  assert_true(codes.contains("reading_speed_too_fast"))
  assert_true(codes.contains("empty_text"))
}

///|
test "render injection and ceiling safety" {
  assert_eq(
    @moon_caption_guard.format_ass_timestamp(2147483647),
    "596:31:23.65",
  )
  let srt = @moon_caption_guard.to_srt([
    { index: 1, start_ms: 0, end_ms: 1000, text: "a\n\nb", },
  ])
  assert_eq(@moon_caption_guard.parse_subtitles(srt).cues[0].text, "a\nb")
  let ass = @moon_caption_guard.to_ass(
    [{ index: 1, start_ms: 0, end_ms: 1000, text: "hi", }],
    title="x\n[Events]\nDialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,INJECTED",
  )
  assert_eq(@moon_caption_guard.parse_ass(ass).cues.length(), 1)
}

///|
test "auto_fix at the Int32 ceiling keeps positive durations" {
  let fixed = @moon_caption_guard.auto_fix([
    { index: 1, start_ms: 2147483000, end_ms: 2147483647, text: "a", },
    { index: 2, start_ms: 2147483100, end_ms: 2147483647, text: "b", },
  ])
  for cue in fixed {
    assert_true(cue.end_ms > cue.start_ms)
    assert_true(cue.start_ms >= 0)
  }
}
