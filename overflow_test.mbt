// Over-wide numeric input must never silently wrap around Int32:
// parsers return `None` (or keep the original text, for HTML
// entities) and formatters handle the Int32 minimum. These are
// blackbox tests, so the private helpers (`parse_uint`,
// `parse_signed_int`, `parse_decimal_x100`, `format_x100`) are
// exercised through the public APIs that route through them.

///|
test "timestamp total milliseconds stop at the Int32 maximum" {
  // 2147483647 ms is the largest representable time, in both the
  // three-field and two-field forms; one millisecond more is None.
  assert_eq(
    @moon_caption_guard.parse_timestamp("596:31:23,647"),
    Some(2147483647),
  )
  assert_eq(@moon_caption_guard.parse_timestamp("596:31:23,648"), None)
  assert_eq(
    @moon_caption_guard.parse_timestamp("35791:23.647"),
    Some(2147483647),
  )
  assert_eq(@moon_caption_guard.parse_timestamp("35791:23.648"), None)
  // Fields that fit Int32 alone but overflow the total.
  assert_eq(@moon_caption_guard.parse_timestamp("597:00:00,000"), None)
  assert_eq(@moon_caption_guard.parse_timestamp("35792:00.000"), None)
  assert_eq(@moon_caption_guard.parse_timestamp("1000000:00:00,000"), None)
  // Over-wide fields, far past Int32 in a single field.
  assert_eq(
    @moon_caption_guard.parse_timestamp("99999999999999999999:00:00,000"),
    None,
  )
  assert_eq(@moon_caption_guard.parse_timestamp("999999999999:00.000"), None)
  assert_eq(@moon_caption_guard.parse_ass_timestamp("1000000:00:00.00"), None)
  // Leading zeros do not count as width, and ordinary large-but-valid
  // times (minutes past 59 in the two-field form) still parse.
  assert_eq(
    @moon_caption_guard.parse_timestamp("0000000000000000000596:31:23,647"),
    Some(2147483647),
  )
  assert_eq(@moon_caption_guard.parse_timestamp("90:00.000"), Some(5400000))
}

///|
test "over-wide timestamp fractions truncate instead of wrapping" {
  assert_eq(@moon_caption_guard.parse_timestamp("00:00:01,5"), Some(1500))
  assert_eq(@moon_caption_guard.parse_timestamp("00:00:01,50"), Some(1500))
  assert_eq(@moon_caption_guard.parse_timestamp("00:00:01,5009"), Some(1500))
  assert_eq(
    @moon_caption_guard.parse_timestamp(
      "00:00:01,123456789012345678901234567890",
    ),
    Some(1123),
  )
  assert_eq(
    @moon_caption_guard.parse_timestamp("00:00:01,99999999999999999999"),
    Some(1999),
  )
  assert_eq(
    @moon_caption_guard.parse_timestamp("00:00:00,00000000000000000001"),
    Some(0),
  )
  // Digits past the third are truncated, but they must be digits.
  assert_eq(@moon_caption_guard.parse_timestamp("00:00:01,123x"), None)
  assert_eq(@moon_caption_guard.parse_timestamp("00:00:01,123456789x"), None)
}

///|
test "over-wide timestamps and cue numbers degrade, not wrap" {
  let outcome = @moon_caption_guard.parse_subtitles(
    "1\n1000000:00:00,000 --> 1000000:00:01,000\nLost\n\n" +
    "2\n00:00:01,000 --> 00:00:02,000\nKept\n",
  )
  assert_eq(outcome.cues.length(), 1)
  assert_eq(outcome.issues.length(), 1)
  assert_eq(outcome.cues[0].text, "Kept")
  // Cue source numbers route through the same unsigned parser: the
  // Int32 maximum is kept, anything wider falls back to 0, and a
  // long run of leading zeros still reads as its small value.
  let numbered = @moon_caption_guard.parse_srt_detailed(
    "2147483647\n00:00:01,000 --> 00:00:02,000\nMax\n\n" +
    "2147483648\n00:00:03,000 --> 00:00:04,000\nOver\n\n" +
    "99999999999999999999\n00:00:05,000 --> 00:00:06,000\nHuge\n\n" +
    "00000000000000000000001\n00:00:07,000 --> 00:00:08,000\nOne\n",
  )
  assert_eq(numbered.cues.length(), 4)
  assert_eq(numbered.cues[0].source_index, 2147483647)
  assert_eq(numbered.cues[1].source_index, 0)
  assert_eq(numbered.cues[2].source_index, 0)
  assert_eq(numbered.cues[3].source_index, 1)
}

///|
test "signed integers reach the Int32 minimum but never wrap" {
  // SRT coordinates route through the signed parser.
  assert_eq(
    @moon_caption_guard.parse_srt_coordinates(
      "X1:2147483647 X2:-2147483648 Y1:0 Y2:00000000000000000042",
    ),
    Some({ x1: 2147483647, x2: -2147483647 - 1, y1: 0, y2: 42, }),
  )
  assert_eq(
    @moon_caption_guard.parse_srt_coordinates("X1:2147483648 X2:0 Y1:0 Y2:0"),
    None,
  )
  assert_eq(
    @moon_caption_guard.parse_srt_coordinates("X1:-2147483649 X2:0 Y1:0 Y2:0"),
    None,
  )
  assert_eq(
    @moon_caption_guard.parse_srt_coordinates(
      "X1:99999999999999999999 X2:0 Y1:0 Y2:0",
    ),
    None,
  )
  // WebVTT line numbers likewise, including the explicit plus sign.
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("line:-2147483648").line_number,
    Some(-2147483647 - 1),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("line:+2147483647").line_number,
    Some(2147483647),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("line:2147483648").line_number,
    None,
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("line:-2147483649").line_number,
    None,
  )
  // An over-wide alignment tag is absent, not wrapped into 1-9.
  assert_eq(
    @moon_caption_guard.ass_alignment("{\\an99999999999999999999}"),
    None,
  )
  assert_eq(@moon_caption_guard.ass_alignment("{\\an8}"), Some(8))
}

///|
test "decimal hundredths stop at the Int32 extremes" {
  // Percentages route through the decimal parser.
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:21474836.47%").position_percent_x100,
    Some(2147483647),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:21474836.48%").position_percent_x100,
    None,
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:-21474836.48%").position_percent_x100,
    Some(-2147483647 - 1),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:-21474836.49%").position_percent_x100,
    None,
  )
  // Whole part alone past the limit, and an over-wide digit run.
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:21474837%").position_percent_x100,
    None,
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("size:999999999999999999999999%").size_percent_x100,
    None,
  )
  // Fractional digits past the second truncate, however many there
  // are; leading zeros in the whole part are harmless.
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:21474836.479%").position_percent_x100,
    Some(2147483647),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:1.999999999999%").position_percent_x100,
    Some(199),
  )
  assert_eq(
    @moon_caption_guard.parse_vtt_cue_settings("position:00000000000000000050%").position_percent_x100,
    Some(5000),
  )
  // ASS positions share the parser.
  assert_eq(
    @moon_caption_guard.ass_pos("{\\pos(21474836.47,0)}"),
    Some((21474836, 0)),
  )
  assert_eq(
    @moon_caption_guard.ass_pos("{\\pos(-21474836.48,0)}"),
    Some((-21474836, 0)),
  )
  assert_eq(@moon_caption_guard.ass_pos("{\\pos(21474837,0)}"), None)
  assert_eq(
    @moon_caption_guard.ass_pos("{\\pos(99999999999999999999,0)}"),
    None,
  )
}

///|
test "formatting hundredths handles the Int32 minimum" {
  let settings : @moon_caption_guard.VttCueSettings = {
    vertical: "",
    line_percent_x100: None,
    line_number: None,
    line_align: "",
    position_percent_x100: Some(-2147483647 - 1),
    position_align: "",
    size_percent_x100: Some(2147483647),
    align: "",
    region: "",
  }
  let rendered = @moon_caption_guard.format_vtt_cue_settings(settings)
  assert_eq(rendered, "position:-21474836.48% size:21474836.47%")
  // And the extremes round-trip through the parser unchanged.
  assert_eq(@moon_caption_guard.parse_vtt_cue_settings(rendered), settings)
}

///|
test "over-wide HTML entities are kept verbatim, never wrapped" {
  // Largest valid code point, both spellings; one past it verbatim.
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#x10FFFF;"),
    "\u{10FFFF}",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#1114111;"),
    "\u{10FFFF}",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#x110000;"),
    "&#x110000;",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#1114112;"),
    "&#1114112;",
  )
  // Values that would wrap back into range in Int32 (both are
  // 2^32 + 65, i.e. "A" if wrapped) stay exactly as written.
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#x100000041;"),
    "&#x100000041;",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#4294967361;"),
    "&#4294967361;",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#xFFFFFFFF;"),
    "&#xFFFFFFFF;",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#9999999999;"),
    "&#9999999999;",
  )
  assert_eq(
    @moon_caption_guard.decode_html_entities("&#2147483647;"),
    "&#2147483647;",
  )
  // Leading zeros do not count as width.
  assert_eq(@moon_caption_guard.decode_html_entities("&#x00000041;"), "A")
  assert_eq(@moon_caption_guard.decode_html_entities("&#0000000065;"), "A")
}
