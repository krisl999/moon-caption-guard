///|
fn is_space(c : Char) -> Bool {
  c == ' ' ||
  c == '\t' ||
  c == '\r' ||
  c == '\n' ||
  c.to_int() == 0xFEFF ||
  c.to_int() == 0x00A0 ||
  c.to_int() == 0x000C
}

///|
fn trim_text(s : String) -> String {
  let chars = s.to_array()
  let mut lo = 0
  let mut hi = chars.length()
  while lo < hi && is_space(chars[lo]) {
    lo += 1
  }
  while hi > lo && is_space(chars[hi - 1]) {
    hi -= 1
  }
  if lo >= hi {
    ""
  } else {
    chars_slice(chars, lo, hi)
  }
}

///|
fn split_lines(s : String) -> Array[String] {
  // LF, CRLF and lone CR (old Mac / some Windows tools) are all line
  // breaks; each line is trimmed, which also drops a leading BOM.
  let out : Array[String] = []
  let chars = s.to_array()
  let mut current = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    let c = chars[i]
    if c == '\n' || c == '\r' {
      out.push(trim_text(current.to_string()))
      current = StringBuilder()
      if c == '\r' && i + 1 < chars.length() && chars[i + 1] == '\n' {
        i += 1 // CRLF is a single break
      }
    } else {
      current.write_char(c)
    }
    i += 1
  }
  out.push(trim_text(current.to_string()))
  out
}

///|
fn parse_uint(s : String) -> Int32? {
  let text = trim_text(s)
  if text.length() == 0 {
    return None
  }
  // Accumulate in Int64 and bail out as soon as the value leaves the
  // Int32 range: an over-wide digit run is malformed input (`None`),
  // never a silently wrapped value. Leading zeros stay harmless
  // however many there are, since the value itself never grows.
  let limit = (2147483647).to_int64()
  let mut value = (0).to_int64()
  for c in text.to_array() {
    if !c.is_ascii_digit() {
      return None
    }
    value = value * (10).to_int64() + (c.to_int() - '0'.to_int()).to_int64()
    if value > limit {
      return None
    }
  }
  Some(value.to_int())
}

///|
/// Parse an SRT/WebVTT timestamp such as `00:01:02,500`, `00:01:02.500` or
/// `01:02.500` into milliseconds. Returns `None` for malformed input,
/// including times whose total exceeds the Int32 millisecond range
/// (past `596:31:23,647`) instead of wrapping.
pub fn parse_timestamp(s : String) -> Int32? {
  let text = trim_text(s)
  // Split off the fractional part (comma for SRT, dot for WebVTT).
  let chars = text.to_array()
  let mut sep = -1
  for i in 0..<chars.length() {
    if chars[i] == ',' || chars[i] == '.' {
      sep = i
    }
  }
  if sep < 0 {
    return None
  }
  let frac_text = chars_slice(chars, sep + 1, chars.length())
  // Normalise the fraction to milliseconds: "5" -> 500, "50" -> 500,
  // and digits past the third are truncated ("5009" -> 500) however
  // many there are, so an over-wide fraction cannot overflow. Every
  // character must still be a digit.
  let frac_chars = trim_text(frac_text).to_array()
  if frac_chars.length() == 0 {
    return None
  }
  let mut millis = 0
  for i in 0..<frac_chars.length() {
    if !frac_chars[i].is_ascii_digit() {
      return None
    }
    if i < 3 {
      millis = millis * 10 + (frac_chars[i].to_int() - '0'.to_int())
    }
  }
  let mut taken = frac_chars.length()
  while taken < 3 {
    millis *= 10
    taken += 1
  }
  let clock = chars_slice(chars, 0, sep)
  let parts = clock.split(":").to_array().map(StringView::to_owned)
  // Total seconds in Int64: each field fits Int32 on its own, but an
  // absurd hour/minute count would overflow the millisecond total.
  // Such a timestamp is `None`, never a wrapped (possibly negative)
  // time. The largest representable time is 596:31:23,647.
  let total_seconds = if parts.length() == 3 {
    let h = match parse_uint(parts[0]) {
      Some(v) => v
      None => return None
    }
    let m = match parse_uint(parts[1]) {
      Some(v) => v
      None => return None
    }
    let sec = match parse_uint(parts[2]) {
      Some(v) => v
      None => return None
    }
    if m >= 60 || sec >= 60 {
      return None
    }
    (h.to_int64() * (60).to_int64() + m.to_int64()) * (60).to_int64() +
    sec.to_int64()
  } else if parts.length() == 2 {
    let m = match parse_uint(parts[0]) {
      Some(v) => v
      None => return None
    }
    let sec = match parse_uint(parts[1]) {
      Some(v) => v
      None => return None
    }
    if sec >= 60 {
      return None
    }
    m.to_int64() * (60).to_int64() + sec.to_int64()
  } else {
    return None
  }
  let total_ms = total_seconds * (1000).to_int64() + millis.to_int64()
  if total_ms > (2147483647).to_int64() {
    None
  } else {
    Some(total_ms.to_int())
  }
}

///|
fn pad(value : Int32, width : Int32) -> String {
  let mut text = value.to_string()
  while text.length() < width {
    text = "0" + text
  }
  text
}

///|
/// Format milliseconds as `HH:MM:SS,mmm` (SRT) or `HH:MM:SS.mmm` (WebVTT).
pub fn format_timestamp(ms : Int32, vtt~ : Bool = false) -> String {
  let clamped = if ms < 0 { 0 } else { ms }
  let millis = clamped % 1000
  let total_seconds = clamped / 1000
  let seconds = total_seconds % 60
  let minutes = total_seconds / 60 % 60
  let hours = total_seconds / 3600
  let separator = if vtt { "." } else { "," }
  pad(hours, 2) +
  ":" +
  pad(minutes, 2) +
  ":" +
  pad(seconds, 2) +
  separator +
  pad(millis, 3)
}

///|
fn find_arrow(line : String) -> Int32 {
  // Locate "-->" without depending on substring search helpers.
  let chars = line.to_array()
  let mut i = 0
  while i + 2 < chars.length() {
    if chars[i] == '-' && chars[i + 1] == '-' && chars[i + 2] == '>' {
      return i
    }
    i += 1
  }
  -1
}

///|
fn parse_timing_line(line : String) -> (Int32, Int32)? {
  let arrow = find_arrow(line)
  if arrow < 0 {
    return None
  }
  let line_chars = line.to_array()
  let start_text = chars_slice(line_chars, 0, arrow)
  let rest = trim_text(chars_slice(line_chars, arrow + 3, line_chars.length()))
  // WebVTT cue settings may follow the end time; keep only the first token.
  let mut end_text = rest
  let rest_chars = rest.to_array()
  for i in 0..<rest_chars.length() {
    if is_space(rest_chars[i]) {
      end_text = chars_slice(rest_chars, 0, i)
      break
    }
  }
  match (parse_timestamp(start_text), parse_timestamp(end_text)) {
    (Some(start_ms), Some(end_ms)) => Some((start_ms, end_ms))
    _ => None
  }
}

///|
fn join_lines(lines : Array[String]) -> String {
  let out = StringBuilder()
  for i in 0..<lines.length() {
    if i > 0 {
      out.write_char('\n')
    }
    out.write_string(lines[i])
  }
  out.to_string()
}

///|
/// ASS routing must not trigger on subtitle *text*: an `[Events]` line
/// inside an SRT/VTT cue (a tutorial about ASS, say) is content. Only
/// section headers seen before any timing line / WEBVTT header count,
/// which is where a real ASS document puts them.
fn looks_like_ass(lines : Array[String]) -> Bool {
  let mut has_events = false
  let mut has_script_info = false
  let mut has_dialogue = false
  for line in lines {
    if line.length() == 0 {
      continue
    }
    if line.has_prefix("WEBVTT") || find_arrow(line) >= 0 {
      return false
    }
    let lower = lower_ascii(line)
    if lower == "[events]" ||
      lower.has_prefix("[events] ") ||
      lower.has_prefix("[events];") {
      has_events = true
    } else if lower == "[script info]" {
      has_script_info = true
    } else if lower.has_prefix("dialogue:") {
      has_dialogue = true
    }
  }
  has_events || (has_script_info && has_dialogue)
}

///|
/// Parse SRT, WebVTT or ASS/SSA text. ASS is detected from an `[Events]`
/// section (or `[Script Info]` plus `Dialogue:` lines) and delegated to
/// `parse_ass`; WebVTT from its `WEBVTT` header. Cue numbers/identifiers
/// are optional in SRT/WebVTT.
pub fn parse_subtitles(source : String) -> ParseOutcome {
  let lines = split_lines(source)
  if looks_like_ass(lines) {
    return parse_ass(source)
  }
  let cues : Array[Cue] = []
  let issues : Array[String] = []
  let mut i = 0
  // Skip blank lines, then the WEBVTT header and its metadata lines
  // (`Kind: captions`, `Language: en`, ...) up to the first blank line.
  // Metadata lines contain a colon and no timing arrow; the guard keeps
  // a malformed header with no blank line from swallowing the first cue.
  while i < lines.length() && lines[i].length() == 0 {
    i += 1
  }
  if i < lines.length() && lines[i].has_prefix("WEBVTT") {
    i += 1
    while i < lines.length() &&
          lines[i].length() > 0 &&
          lines[i].contains(":") &&
          find_arrow(lines[i]) < 0 {
      i += 1
    }
  }
  let mut block_no = 0
  while i < lines.length() {
    // Skip blank separators and WebVTT NOTE/STYLE/REGION blocks.
    if lines[i].length() == 0 {
      i += 1
      continue
    }
    if is_vtt_note_start(lines[i]) ||
      lines[i] == "STYLE" ||
      lines[i] == "REGION" {
      while i < lines.length() && lines[i].length() > 0 {
        i += 1
      }
      continue
    }
    block_no += 1
    // A block is: [identifier line] timing line, then text lines.
    let mut timing_at = i
    if find_arrow(lines[i]) < 0 {
      timing_at = i + 1
    }
    if timing_at >= lines.length() || find_arrow(lines[timing_at]) < 0 {
      issues.push("block \{block_no}: missing timing line")
      while i < lines.length() && lines[i].length() > 0 {
        i += 1
      }
      continue
    }
    let timing = parse_timing_line(lines[timing_at])
    i = timing_at + 1
    let text_lines : Array[String] = []
    while i < lines.length() && lines[i].length() > 0 {
      // Missing blank separator: a numeric/identifier line directly
      // followed by a timing line starts the next cue, not text.
      if text_lines.length() > 0 &&
        find_arrow(lines[i]) < 0 &&
        i + 1 < lines.length() &&
        find_arrow(lines[i + 1]) >= 0 &&
        parse_timing_line(lines[i + 1]) is Some(_) {
        break
      }
      if text_lines.length() > 0 &&
        find_arrow(lines[i]) >= 0 &&
        parse_timing_line(lines[i]) is Some(_) {
        break
      }
      text_lines.push(lines[i])
      i += 1
    }
    match timing {
      Some((start_ms, end_ms)) =>
        cues.push({
          index: cues.length() + 1,
          start_ms,
          end_ms,
          text: join_lines(text_lines),
        })
      None => issues.push("block \{block_no}: invalid timestamp")
    }
  }
  { cues, issues, }
}

///|
fn lower_ascii(s : String) -> String {
  let out = StringBuilder()
  for c in s.to_array() {
    if c >= 'A' && c <= 'Z' {
      out.write_char((c.to_int() + 32).unsafe_to_char())
    } else {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
fn starts_with_ci(line : String, prefix : String) -> Bool {
  lower_ascii(line).has_prefix(lower_ascii(prefix))
}

///|
/// Parse an ASS/SSA timestamp such as `0:01:02.50` (hours, minutes,
/// seconds, centiseconds) into milliseconds. Returns `None` for malformed
/// input.
pub fn parse_ass_timestamp(s : String) -> Int32? {
  // The centisecond fraction is just a two-digit fraction, which the
  // SRT/WebVTT parser already normalises to milliseconds.
  parse_timestamp(s)
}

///|
fn clean_ass_text(text : String) -> String {
  // Strip `{\...}` override blocks, turn `\N`/`\n` into line breaks and
  // `\h` (hard space) into a plain space.
  let chars = text.to_array()
  let out = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    let c = chars[i]
    if c == '{' {
      while i < chars.length() && chars[i] != '}' {
        i += 1
      }
      i += 1 // skip the closing brace (or run off the end)
    } else if c == '\\' &&
      i + 1 < chars.length() &&
      (chars[i + 1] == 'N' || chars[i + 1] == 'n') {
      out.write_char('\n')
      i += 2
    } else if c == '\\' && i + 1 < chars.length() && chars[i + 1] == 'h' {
      out.write_char(' ')
      i += 2
    } else {
      out.write_char(c)
      i += 1
    }
  }
  join_lines(split_lines(out.to_string()))
}

///|
/// Split an ASS event body into `format`-many fields. Commas inside the
/// Text field are preserved: fields before Text take the first commas,
/// fields after Text take the last commas, and everything between is Text.
/// Returns `None` when there are too few commas.
fn split_ass_fields(
  body : String,
  format : Array[String],
  text_at : Int32,
) -> Array[String]? {
  let n = format.length()
  let chars = body.to_array()
  let commas : Array[Int32] = []
  for i in 0..<chars.length() {
    if chars[i] == ',' {
      commas.push(i)
    }
  }
  if commas.length() < n - 1 {
    return None
  }
  let right = n - 1 - text_at // fields after Text
  let fields : Array[String] = []
  for field in 0..<n {
    let start = if field == 0 {
      0
    } else if field <= text_at {
      commas[field - 1] + 1
    } else {
      commas[commas.length() - right + (field - text_at - 1)] + 1
    }
    let end = if field < text_at {
      commas[field]
    } else if field == text_at {
      if right == 0 {
        chars.length()
      } else {
        commas[commas.length() - right]
      }
    } else if field == n - 1 {
      chars.length()
    } else {
      commas[commas.length() - right + (field - text_at)]
    }
    fields.push(trim_text(chars_slice(chars, start, end)))
  }
  Some(fields)
}

///|
fn ass_field_index(format : Array[String], name : String) -> Int32 {
  for i in 0..<format.length() {
    if lower_ascii(format[i]) == name {
      return i
    }
  }
  -1
}

///|
/// Parse ASS/SSA (Advanced SubStation Alpha) text.
///
/// Only the `[Events]` section is read: its `Format:` line defines the
/// field order for `Dialogue:` lines (Start/End/Text are picked out by
/// name, so non-standard orders work, and commas inside Text are kept).
/// `Comment:` lines are skipped, `{\...}` override tags are stripped and
/// `\N` becomes a line break. Malformed Dialogue lines are reported in
/// `issues` with their line number instead of aborting the parse. When no
/// `Format:` line precedes the events, the standard ASS field order
/// (Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect,
/// Text) is assumed.
pub fn parse_ass(source : String) -> ParseOutcome {
  let lines = split_lines(source)
  let cues : Array[Cue] = []
  let issues : Array[String] = []
  let mut has_events_section = false
  for line in lines {
    let lower = lower_ascii(line)
    if lower == "[events]" ||
      lower.has_prefix("[events] ") ||
      lower.has_prefix("[events];") {
      has_events_section = true
    }
  }
  let mut format : Array[String] = [
    "Layer", "Start", "End", "Style", "Name", "MarginL", "MarginR", "MarginV", "Effect",
    "Text",
  ]
  let mut format_broken = false
  // Without an [Events] header, accept bare Format/Dialogue lines so
  // fragments still parse; with one, only that section is read.
  let mut in_events = !has_events_section
  let mut saw_dialogue = false
  for line_no in 0..<lines.length() {
    let line = lines[line_no]
    if line.has_prefix("[") {
      let lower = lower_ascii(line)
      in_events = lower == "[events]" ||
        lower.has_prefix("[events] ") ||
        lower.has_prefix("[events];")
      continue
    }
    if !in_events || line.length() == 0 {
      continue
    }
    if starts_with_ci(line, "Format:") {
      format = line[7:]
        .to_owned()
        .split(",")
        .to_array()
        .map(f => trim_text(f.to_owned()))
      format_broken = ass_field_index(format, "start") < 0 ||
        ass_field_index(format, "end") < 0 ||
        ass_field_index(format, "text") < 0
      if format_broken {
        issues.push(
          "line \{line_no + 1}: events Format must include Start, End and Text",
        )
      }
    } else if starts_with_ci(line, "Comment:") {
      continue
    } else if starts_with_ci(line, "Dialogue:") {
      saw_dialogue = true
      if format_broken {
        continue
      }
      let body = line[9:].to_owned()
      let text_at = ass_field_index(format, "text")
      match split_ass_fields(body, format, text_at) {
        None =>
          issues.push(
            "line \{line_no + 1}: Dialogue has too few fields for the Format",
          )
        Some(fields) => {
          let start = parse_ass_timestamp(
            fields[ass_field_index(format, "start")],
          )
          let end = parse_ass_timestamp(fields[ass_field_index(format, "end")])
          match (start, end) {
            (Some(start_ms), Some(end_ms)) =>
              cues.push({
                index: cues.length() + 1,
                start_ms,
                end_ms,
                text: clean_ass_text(fields[text_at]),
              })
            _ =>
              issues.push(
                "line \{line_no + 1}: Dialogue has invalid Start/End time",
              )
          }
        }
      }
    }
  }
  if !saw_dialogue && issues.length() == 0 {
    issues.push("no Dialogue lines found in [Events] section")
  }
  { cues, issues, }
}
