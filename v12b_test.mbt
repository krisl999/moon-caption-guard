///|
// v1.2.0 audit-B regressions: tightened visible_text, entity-aware
// counting, U+3000 spaces, honest saturation, chronological extend
// limits, detect_format veto rules, and validate line/order rules.

///|
test "visible_text keeps literal angle-bracket text" {
  // Not tags: a heart, free words after a tag name, a comparison.
  assert_eq(@moon_caption_guard.visible_text("I <3 you"), "I <3 you")
  assert_eq(@moon_caption_guard.visible_text("<b and c>"), "<b and c>")
  assert_eq(@moon_caption_guard.visible_text("<i think>"), "<i think>")
  assert_eq(@moon_caption_guard.visible_text("3 < 5 > 2"), "3 < 5 > 2")
  assert_eq(@moon_caption_guard.visible_text("<font and c>"), "<font and c>")
  assert_eq(@moon_caption_guard.visible_char_count("I <3 you"), 6)
  assert_eq(@moon_caption_guard.visible_char_count("<b and c>"), 7)
}

///|
test "visible_text still strips real tags" {
  assert_eq(@moon_caption_guard.visible_text("<b>bold</b>"), "bold")
  assert_eq(@moon_caption_guard.visible_text("<i>x</i>"), "x")
  assert_eq(
    @moon_caption_guard.visible_text("<font color=\"red\">x</font>"),
    "x",
  )
  assert_eq(@moon_caption_guard.visible_text("<font color=red>x"), "x")
  assert_eq(
    @moon_caption_guard.visible_text("<span style=\"color:red\">x</span>"),
    "x",
  )
  assert_eq(@moon_caption_guard.visible_text("<c.term>x</c>"), "x")
  assert_eq(@moon_caption_guard.visible_text("<v Speaker>hi</v>"), "hi")
  assert_eq(
    @moon_caption_guard.visible_text("<v.loud Roger Bingham>hi</v>"),
    "hi",
  )
  assert_eq(@moon_caption_guard.visible_text("<lang en>hi</lang>"), "hi")
  assert_eq(
    @moon_caption_guard.visible_text("<00:00:01.000>hi<01:02.500>"),
    "hi",
  )
  assert_eq(@moon_caption_guard.visible_text("{\\pos(1,2)}hi"), "hi")
  assert_eq(@moon_caption_guard.visible_text("<br/>hi"), "hi")
  assert_eq(
    @moon_caption_guard.visible_text("<ruby>字<rt>zi</rt></ruby>"),
    "字zi",
  )
}

///|
test "visible_text decodes entities into the count" {
  assert_eq(@moon_caption_guard.visible_text("Tom &amp; Jerry"), "Tom & Jerry")
  assert_eq(@moon_caption_guard.visible_char_count("Tom &amp; Jerry"), 9)
  assert_eq(@moon_caption_guard.visible_char_count("&nbsp;"), 0)
  assert_eq(@moon_caption_guard.visible_char_count("a&nbsp;b"), 2)
  // Escaped markup is literal text a viewer reads, counted as such.
  assert_eq(@moon_caption_guard.visible_text("&lt;i&gt;"), "<i>")
  assert_eq(@moon_caption_guard.visible_char_count("&lt;i&gt;"), 3)
  assert_eq(@moon_caption_guard.visible_char_count("it&#39;s"), 4)
}

///|
test "U+3000 ideographic space counts as space" {
  assert_eq(@moon_caption_guard.visible_char_count("你好\u{3000}世界"), 4)
  assert_eq(@moon_caption_guard.visible_char_count("\u{3000}"), 0)
  // Double-width space: 2 + 2 + 2 cells.
  assert_eq(@moon_caption_guard.visible_display_width("あ\u{3000}あ"), 6)
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 2000, text: "\u{3000}", },
  ]
  let codes = @moon_caption_guard.validate(cues).map(d => d.code)
  assert_true(codes.contains("empty_text"))
  // strip_markup drops the ideographic-space-only line and trims it.
  let stripped = @moon_caption_guard.strip_markup([
    {
      index: 1,
      start_ms: 0,
      end_ms: 2000,
      text: "\u{3000}hello\u{3000}\n\u{3000}",
    },
  ])
  assert_eq(stripped.cues[0].text, "hello")
}

///|
test "visible_text stays linear on adversarial repeats" {
  // Each repeat is a failed tag / unclosed ASS override; a rescanning
  // implementation is quadratic here. Output must be verbatim.
  let builder = StringBuilder()
  for _ in 0..<4000 {
    builder.write_string("<b and c> ")
  }
  let text = builder.to_string()
  assert_eq(@moon_caption_guard.visible_text(text), text)
  let builder2 = StringBuilder()
  for _ in 0..<4000 {
    builder2.write_string("{\\x")
  }
  let text2 = builder2.to_string()
  assert_eq(@moon_caption_guard.visible_text(text2), text2)
  let builder3 = StringBuilder()
  for _ in 0..<4000 {
    builder3.write_string("<v abc ")
  }
  let text3 = builder3.to_string()
  assert_eq(@moon_caption_guard.visible_text(text3), text3)
}

///|
test "validate blank lines do not count as display lines" {
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 3000, text: "one\n\n\ntwo", },
    { index: 2, start_ms: 4000, end_ms: 7000, text: "\n\none\ntwo", },
    { index: 3, start_ms: 8000, end_ms: 11000, text: "<i></i>\none\ntwo", },
    { index: 4, start_ms: 12000, end_ms: 15000, text: "one\n\u{3000}\ntwo", },
    { index: 5, start_ms: 16000, end_ms: 19000, text: "one\n\ntwo\nthree", },
  ]
  let too_many = @moon_caption_guard.validate(cues).filter(d => {
    d.code == "too_many_lines"
  })
  assert_eq(too_many.length(), 1)
  assert_eq(too_many[0].cue_index, 5)
  assert_true(too_many[0].message.contains("3 lines"))
}

///|
test "validate line_too_long carries the line number" {
  let long = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 9000, text: "short\n" + long, },
    { index: 2, start_ms: 10000, end_ms: 19000, text: "\n" + long, },
  ]
  let diags = @moon_caption_guard.validate(cues).filter(d => {
    d.code == "line_too_long"
  })
  assert_eq(diags.length(), 2)
  assert_true(diags[0].message.contains("line 2"))
  assert_true(diags[1].message.contains("line 2"))
}

///|
test "validate out_of_order compares against the maximum start" {
  // Cues 2 and 3 both start before cue 1; an adjacent-only check
  // would report just one inversion and blame cue 1.
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 5000, end_ms: 6000, text: "a", },
    { index: 2, start_ms: 1000, end_ms: 2000, text: "b", },
    { index: 3, start_ms: 2000, end_ms: 3000, text: "c", },
    { index: 4, start_ms: 7000, end_ms: 8000, text: "d", },
  ]
  let diags = @moon_caption_guard.validate(cues).filter(d => {
    d.code == "out_of_order"
  })
  assert_eq(diags.length(), 2)
  assert_eq(diags[0].cue_index, 2)
  assert_eq(diags[1].cue_index, 3)
  assert_true(diags[0].message.contains("cue 1"))
  // Equal starts are not out of order.
  let equal : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 1000, end_ms: 2000, text: "a", },
    { index: 2, start_ms: 1000, end_ms: 2000, text: "b", },
  ]
  let codes = @moon_caption_guard.validate(equal).map(d => d.code)
  assert_true(!codes.contains("out_of_order"))
}

///|
test "validate duration is Int64, never wrapped" {
  // True duration 4147483647ms: too long, not non-positive.
  let wide : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: -2000000000, end_ms: 2147483647, text: "a", },
  ]
  let codes = @moon_caption_guard.validate(wide).map(d => d.code)
  assert_true(codes.contains("duration_too_long"))
  assert_true(!codes.contains("non_positive_duration"))
  // True duration -4294967295ms: non-positive, not a wrapped positive.
  let inverted : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 2147483647, end_ms: -2147483647 - 1, text: "a", },
  ]
  let codes2 = @moon_caption_guard.validate(inverted).map(d => d.code)
  assert_true(codes2.contains("non_positive_duration"))
  assert_true(!codes2.contains("duration_too_long"))
}

///|
test "shift negative duration saturates without wrapping" {
  // Ceiling minus a negative duration exceeds Int32; the shifted
  // start used to wrap negative.
  let shifted = @moon_caption_guard.shift(
    [{ index: 1, start_ms: 2000000000, end_ms: 1000000000, text: "x", }],
    500000000,
  )
  assert_eq(shifted[0].start_ms, 2147483647)
  assert_eq(shifted[0].end_ms, 1147483647)
  // Wider than the whole range: end saturates at the Int32 floor.
  let wide = @moon_caption_guard.shift(
    [{ index: 1, start_ms: 2147483647, end_ms: -2147483647 - 1, text: "x", }],
    -2147483647,
  )
  assert_eq(wide[0].start_ms, 0)
  assert_eq(wide[0].end_ms, -2147483647 - 1)
  // Identity at the extremes.
  let extreme : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 2147483647, end_ms: -2147483647 - 1, text: "x", },
  ]
  assert_eq(@moon_caption_guard.shift(extreme, 0), extreme)
}

///|
test "auto_fix saturation at the ceiling is reported" {
  let outcome = @moon_caption_guard.auto_fix_with_report([
    { index: 1, start_ms: 2147483000, end_ms: 2147483647, text: "a", },
    { index: 2, start_ms: 2147483100, end_ms: 2147483647, text: "b", },
  ])
  for cue in outcome.cues {
    assert_true(cue.end_ms > cue.start_ms)
    assert_true(cue.start_ms >= 0)
  }
  assert_true(outcome.changes.any(change => change.contains("saturated")))
  // A too-short cue at the ceiling cannot reach min_duration; the
  // log must say it saturated instead of claiming a clean extension.
  let short = @moon_caption_guard.auto_fix_with_report([
    { index: 1, start_ms: 2147483547, end_ms: 2147483647, text: "a", },
  ])
  assert_eq(short.cues[0].end_ms, 2147483647)
  assert_true(short.changes.any(change => change.contains("saturated")))
}

///|
test "scale_timing saturation keeps 1ms and never wraps" {
  let scaled = @moon_caption_guard.scale_timing(
    [{ index: 1, start_ms: 100000, end_ms: 200000, text: "x", }],
    2147483647,
    1,
  )
  assert_eq(scaled[0].end_ms, 2147483647)
  assert_eq(scaled[0].start_ms, 2147483646)
}

///|
test "extend limit is the earliest later start, any list position" {
  // 100 chars at 20 chars/sec needs 5000ms. The chronologically next
  // cue starts at 3000 (third in the list), so the end caps at
  // 3000 - 80 gap, not at the far cue that follows in the list.
  let long = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  let cues : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 0, end_ms: 1000, text: long, },
    { index: 2, start_ms: 10000, end_ms: 11000, text: "far", },
    { index: 3, start_ms: 3000, end_ms: 4000, text: "sooner", },
  ]
  let outcome = @moon_caption_guard.extend_for_reading_speed(cues)
  assert_eq(outcome.cues[0].end_ms, 2920)
  assert_true(outcome.changes.any(change => change.contains("still too fast")))
  // An earlier cue following in the list must not block extension:
  // cue 1 (start 5000) extends towards cue 3 (start 9000), ignoring
  // cue 2 (start 0) between them in the list.
  let cues2 : Array[@moon_caption_guard.Cue] = [
    { index: 1, start_ms: 5000, end_ms: 6000, text: long, },
    { index: 2, start_ms: 0, end_ms: 1000, text: "earlier", },
    { index: 3, start_ms: 9000, end_ms: 10000, text: "next", },
  ]
  let outcome2 = @moon_caption_guard.extend_for_reading_speed(cues2)
  assert_eq(outcome2.cues[0].end_ms, 8920)
}

///|
test "detect_format ASS arrow does not veto an earlier marker" {
  let ass = "[Script Info]\nTitle: a --> b\n\n[Events]\n" +
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n" +
    "Dialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,hi --> there\n"
  assert_eq(@moon_caption_guard.detect_format(ass), "ass")
  let ass2 = "[Events]\nDialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,hi --> there\n"
  assert_eq(@moon_caption_guard.detect_format(ass2), "ass")
  // Marker-looking cue text after a timing line is still SRT content.
  let srt = "1\n00:00:01,000 --> 00:00:02,000\n[Events]\n"
  assert_eq(@moon_caption_guard.detect_format(srt), "srt")
  let vtt = "WEBVTT\n\n00:00:01.000 --> 00:00:02.000\n[Events]\n"
  assert_eq(@moon_caption_guard.detect_format(vtt), "vtt")
}

///|
test "detect_format WEBVTT header needs whitespace after it" {
  assert_eq(@moon_caption_guard.detect_format("WEBVTTXYZ\n"), "unknown")
  assert_eq(
    @moon_caption_guard.detect_format(
      "WEBVTTXYZ\n\n00:00:01.000 --> 00:00:02.000\nhi\n",
    ),
    "srt",
  )
  assert_eq(
    @moon_caption_guard.detect_format(
      "WEBVTT - title\n\n00:00:01.000 --> 00:00:02.000\nhi\n",
    ),
    "vtt",
  )
  assert_eq(
    @moon_caption_guard.detect_format(
      "WEBVTT\tKind: captions\n\n00:00:01.000 --> 00:00:02.000\nhi\n",
    ),
    "vtt",
  )
}

///|
test "stats extreme duration does not wrap" {
  let s = @moon_caption_guard.stats([
    { index: 1, start_ms: -2000000000, end_ms: 2147483647, text: "ab", },
  ])
  assert_eq(s.total_on_screen_ms, 2147483647)
  assert_eq(s.total_visible_chars, 2)
}
