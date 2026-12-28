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
//   stats, Markdown/JSON/SARIF reports, plain (flat, lossy) format
//   conversions, a `preserved` object ({format, text}) with the
//   same-format fidelity re-render from document.mbt
//   (`to_ass_document` / `to_vtt_document` / `to_srt_detailed`, so
//   styles/settings/STYLE/REGION/NOTE/numbering survive; empty text
//   when the format is unknown), the repaired cue list with its
//   change log and re-validation, and a `spec` object with the
//   structured spec layer (ASS styles/events/override tags, WebVTT
//   identifiers/settings/voices/inline timestamps, SRT
//   numbering/coordinates) from spec.mbt. The repair pipeline order
//   is scale, shift, auto_fix, strip, remove-empty, extend, wrap.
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
/// Same-format fidelity re-render (document.mbt): the input parsed
/// through the spec layer and written back with its document
/// structure intact — ASS styles/events/comments, WebVTT
/// header/identifiers/settings/STYLE/REGION/NOTE, SRT source
/// numbering/coordinates. Normalized output, not byte-identical;
/// no repair is applied. Unknown formats yield empty text.
fn preserved_json(text : String) -> String {
  let format = @lib.detect_format(text)
  let rendered = match format {
    "ass" => @lib.to_ass_document(@lib.parse_ass_document(text))
    "vtt" => @lib.to_vtt_document(@lib.parse_vtt_document(text))
    "srt" => @lib.to_srt_detailed(@lib.parse_srt_detailed(text))
    _ => ""
  }
  "{\"format\":\{q(format)},\"text\":\{q(rendered)}}"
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
fn bool_json(value : Bool) -> String {
  if value {
    "true"
  } else {
    "false"
  }
}

///|
fn opt_int_json(value : Int32?) -> String {
  match value {
    Some(v) => v.to_string()
    None => "null"
  }
}

///|
fn join_parts(parts : Array[String]) -> String {
  let out = StringBuilder()
  for i in 0..<parts.length() {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string(parts[i])
  }
  out.to_string()
}

///|
fn ass_spec_json(text : String) -> String {
  let doc = @lib.parse_ass_document(text)
  let styles : Array[String] = []
  for style in doc.styles {
    styles.push(
      "{\"name\":\{q(style.name)},\"fontName\":\{q(style.font_name)}," +
      "\"fontSizeX100\":\{style.font_size_x100}," +
      "\"primaryColour\":\{q(style.primary_colour)}," +
      "\"secondaryColour\":\{q(style.secondary_colour)}," +
      "\"outlineColour\":\{q(style.outline_colour)}," +
      "\"backColour\":\{q(style.back_colour)}," +
      "\"bold\":\{bool_json(style.bold)},\"italic\":\{bool_json(style.italic)}," +
      "\"underline\":\{bool_json(style.underline)}," +
      "\"strikeOut\":\{bool_json(style.strike_out)}," +
      "\"scaleX\":\{style.scale_x_x100},\"scaleY\":\{style.scale_y_x100}," +
      "\"borderStyle\":\{style.border_style}," +
      "\"outlineX100\":\{style.outline_x100}," +
      "\"shadowX100\":\{style.shadow_x100}," +
      "\"alignment\":\{style.alignment},\"marginL\":\{style.margin_l}," +
      "\"marginR\":\{style.margin_r},\"marginV\":\{style.margin_v}," +
      "\"line\":\{q(@lib.format_ass_style(style))}}",
    )
  }
  let events : Array[String] = []
  for event in doc.events {
    let raws : Array[String] = []
    for tag in event.overrides {
      raws.push(tag.raw)
    }
    events.push(
      "{\"index\":\{event.index},\"layer\":\{event.layer}," +
      "\"startLabel\":\{q(@lib.format_timestamp(event.start_ms))}," +
      "\"endLabel\":\{q(@lib.format_timestamp(event.end_ms))}," +
      "\"style\":\{q(event.style)},\"name\":\{q(event.name)}," +
      "\"effect\":\{q(event.effect)},\"comment\":\{bool_json(event.is_comment)}," +
      "\"marginL\":\{event.margin_l},\"marginR\":\{event.margin_r}," +
      "\"marginV\":\{event.margin_v}," +
      "\"overrides\":\{str_array(raws)},\"text\":\{q(event.text)}," +
      "\"rawText\":\{q(event.raw_text)}}",
    )
  }
  "{\"kind\":\"ass\",\"title\":\{q(doc.title)}," +
  "\"playResX\":\{doc.play_res_x},\"playResY\":\{doc.play_res_y}," +
  "\"scriptInfo\":\{str_array(doc.script_info)}," +
  "\"otherEvents\":\{str_array(doc.other_events)}," +
  "\"styles\":[\{join_parts(styles)}],\"events\":[\{join_parts(events)}]," +
  "\"issues\":\{str_array(doc.issues)}}"
}

///|
fn vtt_spec_json(text : String) -> String {
  let doc = @lib.parse_vtt_document(text)
  let cues : Array[String] = []
  for cue in doc.cues {
    let s = cue.settings
    let voices : Array[String] = []
    for voice in cue.voices {
      voices.push(
        "{\"voice\":\{q(voice.voice)},\"classes\":\{str_array(voice.classes)}," +
        "\"text\":\{q(voice.text)}}",
      )
    }
    let labels : Array[String] = []
    for ts in cue.timestamps {
      labels.push(@lib.format_timestamp(ts, vtt=true))
    }
    cues.push(
      "{\"index\":\{cue.index},\"identifier\":\{q(cue.identifier)}," +
      "\"startLabel\":\{q(@lib.format_timestamp(cue.start_ms, vtt=true))}," +
      "\"endLabel\":\{q(@lib.format_timestamp(cue.end_ms, vtt=true))}," +
      "\"settings\":\{q(@lib.format_vtt_cue_settings(s))}," +
      "\"settingsFields\":{\"vertical\":\{q(s.vertical)}," +
      "\"linePercentX100\":\{opt_int_json(s.line_percent_x100)}," +
      "\"lineNumber\":\{opt_int_json(s.line_number)}," +
      "\"lineAlign\":\{q(s.line_align)}," +
      "\"positionPercentX100\":\{opt_int_json(s.position_percent_x100)}," +
      "\"positionAlign\":\{q(s.position_align)}," +
      "\"sizePercentX100\":\{opt_int_json(s.size_percent_x100)}," +
      "\"align\":\{q(s.align)},\"region\":\{q(s.region)}}," +
      "\"voices\":[\{join_parts(voices)}]," +
      "\"timestampsMs\":\{int_array(cue.timestamps)}," +
      "\"timestampLabels\":\{str_array(labels)},\"text\":\{q(cue.text)}}",
    )
  }
  let regions : Array[String] = []
  for region in doc.regions {
    regions.push(
      "{\"id\":\{q(region.id)}," +
      "\"widthPercentX100\":\{opt_int_json(region.width_percent_x100)}," +
      "\"lines\":\{opt_int_json(region.lines)},\"scroll\":\{q(region.scroll)}," +
      "\"raw\":\{q(region.raw)}}",
    )
  }
  "{\"kind\":\"vtt\",\"header\":\{q(doc.header)}," +
  "\"metadata\":\{str_array(doc.metadata)}," +
  "\"styles\":\{str_array(doc.styles)},\"regions\":[\{join_parts(regions)}]," +
  "\"notes\":\{str_array(doc.notes)}," +
  "\"cues\":[\{join_parts(cues)}],\"issues\":\{str_array(doc.issues)}}"
}

///|
fn srt_spec_json(text : String) -> String {
  let outcome = @lib.parse_srt_detailed(text)
  let cues : Array[String] = []
  for cue in outcome.cues {
    let coords = match cue.coordinates {
      Some(c) => @lib.format_srt_coordinates(c)
      None => ""
    }
    cues.push(
      "{\"index\":\{cue.index},\"sourceIndex\":\{cue.source_index}," +
      "\"startLabel\":\{q(@lib.format_timestamp(cue.start_ms))}," +
      "\"endLabel\":\{q(@lib.format_timestamp(cue.end_ms))}," +
      "\"coordinates\":\{q(coords)},\"text\":\{q(cue.text)}}",
    )
  }
  "{\"kind\":\"srt\",\"cues\":[\{join_parts(cues)}]," +
  "\"issues\":\{str_array(outcome.issues)}}"
}

///|
/// Structured spec details for the page's 规范详情 tab, dispatched on
/// the same format detection the parser uses.
fn spec_json(text : String) -> String {
  match @lib.detect_format(text) {
    "ass" => ass_spec_json(text)
    "vtt" => vtt_spec_json(text)
    "srt" => srt_spec_json(text)
    _ => "{\"kind\":\"unknown\",\"issues\":[]}"
  }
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
  // Repair pipeline, in the documented fixed order: scale, shift,
  // auto_fix, strip markup, drop empty cues, extend fast cues, wrap
  // long lines. (Scale before shift, so the shift is applied in the
  // target frame rate's timeline, not scaled along with the cues.)
  let changes : Array[String] = []
  let mut input_cues = outcome.cues
  if scale_num > 0 && scale_den > 0 && scale_num != scale_den {
    input_cues = @lib.scale_timing(input_cues, scale_num, scale_den)
    changes.push("scaled all timestamps by \{scale_num}/\{scale_den}")
  }
  if shift_ms != 0 {
    input_cues = @lib.shift(input_cues, shift_ms)
    changes.push("shifted all timestamps by \{shift_ms}ms")
  }
  let fixed = @lib.auto_fix_with_report(input_cues, options~)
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
  out.write_string("\"preserved\":\{preserved_json(text)},")
  out.write_string("\"spec\":\{spec_json(text)},")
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
