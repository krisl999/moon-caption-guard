// Property / fuzz-style black-box tests for MoonCaptionGuard.
//
// Every test drives the public API with hundreds of deterministic
// pseudo-random cases (fixed-seed LCG below, no wall clock, no I/O), so a
// failure reproduces identically on every target. The properties are the
// contracts documented in README.md: auto_fix leaves no timing errors,
// shift/scale are monotone, the three formats round-trip, parsing garbage
// never crashes, wrapping respects the line limit, extending never drifts
// the timeline, and validate's diagnostic codes match an independent
// oracle recomputed from the documented rules.
//
// Inputs are kept inside the documented operating range (times within a
// few hours, ratios near 1) except for the "wild garbage" test, which only
// asserts crash-freedom: absurd fields such as a 20-digit hour currently
// wrap around Int32 instead of being rejected, and that behaviour is
// deliberately not locked in here.

///|
/// Deterministic linear congruential generator (mod 2^31). Int64
/// arithmetic keeps every intermediate below 2^31 * 1103515245 < 2^63, so
/// there is no overflow and the sequence is identical on native, wasm
/// and js targets.
struct PropRng {
  mut state : Int64
}

///|
fn prop_rng(seed : Int32) -> PropRng {
  let modulus = (2147483647).to_int64() + (1).to_int64()
  let mut state = seed.to_int64() % modulus
  if state <= (0).to_int64() {
    state += modulus
  }
  { state, }
}

///|
/// Next value in `0..<bound` (`bound` must be positive). Low LCG bits are
/// weak, so they are discarded before the modulo.
fn prop_below(rng : PropRng, bound : Int32) -> Int32 {
  let modulus = (2147483647).to_int64() + (1).to_int64()
  rng.state = (rng.state * (1103515245).to_int64() + (12345).to_int64()) %
    modulus
  (rng.state / (128).to_int64() % bound.to_int64()).to_int()
}

///|
/// Next value in the inclusive range `lo..=hi`.
fn prop_range(rng : PropRng, lo : Int32, hi : Int32) -> Int32 {
  lo + prop_below(rng, hi - lo + 1)
}

///|
fn prop_chance(rng : PropRng, percent : Int32) -> Bool {
  prop_below(rng, 100) < percent
}

///|
fn prop_pick(rng : PropRng, pool : Array[String]) -> String {
  pool[prop_below(rng, pool.length())]
}

///|
fn prop_abs(value : Int32) -> Int32 {
  if value < 0 {
    -value
  } else {
    value
  }
}

///|
fn prop_max2(a : Int32, b : Int32) -> Int32 {
  if a > b {
    a
  } else {
    b
  }
}

///|
fn prop_min2(a : Int32, b : Int32) -> Int32 {
  if a < b {
    a
  } else {
    b
  }
}

///|
fn prop_presets() -> Array[@moon_caption_guard.QcOptions] {
  [
    @moon_caption_guard.QcOptions::default(),
    @moon_caption_guard.QcOptions::chinese_preset(),
    @moon_caption_guard.QcOptions::short_video_preset(),
    @moon_caption_guard.QcOptions::course_preset(),
    @moon_caption_guard.QcOptions::film_preset(),
  ]
}

///|
fn prop_random_options(rng : PropRng) -> @moon_caption_guard.QcOptions {
  {
    min_duration_ms: prop_range(rng, 1, 1500),
    max_duration_ms: prop_range(rng, 2000, 10000),
    min_gap_ms: prop_range(rng, 0, 300),
    max_chars_per_second: prop_range(rng, 5, 30),
    max_line_chars: prop_range(rng, 4, 50),
    max_lines: prop_range(rng, 1, 3),
  }
}

///|
/// Texts exercising every validate rule: empty, whitespace, markup-only,
/// over-long, multi-line, CJK, commas, stray spaces.
fn prop_messy_texts() -> Array[String] {
  [
    "", "   ", "Hello world", "<i>Styled</i> cue", "<i></i>", "你好，世界。这是一个测试！",
    "This sentence is far too long to read comfortably in a short cue at all", "line one\nline two\nline three",
    "{\\pos(10,10)}定位文字", "Wait, what, really?", "a", "\ttabbed\t", " trailing space ",
    "<font color=\"red\">red text</font>", "短", "大家好，欢迎来到今天的课程，这一节我们讲字幕质检的基本方法",
  ]
}

///|
/// Texts that survive every format round-trip byte-for-byte: trimmed,
/// no blank lines, no markup, braces or backslashes.
fn prop_safe_texts() -> Array[String] {
  [
    "Hello world", "你好，世界", "Wait, what, really?", "First line\nsecond line",
    "Numbers 123 and 45.6", "大家好，欢迎来到课程", "A", "Ends with punctuation!",
    "Multiple   spaces inside", "字幕质检，自动修复。真的吗？", "one",
    "Two lines here\n第二行在这里",
  ]
}

///|
/// Unsorted cues with negative starts, non-positive durations, overlaps
/// and messy text: the input auto_fix/validate exist for.
fn prop_messy_cues(
  rng : PropRng,
  max_n : Int32,
) -> Array[@moon_caption_guard.Cue] {
  let n = prop_range(rng, 0, max_n)
  let cues : Array[@moon_caption_guard.Cue] = []
  for i in 0..<n {
    let start = prop_range(rng, -2000, 60000)
    let duration = prop_range(rng, -1500, 9000)
    cues.push({
      index: i + 1,
      start_ms: start,
      end_ms: start + duration,
      text: prop_pick(rng, prop_messy_texts()),
    })
  }
  cues
}

///|
/// Messy cues whose texts are unique, so a cue can be tracked through a
/// reordering transform by its text.
fn prop_unique_messy_cues(
  rng : PropRng,
  max_n : Int32,
) -> Array[@moon_caption_guard.Cue] {
  let n = prop_range(rng, 0, max_n)
  let cues : Array[@moon_caption_guard.Cue] = []
  for i in 0..<n {
    let start = prop_range(rng, -2000, 60000)
    let duration = prop_range(rng, -1500, 9000)
    cues.push({
      index: i + 1,
      start_ms: start,
      end_ms: start + duration,
      text: "cue-\{i + 1} " + prop_pick(rng, prop_safe_texts()),
    })
  }
  cues
}

///|
/// Sorted, non-overlapping cues honouring the given duration/gap bounds,
/// with round-trip-safe text. `step10` rounds every time to a multiple
/// of 10ms (ASS centisecond precision).
fn prop_clean_cues(
  rng : PropRng,
  min_duration : Int32,
  min_gap : Int32,
  max_duration : Int32,
  step10 : Bool,
  allow_empty : Bool,
) -> Array[@moon_caption_guard.Cue] {
  let unit = if step10 { 10 } else { 1 }
  let n = if allow_empty {
    prop_range(rng, 0, 8)
  } else {
    prop_range(rng, 1, 8)
  }
  let cues : Array[@moon_caption_guard.Cue] = []
  let mut cursor = prop_range(rng, 0, 2000) / unit * unit
  for i in 0..<n {
    let duration = unit *
      prop_range(rng, (min_duration + unit - 1) / unit, max_duration / unit)
    cues.push({
      index: i + 1,
      start_ms: cursor,
      end_ms: cursor + duration,
      text: prop_pick(rng, prop_safe_texts()),
    })
    let gap = (min_gap + unit - 1) / unit * unit +
      prop_range(rng, 0, 2000) / unit * unit
    cursor += duration + gap
  }
  cues
}

///|
fn prop_count_text(
  cues : Array[@moon_caption_guard.Cue],
  text : String,
) -> Int32 {
  let mut count = 0
  for cue in cues {
    if cue.text == text {
      count += 1
    }
  }
  count
}

///|
fn prop_find_by_text(
  cues : Array[@moon_caption_guard.Cue],
  text : String,
) -> Int32 {
  for i in 0..<cues.length() {
    if cues[i].text == text {
      return i
    }
  }
  -1
}

///|
fn prop_codes(
  diagnostics : Array[@moon_caption_guard.Diagnostic],
) -> Array[String] {
  diagnostics.map(d => d.code)
}

///|
fn prop_count_code(
  diagnostics : Array[@moon_caption_guard.Diagnostic],
  code : String,
) -> Int32 {
  let mut count = 0
  for d in diagnostics {
    if d.code == code {
      count += 1
    }
  }
  count
}

///|
/// The full documented diagnostic vocabulary and its severity mapping.
fn prop_known_codes() -> Array[String] {
  [
    "non_positive_duration", "duration_too_short", "duration_too_long", "reading_speed_too_fast",
    "empty_text", "too_many_lines", "line_too_long", "overlap", "gap_too_small",
    "out_of_order", "negative_start",
  ]
}

///|
fn prop_is_error_code(code : String) -> Bool {
  code == "non_positive_duration" ||
  code == "empty_text" ||
  code == "overlap" ||
  code == "out_of_order" ||
  code == "negative_start"
}

///|
fn prop_diagnostic_vocabulary_ok(
  diagnostics : Array[@moon_caption_guard.Diagnostic],
) -> Bool {
  for d in diagnostics {
    if !prop_known_codes().contains(d.code) {
      return false
    }
    if (d.severity is Error) != prop_is_error_code(d.code) {
      return false
    }
    if d.message.length() == 0 {
      return false
    }
  }
  true
}

///|
fn prop_is_space_char(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == '\r' || c == '\n' || c.to_int() == 65279
}

///|
fn prop_trim(s : String) -> String {
  let chars = s.to_array()
  let mut lo = 0
  let mut hi = chars.length()
  while lo < hi && prop_is_space_char(chars[lo]) {
    lo += 1
  }
  while hi > lo && prop_is_space_char(chars[hi - 1]) {
    hi -= 1
  }
  if lo >= hi {
    ""
  } else {
    s[lo:hi].to_owned()
  }
}

///|
/// Lines of `s` the way the library sees them: split on '\n', '\r'
/// dropped, each line trimmed; a trailing newline yields a final
/// empty line and "" is one empty line.
fn prop_lines(s : String) -> Array[String] {
  let out : Array[String] = []
  let mut current = StringBuilder()
  for c in s.to_array() {
    if c == '\n' {
      out.push(prop_trim(current.to_string()))
      current = StringBuilder()
    } else if c != '\r' {
      current.write_char(c)
    }
  }
  out.push(prop_trim(current.to_string()))
  out
}

///|
/// Visible characters with all whitespace removed: the sequence wrapping
/// and markup stripping must preserve.
fn prop_visible_nonspace(s : String) -> String {
  let out = StringBuilder()
  for c in @moon_caption_guard.visible_text(s).to_array() {
    if !prop_is_space_char(c) {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
fn prop_count_occurrences(haystack : String, needle : String) -> Int32 {
  if needle.length() == 0 {
    return 0
  }
  let h = haystack.to_array()
  let n = needle.to_array()
  let mut count = 0
  let mut i = 0
  while i + n.length() <= h.length() {
    let mut matched = true
    for j in 0..<n.length() {
      if h[i + j] != n[j] {
        matched = false
        break
      }
    }
    if matched {
      count += 1
      i += n.length()
    } else {
      i += 1
    }
  }
  count
}

///|
fn prop_pad(value : Int32, width : Int32) -> String {
  let mut text = value.to_string()
  while text.length() < width {
    text = "0" + text
  }
  text
}

///|
test "property: auto_fix repairs random messy cues under every preset" {
  let rng = prop_rng(20261228)
  let presets = prop_presets()
  for case_no in 0..<400 {
    let options = if case_no % 6 == 5 {
      prop_random_options(rng)
    } else {
      presets[case_no % presets.length()]
    }
    let cues = prop_messy_cues(rng, 10)
    let outcome = @moon_caption_guard.auto_fix_with_report(cues, options~)
    let fixed = outcome.cues
    assert_eq(fixed, @moon_caption_guard.auto_fix(cues, options~))
    assert_eq(fixed.length(), cues.length())
    let min_duration = prop_max2(options.min_duration_ms, 1)
    let min_gap = prop_max2(options.min_gap_ms, 0)
    for i in 0..<fixed.length() {
      assert_eq(fixed[i].index, i + 1)
      assert_true(fixed[i].start_ms >= 0)
      assert_true(fixed[i].end_ms - fixed[i].start_ms >= min_duration)
      if i + 1 < fixed.length() {
        assert_true(fixed[i + 1].start_ms - fixed[i].end_ms >= min_gap)
        assert_true(fixed[i + 1].start_ms > fixed[i].start_ms)
      }
    }
    // Text is never touched: the multiset of texts is preserved.
    for cue in cues {
      assert_eq(
        prop_count_text(fixed, cue.text),
        prop_count_text(cues, cue.text),
      )
    }
    // No timing diagnostic survives a fix, whatever else may remain.
    let codes = prop_codes(@moon_caption_guard.validate(fixed, options~))
    for
      code in [
        "overlap", "gap_too_small", "non_positive_duration", "duration_too_short",
        "out_of_order",
      ] {
      assert_true(!codes.contains(code))
    }
    // Fixing a fixed track is a no-op, report included.
    let again = @moon_caption_guard.auto_fix_with_report(fixed, options~)
    assert_eq(again.cues, fixed)
    assert_eq(again.changes.length(), 0)
  }
}

///|
test "property: auto_fix duration formula and never moves a cue earlier" {
  let rng = prop_rng(777001)
  let presets = prop_presets()
  for case_no in 0..<300 {
    let options = if case_no % 3 == 2 {
      prop_random_options(rng)
    } else {
      presets[case_no % presets.length()]
    }
    let cues = prop_unique_messy_cues(rng, 9)
    let fixed = @moon_caption_guard.auto_fix(cues, options~)
    let min_duration = prop_max2(options.min_duration_ms, 1)
    for cue in cues {
      let at = prop_find_by_text(fixed, cue.text)
      assert_true(at >= 0)
      // Duration is exactly the clamped original, raised to the minimum:
      // shifting later to clear a neighbour preserves it.
      let clamped_start = prop_max2(cue.start_ms, 0)
      let expected = prop_max2(cue.end_ms - cue.start_ms, min_duration)
      assert_eq(fixed[at].end_ms - fixed[at].start_ms, expected)
      assert_true(fixed[at].start_ms >= clamped_start)
    }
    // The output order is the input order sorted by start time.
    let mut previous_start = -1000000000
    for cue in fixed {
      let at = prop_find_by_text(cues, cue.text)
      assert_true(cues[at].start_ms >= previous_start)
      previous_start = cues[at].start_ms
    }
  }
}

///|
test "property: auto_fix leaves clean tracks byte-identical" {
  let rng = prop_rng(424242)
  let presets = prop_presets()
  for case_no in 0..<300 {
    let options = presets[case_no % presets.length()]
    let cues = prop_clean_cues(
      rng,
      options.min_duration_ms,
      options.min_gap_ms,
      options.max_duration_ms,
      false,
      true,
    )
    let outcome = @moon_caption_guard.auto_fix_with_report(cues, options~)
    assert_eq(outcome.cues, cues)
    assert_eq(outcome.changes.length(), 0)
  }
}

///|
test "property: shift clamps at zero, keeps duration, preserves order" {
  let rng = prop_rng(13579)
  for _ in 0..<300 {
    let cues = prop_messy_cues(rng, 9)
    let delta = prop_range(rng, -10000, 10000)
    let shifted = @moon_caption_guard.shift(cues, delta)
    assert_eq(shifted.length(), cues.length())
    for i in 0..<cues.length() {
      assert_eq(shifted[i].index, cues[i].index)
      assert_eq(shifted[i].text, cues[i].text)
      assert_eq(
        shifted[i].end_ms - shifted[i].start_ms,
        cues[i].end_ms - cues[i].start_ms,
      )
      assert_eq(shifted[i].start_ms, prop_max2(cues[i].start_ms + delta, 0))
      assert_eq(
        shifted[i].end_ms,
        shifted[i].start_ms + (cues[i].end_ms - cues[i].start_ms),
      )
      for j in 0..<cues.length() {
        // Monotone: clamping never inverts the start order.
        if cues[i].start_ms <= cues[j].start_ms {
          assert_true(shifted[i].start_ms <= shifted[j].start_ms)
        }
        // Where neither cue clamped, the distance is exact.
        if cues[i].start_ms + delta >= 0 && cues[j].start_ms + delta >= 0 {
          assert_eq(
            shifted[j].start_ms - shifted[i].start_ms,
            cues[j].start_ms - cues[i].start_ms,
          )
        }
      }
    }
  }
}

///|
test "property: shift identity, composition and diagnostic invariance" {
  let rng = prop_rng(24680)
  for _ in 0..<300 {
    // Base track starts comfortably after zero, so the shifts below
    // (except the deliberate final clamp) never clamp mid-composition.
    let base = @moon_caption_guard.shift(prop_messy_cues(rng, 8), 5000)
    assert_eq(@moon_caption_guard.shift(base, 0), base)
    let a = prop_range(rng, -2000, 5000)
    let b = prop_range(rng, -2000, 5000)
    assert_eq(
      @moon_caption_guard.shift(@moon_caption_guard.shift(base, a), b),
      @moon_caption_guard.shift(base, a + b),
    )
    let forward = prop_range(rng, 0, 20000)
    assert_eq(
      @moon_caption_guard.shift(
        @moon_caption_guard.shift(base, forward),
        -forward,
      ),
      base,
    )
    // A pure translation changes no diagnostic, message included.
    let diagnostics = @moon_caption_guard.validate(base)
    assert_eq(
      @moon_caption_guard.validate(@moon_caption_guard.shift(base, forward)),
      diagnostics,
    )
    assert_eq(
      @moon_caption_guard.validate(@moon_caption_guard.shift(base, -1000)),
      diagnostics,
    )
  }
}

///|
test "property: scale_timing is monotone and rounds to the nearest ms" {
  let rng = prop_rng(112233)
  for _ in 0..<300 {
    let numerator = prop_range(rng, 500, 2000)
    let denominator = prop_range(rng, 500, 2000)
    // Ascending track: scaled starts and ends must stay ascending.
    let cues : Array[@moon_caption_guard.Cue] = []
    let mut cursor = prop_range(rng, 0, 1000)
    for i in 0..<prop_range(rng, 1, 8) {
      cursor += prop_range(rng, 0, 5000)
      let end = cursor + prop_range(rng, 1, 3000)
      cues.push({
        index: i + 1,
        start_ms: cursor,
        end_ms: end,
        text: prop_pick(rng, prop_safe_texts()),
      })
      cursor = end
    }
    let scaled = @moon_caption_guard.scale_timing(cues, numerator, denominator)
    assert_eq(scaled.length(), cues.length())
    for i in 0..<cues.length() {
      assert_eq(scaled[i].index, cues[i].index)
      assert_eq(scaled[i].text, cues[i].text)
      if i + 1 < cues.length() {
        assert_true(scaled[i].start_ms <= scaled[i + 1].start_ms)
        assert_true(scaled[i].end_ms <= scaled[i + 1].end_ms)
      }
      // |scaled * denominator - original * numerator| <= denominator / 2
      // (rounding to nearest), checked in Int64 to avoid overflow.
      for
        pair in [
          (cues[i].start_ms, scaled[i].start_ms),
          (cues[i].end_ms, scaled[i].end_ms),
        ] {
        let (original, result) = pair
        if original <= 0 {
          assert_eq(result, 0)
        } else {
          let error = result.to_int64() * denominator.to_int64() -
            original.to_int64() * numerator.to_int64()
          let bound = (denominator.to_int64() + (1).to_int64()) / (2).to_int64()
          assert_true(error <= bound && error >= -bound)
        }
      }
      // Scaling up never moves a non-negative time earlier, and vice versa.
      if numerator >= denominator {
        assert_true(scaled[i].start_ms >= cues[i].start_ms)
      } else {
        assert_true(scaled[i].start_ms <= cues[i].start_ms)
      }
    }
    // Duration sign is preserved even under extreme ratios on messy cues.
    let messy = prop_messy_cues(rng, 8)
    let extreme = @moon_caption_guard.scale_timing(
      messy,
      prop_range(rng, 1, 3000),
      prop_range(rng, 1, 3000),
    )
    for i in 0..<messy.length() {
      if messy[i].end_ms > messy[i].start_ms {
        assert_true(extreme[i].end_ms > extreme[i].start_ms)
      } else {
        assert_true(extreme[i].end_ms <= extreme[i].start_ms)
      }
    }
  }
}

///|
test "property: scale_timing invalid ratios, identity and fps round-trip" {
  let rng = prop_rng(998877)
  let invalid = [(0, 25), (25, 0), (-1, 25), (25, -1), (0, 0)]
  let fps = [(23976, 25000), (25000, 23976), (24000, 25000), (25000, 24000)]
  for case_no in 0..<300 {
    let messy = prop_messy_cues(rng, 8)
    let (bad_num, bad_den) = invalid[case_no % invalid.length()]
    assert_eq(@moon_caption_guard.scale_timing(messy, bad_num, bad_den), messy)
    // k/k is the identity on non-negative tracks.
    let clean = prop_clean_cues(rng, 800, 80, 7000, false, true)
    let k = prop_range(rng, 1, 5000)
    assert_eq(@moon_caption_guard.scale_timing(clean, k, k), clean)
    // Frame-rate conversion there and back lands within 2ms, even an
    // hour into the film.
    let cues : Array[@moon_caption_guard.Cue] = []
    let mut cursor = prop_range(rng, 0, 3600000)
    for i in 0..<prop_range(rng, 1, 6) {
      cues.push({
        index: i + 1,
        start_ms: cursor,
        end_ms: cursor + prop_range(rng, 500, 4000),
        text: prop_pick(rng, prop_safe_texts()),
      })
      cursor += prop_range(rng, 5000, 600000)
    }
    let (num, den) = fps[case_no % fps.length()]
    let back = @moon_caption_guard.scale_timing(
      @moon_caption_guard.scale_timing(cues, num, den),
      den,
      num,
    )
    for i in 0..<cues.length() {
      assert_true(prop_abs(back[i].start_ms - cues[i].start_ms) <= 2)
      assert_true(prop_abs(back[i].end_ms - cues[i].end_ms) <= 2)
      assert_true(back[i].end_ms > back[i].start_ms)
    }
  }
}

///|
test "property: SRT round-trip is exact and rendering is idempotent" {
  let rng = prop_rng(314159)
  for _ in 0..<250 {
    let cues = prop_clean_cues(rng, 800, 80, 7000, false, false)
    let document = @moon_caption_guard.to_srt(cues)
    assert_eq(@moon_caption_guard.detect_format(document), "srt")
    let parsed = @moon_caption_guard.parse_subtitles(document)
    assert_eq(parsed.issues.length(), 0)
    assert_eq(parsed.cues, cues)
    assert_eq(@moon_caption_guard.to_srt(parsed.cues), document)
  }
  // Empty track renders empty and parses back to nothing, cleanly.
  let empty : Array[@moon_caption_guard.Cue] = []
  assert_eq(@moon_caption_guard.to_srt(empty), "")
  assert_eq(@moon_caption_guard.parse_subtitles("").cues.length(), 0)
  assert_eq(@moon_caption_guard.parse_subtitles("").issues.length(), 0)
}

///|
test "property: WebVTT round-trip is exact and rendering is idempotent" {
  let rng = prop_rng(271828)
  for _ in 0..<250 {
    let cues = prop_clean_cues(rng, 800, 80, 7000, false, false)
    let document = @moon_caption_guard.to_vtt(cues)
    assert_true(document.has_prefix("WEBVTT"))
    assert_eq(@moon_caption_guard.detect_format(document), "vtt")
    let parsed = @moon_caption_guard.parse_subtitles(document)
    assert_eq(parsed.issues.length(), 0)
    assert_eq(parsed.cues, cues)
    assert_eq(@moon_caption_guard.to_vtt(parsed.cues), document)
    // The same track as SRT parses to the identical cues.
    assert_eq(
      @moon_caption_guard.parse_subtitles(@moon_caption_guard.to_srt(cues)).cues,
      parsed.cues,
    )
  }
  let empty : Array[@moon_caption_guard.Cue] = []
  let parsed_empty = @moon_caption_guard.parse_subtitles(
    @moon_caption_guard.to_vtt(empty),
  )
  assert_eq(parsed_empty.cues.length(), 0)
  assert_eq(parsed_empty.issues.length(), 0)
}

///|
test "property: ASS round-trip and the SRT-VTT-ASS conversion cycle" {
  let rng = prop_rng(161803)
  for case_no in 0..<250 {
    // Centisecond-aligned times: ASS must reproduce them exactly.
    let cues = prop_clean_cues(rng, 800, 80, 7000, true, false)
    let title = "Prop \{case_no}"
    let document = @moon_caption_guard.to_ass(cues, title~)
    assert_true(document.contains("Title: " + title))
    assert_eq(@moon_caption_guard.detect_format(document), "ass")
    let parsed = @moon_caption_guard.parse_ass(document)
    assert_eq(parsed.issues.length(), 0)
    assert_eq(parsed.cues, cues)
    // Auto-detection delegates to the ASS parser, result identical.
    assert_eq(@moon_caption_guard.parse_subtitles(document), parsed)
    assert_eq(@moon_caption_guard.to_ass(parsed.cues, title~), document)
    // Full cycle SRT -> VTT -> ASS -> SRT returns the original document.
    let srt = @moon_caption_guard.to_srt(cues)
    let via_vtt = @moon_caption_guard.parse_subtitles(
        @moon_caption_guard.to_vtt(
          @moon_caption_guard.parse_subtitles(srt).cues,
        ),
      ).cues
    let via_ass = @moon_caption_guard.parse_ass(
        @moon_caption_guard.to_ass(via_vtt),
      ).cues
    assert_eq(via_ass, cues)
    assert_eq(@moon_caption_guard.to_srt(via_ass), srt)
  }
}

///|
test "property: ASS export rounds arbitrary ms and then is stable" {
  let rng = prop_rng(141421)
  for _ in 0..<250 {
    let cues = prop_clean_cues(rng, 800, 80, 7000, false, false)
    let parsed = @moon_caption_guard.parse_ass(@moon_caption_guard.to_ass(cues))
    assert_eq(parsed.issues.length(), 0)
    assert_eq(parsed.cues.length(), cues.length())
    for i in 0..<cues.length() {
      assert_eq(parsed.cues[i].index, cues[i].index)
      assert_eq(parsed.cues[i].text, cues[i].text)
      // Centisecond rounding moves a time by at most 5ms.
      assert_true(prop_abs(parsed.cues[i].start_ms - cues[i].start_ms) <= 5)
      assert_true(prop_abs(parsed.cues[i].end_ms - cues[i].end_ms) <= 5)
    }
    // Once rounded, further round-trips change nothing at all.
    let again = @moon_caption_guard.parse_ass(
      @moon_caption_guard.to_ass(parsed.cues),
    )
    assert_eq(again.cues, parsed.cues)
    assert_eq(
      @moon_caption_guard.to_ass(again.cues),
      @moon_caption_guard.to_ass(parsed.cues),
    )
  }
}

///|
/// Random document fragments. The bounded alphabet keeps digit runs
/// short (inside timestamp fragments), so parsed times stay in range;
/// the wild alphabet adds absurd digit runs and stray markup, for
/// crash-freedom checks only.
fn prop_garbage(rng : PropRng, wild : Bool) -> String {
  let bounded = [
    "hello ", "字幕", ":", ",", ".", "-", " --> ", "[", "]", " ", "\n", "\n\n",
    "{", "}", "\\", "/", "=", "#", "\"", "'", "\t", "\r", "WEBVTT", "NOTE", "Dialogue:",
    "Format:", "[Events]", "[Script Info]", "00:00:01,000", "0:00:02.50", "Style:",
    "1\n", "é", "→", "♪", "Start, End, Text", "{\\pos(1,2)}", "<i>", "</i>",
    "Default,,0,0,0,,",
  ]
  let wild_extra = [
    "99999999999999999999", "999999999", "00000000000000000001", "::::::::::::::::",
    ",,,,,,,,,,,,", "----------------", "{{{{{{{{", "}}}}}}}}", "<<<<<<<<", ">>>>>>>>",
    "\\\\\\\\",
  ]
  let out = StringBuilder()
  for _ in 0..<prop_range(rng, 0, 120) {
    if wild && prop_chance(rng, 25) {
      out.write_string(prop_pick(rng, wild_extra))
    } else {
      out.write_string(prop_pick(rng, bounded))
    }
  }
  out.to_string()
}

///|
/// Line-oriented near-miss documents: valid and invalid timing lines,
/// ASS sections, NOTE blocks and text in random order. Digit runs stay
/// bounded, so parsed times must be non-negative.
fn prop_structured_garbage(rng : PropRng) -> String {
  let lines = [
    "WEBVTT", "", "NOTE a comment", "STYLE", "REGION", "1", "42", "intro-cue", "00:00:01,000 --> 00:00:03,000",
    "00:00:02.500 --> 00:00:04.000 align:center", "broken --> timing", "00:00:99,000 --> 00:00:03,000",
    "Hello world", "你好，世界", "[Script Info]", "Title: Demo", "[V4+ Styles]",
    "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    "Format: Start, End, Text", "Format: Layer, Style", "Dialogue: 0,0:00:01.00,0:00:03.00,Default,,0,0,0,,Good, with comma",
    "Dialogue: 0,not-a-time,0:00:03.00,Default,,0,0,0,,Bad clock", "Dialogue: broken",
    "Comment: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,ignored", "{\\pos(10,10)}定位",
    "<i>styled</i>", "   ", "trailing space ",
  ]
  let out = StringBuilder()
  for _ in 0..<prop_range(rng, 0, 30) {
    out.write_string(prop_pick(rng, lines))
    out.write_string("\n")
  }
  out.to_string()
}

///|
fn prop_parsed_shape_ok(outcome : @moon_caption_guard.ParseOutcome) -> Bool {
  for i in 0..<outcome.cues.length() {
    if outcome.cues[i].index != i + 1 {
      return false
    }
  }
  true
}

///|
fn prop_texts_have_no_blank_line(cues : Array[@moon_caption_guard.Cue]) -> Bool {
  for cue in cues {
    if cue.text.length() > 0 {
      for line in prop_lines(cue.text) {
        if line.length() == 0 {
          return false
        }
      }
    }
  }
  true
}

///|
test "property: parsing bounded garbage keeps every invariant" {
  let rng = prop_rng(555111)
  for case_no in 0..<400 {
    let source = if case_no % 2 == 0 {
      prop_garbage(rng, false)
    } else {
      prop_structured_garbage(rng)
    }
    let outcome = @moon_caption_guard.parse_subtitles(source)
    assert_true(prop_parsed_shape_ok(outcome))
    for cue in outcome.cues {
      assert_true(cue.start_ms >= 0)
      assert_true(cue.end_ms >= 0)
    }
    let format = @moon_caption_guard.detect_format(source)
    assert_true(
      format == "srt" ||
      format == "vtt" ||
      format == "ass" ||
      format == "unknown",
    )
    // Detection and parsing never disagree about ASS.
    if format == "ass" {
      assert_eq(outcome, @moon_caption_guard.parse_ass(source))
    }
    let diagnostics = @moon_caption_guard.validate(outcome.cues)
    assert_true(prop_diagnostic_vocabulary_ok(diagnostics))
    for d in diagnostics {
      assert_true(d.cue_index >= 1 && d.cue_index <= outcome.cues.length())
    }
    // Whatever parsed can be repaired to a timing-clean track.
    let fixed = @moon_caption_guard.auto_fix(outcome.cues)
    assert_eq(fixed.length(), outcome.cues.length())
    let fixed_codes = prop_codes(@moon_caption_guard.validate(fixed))
    for code in ["overlap", "gap_too_small", "non_positive_duration"] {
      assert_true(!fixed_codes.contains(code))
    }
    // Re-rendering parsed cues reparses to the same cues (SRT/VTT
    // exactly, ASS within centisecond rounding). Blank lines inside a
    // cue text are the one thing SRT/VTT cannot represent.
    if prop_texts_have_no_blank_line(outcome.cues) {
      let via_srt = @moon_caption_guard.parse_subtitles(
        @moon_caption_guard.to_srt(outcome.cues),
      )
      assert_eq(via_srt.issues.length(), 0)
      assert_eq(via_srt.cues, outcome.cues)
      let via_vtt = @moon_caption_guard.parse_subtitles(
        @moon_caption_guard.to_vtt(outcome.cues),
      )
      assert_eq(via_vtt.issues.length(), 0)
      assert_eq(via_vtt.cues, outcome.cues)
    }
    let via_ass = @moon_caption_guard.parse_ass(
      @moon_caption_guard.to_ass(outcome.cues),
    )
    assert_eq(via_ass.cues.length(), outcome.cues.length())
    if outcome.cues.length() > 0 {
      assert_eq(via_ass.issues.length(), 0)
    }
    for i in 0..<outcome.cues.length() {
      assert_true(
        prop_abs(via_ass.cues[i].start_ms - outcome.cues[i].start_ms) <= 5,
      )
      assert_true(
        prop_abs(via_ass.cues[i].end_ms - outcome.cues[i].end_ms) <= 5,
      )
    }
    assert_eq(
      @moon_caption_guard.stats(outcome.cues).cue_count,
      outcome.cues.length(),
    )
  }
}

///|
test "property: parsing wild garbage never crashes any entry point" {
  let rng = prop_rng(999331)
  for _ in 0..<400 {
    let source = prop_garbage(rng, true)
    let outcome = @moon_caption_guard.parse_subtitles(source)
    let ass_outcome = @moon_caption_guard.parse_ass(source)
    assert_true(prop_parsed_shape_ok(outcome))
    assert_true(prop_parsed_shape_ok(ass_outcome))
    let format = @moon_caption_guard.detect_format(source)
    assert_true(
      format == "srt" ||
      format == "vtt" ||
      format == "ass" ||
      format == "unknown",
    )
    if format == "ass" {
      assert_eq(outcome, ass_outcome)
    }
    // Every downstream consumer tolerates whatever came out, including
    // wrapped-around absurd times: no crash, shapes preserved.
    assert_true(
      prop_diagnostic_vocabulary_ok(@moon_caption_guard.validate(outcome.cues)),
    )
    assert_eq(
      @moon_caption_guard.auto_fix(outcome.cues).length(),
      outcome.cues.length(),
    )
    assert_eq(
      @moon_caption_guard.stats(outcome.cues).cue_count,
      outcome.cues.length(),
    )
    let alignment = @moon_caption_guard.align_check(outcome.cues, outcome.cues)
    assert_true(alignment.matched <= outcome.cues.length())
    assert_eq(
      alignment.matched + alignment.missing_in_secondary.length(),
      outcome.cues.length(),
    )
    for
      rendered in [
        @moon_caption_guard.to_srt(outcome.cues),
        @moon_caption_guard.to_vtt(outcome.cues),
        @moon_caption_guard.to_ass(outcome.cues),
      ] {
      assert_true(
        prop_parsed_shape_ok(@moon_caption_guard.parse_subtitles(rendered)),
      )
    }
    let diagnostics = @moon_caption_guard.validate(outcome.cues)
    assert_true(
      @moon_caption_guard.diagnostics_json(outcome, diagnostics).length() > 0,
    )
    assert_true(
      @moon_caption_guard.diagnostics_sarif(outcome, diagnostics).length() > 0,
    )
    assert_true(
      @moon_caption_guard.markdown_report(outcome, diagnostics).length() > 0,
    )
  }
}

///|
test "property: timestamp formatting round-trips for random ms" {
  let rng = prop_rng(606060)
  for _ in 0..<500 {
    let ms = prop_range(rng, 0, 360000000)
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        @moon_caption_guard.format_timestamp(ms),
      ),
      Some(ms),
    )
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        @moon_caption_guard.format_timestamp(ms, vtt=true),
      ),
      Some(ms),
    )
    // ASS keeps centiseconds: the value rounds to the nearest 10ms.
    assert_eq(
      @moon_caption_guard.parse_ass_timestamp(
        @moon_caption_guard.format_ass_timestamp(ms),
      ),
      Some((ms + 5) / 10 * 10),
    )
    let negative = prop_range(rng, -100000, -1)
    assert_eq(@moon_caption_guard.format_timestamp(negative), "00:00:00,000")
    assert_eq(@moon_caption_guard.format_ass_timestamp(negative), "0:00:00.00")
  }
}

///|
test "property: timestamp components, fraction scaling, invalid fields" {
  let rng = prop_rng(707070)
  let frac_max = [9, 99, 999, 9999]
  let frac_scale = [100, 10, 1]
  for _ in 0..<400 {
    let hours = prop_range(rng, 0, 99)
    let minutes = prop_range(rng, 0, 59)
    let seconds = prop_range(rng, 0, 59)
    let width = prop_range(rng, 1, 4)
    let frac = prop_range(rng, 0, frac_max[width - 1])
    let frac_text = prop_pad(frac, width)
    // "5" means 500ms, "50" means 500ms, "5000" truncates to 500ms.
    let millis = if width <= 3 {
      frac * frac_scale[width - 1]
    } else {
      frac / 10
    }
    let expected = ((hours * 60 + minutes) * 60 + seconds) * 1000 + millis
    let clock = "\{prop_pad(hours, 2)}:\{prop_pad(minutes, 2)}:\{prop_pad(seconds, 2)}"
    assert_eq(
      @moon_caption_guard.parse_timestamp(clock + "," + frac_text),
      Some(expected),
    )
    assert_eq(
      @moon_caption_guard.parse_timestamp(clock + "." + frac_text),
      Some(expected),
    )
    // Two-field form: total minutes may exceed 59.
    let total_minutes = hours * 60 + minutes
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        "\{prop_pad(total_minutes, 2)}:\{prop_pad(seconds, 2)}." + frac_text,
      ),
      Some(expected),
    )
    // Out-of-range minute/second fields are rejected, not normalised.
    let bad = prop_range(rng, 60, 99)
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        "\{prop_pad(hours, 2)}:\{prop_pad(bad, 2)}:\{prop_pad(seconds, 2)},000",
      ),
      None,
    )
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        "\{prop_pad(hours, 2)}:\{prop_pad(minutes, 2)}:\{prop_pad(bad, 2)},000",
      ),
      None,
    )
    assert_eq(
      @moon_caption_guard.parse_timestamp(
        "\{prop_pad(minutes, 2)}:\{prop_pad(bad, 2)}.000",
      ),
      None,
    )
  }
}

///|
/// A valid timestamp with a few random single-character edits: the
/// near-miss inputs a forgiving parser actually meets. Insertions are
/// non-digits so digit runs stay bounded; growing a field to five
/// digits (e.g. a 12345-hour timestamp) is rejected by the overflow
/// guard in `parse_timestamp` (see overflow_test.mbt).
fn prop_corrupt_timestamp(rng : PropRng) -> String {
  let base = prop_pick(rng, [
    "00:01:02,500", "01:02.500", "12:34:56,789", "00:00:00,001", "1:02:03.04",
  ])
  let mut chars = base.to_array()
  let alphabet = "0123456789:,.abx- ".to_array()
  let insert_alphabet = ":,.abx- ".to_array()
  for _ in 0..<prop_range(rng, 0, 3) {
    if chars.length() == 0 {
      break
    }
    let at = prop_below(rng, chars.length())
    let edit = prop_below(rng, 3)
    if edit == 0 {
      chars[at] = alphabet[prop_below(rng, alphabet.length())]
    } else if edit == 1 {
      let kept : Array[Char] = []
      for i in 0..<chars.length() {
        if i != at {
          kept.push(chars[i])
        }
      }
      chars = kept
    } else {
      let grown : Array[Char] = []
      for i in 0..<chars.length() {
        if i == at {
          grown.push(insert_alphabet[prop_below(rng, insert_alphabet.length())])
        }
        grown.push(chars[i])
      }
      chars = grown
    }
  }
  let out = StringBuilder()
  for c in chars {
    out.write_char(c)
  }
  out.to_string()
}

///|
test "property: corrupted timestamps parse sanely or not at all" {
  let rng = prop_rng(808080)
  for _ in 0..<500 {
    let source = prop_corrupt_timestamp(rng)
    match @moon_caption_guard.parse_timestamp(source) {
      Some(ms) => {
        assert_true(ms >= 0)
        // Anything accepted has a canonical form that parses back.
        assert_eq(
          @moon_caption_guard.parse_timestamp(
            @moon_caption_guard.format_timestamp(ms),
          ),
          Some(ms),
        )
      }
      None => ()
    }
    match @moon_caption_guard.parse_ass_timestamp(source) {
      Some(ms) => assert_true(ms >= 0)
      None => ()
    }
  }
}

///|
/// Long mixed CJK/English text with natural break points, sometimes
/// markup-wrapped or two lines already.
fn prop_long_text(rng : PropRng) -> String {
  let parts = [
    "hello", "world", "字幕", "质检", "，", "。", " ", "welcome", "课程",
    "!", "reading", "速度", "、", "subtitle", "quality", "？", "check", "；",
    "自动修复", "timeline", "：",
  ]
  let out = StringBuilder()
  for _ in 0..<prop_range(rng, 5, 60) {
    out.write_string(prop_pick(rng, parts))
  }
  let mut text = out.to_string()
  if prop_chance(rng, 20) {
    text = "<i>" + text + "</i>"
  }
  if prop_chance(rng, 25) {
    text = text + "\n" + prop_pick(rng, prop_messy_texts())
  }
  text
}

///|
test "property: wrap_lines never exceeds the limit and loses no text" {
  let rng = prop_rng(121212)
  for _ in 0..<300 {
    // Limits below 4 clamp to 4, per the documented behaviour.
    let options = {
      ..prop_random_options(rng),
      max_line_chars: prop_range(rng, 1, 50),
    }
    let effective = prop_max2(options.max_line_chars, 4)
    let cues : Array[@moon_caption_guard.Cue] = []
    for i in 0..<prop_range(rng, 0, 6) {
      cues.push({
        index: i + 1,
        start_ms: i * 5000,
        end_ms: i * 5000 + 3000,
        text: prop_long_text(rng),
      })
    }
    let outcome = @moon_caption_guard.wrap_lines(cues, options~)
    assert_eq(outcome.cues.length(), cues.length())
    let mut changed = 0
    for i in 0..<cues.length() {
      assert_eq(outcome.cues[i].index, cues[i].index)
      assert_eq(outcome.cues[i].start_ms, cues[i].start_ms)
      assert_eq(outcome.cues[i].end_ms, cues[i].end_ms)
      for line in prop_lines(outcome.cues[i].text) {
        assert_true(@moon_caption_guard.visible_char_count(line) <= effective)
      }
      // Only whitespace (and markup on wrapped lines) may disappear.
      assert_eq(
        prop_visible_nonspace(outcome.cues[i].text),
        prop_visible_nonspace(cues[i].text),
      )
      if outcome.cues[i].text != cues[i].text {
        changed += 1
      }
    }
    assert_eq(outcome.changes.length(), changed)
    // Wrapping a wrapped track changes nothing.
    let again = @moon_caption_guard.wrap_lines(outcome.cues, options~)
    assert_eq(again.cues, outcome.cues)
    assert_eq(again.changes.length(), 0)
  }
}

///|
test "property: wrap_lines leaves short lines and splits long CJK" {
  let rng = prop_rng(343434)
  let chinese = @moon_caption_guard.QcOptions::chinese_preset()
  for _ in 0..<200 {
    // Already-short lines keep their exact text, markup included.
    let short_cues : Array[@moon_caption_guard.Cue] = []
    for i in 0..<prop_range(rng, 0, 5) {
      short_cues.push({
        index: i + 1,
        start_ms: i * 3000,
        end_ms: i * 3000 + 2000,
        text: prop_pick(rng, [
          "短句", "<i>styled</i>", "hello world", "你好，世界",
        ]),
      })
    }
    let untouched = @moon_caption_guard.wrap_lines(short_cues, options=chinese)
    assert_eq(untouched.cues, short_cues)
    assert_eq(untouched.changes.length(), 0)
    // A long unbroken CJK run splits into lines within the Chinese
    // preset's 18 chars, enough of them to hold the whole text.
    let length = prop_range(rng, 19, 90)
    let builder = StringBuilder()
    for _ in 0..<length {
      builder.write_string(
        prop_pick(rng, ["字", "幕", "质", "检", "课", "程", "，", "。"]),
      )
    }
    let text = builder.to_string()
    let wrapped = @moon_caption_guard.wrap_lines(
      [{ index: 1, start_ms: 0, end_ms: 9000, text, }],
      options=chinese,
    )
    let lines = prop_lines(wrapped.cues[0].text)
    for line in lines {
      assert_true(@moon_caption_guard.visible_char_count(line) <= 18)
    }
    assert_true(lines.length() * 18 >= length)
    assert_eq(
      prop_visible_nonspace(wrapped.cues[0].text),
      prop_visible_nonspace(text),
    )
    assert_eq(wrapped.changes.length(), 1)
  }
}

///|
/// Sorted non-overlapping cues with random text lengths: the input
/// extend_for_reading_speed is documented for (run auto_fix first).
fn prop_extend_cues(
  rng : PropRng,
  options : @moon_caption_guard.QcOptions,
) -> Array[@moon_caption_guard.Cue] {
  let cues : Array[@moon_caption_guard.Cue] = []
  let mut cursor = prop_range(rng, 0, 1000)
  for i in 0..<prop_range(rng, 0, 8) {
    let duration = prop_range(rng, 200, options.max_duration_ms)
    let builder = StringBuilder()
    for _ in 0..<prop_range(rng, 1, 90) {
      builder.write_string(prop_pick(rng, ["a", "b", "c", "字", "x", "y"]))
    }
    cues.push({
      index: i + 1,
      start_ms: cursor,
      end_ms: cursor + duration,
      text: builder.to_string(),
    })
    cursor += duration + options.min_gap_ms + prop_range(rng, 0, 3000)
  }
  cues
}

///|
/// The exact end extend_for_reading_speed should choose for cue `i`,
/// recomputed from the documented rule, plus its change-log size.
fn prop_expected_extend(
  cues : Array[@moon_caption_guard.Cue],
  options : @moon_caption_guard.QcOptions,
  i : Int32,
) -> (Int32, Int32) {
  let cue = cues[i]
  let duration = cue.end_ms - cue.start_ms
  let chars = @moon_caption_guard.visible_char_count(cue.text)
  let cps = prop_max2(options.max_chars_per_second, 1)
  let needed = (chars * 1000 + cps - 1) / cps
  if duration <= 0 || needed <= duration {
    return (cue.end_ms, 0)
  }
  let mut limit = cue.start_ms + options.max_duration_ms
  if i + 1 < cues.length() {
    limit = prop_min2(limit, cues[i + 1].start_ms - options.min_gap_ms)
  }
  let target = cue.start_ms + needed
  let end = prop_min2(target, limit)
  let mut changes = 0
  if end > cue.end_ms {
    changes += 1
  }
  if end < target {
    changes += 1
  }
  (end, changes)
}

///|
test "property: extend_for_reading_speed never drifts the timeline" {
  let rng = prop_rng(565656)
  let presets = prop_presets()
  for case_no in 0..<300 {
    let options = presets[case_no % presets.length()]
    let cues = prop_extend_cues(rng, options)
    let outcome = @moon_caption_guard.extend_for_reading_speed(cues, options~)
    assert_eq(outcome.cues.length(), cues.length())
    for i in 0..<cues.length() {
      let before = cues[i]
      let after = outcome.cues[i]
      // Starts, text and index never move; ends only grow, bounded by
      // the next cue's gap and the maximum duration.
      assert_eq(after.index, before.index)
      assert_eq(after.start_ms, before.start_ms)
      assert_eq(after.text, before.text)
      assert_true(after.end_ms >= before.end_ms)
      assert_true(after.end_ms - after.start_ms <= options.max_duration_ms)
      if i + 1 < cues.length() {
        assert_true(cues[i + 1].start_ms - after.end_ms >= options.min_gap_ms)
      }
      // If the cue is still too fast afterwards, it must have been
      // extended all the way to its limit (nothing was left unused).
      let chars = @moon_caption_guard.visible_char_count(after.text)
      let duration = after.end_ms - after.start_ms
      if chars * 1000 > options.max_chars_per_second * duration {
        let (expected_end, _) = prop_expected_extend(cues, options, i)
        assert_eq(after.end_ms, expected_end)
      }
    }
    // Extending an extended track moves nothing further.
    let again = @moon_caption_guard.extend_for_reading_speed(
      outcome.cues,
      options~,
    )
    assert_eq(again.cues, outcome.cues)
  }
}

///|
test "property: extend_for_reading_speed exact target and shortfall log" {
  let rng = prop_rng(787878)
  for _ in 0..<300 {
    let options = {
      ..prop_random_options(rng),
      max_duration_ms: prop_range(rng, 3000, 10000),
      max_chars_per_second: prop_range(rng, 5, 25),
      min_gap_ms: prop_range(rng, 0, 200),
    }
    let cues = prop_extend_cues(rng, options)
    let outcome = @moon_caption_guard.extend_for_reading_speed(cues, options~)
    let mut expected_changes = 0
    for i in 0..<cues.length() {
      let (expected_end, changes) = prop_expected_extend(cues, options, i)
      assert_eq(outcome.cues[i].end_ms, expected_end)
      assert_eq(outcome.cues[i].start_ms, cues[i].start_ms)
      expected_changes += changes
      // When there was room, reading speed now fits the limit.
      let chars = @moon_caption_guard.visible_char_count(cues[i].text)
      let needed = (chars * 1000 + options.max_chars_per_second - 1) /
        options.max_chars_per_second
      if expected_end - cues[i].start_ms >= needed {
        assert_true(
          chars * 1000 <=
          options.max_chars_per_second * (expected_end - cues[i].start_ms),
        )
      }
    }
    assert_eq(outcome.changes.length(), expected_changes)
  }
}

///|
/// Independent oracle for validate: (cue_index, code, is_error) triples
/// in documented emission order, recomputed from the rules in README.md.
fn prop_expected_diagnostics(
  cues : Array[@moon_caption_guard.Cue],
  options : @moon_caption_guard.QcOptions,
) -> Array[(Int32, String, Bool)] {
  let expected : Array[(Int32, String, Bool)] = []
  let timing = prop_timing_diagnostics(cues, options)
  let mut max_start = 0
  let mut seen_any = false
  for i in 0..<cues.length() {
    let cue = cues[i]
    let duration = cue.end_ms - cue.start_ms
    if cue.start_ms < 0 {
      expected.push((cue.index, "negative_start", true))
    }
    if duration <= 0 {
      expected.push((cue.index, "non_positive_duration", true))
    } else {
      if duration < options.min_duration_ms {
        expected.push((cue.index, "duration_too_short", false))
      }
      if duration > options.max_duration_ms {
        expected.push((cue.index, "duration_too_long", false))
      }
      let chars = @moon_caption_guard.visible_char_count(cue.text)
      if chars * 1000 > options.max_chars_per_second * duration {
        expected.push((cue.index, "reading_speed_too_fast", false))
      }
    }
    if @moon_caption_guard.visible_char_count(cue.text) == 0 {
      expected.push((cue.index, "empty_text", true))
    }
    let lines : Array[String] = []
    for line in prop_lines(cue.text) {
      if @moon_caption_guard.visible_char_count(line) > 0 {
        lines.push(line)
      }
    }
    if lines.length() > options.max_lines {
      expected.push((cue.index, "too_many_lines", false))
    }
    for line in lines {
      if @moon_caption_guard.visible_char_count(line) > options.max_line_chars {
        expected.push((cue.index, "line_too_long", false))
      }
    }
    // Timing diagnostics attached to this cue by the start-order sweep
    // below, in sweep order, then the input-order inversion check.
    for d in timing[i] {
      expected.push(d)
    }
    if seen_any && cue.start_ms < max_start {
      expected.push((cue.index, "out_of_order", true))
    }
    if !seen_any || cue.start_ms > max_start {
      max_start = cue.start_ms
    }
    seen_any = true
  }
  expected
}

///|
/// Oracle for the overlap/gap sweep: positions sorted by (start, input
/// position) with a plain insertion sort, tracking the latest end.
fn prop_timing_diagnostics(
  cues : Array[@moon_caption_guard.Cue],
  options : @moon_caption_guard.QcOptions,
) -> Array[Array[(Int32, String, Bool)]] {
  let per_cue : Array[Array[(Int32, String, Bool)]] = []
  for _ in 0..<cues.length() {
    per_cue.push([])
  }
  let order : Array[Int32] = []
  for i in 0..<cues.length() {
    let mut pos = order.length()
    while pos > 0 &&
          (
            cues[order[pos - 1]].start_ms > cues[i].start_ms ||
            (
              cues[order[pos - 1]].start_ms == cues[i].start_ms &&
              order[pos - 1] > i
            )
          ) {
      pos -= 1
    }
    order.insert(pos, i)
  }
  let mut max_end = 0
  let mut max_pos = -1
  for pos in order {
    let cue = cues[pos]
    if max_pos >= 0 {
      if cue.start_ms < max_end {
        let overlap_end = if cue.end_ms < max_end {
          cue.end_ms
        } else {
          max_end
        }
        if overlap_end - cue.start_ms > 0 {
          per_cue[max_pos].push((cues[max_pos].index, "overlap", true))
        }
      } else if cue.start_ms - max_end < options.min_gap_ms {
        per_cue[max_pos].push((cues[max_pos].index, "gap_too_small", false))
      }
    }
    if max_pos < 0 || cue.end_ms > max_end {
      max_end = cue.end_ms
      max_pos = pos
    }
  }
  per_cue
}

///|
test "property: validate diagnostics match the documented-rule oracle" {
  let rng = prop_rng(909090)
  for _ in 0..<400 {
    let options = prop_random_options(rng)
    let cues = prop_messy_cues(rng, 10)
    let diagnostics = @moon_caption_guard.validate(cues, options~)
    assert_true(prop_diagnostic_vocabulary_ok(diagnostics))
    assert_eq(
      diagnostics.map(d => (d.cue_index, d.code, d.severity is Error)),
      prop_expected_diagnostics(cues, options),
    )
  }
}

///|
test "property: tightening any threshold never removes its diagnostic" {
  let rng = prop_rng(111213)
  for _ in 0..<200 {
    let options = prop_random_options(rng)
    let cues = prop_messy_cues(rng, 10)
    let base = @moon_caption_guard.validate(cues, options~)
    let tighter_min = {
      ..options,
      min_duration_ms: options.min_duration_ms + 500,
    }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_min),
        "duration_too_short",
      ) >=
      prop_count_code(base, "duration_too_short"),
    )
    let tighter_max = {
      ..options,
      max_duration_ms: options.max_duration_ms / 2,
    }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_max),
        "duration_too_long",
      ) >=
      prop_count_code(base, "duration_too_long"),
    )
    let tighter_gap = { ..options, min_gap_ms: options.min_gap_ms + 200, }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_gap),
        "gap_too_small",
      ) >=
      prop_count_code(base, "gap_too_small"),
    )
    let tighter_cps = {
      ..options,
      max_chars_per_second: prop_max2(options.max_chars_per_second / 2, 1),
    }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_cps),
        "reading_speed_too_fast",
      ) >=
      prop_count_code(base, "reading_speed_too_fast"),
    )
    let tighter_line = {
      ..options,
      max_line_chars: prop_max2(options.max_line_chars / 2, 1),
    }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_line),
        "line_too_long",
      ) >=
      prop_count_code(base, "line_too_long"),
    )
    let tighter_lines = {
      ..options,
      max_lines: prop_max2(options.max_lines - 1, 1),
    }
    assert_true(
      prop_count_code(
        @moon_caption_guard.validate(cues, options=tighter_lines),
        "too_many_lines",
      ) >=
      prop_count_code(base, "too_many_lines"),
    )
    // Error codes that depend only on the track itself are untouched
    // by threshold changes.
    for
      code in ["non_positive_duration", "empty_text", "overlap", "out_of_order"] {
      assert_eq(
        prop_count_code(
          @moon_caption_guard.validate(cues, options=tighter_gap),
          code,
        ),
        prop_count_code(base, code),
      )
    }
  }
}

///|
test "property: tracks clean by construction validate empty" {
  let rng = prop_rng(141516)
  let presets = prop_presets()
  for case_no in 0..<250 {
    let options = presets[case_no % presets.length()]
    // Duration, gap, line length and reading speed all inside the
    // preset's limits by construction.
    let cues : Array[@moon_caption_guard.Cue] = []
    let mut cursor = prop_range(rng, 0, 1000)
    for i in 0..<prop_range(rng, 0, 8) {
      let duration = prop_range(
        rng,
        options.min_duration_ms,
        options.max_duration_ms,
      )
      let max_chars = prop_min2(
        options.max_line_chars,
        options.max_chars_per_second * duration / 1000,
      )
      let length = prop_range(rng, 1, prop_max2(max_chars, 1))
      let builder = StringBuilder()
      for _ in 0..<length {
        builder.write_string(prop_pick(rng, ["a", "字", "b", "幕", "c"]))
      }
      cues.push({
        index: i + 1,
        start_ms: cursor,
        end_ms: cursor + duration,
        text: builder.to_string(),
      })
      cursor += duration + options.min_gap_ms + prop_range(rng, 0, 2000)
    }
    assert_eq(@moon_caption_guard.validate(cues, options~).length(), 0)
    let outcome = @moon_caption_guard.auto_fix_with_report(cues, options~)
    assert_eq(outcome.cues, cues)
    assert_eq(outcome.changes.length(), 0)
  }
}

///|
test "property: visible text is idempotent and markup-transparent" {
  let rng = prop_rng(171819)
  let fragments = [
    "hello", " ", "<i>", "</i>", "{\\b1}", "{\\b0}", "字", "\t", "world", "，",
    "3 < 5", "{curly}", "abc", "<font color=\"red\">", "</font>", "{\\pos(1,2)}",
    "\n",
  ]
  for _ in 0..<400 {
    let builder = StringBuilder()
    for _ in 0..<prop_range(rng, 0, 20) {
      builder.write_string(prop_pick(rng, fragments))
    }
    let text = builder.to_string()
    let visible = @moon_caption_guard.visible_text(text)
    assert_eq(@moon_caption_guard.visible_text(visible), visible)
    assert_true(visible.length() <= text.length())
    // Count is exactly the non-whitespace characters of the visible
    // text, and never more than the raw non-whitespace count.
    let mut visible_nonspace = 0
    for c in visible.to_array() {
      if !prop_is_space_char(c) {
        visible_nonspace += 1
      }
    }
    assert_eq(@moon_caption_guard.visible_char_count(text), visible_nonspace)
    let mut raw_nonspace = 0
    for c in text.to_array() {
      if !prop_is_space_char(c) {
        raw_nonspace += 1
      }
    }
    assert_true(visible_nonspace <= raw_nonspace)
    // Wrapping plain text in markup changes neither visible text nor
    // its count.
    let plain = prop_pick(rng, prop_safe_texts())
    assert_eq(@moon_caption_guard.visible_text("<i>" + plain + "</i>"), plain)
    assert_eq(@moon_caption_guard.visible_text("{\\pos(1,2)}" + plain), plain)
    assert_eq(
      @moon_caption_guard.visible_char_count("<b>" + plain + "</b>"),
      @moon_caption_guard.visible_char_count(plain),
    )
  }
}

///|
test "property: strip_markup and remove_empty_cues compose cleanly" {
  let rng = prop_rng(202122)
  for _ in 0..<300 {
    let cues = prop_messy_cues(rng, 9)
    let stripped = @moon_caption_guard.strip_markup(cues)
    assert_eq(stripped.cues.length(), cues.length())
    let mut strip_changed = 0
    for i in 0..<cues.length() {
      assert_eq(stripped.cues[i].index, cues[i].index)
      assert_eq(stripped.cues[i].start_ms, cues[i].start_ms)
      assert_eq(stripped.cues[i].end_ms, cues[i].end_ms)
      assert_eq(
        @moon_caption_guard.visible_char_count(stripped.cues[i].text),
        @moon_caption_guard.visible_char_count(cues[i].text),
      )
      assert_eq(
        prop_visible_nonspace(stripped.cues[i].text),
        prop_visible_nonspace(cues[i].text),
      )
      for line in prop_lines(stripped.cues[i].text) {
        if stripped.cues[i].text.length() > 0 {
          assert_true(line.length() > 0)
        }
      }
      if stripped.cues[i].text != cues[i].text {
        strip_changed += 1
      }
    }
    assert_eq(stripped.changes.length(), strip_changed)
    let stripped_again = @moon_caption_guard.strip_markup(stripped.cues)
    assert_eq(stripped_again.cues, stripped.cues)
    assert_eq(stripped_again.changes.length(), 0)
    // Removal keeps exactly the visible cues, in order, renumbered.
    let removed = @moon_caption_guard.remove_empty_cues(cues)
    let mut kept_at = 0
    for cue in cues {
      if @moon_caption_guard.visible_char_count(cue.text) > 0 {
        assert_eq(removed.cues[kept_at].index, kept_at + 1)
        assert_eq(removed.cues[kept_at].start_ms, cue.start_ms)
        assert_eq(removed.cues[kept_at].end_ms, cue.end_ms)
        assert_eq(removed.cues[kept_at].text, cue.text)
        kept_at += 1
      }
    }
    assert_eq(removed.cues.length(), kept_at)
    assert_eq(removed.changes.length(), cues.length() - kept_at)
    let removed_again = @moon_caption_guard.remove_empty_cues(removed.cues)
    assert_eq(removed_again.cues, removed.cues)
    assert_eq(removed_again.changes.length(), 0)
    assert_true(
      !prop_codes(@moon_caption_guard.validate(removed.cues)).contains(
        "empty_text",
      ),
    )
    // Strip-then-remove and remove-then-strip agree.
    assert_eq(
      @moon_caption_guard.remove_empty_cues(stripped.cues).cues,
      @moon_caption_guard.strip_markup(removed.cues).cues,
    )
  }
}

///|
test "property: stats match an independent recomputation" {
  let rng = prop_rng(232425)
  for _ in 0..<300 {
    let cues = prop_messy_cues(rng, 10)
    let stats = @moon_caption_guard.stats(cues)
    let mut first_start = 0
    let mut last_end = 0
    let mut on_screen = 0
    let mut chars_total = 0
    let mut timed_chars = 0
    let mut max_cps_x10 = 0
    for i in 0..<cues.length() {
      let cue = cues[i]
      if i == 0 || cue.start_ms < first_start {
        first_start = cue.start_ms
      }
      if i == 0 || cue.end_ms > last_end {
        last_end = cue.end_ms
      }
      let duration = cue.end_ms - cue.start_ms
      let chars = @moon_caption_guard.visible_char_count(cue.text)
      chars_total += chars
      if duration > 0 {
        on_screen += duration
        timed_chars += chars
        max_cps_x10 = prop_max2(max_cps_x10, chars * 10000 / duration)
      }
    }
    assert_eq(stats.cue_count, cues.length())
    assert_eq(stats.first_start_ms, first_start)
    assert_eq(stats.last_end_ms, last_end)
    assert_eq(stats.total_on_screen_ms, on_screen)
    assert_eq(stats.total_visible_chars, chars_total)
    assert_eq(
      stats.avg_cps_x10,
      if on_screen > 0 {
        timed_chars * 10000 / on_screen
      } else {
        0
      },
    )
    assert_eq(stats.max_cps_x10, max_cps_x10)
    assert_true(
      @moon_caption_guard.stats_report(stats).contains("cues: \{cues.length()}"),
    )
    // With all durations positive, the average rate cannot beat the
    // fastest cue, and a pure shift moves only first/last.
    let positive = @moon_caption_guard.shift(
      prop_clean_cues(rng, 200, 0, 9000, false, true),
      1000,
    )
    let positive_stats = @moon_caption_guard.stats(positive)
    assert_true(positive_stats.avg_cps_x10 <= positive_stats.max_cps_x10)
    let delta = prop_range(rng, 0, 20000)
    let shifted_stats = @moon_caption_guard.stats(
      @moon_caption_guard.shift(positive, delta),
    )
    assert_eq(shifted_stats.cue_count, positive_stats.cue_count)
    assert_eq(
      shifted_stats.total_on_screen_ms,
      positive_stats.total_on_screen_ms,
    )
    assert_eq(
      shifted_stats.total_visible_chars,
      positive_stats.total_visible_chars,
    )
    assert_eq(shifted_stats.avg_cps_x10, positive_stats.avg_cps_x10)
    assert_eq(shifted_stats.max_cps_x10, positive_stats.max_cps_x10)
    if positive.length() > 0 {
      assert_eq(
        shifted_stats.first_start_ms,
        positive_stats.first_start_ms + delta,
      )
      assert_eq(shifted_stats.last_end_ms, positive_stats.last_end_ms + delta)
    }
  }
}

///|
test "property: align_check matches the greedy-matching oracle" {
  let rng = prop_rng(262728)
  for _ in 0..<300 {
    let primary = prop_messy_cues(rng, 8)
    let secondary = prop_messy_cues(rng, 8)
    let outcome = @moon_caption_guard.align_check(primary, secondary)
    // Greedy in cue order, each secondary cue used at most once.
    let used : Array[Bool] = []
    for _ in secondary {
      used.push(false)
    }
    let missing : Array[Int32] = []
    let mut matched = 0
    for cue in primary {
      let mut found = -1
      for j in 0..<secondary.length() {
        let other = secondary[j]
        if !used[j] &&
          other.start_ms < cue.end_ms &&
          cue.start_ms < other.end_ms {
          found = j
          break
        }
      }
      if found >= 0 {
        used[found] = true
        matched += 1
      } else {
        missing.push(cue.index)
      }
    }
    let extra : Array[Int32] = []
    for j in 0..<secondary.length() {
      if !used[j] {
        extra.push(secondary[j].index)
      }
    }
    assert_eq(outcome.matched, matched)
    assert_eq(outcome.missing_in_secondary, missing)
    assert_eq(outcome.extra_in_secondary, extra)
    // Accounting: every cue on both sides is matched or reported.
    assert_eq(matched + missing.length(), primary.length())
    assert_eq(matched + extra.length(), secondary.length())
    assert_true(
      @moon_caption_guard.alignment_report(outcome).contains(
        "matched cues: \{matched}",
      ),
    )
  }
}

///|
test "property: align_check self, empty and far-away tracks" {
  let rng = prop_rng(293031)
  for _ in 0..<200 {
    let cues = prop_clean_cues(rng, 500, 0, 5000, false, true)
    let self = @moon_caption_guard.align_check(cues, cues)
    assert_eq(self.matched, cues.length())
    assert_eq(self.missing_in_secondary.length(), 0)
    assert_eq(self.extra_in_secondary.length(), 0)
    let empty : Array[@moon_caption_guard.Cue] = []
    let no_secondary = @moon_caption_guard.align_check(cues, empty)
    assert_eq(no_secondary.matched, 0)
    assert_eq(no_secondary.missing_in_secondary.length(), cues.length())
    assert_eq(no_secondary.extra_in_secondary.length(), 0)
    let no_primary = @moon_caption_guard.align_check(empty, cues)
    assert_eq(no_primary.matched, 0)
    assert_eq(no_primary.missing_in_secondary.length(), 0)
    assert_eq(no_primary.extra_in_secondary.length(), cues.length())
    // A track shifted far into the future matches nothing.
    let far = @moon_caption_guard.align_check(
      cues,
      @moon_caption_guard.shift(cues, 10000000),
    )
    assert_eq(far.matched, 0)
    assert_eq(far.missing_in_secondary.length(), cues.length())
    assert_eq(far.extra_in_secondary.length(), cues.length())
    // A small shift within every cue's duration still matches all,
    // when cues are long enough and spaced apart.
    let spaced = prop_clean_cues(rng, 2000, 1000, 4000, false, false)
    let nudged = @moon_caption_guard.align_check(
      spaced,
      @moon_caption_guard.shift(spaced, 500),
    )
    assert_eq(nudged.matched, spaced.length())
  }
}

///|
test "property: presets are sane, ordered and looked up by name" {
  let rng = prop_rng(323334)
  for preset in prop_presets() {
    assert_true(preset.min_duration_ms > 0)
    assert_true(preset.max_duration_ms >= preset.min_duration_ms)
    assert_true(preset.min_gap_ms >= 0)
    assert_true(preset.max_chars_per_second > 0)
    assert_true(preset.max_line_chars >= 4)
    assert_true(preset.max_lines >= 1)
  }
  let default = @moon_caption_guard.QcOptions::default()
  assert_true(
    @moon_caption_guard.QcOptions::chinese_preset().max_chars_per_second <
    default.max_chars_per_second,
  )
  assert_true(
    @moon_caption_guard.QcOptions::chinese_preset().max_line_chars <
    default.max_line_chars,
  )
  assert_true(
    @moon_caption_guard.QcOptions::short_video_preset().max_duration_ms <
    default.max_duration_ms,
  )
  assert_true(
    @moon_caption_guard.QcOptions::course_preset().max_line_chars >
    default.max_line_chars,
  )
  assert_true(
    @moon_caption_guard.QcOptions::film_preset().min_duration_ms >=
    default.min_duration_ms,
  )
  let named = [
    ("default", @moon_caption_guard.QcOptions::default()),
    ("zh", @moon_caption_guard.QcOptions::chinese_preset()),
    ("chinese", @moon_caption_guard.QcOptions::chinese_preset()),
    ("short", @moon_caption_guard.QcOptions::short_video_preset()),
    ("short-video", @moon_caption_guard.QcOptions::short_video_preset()),
    ("course", @moon_caption_guard.QcOptions::course_preset()),
    ("film", @moon_caption_guard.QcOptions::film_preset()),
  ]
  for (name, preset) in named {
    assert_eq(@moon_caption_guard.QcOptions::preset(name), Some(preset))
  }
  for _ in 0..<200 {
    let unknown = "preset-\{prop_range(rng, 0, 1000000)}-\{prop_pick(rng, ["x", "yy", "zzz"])}"
    assert_eq(@moon_caption_guard.QcOptions::preset(unknown), None)
  }
}

///|
test "property: JSON, SARIF and Markdown reports agree with diagnostics" {
  let rng = prop_rng(353637)
  for _ in 0..<250 {
    let cues = prop_messy_cues(rng, 9)
    let outcome : @moon_caption_guard.ParseOutcome = {
      cues,
      issues: ["first issue", "bad \"quote\" and \\ slash", "two\nlines"],
    }
    let diagnostics = @moon_caption_guard.validate(cues)
    let mut errors = 0
    let mut warnings = 0
    let distinct : Array[String] = []
    for d in diagnostics {
      if d.severity is Error {
        errors += 1
      } else {
        warnings += 1
      }
      if !distinct.contains(d.code) {
        distinct.push(d.code)
      }
    }
    // JSON: one object per diagnostic, issues escaped, no raw newline.
    let json = @moon_caption_guard.diagnostics_json(outcome, diagnostics)
    assert_true(json.has_prefix("{\"cues\":\{cues.length()},\"issues\":["))
    assert_eq(prop_count_occurrences(json, "\"code\":\""), diagnostics.length())
    assert_true(json.contains("bad \\\"quote\\\" and \\\\ slash"))
    assert_true(json.contains("two\\nlines"))
    assert_true(!json.contains("\n"))
    for code in distinct {
      assert_true(json.contains("\"code\":\"" + code + "\""))
    }
    // SARIF: one result per issue + diagnostic, one rule per distinct
    // code (plus parse_issue), levels matching severities.
    let sarif = @moon_caption_guard.diagnostics_sarif(
      outcome,
      diagnostics,
      uri="subs \"quoted\".srt",
    )
    assert_eq(
      prop_count_occurrences(sarif, "\"ruleId\":\""),
      outcome.issues.length() + diagnostics.length(),
    )
    assert_eq(
      prop_count_occurrences(sarif, "\"level\":\"error\""),
      outcome.issues.length() + errors,
    )
    assert_eq(prop_count_occurrences(sarif, "\"level\":\"warning\""), warnings)
    assert_eq(prop_count_occurrences(sarif, "\"id\":\""), distinct.length() + 1)
    assert_true(sarif.contains("subs \\\"quoted\\\".srt"))
    assert_true(!sarif.contains("\n"))
    // Markdown: headline counts and every code present.
    let report = @moon_caption_guard.markdown_report(outcome, diagnostics)
    assert_true(report.contains("- cues parsed: \{cues.length()}"))
    assert_true(report.contains("- parse issues: \{outcome.issues.length()}"))
    assert_true(report.contains("- errors: \{errors}"))
    assert_true(report.contains("- warnings: \{warnings}"))
    for code in distinct {
      assert_true(report.contains(code))
    }
  }
  // Clean input: empty arrays in JSON, no SARIF results, all-pass note.
  let clean : @moon_caption_guard.ParseOutcome = {
    cues: prop_clean_cues(prop_rng(1), 1000, 100, 3000, false, false),
    issues: [],
  }
  assert_eq(
    @moon_caption_guard.diagnostics_json(clean, []),
    "{\"cues\":\{clean.cues.length()},\"issues\":[],\"diagnostics\":[]}",
  )
  assert_true(
    @moon_caption_guard.diagnostics_sarif(clean, []).contains("\"results\":[]"),
  )
  assert_true(
    @moon_caption_guard.markdown_report(clean, []).contains("All cues passed"),
  )
}

///|
test "property: full repair pipeline leaves no errors behind" {
  let rng = prop_rng(383940)
  let presets = prop_presets()
  for case_no in 0..<300 {
    let options = presets[case_no % presets.length()]
    let messy = prop_messy_cues(rng, 10)
    // The documented pipeline order: fix timing, strip markup, drop
    // empty cues, wrap long lines, extend fast cues into their gaps.
    let fixed = @moon_caption_guard.auto_fix(messy, options~)
    let stripped = @moon_caption_guard.strip_markup(fixed).cues
    let cleaned = @moon_caption_guard.remove_empty_cues(stripped).cues
    let wrapped = @moon_caption_guard.wrap_lines(cleaned, options~).cues
    let extended = @moon_caption_guard.extend_for_reading_speed(
        wrapped,
        options~,
      ).cues
    assert_eq(extended.length(), cleaned.length())
    for i in 0..<extended.length() {
      let cue = extended[i]
      // Extend must not drift starts established by the earlier steps.
      assert_eq(cue.start_ms, wrapped[i].start_ms)
      assert_true(cue.start_ms >= 0)
      assert_true(cue.end_ms - cue.start_ms >= options.min_duration_ms)
      assert_true(@moon_caption_guard.visible_char_count(cue.text) > 0)
      for line in prop_lines(cue.text) {
        assert_true(
          @moon_caption_guard.visible_char_count(line) <= options.max_line_chars,
        )
      }
      assert_eq(
        prop_visible_nonspace(cue.text),
        prop_visible_nonspace(cleaned[i].text),
      )
      if i + 1 < extended.length() {
        assert_true(extended[i + 1].start_ms - cue.end_ms >= options.min_gap_ms)
      }
    }
    // Only warnings the pipeline honestly cannot fix may remain:
    // over-long durations, still-too-fast cues, wrap-induced line count.
    let diagnostics = @moon_caption_guard.validate(extended, options~)
    for d in diagnostics {
      assert_true(d.severity is Warning)
      assert_true(
        d.code == "duration_too_long" ||
        d.code == "reading_speed_too_fast" ||
        d.code == "too_many_lines",
      )
    }
  }
}

///|
test "property: structured SRT and VTT documents parse exactly" {
  let rng = prop_rng(414243)
  for case_no in 0..<200 {
    let cues = prop_clean_cues(rng, 800, 80, 7000, false, false)
    let document = StringBuilder()
    let vtt = case_no % 2 == 1
    if vtt {
      document.write_string("WEBVTT - generated\n\n")
      if prop_chance(rng, 50) {
        document.write_string("NOTE generated by a property test\n")
        document.write_string("second note line\n\n")
      }
      if prop_chance(rng, 30) {
        document.write_string("STYLE\n::cue { color: white }\n\n")
      }
    }
    for cue in cues {
      // Identifiers are optional and arbitrary in both formats.
      let identifier = prop_below(rng, 3)
      if identifier == 0 {
        document.write_string("\{cue.index}\n")
      } else if identifier == 1 {
        document.write_string("cue-\{cue.index}-id\n")
      }
      document.write_string(
        @moon_caption_guard.format_timestamp(cue.start_ms, vtt~) +
        " --> " +
        @moon_caption_guard.format_timestamp(cue.end_ms, vtt~),
      )
      if vtt && prop_chance(rng, 50) {
        document.write_string(" align:center position:50%")
      }
      document.write_string("\n" + cue.text + "\n\n")
    }
    let parsed = @moon_caption_guard.parse_subtitles(document.to_string())
    assert_eq(parsed.issues.length(), 0)
    assert_eq(parsed.cues, cues)
    assert_eq(
      @moon_caption_guard.detect_format(document.to_string()),
      if vtt {
        "vtt"
      } else {
        "srt"
      },
    )
  }
}

///|
test "property: ASS custom Format orders, comments and bad lines" {
  let rng = prop_rng(444546)
  let orders : Array[Array[String]] = [
    ["Layer", "Start", "End", "Style", "Text"],
    ["Start", "End", "Text", "Style"],
    ["Text", "Start", "End"],
    ["Style", "Text", "End", "Start", "Layer"],
    ["End", "Text", "Start"],
  ]
  for case_no in 0..<200 {
    let order = orders[case_no % orders.length()]
    let cues = prop_clean_cues(rng, 800, 80, 7000, true, false)
    // Single-line texts with commas: the hard case for field splitting.
    let expected : Array[@moon_caption_guard.Cue] = []
    let document = StringBuilder()
    document.write_string("[Script Info]\nTitle: Generated\n\n[Events]\n")
    let format_prefix = if prop_chance(rng, 30) {
      "format: "
    } else {
      "Format: "
    }
    document.write_string(format_prefix)
    for i in 0..<order.length() {
      if i > 0 {
        document.write_string(", ")
      }
      document.write_string(order[i])
    }
    document.write_string("\n")
    let mut malformed = 0
    for cue in cues {
      let text = prop_pick(rng, [
        "Wait, what, really?", "Hello, world", "你好，世界", "one, two, three",
        "plain",
      ])
      expected.push({
        index: cue.index,
        start_ms: cue.start_ms,
        end_ms: cue.end_ms,
        text,
      })
      if prop_chance(rng, 30) {
        document.write_string(
          "Comment: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,ignored\n",
        )
      }
      let dialogue_prefix = if prop_chance(rng, 20) {
        "dialogue: "
      } else {
        "Dialogue: "
      }
      document.write_string(dialogue_prefix)
      for i in 0..<order.length() {
        if i > 0 {
          document.write_string(",")
        }
        let field = order[i]
        if field == "Layer" {
          document.write_string("0")
        } else if field == "Start" {
          document.write_string(
            @moon_caption_guard.format_ass_timestamp(cue.start_ms),
          )
        } else if field == "End" {
          document.write_string(
            @moon_caption_guard.format_ass_timestamp(cue.end_ms),
          )
        } else if field == "Style" {
          document.write_string("Default")
        } else {
          document.write_string(text)
        }
      }
      document.write_string("\n")
      if prop_chance(rng, 25) {
        document.write_string("Dialogue: broken\n")
        malformed += 1
      }
    }
    let parsed = @moon_caption_guard.parse_subtitles(document.to_string())
    assert_eq(@moon_caption_guard.detect_format(document.to_string()), "ass")
    assert_eq(parsed.cues, expected)
    assert_eq(parsed.issues.length(), malformed)
  }
}

///|
test "property: detect_format agrees with the parser on every shape" {
  let rng = prop_rng(474849)
  for _ in 0..<300 {
    // Plain prose: no timing line, no headers, nothing to parse.
    let builder = StringBuilder()
    for _ in 0..<prop_range(rng, 1, 20) {
      builder.write_string(
        prop_pick(rng, ["hello ", "world ", "字幕 ", "plain text\n", "more "]),
      )
    }
    let prose = builder.to_string()
    assert_eq(@moon_caption_guard.detect_format(prose), "unknown")
    assert_eq(@moon_caption_guard.parse_subtitles(prose).cues.length(), 0)
    // Rendered documents are detected as their own format.
    let cues = prop_clean_cues(rng, 800, 80, 7000, true, false)
    assert_eq(
      @moon_caption_guard.detect_format(@moon_caption_guard.to_srt(cues)),
      "srt",
    )
    assert_eq(
      @moon_caption_guard.detect_format(@moon_caption_guard.to_vtt(cues)),
      "vtt",
    )
    assert_eq(
      @moon_caption_guard.detect_format(@moon_caption_guard.to_ass(cues)),
      "ass",
    )
    // [Script Info] plus Dialogue lines, without [Events], is still ASS
    // for both the detector and the parser.
    let fragment = "[Script Info]\nTitle: x\n\n" +
      "Dialogue: 0,0:00:01.00,0:00:03.00,Default,,0,0,0,,Hello, there\n"
    assert_eq(@moon_caption_guard.detect_format(fragment), "ass")
    assert_eq(
      @moon_caption_guard.parse_subtitles(fragment),
      @moon_caption_guard.parse_ass(fragment),
    )
    // A leading blank line before WEBVTT is still WebVTT.
    assert_eq(
      @moon_caption_guard.detect_format(
        "\nWEBVTT\n\n00:00:01.000 --> 00:00:03.000\nHello\n",
      ),
      "vtt",
    )
  }
}
