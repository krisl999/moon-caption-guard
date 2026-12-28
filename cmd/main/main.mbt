///|
/// MoonCaptionGuard CLI: check, fix, convert and inspect SRT / WebVTT /
/// ASS subtitle files.
///
/// Examples:
///   moon run cmd/main --target native -- examples/messy.srt
///   moon run cmd/main --target native -- --preset zh --strict subs.srt
///   moon run cmd/main --target native -- --fix -o fixed.srt subs.srt
///   moon run cmd/main --target native -- --format ass -o subs.ass subs.srt
///   cat subs.vtt | moon run cmd/main --target native -- --json -
///   moon run cmd/main --target native -- --inspect examples/styled.ass
///   moon run cmd/main --target native -- --inspect --json examples/settings.vtt
/// With no input file it runs a small built-in demo instead.
///
/// `--inspect` exposes the structured spec layer the plain cue model
/// flattens away: ASS style table, per-event fields and override tags;
/// WebVTT cue identifiers, settings, voice spans and inline timestamps;
/// SRT source numbering and positioning coordinates. `--styles` and
/// `--settings` print just the ASS style table / WebVTT cue settings.
/// Add `--json` to any of them for machine-readable output. Like
/// `--info`, these modes take precedence over check/fix and ignore
/// `--shift` (they show the file as written); they exit 1 when the
/// detailed parser reports issues, else 0.
///
/// Exit codes: 0 = ok, 1 = quality check failed (errors, parse issues,
/// or warnings under `--strict`; alignment gaps under `--compare`),
/// 2 = usage or file I/O error. That makes `--json` / `--sarif` output
/// plus the exit code directly usable as a CI gate.

///|
async fn eprintln(msg : String) -> Unit {
  @stdio.stderr.write(@utf8.encode("\{msg}\n")) catch {
    _ => ()
  }
}

///|
async fn write_stdout(text : String) -> Unit {
  @stdio.stdout.write(@utf8.encode(text)) catch {
    err => {
      eprintln("error: failed to write stdout: \{Repr(err)}")
      @env.exit(2)
    }
  }
}

///|
fn flag(matches : @argparse.Matches, key : String) -> Bool {
  matches.flags.get(key).unwrap_or(false)
}

///|
fn option(matches : @argparse.Matches, key : String) -> String? {
  match matches.values.get(key) {
    Some(values) => values.get(0)
    None => None
  }
}

///|
fn parse_cli_int(raw : String) -> Int32? {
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
  let mut value = (0).to_int64()
  while i < chars.length() {
    if !chars[i].is_ascii_digit() {
      return None
    }
    value = value * 10 + (chars[i].to_int() - '0'.to_int()).to_int64()
    if value > (2147483647).to_int64() + 1 {
      return None // out of Int32 range: usage error, never wrap
    }
    i += 1
  }
  let signed = sign.to_int64() * value
  if signed > (2147483647).to_int64() || signed < -(2147483647).to_int64() - 1 {
    None
  } else {
    Some(signed.to_int())
  }
}

///|
async fn int_option(matches : @argparse.Matches, key : String) -> Int32? {
  match option(matches, key) {
    None => None
    Some(raw) =>
      match parse_cli_int(raw) {
        Some(value) => Some(value)
        None => {
          eprintln("error: --\{key} expects an integer, got '\{raw}'")
          @env.exit(2)
        }
      }
  }
}

///|
async fn read_input(path : String) -> String {
  if path == "-" {
    let bytes = @stdio.stdin.read_all() catch {
      err => {
        eprintln("error: failed to read stdin: \{Repr(err)}")
        @env.exit(2)
      }
    }
    @utf8.decode(bytes) catch {
      _ => {
        eprintln("error: stdin is not valid UTF-8 text")
        @env.exit(2)
      }
    }
  } else {
    @fs.read_text(path) catch {
      err => {
        eprintln("error: failed to read '\{path}': \{Repr(err)}")
        @env.exit(2)
      }
    }
  }
}

///|
async fn write_output(path : String?, text : String) -> Unit {
  match path {
    None | Some("-") => write_stdout(text)
    Some(out_path) =>
      @fs.write_text(out_path, text) catch {
        err => {
          eprintln("error: failed to write '\{out_path}': \{Repr(err)}")
          @env.exit(2)
        }
      }
  }
}

///|
fn render(cues : Array[@lib.Cue], format : String) -> String {
  match format {
    "vtt" => @lib.to_vtt(cues)
    "ass" => @lib.to_ass(cues)
    _ => @lib.to_srt(cues)
  }
}

///|
fn format_from_path(path : String) -> String {
  let lower = path.to_lower()
  if lower.has_suffix(".vtt") {
    "vtt"
  } else if lower.has_suffix(".ass") || lower.has_suffix(".ssa") {
    "ass"
  } else {
    "srt"
  }
}

///|
/// Hundredths as a compact decimal: 4850 -> "48.5", 4800 -> "48".
fn fmt_x100(value : Int32) -> String {
  let sign = if value < 0 { "-" } else { "" }
  let abs = if value < 0 { -value } else { value }
  let whole = abs / 100
  let frac = abs % 100
  if frac == 0 {
    sign + whole.to_string()
  } else if frac % 10 == 0 {
    sign + whole.to_string() + "." + (frac / 10).to_string()
  } else if frac < 10 {
    sign + whole.to_string() + ".0" + frac.to_string()
  } else {
    sign + whole.to_string() + "." + frac.to_string()
  }
}

///|
fn join_strs(items : Array[String], sep : String) -> String {
  let out = StringBuilder()
  for i in 0..<items.length() {
    if i > 0 {
      out.write_string(sep)
    }
    out.write_string(items[i])
  }
  out.to_string()
}

///|
fn json_escape(s : String) -> String {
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
          let hex = "0123456789abcdef".to_array()
          out.write_string("\\u00")
          out.write_char(hex[ch.to_int() / 16])
          out.write_char(hex[ch.to_int() % 16])
        } else {
          out.write_char(ch)
        }
    }
  }
  out.to_string()
}

///|
fn json_q(s : String) -> String {
  "\"\{json_escape(s)}\""
}

///|
fn json_str_array(items : Array[String]) -> String {
  let parts : Array[String] = []
  for item in items {
    parts.push(json_q(item))
  }
  "[" + join_strs(parts, ",") + "]"
}

///|
fn json_int_array(items : Array[Int32]) -> String {
  let parts : Array[String] = []
  for item in items {
    parts.push(item.to_string())
  }
  "[" + join_strs(parts, ",") + "]"
}

///|
fn json_opt_int(value : Int32?) -> String {
  match value {
    Some(v) => v.to_string()
    None => "null"
  }
}

///|
fn json_bool(value : Bool) -> String {
  if value {
    "true"
  } else {
    "false"
  }
}

///|
/// One-line human summary of an ASS style row.
fn style_line(style : @lib.AssStyle) -> String {
  let flags : Array[String] = []
  if style.bold {
    flags.push("bold")
  }
  if style.italic {
    flags.push("italic")
  }
  if style.underline {
    flags.push("underline")
  }
  if style.strike_out {
    flags.push("strikeout")
  }
  let mut line = "\{style.name}: \{style.font_name} " +
    "\{fmt_x100(style.font_size_x100)}pt, primary \{style.primary_colour}, " +
    "secondary \{style.secondary_colour}, outline \{style.outline_colour}, " +
    "back \{style.back_colour}, alignment \{style.alignment}, " +
    "margins L\{style.margin_l} R\{style.margin_r} V\{style.margin_v}, " +
    "border style \{style.border_style}, " +
    "outline width \{fmt_x100(style.outline_x100)}, " +
    "shadow \{fmt_x100(style.shadow_x100)}"
  if style.scale_x != 100 || style.scale_y != 100 {
    line += ", scale \{style.scale_x}%/\{style.scale_y}%"
  }
  if style.spacing_x100 != 0 {
    line += ", spacing \{fmt_x100(style.spacing_x100)}"
  }
  if style.angle_x100 != 0 {
    line += ", angle \{fmt_x100(style.angle_x100)}"
  }
  if style.encoding != 1 {
    line += ", encoding \{style.encoding}"
  }
  if flags.length() > 0 {
    line += " [" + join_strs(flags, ", ") + "]"
  }
  line
}

///|
fn style_json(style : @lib.AssStyle) -> String {
  "{\"name\":\{json_q(style.name)},\"fontName\":\{json_q(style.font_name)}," +
  "\"fontSizeX100\":\{style.font_size_x100}," +
  "\"primaryColour\":\{json_q(style.primary_colour)}," +
  "\"secondaryColour\":\{json_q(style.secondary_colour)}," +
  "\"outlineColour\":\{json_q(style.outline_colour)}," +
  "\"backColour\":\{json_q(style.back_colour)}," +
  "\"bold\":\{json_bool(style.bold)},\"italic\":\{json_bool(style.italic)}," +
  "\"underline\":\{json_bool(style.underline)}," +
  "\"strikeOut\":\{json_bool(style.strike_out)}," +
  "\"scaleX\":\{style.scale_x},\"scaleY\":\{style.scale_y}," +
  "\"spacingX100\":\{style.spacing_x100},\"angleX100\":\{style.angle_x100}," +
  "\"borderStyle\":\{style.border_style}," +
  "\"outlineX100\":\{style.outline_x100},\"shadowX100\":\{style.shadow_x100}," +
  "\"alignment\":\{style.alignment},\"marginL\":\{style.margin_l}," +
  "\"marginR\":\{style.margin_r},\"marginV\":\{style.margin_v}," +
  "\"encoding\":\{style.encoding}," +
  "\"line\":\{json_q(@lib.format_ass_style(style))}}"
}

///|
fn styles_json(styles : Array[@lib.AssStyle]) -> String {
  let parts : Array[String] = []
  for style in styles {
    parts.push(style_json(style))
  }
  "[" + join_strs(parts, ",") + "]"
}

///|
fn override_raws(event : @lib.AssEvent) -> Array[String] {
  let raws : Array[String] = []
  for tag in event.overrides {
    raws.push(tag.raw)
  }
  raws
}

///|
fn inspect_ass_text(doc : @lib.AssDocument, styles_only : Bool) -> String {
  let out = StringBuilder()
  out.write_string("format: ass\n")
  if doc.title.length() > 0 {
    out.write_string("title: \{doc.title}\n")
  }
  if doc.play_res_x > 0 || doc.play_res_y > 0 {
    out.write_string("play resolution: \{doc.play_res_x}x\{doc.play_res_y}\n")
  }
  out.write_string("styles: \{doc.styles.length()}\n")
  for style in doc.styles {
    out.write_string("- " + style_line(style) + "\n")
  }
  if styles_only {
    return out.to_string()
  }
  let mut comments = 0
  for event in doc.events {
    if event.is_comment {
      comments += 1
    }
  }
  out.write_string("script info lines: \{doc.script_info.length()}\n")
  out.write_string(
    "events: \{doc.events.length()} (\{comments} comments, \{doc.other_events.length()} other)\n",
  )
  for event in doc.events {
    let mut line = "#\{event.index} [layer \{event.layer}] " +
      "\{@lib.format_timestamp(event.start_ms)} --> " +
      "\{@lib.format_timestamp(event.end_ms)} style=\{event.style}"
    if event.name.length() > 0 {
      line += " name=\{event.name}"
    }
    if event.effect.length() > 0 {
      line += " effect=\{event.effect}"
    }
    if event.margin_l != 0 || event.margin_r != 0 || event.margin_v != 0 {
      line += " margins L\{event.margin_l} R\{event.margin_r} V\{event.margin_v}"
    }
    if event.is_comment {
      line += " (comment)"
    }
    let raws = override_raws(event)
    if raws.length() > 0 {
      line += " overrides: " + join_strs(raws, " ")
    }
    out.write_string(line + "\n  " + event.text + "\n")
  }
  out.to_string()
}

///|
fn inspect_ass_json(doc : @lib.AssDocument, styles_only : Bool) -> String {
  let mut json = "{\"format\":\"ass\",\"title\":\{json_q(doc.title)}," +
    "\"playResX\":\{doc.play_res_x},\"playResY\":\{doc.play_res_y}," +
    "\"scriptInfo\":\{json_str_array(doc.script_info)},\"styles\":\{styles_json(doc.styles)}"
  if !styles_only {
    let events : Array[String] = []
    for event in doc.events {
      events.push(
        "{\"index\":\{event.index},\"layer\":\{event.layer}," +
        "\"startMs\":\{event.start_ms},\"endMs\":\{event.end_ms}," +
        "\"startLabel\":\{json_q(@lib.format_timestamp(event.start_ms))}," +
        "\"endLabel\":\{json_q(@lib.format_timestamp(event.end_ms))}," +
        "\"style\":\{json_q(event.style)},\"name\":\{json_q(event.name)}," +
        "\"marginL\":\{event.margin_l},\"marginR\":\{event.margin_r}," +
        "\"marginV\":\{event.margin_v},\"effect\":\{json_q(event.effect)}," +
        "\"comment\":\{json_bool(event.is_comment)}," +
        "\"overrides\":\{json_str_array(override_raws(event))}," +
        "\"text\":\{json_q(event.text)}," +
        "\"rawText\":\{json_q(event.raw_text)}}",
      )
    }
    json += ",\"events\":[" +
      join_strs(events, ",") +
      "],\"otherEvents\":\{json_str_array(doc.other_events)}"
  }
  json + ",\"issues\":\{json_str_array(doc.issues)}}\n"
}

///|
fn settings_json(settings : @lib.VttCueSettings) -> String {
  "{\"formatted\":\{json_q(@lib.format_vtt_cue_settings(settings))}," +
  "\"vertical\":\{json_q(settings.vertical)}," +
  "\"linePercentX100\":\{json_opt_int(settings.line_percent_x100)}," +
  "\"lineNumber\":\{json_opt_int(settings.line_number)}," +
  "\"lineAlign\":\{json_q(settings.line_align)}," +
  "\"positionPercentX100\":\{json_opt_int(settings.position_percent_x100)}," +
  "\"positionAlign\":\{json_q(settings.position_align)}," +
  "\"sizePercentX100\":\{json_opt_int(settings.size_percent_x100)}," +
  "\"align\":\{json_q(settings.align)}," +
  "\"region\":\{json_q(settings.region)}}"
}

///|
fn vtt_cue_head(cue : @lib.VttCue) -> String {
  let mut head = "#\{cue.index}"
  if cue.identifier.length() > 0 {
    head += " [\{cue.identifier}]"
  }
  head +
  " \{@lib.format_timestamp(cue.start_ms, vtt=true)} --> " +
  "\{@lib.format_timestamp(cue.end_ms, vtt=true)}"
}

///|
fn inspect_vtt_text(doc : @lib.VttDocument, settings_only : Bool) -> String {
  let out = StringBuilder()
  out.write_string("format: vtt\n")
  if !settings_only {
    if doc.header.length() > 0 {
      out.write_string("header: \{doc.header}\n")
    }
    for line in doc.metadata {
      out.write_string("metadata: \{line}\n")
    }
    out.write_string(
      "style blocks: \{doc.styles.length()}, regions: \{doc.regions.length()}, notes: \{doc.notes.length()}\n",
    )
    for region in doc.regions {
      out.write_string("region: \{region.id}\n")
    }
  }
  out.write_string("cues: \{doc.cues.length()}\n")
  for cue in doc.cues {
    let formatted = @lib.format_vtt_cue_settings(cue.settings)
    let shown = if formatted.length() > 0 { formatted } else { "(none)" }
    out.write_string("\{vtt_cue_head(cue)} settings: \{shown}\n")
    if !settings_only {
      for voice in cue.voices {
        let mut line = "  voice: \{voice.voice}"
        if voice.classes.length() > 0 {
          line += " (classes: " + join_strs(voice.classes, ", ") + ")"
        }
        out.write_string(line + "\n")
      }
      if cue.timestamps.length() > 0 {
        let labels : Array[String] = []
        for ts in cue.timestamps {
          labels.push(@lib.format_timestamp(ts, vtt=true))
        }
        out.write_string(
          "  inline timestamps: " + join_strs(labels, ", ") + "\n",
        )
      }
      out.write_string("  " + cue.text + "\n")
    }
  }
  out.to_string()
}

///|
fn inspect_vtt_json(doc : @lib.VttDocument, settings_only : Bool) -> String {
  let cues : Array[String] = []
  for cue in doc.cues {
    let mut entry = "{\"index\":\{cue.index}," +
      "\"identifier\":\{json_q(cue.identifier)}," +
      "\"startMs\":\{cue.start_ms},\"endMs\":\{cue.end_ms}," +
      "\"startLabel\":\{json_q(@lib.format_timestamp(cue.start_ms, vtt=true))}," +
      "\"endLabel\":\{json_q(@lib.format_timestamp(cue.end_ms, vtt=true))}," +
      "\"settings\":\{settings_json(cue.settings)}"
    if !settings_only {
      let voices : Array[String] = []
      for voice in cue.voices {
        voices.push(
          "{\"voice\":\{json_q(voice.voice)}," +
          "\"classes\":\{json_str_array(voice.classes)}," +
          "\"text\":\{json_q(voice.text)}}",
        )
      }
      entry += ",\"voices\":[" +
        join_strs(voices, ",") +
        "]" +
        ",\"timestampsMs\":\{json_int_array(cue.timestamps)}" +
        ",\"text\":\{json_q(cue.text)}"
    }
    cues.push(entry + "}")
  }
  let mut json = "{\"format\":\"vtt\""
  if !settings_only {
    json += ",\"header\":\{json_q(doc.header)}," +
      "\"metadata\":\{json_str_array(doc.metadata)}" +
      ",\"styles\":\{json_str_array(doc.styles)},\"notes\":\{json_str_array(doc.notes)}"
  }
  json +
  ",\"cues\":[" +
  join_strs(cues, ",") +
  "]" +
  ",\"issues\":\{json_str_array(doc.issues)}}\n"
}

///|
fn inspect_srt_text(outcome : @lib.SrtOutcome) -> String {
  let out = StringBuilder()
  let mut positioned = 0
  for cue in outcome.cues {
    if cue.coordinates is Some(_) {
      positioned += 1
    }
  }
  out.write_string("format: srt\n")
  out.write_string(
    "cues: \{outcome.cues.length()} (\{positioned} with positioning coordinates)\n",
  )
  for cue in outcome.cues {
    let mut line = "#\{cue.index}"
    if cue.source_index == 0 {
      line += " (unnumbered)"
    } else if cue.source_index != cue.index {
      line += " (source #\{cue.source_index})"
    }
    line += " \{@lib.format_timestamp(cue.start_ms)} --> " +
      "\{@lib.format_timestamp(cue.end_ms)}"
    match cue.coordinates {
      Some(coords) =>
        line += " coordinates: " + @lib.format_srt_coordinates(coords)
      None => ()
    }
    out.write_string(line + "\n  " + cue.text + "\n")
  }
  out.to_string()
}

///|
fn inspect_srt_json(outcome : @lib.SrtOutcome) -> String {
  let cues : Array[String] = []
  for cue in outcome.cues {
    let coords = match cue.coordinates {
      Some(c) =>
        "{\"x1\":\{c.x1},\"x2\":\{c.x2},\"y1\":\{c.y1},\"y2\":\{c.y2}," +
        "\"formatted\":\{json_q(@lib.format_srt_coordinates(c))}}"
      None => "null"
    }
    cues.push(
      "{\"index\":\{cue.index},\"sourceIndex\":\{cue.source_index}," +
      "\"startMs\":\{cue.start_ms},\"endMs\":\{cue.end_ms}," +
      "\"startLabel\":\{json_q(@lib.format_timestamp(cue.start_ms))}," +
      "\"endLabel\":\{json_q(@lib.format_timestamp(cue.end_ms))}," +
      "\"coordinates\":\{coords},\"text\":\{json_q(cue.text)}}",
    )
  }
  "{\"format\":\"srt\",\"cues\":[" +
  join_strs(cues, ",") +
  "]" +
  ",\"issues\":\{json_str_array(outcome.issues)}}\n"
}

///|
/// Build the `--inspect` / `--styles` / `--settings` report for
/// `source`. Returns the report text (JSON when `as_json`) and the
/// detailed parser's issues, which drive the exit code. Asking for
/// `--styles` of a non-ASS file (or `--settings` of a non-VTT file)
/// prints a note instead of failing; the exit code still follows the
/// parse issues.
fn inspect_report(
  source : String,
  mode : String,
  as_json : Bool,
  fallback_issues : Array[String],
) -> (String, Array[String]) {
  let format = @lib.detect_format(source)
  if mode == "styles" && format != "ass" {
    let note = "no ASS style table: input format is \{format} " +
      "(--styles applies to ASS/SSA files)\n"
    let report = if as_json {
      "{\"format\":\{json_q(format)},\"styles\":[]," +
      "\"note\":\{json_q("no ASS style table in \{format} input")}," +
      "\"issues\":\{json_str_array(fallback_issues)}}\n"
    } else {
      note
    }
    return (report, fallback_issues)
  }
  if mode == "settings" && format != "vtt" {
    let note = "no WebVTT cue settings: input format is \{format} " +
      "(--settings applies to WebVTT files)\n"
    let report = if as_json {
      "{\"format\":\{json_q(format)},\"cues\":[]," +
      "\"note\":\{json_q("no WebVTT cue settings in \{format} input")}," +
      "\"issues\":\{json_str_array(fallback_issues)}}\n"
    } else {
      note
    }
    return (report, fallback_issues)
  }
  match format {
    "ass" => {
      let doc = @lib.parse_ass_document(source)
      let report = if as_json {
        inspect_ass_json(doc, mode == "styles")
      } else {
        inspect_ass_text(doc, mode == "styles")
      }
      (report, doc.issues)
    }
    "vtt" => {
      let doc = @lib.parse_vtt_document(source)
      let report = if as_json {
        inspect_vtt_json(doc, mode == "settings")
      } else {
        inspect_vtt_text(doc, mode == "settings")
      }
      (report, doc.issues)
    }
    "srt" => {
      let outcome = @lib.parse_srt_detailed(source)
      let report = if as_json {
        inspect_srt_json(outcome)
      } else {
        inspect_srt_text(outcome)
      }
      (report, outcome.issues)
    }
    _ => {
      let report = if as_json {
        "{\"format\":\{json_q(format)}," +
        "\"note\":\"no structured spec details for this format\"," +
        "\"issues\":\{json_str_array(fallback_issues)}}\n"
      } else {
        "format: \{format}\n" +
        "no structured spec details for this format " +
        "(--inspect covers ASS styles/overrides, WebVTT settings/voices, " +
        "SRT coordinates)\n"
      }
      (report, fallback_issues)
    }
  }
}

///|
fn run_demo() -> Unit {
  let sample = "1\n00:00:01,000 --> 00:00:03,000\nHello world\n\n" +
    "2\n00:00:03,050 --> 00:00:03,600\nThis cue flashes by far too quickly to read\n\n" +
    "3\n00:00:03,500 --> 00:00:06,000\nAnd this one overlaps the previous cue\n"
  let outcome = @lib.parse_subtitles(sample)
  let diagnostics = @lib.validate(outcome.cues)
  println(@lib.markdown_report(outcome, diagnostics))
  let fixed = @lib.auto_fix_with_report(outcome.cues)
  println("--- auto-fix changes ---")
  for change in fixed.changes {
    println("- " + change)
  }
  println("--- repaired subtitles (WebVTT) ---")
  println(@lib.to_vtt(fixed.cues))
  println("--- repaired subtitles (ASS) ---")
  println(@lib.to_ass(fixed.cues, title="MoonCaptionGuard demo"))
  println("--- diagnostics (JSON, for CI) ---")
  println(@lib.diagnostics_json(outcome, diagnostics))
  println("--- run with --help to check your own subtitle files ---")
}

///|
async fn main {
  let cmd = @argparse.Command(
    "moon-caption-guard",
    version="1.1.0",
    about="Check, fix, convert and inspect SRT / WebVTT / ASS subtitles. Exit 0 ok, 1 quality check failed, 2 usage/IO error. No input file runs a built-in demo.",
    flags=[
      FlagArg(
        "fix",
        long="fix",
        about="Repair timing problems (sort, clamp, extend, de-overlap, renumber) and write the result",
      ),
      FlagArg(
        "info",
        long="info",
        about="Print format and statistics instead of a QC report",
      ),
      FlagArg(
        "inspect",
        long="inspect",
        about="Print structured spec details instead of a QC report: ASS styles/events/override tags, WebVTT identifiers/settings/voices/inline timestamps, SRT numbering/coordinates (add --json for JSON)",
      ),
      FlagArg(
        "styles",
        long="styles",
        about="Print only the ASS style table (add --json for JSON)",
      ),
      FlagArg(
        "settings",
        long="settings",
        about="Print only the WebVTT cue settings, one line per cue (add --json for JSON)",
      ),
      FlagArg(
        "json",
        long="json",
        about="Print diagnostics as JSON (check mode, for CI); with --inspect/--styles/--settings, print those as JSON instead",
      ),
      FlagArg(
        "sarif",
        long="sarif",
        about="Print diagnostics as SARIF 2.1.0 (check mode, for GitHub code scanning)",
      ),
      FlagArg(
        "strict",
        long="strict",
        about="Fail (exit 1) on warnings too, not only errors",
      ),
      FlagArg(
        "extend",
        long="extend",
        about="Extend too-fast cues into the following gap so reading speed fits (never moves start times)",
      ),
      FlagArg(
        "strip-markup",
        long="strip-markup",
        about="Remove <i>/<font> and ASS override markup from cue text",
      ),
      FlagArg(
        "remove-empty",
        long="remove-empty",
        about="Drop cues with no visible text and renumber",
      ),
      FlagArg(
        "wrap",
        long="wrap",
        about="Re-wrap lines longer than the line limit at punctuation",
      ),
      FlagArg(
        "quiet",
        short='q',
        long="quiet",
        about="Suppress the auto-fix change log on stderr",
      ),
      FlagArg(
        "preserve",
        long="preserve",
        about="Re-render in the input format preserving document structure (ASS styles/events/comments, WebVTT header/identifiers/settings, SRT numbering/coordinates); cannot combine with repair/transform flags",
      ),
      FlagArg(
        "demo",
        long="demo",
        about="Run the built-in demo (same as giving no input file)",
      ),
    ],
    options=[
      OptionArg(
        "output",
        short='o',
        long="output",
        about="Write fixed/converted subtitles to this path (default: stdout)",
      ),
      OptionArg(
        "format",
        long="format",
        about="Output format for --fix / conversion: srt, vtt or ass (default: from --output extension, else srt). Giving --format without --fix converts without repairing",
      ),
      OptionArg(
        "preset",
        long="preset",
        default_values=["default"],
        about="QC preset: default, zh, short, course or film",
      ),
      OptionArg(
        "shift",
        long="shift",
        allow_hyphen_values=true,
        about="Shift every cue by this many milliseconds (may be negative)",
      ),
      OptionArg(
        "scale",
        long="scale",
        about="Scale all timestamps by NUM/DEN for frame-rate conversion, e.g. --scale 23976/25000 (23.976fps timing onto 25fps video)",
      ),
      OptionArg(
        "compare",
        long="compare",
        about="Second subtitle track to alignment-check against the input (check mode)",
      ),
      OptionArg(
        "min-duration",
        long="min-duration",
        about="Override minimum cue duration in ms",
      ),
      OptionArg(
        "max-duration",
        long="max-duration",
        about="Override maximum cue duration in ms",
      ),
      OptionArg(
        "min-gap",
        long="min-gap",
        about="Override minimum gap between cues in ms",
      ),
      OptionArg(
        "max-cps",
        long="max-cps",
        about="Override maximum reading speed in visible chars/sec",
      ),
      OptionArg(
        "max-line",
        long="max-line",
        about="Override maximum visible chars per line",
      ),
      OptionArg(
        "max-lines",
        long="max-lines",
        about="Override maximum lines per cue",
      ),
    ],
    positionals=[
      PositionArg(
        "input",
        num_args=ValueRange(lower=0, upper=1),
        about="Subtitle file (.srt/.vtt/.ass), or '-' for stdin",
      ),
    ],
  )
  let matches = cmd.parse(env=@env.get_env_vars())
  let input_path = option(matches, "input")
  let preset_name = option(matches, "preset").unwrap_or("default")
  // Validate the preset even in demo mode: silently ignoring a bogus
  // --preset (or an input file next to --demo) hides usage errors.
  if @lib.QcOptions::preset(preset_name) is None {
    eprintln(
      "error: unknown preset '\{preset_name}' (use default, zh, short, course or film)",
    )
    @env.exit(2)
  }
  if flag(matches, "demo") && input_path is Some(_) {
    eprintln("error: --demo takes no input file")
    @env.exit(2)
  }
  if flag(matches, "demo") || input_path is None {
    run_demo()
    return
  }
  let path = input_path.unwrap()
  let base_options = match @lib.QcOptions::preset(preset_name) {
    Some(options) => options
    None => {
      eprintln(
        "error: unknown preset '\{preset_name}' (use default, zh, short, course or film)",
      )
      @env.exit(2)
    }
  }
  let options : @lib.QcOptions = {
    min_duration_ms: int_option(matches, "min-duration").unwrap_or(
      base_options.min_duration_ms,
    ),
    max_duration_ms: int_option(matches, "max-duration").unwrap_or(
      base_options.max_duration_ms,
    ),
    min_gap_ms: int_option(matches, "min-gap").unwrap_or(
      base_options.min_gap_ms,
    ),
    max_chars_per_second: int_option(matches, "max-cps").unwrap_or(
      base_options.max_chars_per_second,
    ),
    max_line_chars: int_option(matches, "max-line").unwrap_or(
      base_options.max_line_chars,
    ),
    max_lines: int_option(matches, "max-lines").unwrap_or(
      base_options.max_lines,
    ),
  }
  if options.min_duration_ms < 0 ||
    options.max_duration_ms < options.min_duration_ms ||
    options.min_gap_ms < 0 ||
    options.max_chars_per_second < 1 ||
    options.max_line_chars < 1 ||
    options.max_lines < 1 {
    eprintln(
      "error: invalid thresholds (durations/gap must be >= 0 with max >= min; max-cps/max-line/max-lines must be >= 1)",
    )
    @env.exit(2)
  }
  if flag(matches, "json") && flag(matches, "sarif") {
    eprintln("error: --json and --sarif cannot combine")
    @env.exit(2)
  }
  let source = read_input(path)
  let outcome = @lib.parse_subtitles(source)
  let shift_ms = int_option(matches, "shift").unwrap_or(0)
  let cues = if shift_ms != 0 {
    @lib.shift(outcome.cues, shift_ms)
  } else {
    outcome.cues
  }
  let shifted_outcome : @lib.ParseOutcome = { cues, issues: outcome.issues, }
  if flag(matches, "info") {
    write_stdout("format: \{@lib.detect_format(source)}\n")
    write_stdout(@lib.stats_report(@lib.stats(cues)))
    if outcome.issues.length() > 0 {
      println("parse issues: \{outcome.issues.length()}")
      for issue in outcome.issues {
        println("- \{issue}")
      }
      @env.exit(1)
    }
    return
  }
  if flag(matches, "inspect") ||
    flag(matches, "styles") ||
    flag(matches, "settings") {
    // Structured spec view of the file as written (--shift does not
    // apply). Precedence matches --info: this wins over check/fix.
    let mode = if flag(matches, "styles") {
      "styles"
    } else if flag(matches, "settings") {
      "settings"
    } else {
      "inspect"
    }
    let as_json = flag(matches, "json")
    let (report, issues) = inspect_report(source, mode, as_json, outcome.issues)
    write_stdout(report)
    if issues.length() > 0 {
      if !as_json {
        println("parse issues: \{issues.length()}")
        for issue in issues {
          println("- \{issue}")
        }
      }
      @env.exit(1)
    }
    return
  }
  if flag(matches, "preserve") {
    if flag(matches, "fix") ||
      flag(matches, "extend") ||
      flag(matches, "strip-markup") ||
      flag(matches, "remove-empty") ||
      flag(matches, "wrap") ||
      option(matches, "scale") is Some(_) ||
      shift_ms != 0 {
      eprintln(
        "error: --preserve cannot combine with --fix/--extend/--strip-markup/--remove-empty/--wrap/--scale/--shift",
      )
      @env.exit(2)
    }
    let input_format = @lib.detect_format(source)
    match option(matches, "format") {
      Some(name) =>
        if name != input_format {
          eprintln(
            "error: --preserve keeps the input format (\{input_format}), got --format \{name}",
          )
          @env.exit(2)
        }
      None => ()
    }
    let rendered = match input_format {
      "ass" => @lib.to_ass_document(@lib.parse_ass_document(source))
      "vtt" => @lib.to_vtt_document(@lib.parse_vtt_document(source))
      _ => @lib.to_srt_detailed(@lib.parse_srt_detailed(source))
    }
    write_output(option(matches, "output"), rendered)
    if outcome.issues.length() > 0 {
      eprintln(
        "warning: \{outcome.issues.length()} parse issue(s); unparseable blocks were dropped",
      )
      @env.exit(1)
    }
    return
  }
  if option(matches, "compare") is Some(_) &&
    (
      flag(matches, "fix") ||
      flag(matches, "extend") ||
      flag(matches, "strip-markup") ||
      flag(matches, "remove-empty") ||
      flag(matches, "wrap") ||
      option(matches, "format") is Some(_) ||
      option(matches, "scale") is Some(_)
    ) {
    eprintln("error: --compare only works in check mode")
    @env.exit(2)
  }
  let format_option = option(matches, "format")
  let scale_option = option(matches, "scale")
  if flag(matches, "fix") ||
    flag(matches, "extend") ||
    flag(matches, "strip-markup") ||
    flag(matches, "remove-empty") ||
    flag(matches, "wrap") ||
    scale_option is Some(_) ||
    format_option is Some(_) {
    let output_path = option(matches, "output")
    let format = match format_option {
      Some(name) =>
        if name == "srt" || name == "vtt" || name == "ass" {
          name
        } else {
          eprintln("error: unknown format '\{name}' (use srt, vtt or ass)")
          @env.exit(2)
        }
      None =>
        match output_path {
          Some(out_path) => format_from_path(out_path)
          None => "srt"
        }
    }
    let mut result_cues = cues
    match scale_option {
      Some(raw) => {
        let parts = raw.split("/").to_array()
        let ratio = if parts.length() == 2 {
          match
            (
              parse_cli_int(parts[0].to_owned()),
              parse_cli_int(parts[1].to_owned()),
            ) {
            (Some(num), Some(den)) if num > 0 && den > 0 => Some((num, den))
            _ => None
          }
        } else {
          None
        }
        match ratio {
          Some((num, den)) =>
            result_cues = @lib.scale_timing(result_cues, num, den)
          None => {
            eprintln(
              "error: --scale expects NUM/DEN with positive integers, got '\{raw}'",
            )
            @env.exit(2)
          }
        }
      }
      None => ()
    }
    if flag(matches, "fix") {
      let fixed = @lib.auto_fix_with_report(result_cues, options~)
      result_cues = fixed.cues
      if !flag(matches, "quiet") {
        for change in fixed.changes {
          eprintln(change)
        }
      }
    }
    // Text/timing refinements, in a fixed documented order:
    // strip markup, drop empty cues, extend fast cues, then wrap.
    let report = async fn(changes : Array[String]) {
      if !flag(matches, "quiet") {
        for change in changes {
          eprintln(change)
        }
      }
    }
    if flag(matches, "strip-markup") {
      let stripped = @lib.strip_markup(result_cues)
      result_cues = stripped.cues
      report(stripped.changes)
    }
    if flag(matches, "remove-empty") {
      let cleaned = @lib.remove_empty_cues(result_cues)
      result_cues = cleaned.cues
      report(cleaned.changes)
    }
    if flag(matches, "extend") {
      let extended = @lib.extend_for_reading_speed(result_cues, options~)
      result_cues = extended.cues
      report(extended.changes)
    }
    if flag(matches, "wrap") {
      let wrapped = @lib.wrap_lines(result_cues, options~)
      result_cues = wrapped.cues
      report(wrapped.changes)
    }
    write_output(output_path, render(result_cues, format))
    if outcome.issues.length() > 0 {
      eprintln(
        "warning: \{outcome.issues.length()} parse issue(s); unparseable blocks were dropped",
      )
      @env.exit(1)
    }
    return
  }
  // Check mode (default).
  if option(matches, "output") is Some(_) {
    eprintln(
      "error: --output needs --fix/--format/--preserve (check mode writes the report to stdout)",
    )
    @env.exit(2)
  }
  // Read the compare track before printing anything, so an unreadable
  // second file cannot leave a half report on stdout.
  let compare_outcome = match option(matches, "compare") {
    Some(other_path) => {
      if other_path == "-" && path == "-" {
        eprintln("error: input and --compare cannot both read stdin")
        @env.exit(2)
      }
      Some(@lib.parse_subtitles(read_input(other_path)))
    }
    None => None
  }
  let diagnostics = @lib.validate(cues, options~)
  if flag(matches, "json") {
    println(@lib.diagnostics_json(shifted_outcome, diagnostics))
  } else if flag(matches, "sarif") {
    println(@lib.diagnostics_sarif(shifted_outcome, diagnostics, uri=path))
  } else {
    write_stdout(@lib.markdown_report(shifted_outcome, diagnostics))
  }
  let mut failed = outcome.issues.length() > 0
  for d in diagnostics {
    match d.severity {
      Error => failed = true
      Warning => if flag(matches, "strict") { failed = true }
    }
  }
  match compare_outcome {
    Some(other) => {
      let alignment = @lib.align_check(cues, other.cues)
      // Keep stdout machine-readable under --json/--sarif.
      if flag(matches, "json") || flag(matches, "sarif") {
        eprintln(@lib.alignment_report(alignment))
      } else {
        write_stdout(@lib.alignment_report(alignment))
      }
      if alignment.missing_in_secondary.length() > 0 ||
        alignment.extra_in_secondary.length() > 0 ||
        other.issues.length() > 0 {
        failed = true
      }
    }
    None => ()
  }
  if failed {
    @env.exit(1)
  }
}
