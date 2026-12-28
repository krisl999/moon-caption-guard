// Black-box tests for the document-level renderers in `document.mbt`.
// The styled.ass / settings.vtt samples are embedded verbatim from
// `examples/` (the library and its tests are I/O-free), and every
// format is checked the same way: parse -> render -> parse is
// structurally equal (ignoring `issues`, which are diagnostics and
// are not rendered), and rendering the reparsed document again is
// byte-identical (idempotent).

///|
test "ASS document round-trips examples/styled.ass" {
  // Verbatim contents of examples/styled.ass.
  let source = "[Script Info]\n" +
    "Title: Styled demo\n" +
    "ScriptType: v4.00+\n" +
    "PlayResX: 1920\n" +
    "PlayResY: 1080\n" +
    "\n" +
    "[V4+ Styles]\n" +
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n" +
    "Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,2,0,2,20,20,30,1\n" +
    "Style: Title,Arial,72,&H0000FFFF,&H000000FF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,3,1,8,20,20,40,1\n" +
    "\n" +
    "[Events]\n" +
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n" +
    "Dialogue: 0,0:00:01.00,0:00:03.50,Title,,0,0,0,,{\\pos(960,120)\\fad(200,200)}MoonCaptionGuard 演示\n" +
    "Dialogue: 0,0:00:04.00,0:00:06.50,Default,Narrator,0,0,0,,{\\an2\\c&H00FF00&}带样式与定位的字幕，逗号保留\n"
  let doc = @moon_caption_guard.parse_ass_document(source)
  assert_eq(doc.issues.length(), 0)
  assert_eq(doc.title, "Styled demo")
  assert_eq(doc.styles.length(), 2)
  assert_eq(doc.events.length(), 2)
  let rendered = @moon_caption_guard.to_ass_document(doc)
  assert_true(rendered.contains("Title: Styled demo\n"))
  assert_true(rendered.contains("PlayResX: 1920\nPlayResY: 1080\n"))
  assert_true(rendered.contains("Style: Title,Arial,72,"))
  assert_true(
    rendered.contains("{\\pos(960,120)\\fad(200,200)}MoonCaptionGuard 演示"),
  )
  let reparsed = @moon_caption_guard.parse_ass_document(rendered)
  assert_eq(reparsed.issues.length(), 0)
  assert_eq(reparsed.title, doc.title)
  assert_eq(reparsed.play_res_x, doc.play_res_x)
  assert_eq(reparsed.play_res_y, doc.play_res_y)
  assert_eq(reparsed.styles, doc.styles)
  assert_eq(reparsed.events, doc.events)
  assert_true(reparsed.styles[1].bold)
  assert_eq(reparsed.events[1].name, "Narrator")
  assert_eq(reparsed.events[0].overrides.length(), 2)
  // Idempotent: rendering the reparsed document changes nothing.
  assert_eq(@moon_caption_guard.to_ass_document(reparsed), rendered)
}

///|
test "ASS document keeps Comment rows, layer, margins and effect" {
  let doc = @moon_caption_guard.parse_ass_document(
    "[Script Info]\nTitle: Demo: Part 1\nPlayResX: 1280\n\n" +
    "[V4+ Styles]\n" +
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n" +
    "Style: Top,Microsoft YaHei,36.5,&H0000FFFF,&H000000FF,&H00000000,&H64000000,-1,-1,0,0,100,100,0.5,-15,3,2.5,1,8,20,20,30,1\n\n" +
    "[Events]\n" +
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n" +
    "Dialogue: 2,0:00:01.00,0:00:03.50,Top,Alice,5,6,10,Scroll up;10;0;100,{\\an8}Hello, world\\Nsecond\n" +
    "Comment: 0,0:00:04.00,0:00:05.00,Default,,1,2,3,,a note, with comma\n" +
    "Dialogue: 0,1:02:03.25,1:02:05.00,Default,Bob,0,0,0,,\n",
  )
  assert_eq(doc.issues.length(), 0)
  // Only PlayResX was present; PlayResY stays absent, not defaulted.
  assert_eq(doc.play_res_x, 1280)
  assert_eq(doc.play_res_y, 0)
  let rendered = @moon_caption_guard.to_ass_document(doc)
  assert_true(rendered.contains("PlayResX: 1280\n"))
  assert_true(!rendered.contains("PlayResY"))
  assert_true(
    rendered.contains(
      "Dialogue: 2,0:00:01.00,0:00:03.50,Top,Alice,5,6,10,Scroll up;10;0;100,{\\an8}Hello, world\\Nsecond\n",
    ),
  )
  assert_true(
    rendered.contains(
      "Comment: 0,0:00:04.00,0:00:05.00,Default,,1,2,3,,a note, with comma\n",
    ),
  )
  let reparsed = @moon_caption_guard.parse_ass_document(rendered)
  assert_eq(reparsed.issues.length(), 0)
  assert_eq(reparsed.title, doc.title)
  assert_eq(reparsed.play_res_x, doc.play_res_x)
  assert_eq(reparsed.play_res_y, doc.play_res_y)
  assert_eq(reparsed.styles, doc.styles)
  assert_eq(reparsed.events, doc.events)
  assert_true(reparsed.events[1].is_comment)
  assert_eq(reparsed.events[2].raw_text, "")
  assert_eq(@moon_caption_guard.to_ass_document(reparsed), rendered)
}

///|
test "ASS absent title, play resolution and styles are not invented" {
  let doc = @moon_caption_guard.parse_ass_document(
    "[Events]\n" +
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n" +
    "Dialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,Hi\n",
  )
  assert_eq(doc.title, "")
  assert_eq(doc.styles.length(), 0)
  let rendered = @moon_caption_guard.to_ass_document(doc)
  assert_true(!rendered.contains("Title:"))
  assert_true(!rendered.contains("PlayRes"))
  assert_true(!rendered.contains("Style:"))
  let reparsed = @moon_caption_guard.parse_ass_document(rendered)
  assert_eq(reparsed.title, "")
  assert_eq(reparsed.play_res_x, 0)
  assert_eq(reparsed.play_res_y, 0)
  assert_eq(reparsed.styles, doc.styles)
  assert_eq(reparsed.events, doc.events)
  assert_eq(@moon_caption_guard.to_ass_document(reparsed), rendered)
}

///|
test "ASS times round to centiseconds and raw newlines become \\N" {
  // Hand-built event: millisecond times ASS cannot represent, and a
  // real newline where ASS wants the \N escape.
  let doc : @moon_caption_guard.AssDocument = {
    title: "",
    play_res_x: 0,
    play_res_y: 0,
    script_info: [],
    styles: [@moon_caption_guard.AssStyle::default()],
    events: [
      {
        index: 1,
        layer: 0,
        start_ms: 1005,
        end_ms: 1994,
        style: "Default",
        name: "",
        margin_l: 0,
        margin_r: 0,
        margin_v: 0,
        effect: "",
        raw_text: "line one\nline two",
        text: "line one\nline two",
        overrides: [],
        is_comment: false,
      },
    ],
    other_styles: [],
    other_events: [],
    extra_sections: [],
    issues: [],
  }
  let rendered = @moon_caption_guard.to_ass_document(doc)
  assert_true(
    rendered.contains(
      "Dialogue: 0,0:00:01.01,0:00:01.99,Default,,0,0,0,,line one\\Nline two\n",
    ),
  )
  let reparsed = @moon_caption_guard.parse_ass_document(rendered)
  assert_eq(reparsed.events[0].start_ms, 1010)
  assert_eq(reparsed.events[0].end_ms, 1990)
  assert_eq(reparsed.events[0].raw_text, "line one\\Nline two")
  assert_eq(reparsed.events[0].text, "line one\nline two")
  // After the one canonicalising step, rendering is stable.
  assert_eq(@moon_caption_guard.to_ass_document(reparsed), rendered)
}

///|
test "WebVTT document round-trips examples/settings.vtt" {
  // Verbatim contents of examples/settings.vtt. The NOTE block is
  // preserved and written back before the cues.
  let source = "WEBVTT - settings demo\n" +
    "\n" +
    "NOTE\n" +
    "Cue settings, voice and timestamp tags demo.\n" +
    "\n" +
    "intro\n" +
    "00:00:01.000 --> 00:00:03.500 align:center position:50% line:90% size:80%\n" +
    "<v Narrator>欢迎使用 <b>MoonCaptionGuard</b></v>\n" +
    "\n" +
    "00:00:04.000 --> 00:00:06.500 align:start position:10%\n" +
    "第二条 <00:00:05.000>带时间戳标签\n"
  let doc = @moon_caption_guard.parse_vtt_document(source)
  assert_eq(doc.issues.length(), 0)
  assert_eq(doc.header, "- settings demo")
  assert_eq(doc.metadata.length(), 0)
  assert_eq(doc.cues.length(), 2)
  let rendered = @moon_caption_guard.to_vtt_document(doc)
  assert_true(rendered.has_prefix("WEBVTT - settings demo\n\n"))
  assert_true(
    rendered.contains("NOTE\nCue settings, voice and timestamp tags demo.\n"),
  )
  // Settings come back in canonical order, values unchanged.
  assert_true(
    rendered.contains(
      "intro\n00:00:01.000 --> 00:00:03.500 line:90% position:50% size:80% align:center\n",
    ),
  )
  assert_true(rendered.contains("<v Narrator>欢迎使用"))
  let reparsed = @moon_caption_guard.parse_vtt_document(rendered)
  assert_eq(reparsed.issues.length(), 0)
  assert_eq(reparsed.header, doc.header)
  assert_eq(reparsed.metadata, doc.metadata)
  assert_eq(reparsed.notes, doc.notes)
  assert_eq(reparsed.cues, doc.cues)
  assert_eq(reparsed.cues[0].voices[0].voice, "Narrator")
  assert_eq(reparsed.cues[1].timestamps, [5000])
  assert_eq(@moon_caption_guard.to_vtt_document(reparsed), rendered)
}

///|
test "WebVTT header metadata, identifier and every setting round-trip" {
  let doc = @moon_caption_guard.parse_vtt_document(
    "WEBVTT - Episode 1\nKind: captions\nLanguage: zh\n\n" +
    "intro\n" +
    "00:00:01.000 --> 00:00:04.000 vertical:rl line:-2,center position:50.5%,line-left size:80% align:end region:fred\n" +
    "<v.loud Roger Bingham>Hello &amp; welcome</v>\nsecond line\n\n" +
    "00:00:05.000 --> 00:00:06.500\nPlain, no identifier or settings\n",
  )
  assert_eq(doc.issues.length(), 0)
  let rendered = @moon_caption_guard.to_vtt_document(doc)
  assert_true(
    rendered.has_prefix(
      "WEBVTT - Episode 1\nKind: captions\nLanguage: zh\n\nintro\n",
    ),
  )
  let reparsed = @moon_caption_guard.parse_vtt_document(rendered)
  assert_eq(reparsed.issues.length(), 0)
  assert_eq(reparsed.header, doc.header)
  assert_eq(reparsed.metadata, doc.metadata)
  assert_eq(reparsed.notes, doc.notes)
  assert_eq(reparsed.cues, doc.cues)
  assert_eq(reparsed.cues[0].settings.line_number, Some(-2))
  assert_eq(reparsed.cues[0].settings.region, "fred")
  assert_eq(reparsed.cues[1].identifier, "")
  assert_eq(@moon_caption_guard.to_vtt_document(reparsed), rendered)
}

///|
test "WebVTT orphan line/position aligns are dropped, then stable" {
  // Malformed settings the parser half-accepts: the align suffixes
  // survive parsing but have no value to attach to when rendering.
  let doc = @moon_caption_guard.parse_vtt_document(
    "WEBVTT\n\n" +
    "00:00:01.000 --> 00:00:02.000 line:foo,center position:bar,center align:end\n" +
    "Hi\n",
  )
  assert_eq(doc.cues[0].settings.line_align, "center")
  assert_eq(doc.cues[0].settings.position_align, "center")
  let rendered = @moon_caption_guard.to_vtt_document(doc)
  assert_true(rendered.contains("align:end"))
  assert_true(!rendered.contains("line:"))
  assert_true(!rendered.contains("position:"))
  let reparsed = @moon_caption_guard.parse_vtt_document(rendered)
  assert_eq(reparsed.cues[0].settings.line_align, "")
  assert_eq(reparsed.cues[0].settings.position_align, "")
  assert_eq(reparsed.cues[0].settings.align, "end")
  assert_eq(@moon_caption_guard.to_vtt_document(reparsed), rendered)
}

///|
test "SRT detailed keeps source numbering and coordinates" {
  let outcome = @moon_caption_guard.parse_srt_detailed(
    "7\n00:00:01,000 --> 00:00:03,000 X1:100 X2:600 Y1:400 Y2:450\n<i>Placed</i> cue\nsecond line\n\n" +
    "42\n00:00:04,000 --> 00:00:05,500\nOut of order number\n\n" +
    "42\n00:00:06,000 --> 00:00:07,000\nDuplicate number, kept as written\n",
  )
  assert_eq(outcome.issues.length(), 0)
  assert_eq(outcome.cues[0].source_index, 7)
  let rendered = @moon_caption_guard.to_srt_detailed(outcome)
  assert_true(
    rendered.has_prefix(
      "7\n00:00:01,000 --> 00:00:03,000 X1:100 X2:600 Y1:400 Y2:450\n",
    ),
  )
  assert_true(rendered.contains("\n42\n00:00:04,000"))
  let reparsed = @moon_caption_guard.parse_srt_detailed(rendered)
  assert_eq(reparsed.issues.length(), 0)
  assert_eq(reparsed.cues, outcome.cues)
  assert_eq(@moon_caption_guard.to_srt_detailed(reparsed), rendered)
}

///|
test "SRT source_index 0 falls back to the sequential index" {
  // No numbers in the file: source_index is 0 and the sequential
  // index is written instead, after which rendering is stable.
  let outcome = @moon_caption_guard.parse_srt_detailed(
    "00:00:01,000 --> 00:00:02,000\nFirst\n\n" +
    "00:00:02,500 --> 00:00:04,000 X1:0 X2:10 Y1:20 Y2:30\nSecond\n",
  )
  assert_eq(outcome.cues[0].source_index, 0)
  assert_eq(outcome.cues[1].source_index, 0)
  let rendered = @moon_caption_guard.to_srt_detailed(outcome)
  assert_true(rendered.has_prefix("1\n00:00:01,000 --> 00:00:02,000\nFirst\n"))
  assert_true(rendered.contains("\n2\n00:00:02,500"))
  let reparsed = @moon_caption_guard.parse_srt_detailed(rendered)
  assert_eq(reparsed.cues[0].source_index, 1)
  assert_eq(reparsed.cues[1].source_index, 2)
  assert_eq(reparsed.cues[0].text, outcome.cues[0].text)
  assert_eq(reparsed.cues[1].coordinates, outcome.cues[1].coordinates)
  assert_eq(@moon_caption_guard.to_srt_detailed(reparsed), rendered)
}

///|
test "empty documents render stably in all three formats" {
  let ass = @moon_caption_guard.parse_ass_document("")
  let ass_rendered = @moon_caption_guard.to_ass_document(ass)
  let ass_reparsed = @moon_caption_guard.parse_ass_document(ass_rendered)
  assert_eq(ass_reparsed.title, "")
  assert_eq(ass_reparsed.styles.length(), 0)
  assert_eq(ass_reparsed.events.length(), 0)
  assert_eq(@moon_caption_guard.to_ass_document(ass_reparsed), ass_rendered)

  let vtt = @moon_caption_guard.parse_vtt_document("")
  assert_eq(vtt.issues.length(), 1) // missing header, not rendered
  let vtt_rendered = @moon_caption_guard.to_vtt_document(vtt)
  assert_eq(vtt_rendered, "WEBVTT\n\n")
  let vtt_reparsed = @moon_caption_guard.parse_vtt_document(vtt_rendered)
  assert_eq(vtt_reparsed.issues.length(), 0)
  assert_eq(vtt_reparsed.cues.length(), 0)
  assert_eq(@moon_caption_guard.to_vtt_document(vtt_reparsed), vtt_rendered)

  let srt = @moon_caption_guard.parse_srt_detailed("")
  assert_eq(@moon_caption_guard.to_srt_detailed(srt), "")
  assert_eq(
    @moon_caption_guard.to_srt_detailed(
      @moon_caption_guard.parse_srt_detailed(""),
    ),
    "",
  )
}
