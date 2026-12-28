// MoonCaptionGuard web bridge.
//
// This package is the only MoonBit code the web demo adds. It compiles
// with `moon build web/bridge --target js --release` and registers
// `globalThis.MoonCaptionGuard = { analyze, align, presets }`, where every
// function is a plain JS function taking/returning strings (MoonBit
// `String` is a JS string on the js target). All parsing, QC, repair and
// rendering is done by the library itself (@lib); the page's JavaScript
// only renders the JSON this bridge returns. No subtitle logic is
// reimplemented in JS.
//
// analyze(text, thresholdsCsv, shiftMs, scaleNum, scaleDen, flagsCsv)
//   thresholdsCsv: "" for QcOptions::default(), or
//     "min_duration_ms,max_duration_ms,min_gap_ms,max_cps,max_line_chars,max_lines"
//   flagsCsv: comma list drawn from "wrap,extend,strip,empty"
//   returns a JSON string: format, parse issues, cues, diagnostics,
//   stats, Markdown/JSON/SARIF reports, plain format conversions, and
//   the repaired cue list with its change log and re-validation.
// align(primaryText, secondaryText) returns alignment JSON.
// presets() returns every QcOptions preset's thresholds as JSON, so the
// page never hard-codes numbers that could drift from the library.

///|
extern "js" fn register(
  analyze : (String, String, Int32, Int32, Int32, String) -> String,
  align : (String, String) -> String,
  presets : () -> String,
) =
  #| (analyze, align, presets) => {
  #|   globalThis.MoonCaptionGuard = {
  #|     analyze, align, presets,
  #|     engine: "MoonBit library compiled to JS (moon build --target js)",
  #|   };
  #| }

///|
fn main {
  register(analyze, align, presets_json)
}

///|
fn hex_digit(n : Int32) -> Char {
  if n < 10 {
    ('0'.to_int() + n).unsafe_to_char()
  } else {
    ('a'.to_int() + n - 10).unsafe_to_char()
  }
}

///|
/// JSON-escape a string (without the surrounding quotes).
fn esc(s : String) -> String {
  let out = StringBuilder()
  for ch in s {
    match ch {
      '"' => out.write_string("\\\"")
      '\\' => out.write_string("\\\\")
      '\n' => out.write_string("\\n")
      '\r' => out.write_string("\\r")
      '\t' => out.write_string("\\t")
      _ =>
        if ch.to_int() < 0x20 {
          out.write_string("\\u00")
          out.write_char(hex_digit(ch.to_int() / 16))
          out.write_char(hex_digit(ch.to_int() % 16))
        } else {
          out.write_char(ch)
        }
    }
  }
  out.to_string()
}

///|
fn q(s : String) -> String {
  "\"\{esc(s)}\""
}

///|
fn str_array(items : Array[String]) -> String {
  let out = StringBuilder()
  out.write_char('[')
  for i in 0..<items.length() {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string(q(items[i]))
  }
  out.write_char(']')
  out.to_string()
}

///|
fn int_array(items : Array[Int32]) -> String {
  let out = StringBuilder()
  out.write_char('[')
  for i in 0..<items.length() {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string(items[i].to_string())
  }
  out.write_char(']')
  out.to_string()
}

///|
fn cues_json(cues : Array[@lib.Cue]) -> String {
  let out = StringBuilder()
  out.write_char('[')
  for i in 0..<cues.length() {
    let cue = cues[i]
    if i > 0 {
      out.write_char(',')
    }
    let duration = cue.end_ms - cue.start_ms
    let visible = @lib.visible_char_count(cue.text)
    let cps_x10 = if duration > 0 { visible * 10000 / duration } else { 0 }
    out.write_string(
      "{\"index\":\{cue.index},\"start\":\{cue.start_ms},\"end\":\{cue.end_ms}," +
      "\"startLabel\":\{q(@lib.format_timestamp(cue.start_ms))}," +
      "\"endLabel\":\{q(@lib.format_timestamp(cue.end_ms))}," +
      "\"duration\":\{duration},\"visible\":\{visible},\"cpsX10\":\{cps_x10}," +
      "\"text\":\{q(cue.text)},\"visibleText\":\{q(@lib.visible_text(cue.text))}}",
    )
  }
  out.write_char(']')
  out.to_string()
}

///|
fn diags_json(diags : Array[@lib.Diagnostic]) -> String {
  let out = StringBuilder()
  out.write_char('[')
  for i in 0..<diags.length() {
    let d = diags[i]
    if i > 0 {
      out.write_char(',')
    }
    let severity = match d.severity {
      Error => "error"
      Warning => "warning"
    }
    out.write_string(
      "{\"cue\":\{d.cue_index},\"severity\":\{q(severity)}," +
      "\"code\":\{q(d.code)},\"message\":\{q(d.message)}}",
    )
  }
  out.write_char(']')
  out.to_string()
}

///|
fn count_severity(diags : Array[@lib.Diagnostic], want_error : Bool) -> Int32 {
  let mut n = 0
  for d in diags {
    let is_error = match d.severity {
      Error => true
      Warning => false
    }
    if is_error == want_error {
      n += 1
    }
  }
  n
}

///|
fn stats_json(s : @lib.SubtitleStats) -> String {
  "{\"cueCount\":\{s.cue_count},\"firstStart\":\{s.first_start_ms}," +
  "\"lastEnd\":\{s.last_end_ms},\"onScreenMs\":\{s.total_on_screen_ms}," +
  "\"visibleChars\":\{s.total_visible_chars},\"avgCpsX10\":\{s.avg_cps_x10}," +
  "\"maxCpsX10\":\{s.max_cps_x10}}"
}

///|
fn thresholds_json(o : @lib.QcOptions) -> String {
  "{\"minDurationMs\":\{o.min_duration_ms},\"maxDurationMs\":\{o.max_duration_ms}," +
  "\"minGapMs\":\{o.min_gap_ms},\"maxCps\":\{o.max_chars_per_second}," +
  "\"maxLineChars\":\{o.max_line_chars},\"maxLines\":\{o.max_lines}}"
}

///|
fn renders_json(cues : Array[@lib.Cue]) -> String {
  "{\"srt\":\{q(@lib.to_srt(cues))},\"vtt\":\{q(@lib.to_vtt(cues))}," +
  "\"ass\":\{q(@lib.to_ass(cues))}}"
}

///|
fn parse_int(raw : String) -> Int32? {
  let chars = raw.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = 1
  if chars[0] == '-' {
    sign = -1
    i = 1
  } else if chars[0] == '+' {
    i = 1
  }
  if i >= chars.length() {
    return None
  }
  let mut value = 0
  while i < chars.length() {
    if !chars[i].is_ascii_digit() {
      return None
    }
    value = value * 10 + (chars[i].to_int() - '0'.to_int())
    i += 1
  }
  Some(sign * value)
}

///|
fn options_from_csv(csv : String) -> @lib.QcOptions {
  let parts = csv.split(",").to_array()
  if parts.length() != 6 {
    return @lib.QcOptions::default()
  }
  let values : Array[Int32] = []
  for part in parts {
    match parse_int(part.to_owned()) {
      Some(v) => values.push(v)
      None => return @lib.QcOptions::default()
    }
  }
  {
    min_duration_ms: values[0],
    max_duration_ms: values[1],
    min_gap_ms: values[2],
    max_chars_per_second: values[3],
    max_line_chars: values[4],
    max_lines: values[5],
  }
}

///|
fn has_flag(flags_csv : String, name : String) -> Bool {
  for part in flags_csv.split(",") {
    if part.to_owned() == name {
      return true
    }
  }
  false
}

///|
fn presets_json() -> String {
  let names = ["default", "zh", "short", "course", "film"]
  let out = StringBuilder()
  out.write_char('{')
  for i in 0..<names.length() {
    if i > 0 {
      out.write_char(',')
    }
    let opts = @lib.QcOptions::preset(names[i]).unwrap_or(
      @lib.QcOptions::default(),
    )
    out.write_string("\{q(names[i])}:\{thresholds_json(opts)}")
  }
  out.write_char('}')
  out.to_string()
}

///|
fn analyze(
  text : String,
  thresholds_csv : String,
  shift_ms : Int32,
  scale_num : Int32,
  scale_den : Int32,
  flags_csv : String,
) -> String {
  let options = options_from_csv(thresholds_csv)
  let outcome = @lib.parse_subtitles(text)
  let diags = @lib.validate(outcome.cues, options~)
  // Repair pipeline, mirroring the CLI's documented order:
  // auto_fix, then strip markup, drop empty cues, extend fast cues,
  // wrap long lines. Shift/scale are applied last, to the result.
  let changes : Array[String] = []
  let fixed = @lib.auto_fix_with_report(outcome.cues, options~)
  let mut cues = fixed.cues
  for change in fixed.changes {
    changes.push(change)
  }
  if has_flag(flags_csv, "strip") {
    let step = @lib.strip_markup(cues)
    cues = step.cues
    for change in step.changes {
      changes.push(change)
    }
  }
  if has_flag(flags_csv, "empty") {
    let step = @lib.remove_empty_cues(cues)
    cues = step.cues
    for change in step.changes {
      changes.push(change)
    }
  }
  if has_flag(flags_csv, "extend") {
    let step = @lib.extend_for_reading_speed(cues, options~)
    cues = step.cues
    for change in step.changes {
      changes.push(change)
    }
  }
  if has_flag(flags_csv, "wrap") {
    let step = @lib.wrap_lines(cues, options~)
    cues = step.cues
    for change in step.changes {
      changes.push(change)
    }
  }
  if scale_num > 0 && scale_den > 0 && scale_num != scale_den {
    cues = @lib.scale_timing(cues, scale_num, scale_den)
    changes.push("scaled all timestamps by \{scale_num}/\{scale_den}")
  }
  if shift_ms != 0 {
    cues = @lib.shift(cues, shift_ms)
    changes.push("shifted all timestamps by \{shift_ms}ms")
  }
  let fixed_diags = @lib.validate(cues, options~)
  let out = StringBuilder()
  out.write_string("{")
  out.write_string("\"format\":\{q(@lib.detect_format(text))},")
  out.write_string("\"issues\":\{str_array(outcome.issues)},")
  out.write_string("\"cues\":\{cues_json(outcome.cues)},")
  out.write_string("\"diagnostics\":\{diags_json(diags)},")
  out.write_string("\"errorCount\":\{count_severity(diags, true)},")
  out.write_string("\"warningCount\":\{count_severity(diags, false)},")
  out.write_string("\"stats\":\{stats_json(@lib.stats(outcome.cues))},")
  out.write_string("\"thresholds\":\{thresholds_json(options)},")
  out.write_string("\"markdown\":\{q(@lib.markdown_report(outcome, diags))},")
  out.write_string(
    "\"diagnosticsJson\":\{q(@lib.diagnostics_json(outcome, diags))},",
  )
  let sarif = @lib.diagnostics_sarif(outcome, diags, uri="subtitles")
  out.write_string("\"sarif\":\{q(sarif)},")
  out.write_string("\"converted\":\{renders_json(outcome.cues)},")
  out.write_string("\"fixed\":{")
  out.write_string("\"cues\":\{cues_json(cues)},")
  out.write_string("\"diagnostics\":\{diags_json(fixed_diags)},")
  out.write_string("\"errorCount\":\{count_severity(fixed_diags, true)},")
  out.write_string("\"warningCount\":\{count_severity(fixed_diags, false)},")
  out.write_string("\"changes\":\{str_array(changes)},")
  out.write_string("\"stats\":\{stats_json(@lib.stats(cues))},")
  out.write_string("\"renders\":\{renders_json(cues)}")
  out.write_string("}}")
  out.to_string()
}

///|
fn align(primary_text : String, secondary_text : String) -> String {
  let primary = @lib.parse_subtitles(primary_text)
  let secondary = @lib.parse_subtitles(secondary_text)
  let result = @lib.align_check(primary.cues, secondary.cues)
  "{" +
  "\"matched\":\{result.matched}," +
  "\"missing\":\{int_array(result.missing_in_secondary)}," +
  "\"extra\":\{int_array(result.extra_in_secondary)}," +
  "\"primaryCount\":\{primary.cues.length()}," +
  "\"secondaryCount\":\{secondary.cues.length()}," +
  "\"primaryFormat\":\{q(@lib.detect_format(primary_text))}," +
  "\"secondaryFormat\":\{q(@lib.detect_format(secondary_text))}," +
  "\"report\":\{q(@lib.alignment_report(result))}}"
}
