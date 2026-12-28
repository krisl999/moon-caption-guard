///|
/// Text safe for SRT/WebVTT cue bodies: blank lines would end the cue
/// early on reparse (dropping the rest), and a line that itself looks
/// like a timing line would inject a cue. Blank lines are dropped and
/// timing-shaped lines get a leading space (trimmed back on parse).
fn render_safe_text(text : String) -> String {
  let kept : Array[String] = []
  for line in split_lines(text) {
    if line.length() == 0 {
      continue
    }
    if find_arrow(line) >= 0 && parse_timing_line(line) is Some(_) {
      kept.push(" " + line)
    } else {
      kept.push(line)
    }
  }
  join_lines(kept)
}

///|
/// Render cues as SRT with fresh sequential numbering.
pub fn to_srt(cues : Array[Cue]) -> String {
  let out = StringBuilder()
  for i in 0..<cues.length() {
    let cue = cues[i]
    out.write_string("\{i + 1}\n")
    out.write_string(
      format_timestamp(cue.start_ms) +
      " --> " +
      format_timestamp(cue.end_ms) +
      "\n",
    )
    out.write_string(render_safe_text(cue.text) + "\n\n")
  }
  out.to_string()
}

///|
/// Render cues as WebVTT.
pub fn to_vtt(cues : Array[Cue]) -> String {
  let out = StringBuilder()
  out.write_string("WEBVTT\n\n")
  for cue in cues {
    out.write_string(
      format_timestamp(cue.start_ms, vtt=true) +
      " --> " +
      format_timestamp(cue.end_ms, vtt=true) +
      "\n",
    )
    out.write_string(render_safe_text(cue.text) + "\n\n")
  }
  out.to_string()
}

///|
/// Format milliseconds as an ASS timestamp `H:MM:SS.cc` (centiseconds).
/// ASS has no millisecond precision, so the value is rounded to the
/// nearest centisecond; negative input clamps to zero.
pub fn format_ass_timestamp(ms : Int32) -> String {
  let clamped = if ms < 0 { 0 } else { ms }
  let centis_total = ((clamped.to_int64() + 5) / 10).to_int()
  let centis = centis_total % 100
  let total_seconds = centis_total / 100
  let seconds = total_seconds % 60
  let minutes = total_seconds / 60 % 60
  let hours = total_seconds / 3600
  hours.to_string() +
  ":" +
  pad(minutes, 2) +
  ":" +
  pad(seconds, 2) +
  "." +
  pad(centis, 2)
}

///|
fn escape_ass_text(text : String) -> String {
  // Newlines become `\N`; literal braces would be read back as override
  // tags, so they are dropped, as are simple `<i>`-style markup tags.
  let visible = visible_text(text)
  let chars = visible.to_array()
  let out = StringBuilder()
  for i in 0..<chars.length() {
    let c = chars[i]
    if c == '\n' {
      out.write_string("\\N")
    } else if c == '\\' &&
      i + 1 < chars.length() &&
      (chars[i + 1] == 'N' || chars[i + 1] == 'n' || chars[i + 1] == 'h') {
      // A literal `\N` in the source must not read back as a line
      // break; a zero-width space after the backslash breaks the
      // escape while staying invisible.
      out.write_char(c)
      out.write_char((0x200B).unsafe_to_char())
    } else if c != '\r' {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// Render cues as a complete ASS/SSA document with a minimal
/// `[Script Info]`, one `Default` style and standard `[Events]` field
/// order, so the result opens in common players/editors and round-trips
/// through `parse_ass`. Times are rounded to centiseconds (the ASS
/// precision limit); commas in cue text are preserved because Text is
/// the last field.
pub fn to_ass(
  cues : Array[Cue],
  title~ : String = "MoonCaptionGuard",
) -> String {
  let out = StringBuilder()
  out.write_string("[Script Info]\n")
  let mut safe_title = ""
  for part in split_lines(title) {
    if part.length() > 0 {
      safe_title = if safe_title.length() == 0 {
        part
      } else {
        safe_title + " " + part
      }
    }
  }
  out.write_string("Title: " + safe_title + "\n")
  out.write_string("ScriptType: v4.00+\n")
  out.write_string("PlayResX: 1920\n")
  out.write_string("PlayResY: 1080\n\n")
  out.write_string("[V4+ Styles]\n")
  out.write_string(
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n",
  )
  out.write_string(
    "Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,40,1\n\n",
  )
  out.write_string("[Events]\n")
  out.write_string(
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n",
  )
  for cue in cues {
    out.write_string(
      "Dialogue: 0," +
      format_ass_timestamp(cue.start_ms) +
      "," +
      format_ass_timestamp(cue.end_ms) +
      ",Default,,0,0,0,," +
      escape_ass_text(cue.text) +
      "\n",
    )
  }
  out.to_string()
}

///|
fn json_escape(s : String) -> String {
  let out = StringBuilder()
  for c in s.to_array() {
    if c == '"' {
      out.write_string("\\\"")
    } else if c == '\\' {
      out.write_string("\\\\")
    } else if c == '\n' {
      out.write_string("\\n")
    } else if c == '\r' {
      out.write_string("\\r")
    } else if c == '\t' {
      out.write_string("\\t")
    } else if c.to_int() < 0x20 {
      let hex = "0123456789abcdef".to_array()
      out.write_string("\\u00")
      out.write_char(hex[c.to_int() / 16])
      out.write_char(hex[c.to_int() % 16])
    } else {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// Render parse issues and diagnostics as JSON, for CI tooling that
/// wants machine-readable output instead of the Markdown report.
/// Shape: `{"cues":N,"issues":[...],"diagnostics":[{"cue":N,
/// "severity":"error"|"warning","code":"...","message":"..."}]}`.
pub fn diagnostics_json(
  outcome : ParseOutcome,
  diagnostics : Array[Diagnostic],
) -> String {
  let out = StringBuilder()
  out.write_string("{\"cues\":\{outcome.cues.length()},\"issues\":[")
  for i in 0..<outcome.issues.length() {
    if i > 0 {
      out.write_string(",")
    }
    out.write_string("\"" + json_escape(outcome.issues[i]) + "\"")
  }
  out.write_string("],\"diagnostics\":[")
  for i in 0..<diagnostics.length() {
    let d = diagnostics[i]
    if i > 0 {
      out.write_string(",")
    }
    let severity = match d.severity {
      Error => "error"
      Warning => "warning"
    }
    out.write_string(
      "{\"cue\":\{d.cue_index},\"severity\":\"" +
      severity +
      "\",\"code\":\"" +
      json_escape(d.code) +
      "\",\"message\":\"" +
      json_escape(d.message) +
      "\"}",
    )
  }
  out.write_string("]}")
  out.to_string()
}

///|
/// Render a compact Markdown QC report suitable for CI logs or an issue.
pub fn markdown_report(
  outcome : ParseOutcome,
  diagnostics : Array[Diagnostic],
) -> String {
  let mut errors = 0
  let mut warnings = 0
  for d in diagnostics {
    match d.severity {
      Error => errors += 1
      Warning => warnings += 1
    }
  }
  let out = StringBuilder()
  out.write_string("# Subtitle QC report\n\n")
  out.write_string("- cues parsed: \{outcome.cues.length()}\n")
  out.write_string("- parse issues: \{outcome.issues.length()}\n")
  out.write_string("- errors: \{errors}\n")
  out.write_string("- warnings: \{warnings}\n\n")
  if outcome.issues.length() > 0 {
    out.write_string("## Parse issues\n\n")
    for issue in outcome.issues {
      out.write_string("- \{issue}\n")
    }
    out.write_string("\n")
  }
  if diagnostics.length() > 0 {
    out.write_string("## Diagnostics\n\n")
    out.write_string("| cue | severity | code | message |\n")
    out.write_string("| ---: | --- | --- | --- |\n")
    for d in diagnostics {
      let severity = match d.severity {
        Error => "error"
        Warning => "warning"
      }
      out.write_string(
        "| \{d.cue_index} | \{severity} | \{d.code} | \{d.message} |\n",
      )
    }
  } else if outcome.issues.length() == 0 {
    out.write_string("All cues passed the configured checks.\n")
  }
  out.to_string()
}

///|
/// Render parse issues and diagnostics as SARIF 2.1.0, the format
/// GitHub code scanning and many CI systems ingest. `uri` names the
/// subtitle file the results belong to. Diagnostic `code`s become
/// SARIF rule ids; errors map to level `error`, warnings to `warning`,
/// and parse issues to rule `parse_issue` at level `error`.
pub fn diagnostics_sarif(
  outcome : ParseOutcome,
  diagnostics : Array[Diagnostic],
  uri~ : String = "subtitles.srt",
) -> String {
  let out = StringBuilder()
  out.write_string(
    "{\"version\":\"2.1.0\",\"$schema\":\"https://json.schemastore.org/sarif-2.1.0.json\",\"runs\":[{\"tool\":{\"driver\":{\"name\":\"MoonCaptionGuard\",\"informationUri\":\"https://github.com/krisl999/moon-caption-guard\",\"rules\":[",
  )
  // One rule entry per distinct code, in first-seen order.
  let codes : Array[String] = []
  if outcome.issues.length() > 0 {
    codes.push("parse_issue")
  }
  for d in diagnostics {
    let mut known = false
    for code in codes {
      if code == d.code {
        known = true
      }
    }
    if !known {
      codes.push(d.code)
    }
  }
  for i in 0..<codes.length() {
    if i > 0 {
      out.write_string(",")
    }
    out.write_string(
      "{\"id\":\"" +
      json_escape(codes[i]) +
      "\",\"name\":\"" +
      json_escape(codes[i]) +
      "\"}",
    )
  }
  out.write_string("]}},\"results\":[")
  let mut first = true
  for issue in outcome.issues {
    if !first {
      out.write_string(",")
    }
    first = false
    out.write_string(
      "{\"ruleId\":\"parse_issue\",\"level\":\"error\",\"message\":{\"text\":\"" +
      json_escape(issue) +
      "\"},\"locations\":[{\"physicalLocation\":{\"artifactLocation\":{\"uri\":\"" +
      json_escape(uri) +
      "\"}}}]}",
    )
  }
  for d in diagnostics {
    if !first {
      out.write_string(",")
    }
    first = false
    let level = match d.severity {
      Error => "error"
      Warning => "warning"
    }
    out.write_string(
      "{\"ruleId\":\"" +
      json_escape(d.code) +
      "\",\"level\":\"" +
      level +
      "\",\"message\":{\"text\":\"cue " +
      d.cue_index.to_string() +
      ": " +
      json_escape(d.message) +
      "\"},\"locations\":[{\"physicalLocation\":{\"artifactLocation\":{\"uri\":\"" +
      json_escape(uri) +
      "\"}}}]}",
    )
  }
  out.write_string("]}]}")
  out.to_string()
}
