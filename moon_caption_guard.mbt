// MoonCaptionGuard: subtitle parsing, quality checks and safe repair
// primitives for SRT / WebVTT / ASS, implemented in pure MoonBit.
//
// The library is deliberately I/O-free: callers pass subtitle text in and
// receive cues, diagnostics or rendered text back. That keeps the same code
// usable from a CLI, a Wasm page, or another MoonBit package.

///|
/// One subtitle cue. Times are milliseconds from the start of the media.
#derive(Eq, Debug)
pub(all) struct Cue {
  index : Int32
  start_ms : Int32
  end_ms : Int32
  text : String
}

///|
/// Severity of a quality diagnostic.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// A single quality problem found in a cue. `code` is stable and machine
/// readable; `message` is meant for humans.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  cue_index : Int32
  severity : Severity
  code : String
  message : String
}

///|
/// Result of parsing a subtitle document. Malformed blocks are reported in
/// `issues` instead of aborting the whole parse, so a QC tool can still show
/// everything that did parse.
#derive(Eq, Debug)
pub(all) struct ParseOutcome {
  cues : Array[Cue]
  issues : Array[String]
}

///|
/// Tunable quality thresholds. Use `QcOptions::default()` and override the
/// fields that a particular platform or language needs.
#derive(Eq, Debug)
pub(all) struct QcOptions {
  min_duration_ms : Int32
  max_duration_ms : Int32
  min_gap_ms : Int32
  max_chars_per_second : Int32
  max_line_chars : Int32
  max_lines : Int32
}

///|
/// Defaults aimed at general web video: at least 0.8s on screen, at most 7s,
/// a small gap between cues, 20 visible chars/sec, 42 chars per line and at
/// most two lines per cue.
pub fn QcOptions::default() -> QcOptions {
  {
    min_duration_ms: 800,
    max_duration_ms: 7000,
    min_gap_ms: 80,
    max_chars_per_second: 20,
    max_line_chars: 42,
    max_lines: 2,
  }
}

///|
/// Preset tuned for Simplified Chinese subtitles.
///
/// A Chinese character carries roughly a whole syllable/word of meaning,
/// so comfortable reading speed is far lower than for alphabetic text:
/// streaming timed-text guides for Chinese typically allow about 9-10
/// characters per second and 16-18 characters per line. This preset takes
/// the slightly relaxed end of that range (10 chars/sec, 18 chars/line),
/// keeps cues on screen at least a second so viewers can fixate, and uses
/// a 100ms minimum gap. Tighten `max_chars_per_second` towards 9 for
/// film/drama, or relax it for fast-paced short video.
pub fn QcOptions::chinese_preset() -> QcOptions {
  {
    min_duration_ms: 1000,
    max_duration_ms: 7000,
    min_gap_ms: 100,
    max_chars_per_second: 10,
    max_line_chars: 18,
    max_lines: 2,
  }
}

///|
fn is_space(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == '\r' || c == '\n' || c.to_int() == 0xFEFF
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
    s[lo:hi].to_owned()
  }
}

///|
fn split_lines(s : String) -> Array[String] {
  let out : Array[String] = []
  let mut current = StringBuilder()
  for c in s.to_array() {
    if c == '\n' {
      out.push(trim_text(current.to_string()))
      current = StringBuilder()
    } else if c != '\r' {
      current.write_char(c)
    }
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
  let mut value = 0
  for c in text.to_array() {
    if !c.is_ascii_digit() {
      return None
    }
    value = value * 10 + (c.to_int() - '0'.to_int())
  }
  Some(value)
}

///|
/// Parse an SRT/WebVTT timestamp such as `00:01:02,500`, `00:01:02.500` or
/// `01:02.500` into milliseconds. Returns `None` for malformed input.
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
  let frac_text = text[sep + 1:].to_owned()
  let frac = match parse_uint(frac_text) {
    Some(v) => v
    None => return None
  }
  // Normalise the fraction to milliseconds: "5" -> 500, "50" -> 500.
  let mut millis = frac
  let mut digits = frac_text.length()
  while digits < 3 {
    millis *= 10
    digits += 1
  }
  while digits > 3 {
    millis /= 10
    digits -= 1
  }
  let clock = text[0:sep].to_owned()
  let parts = clock.split(":").to_array().map(StringView::to_owned)
  if parts.length() == 3 {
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
    Some(((h * 60 + m) * 60 + sec) * 1000 + millis)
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
    Some((m * 60 + sec) * 1000 + millis)
  } else {
    None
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
  let start_text = line[0:arrow].to_owned()
  let rest = trim_text(line[arrow + 3:].to_owned())
  // WebVTT cue settings may follow the end time; keep only the first token.
  let mut end_text = rest
  let rest_chars = rest.to_array()
  for i in 0..<rest_chars.length() {
    if is_space(rest_chars[i]) {
      end_text = rest[0:i].to_owned()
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
/// Parse SRT, WebVTT or ASS/SSA text. ASS is detected from an `[Events]`
/// section (or `[Script Info]` plus `Dialogue:` lines) and delegated to
/// `parse_ass`; WebVTT from its `WEBVTT` header. Cue numbers/identifiers
/// are optional in SRT/WebVTT.
pub fn parse_subtitles(source : String) -> ParseOutcome {
  let lines = split_lines(source)
  let mut has_events = false
  let mut has_script_info = false
  let mut has_dialogue = false
  for line in lines {
    let lower = lower_ascii(line)
    if lower == "[events]" {
      has_events = true
    } else if lower == "[script info]" {
      has_script_info = true
    } else if lower.has_prefix("dialogue:") {
      has_dialogue = true
    }
  }
  if has_events || (has_script_info && has_dialogue) {
    return parse_ass(source)
  }
  let cues : Array[Cue] = []
  let issues : Array[String] = []
  let mut i = 0
  // Skip a UTF-8 BOM rendered as a character plus the WEBVTT header block.
  while i < lines.length() &&
        (lines[i].length() == 0 || lines[i].has_prefix("WEBVTT")) {
    i += 1
  }
  let mut block_no = 0
  while i < lines.length() {
    // Skip blank separators and WebVTT NOTE/STYLE/REGION blocks.
    if lines[i].length() == 0 {
      i += 1
      continue
    }
    if lines[i].has_prefix("NOTE") ||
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
    fields.push(trim_text(body[start:end].to_owned()))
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
    if lower_ascii(line) == "[events]" {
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
      in_events = lower_ascii(line) == "[events]"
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

///|
/// Remove simple markup (`<i>...</i>`, `<font ...>`, ASS `{\pos(...)}`) so
/// length and reading-speed checks measure what a viewer actually reads.
pub fn visible_text(text : String) -> String {
  let out = StringBuilder()
  let mut depth_angle = 0
  let mut depth_brace = 0
  for c in text.to_array() {
    if c == '<' {
      depth_angle += 1
    } else if c == '>' && depth_angle > 0 {
      depth_angle -= 1
    } else if c == '{' {
      depth_brace += 1
    } else if c == '}' && depth_brace > 0 {
      depth_brace -= 1
    } else if depth_angle == 0 && depth_brace == 0 {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// Count visible characters, ignoring whitespace and markup.
pub fn visible_char_count(text : String) -> Int32 {
  let mut count = 0
  for c in visible_text(text).to_array() {
    if !is_space(c) {
      count += 1
    }
  }
  count
}

///|
fn diagnostic(
  cue_index : Int32,
  severity : Severity,
  code : String,
  message : String,
) -> Diagnostic {
  { cue_index, severity, code, message, }
}

///|
/// Run quality checks over parsed cues. Diagnostics are returned in cue
/// order; an empty array means the subtitles passed every rule.
pub fn validate(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> Array[Diagnostic] {
  let out : Array[Diagnostic] = []
  for i in 0..<cues.length() {
    let cue = cues[i]
    let duration = cue.end_ms - cue.start_ms
    if duration <= 0 {
      out.push(
        diagnostic(
          cue.index,
          Error,
          "non_positive_duration",
          "cue ends at or before it starts",
        ),
      )
    } else {
      if duration < options.min_duration_ms {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "duration_too_short",
            "on screen for \{duration}ms, below \{options.min_duration_ms}ms",
          ),
        )
      }
      if duration > options.max_duration_ms {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "duration_too_long",
            "on screen for \{duration}ms, above \{options.max_duration_ms}ms",
          ),
        )
      }
      let chars = visible_char_count(cue.text)
      // chars/sec without floating point: chars * 1000 / duration_ms.
      let cps_x10 = chars * 10000 / duration
      if cps_x10 > options.max_chars_per_second * 10 {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "reading_speed_too_fast",
            "\{chars} visible chars in \{duration}ms exceeds \{options.max_chars_per_second} chars/sec",
          ),
        )
      }
    }
    if trim_text(cue.text).length() == 0 {
      out.push(diagnostic(cue.index, Error, "empty_text", "cue has no text"))
    }
    let text_lines = split_lines(cue.text)
    if text_lines.length() > options.max_lines {
      out.push(
        diagnostic(
          cue.index,
          Warning,
          "too_many_lines",
          "\{text_lines.length()} lines, above \{options.max_lines}",
        ),
      )
    }
    for line in text_lines {
      let line_chars = visible_char_count(line)
      if line_chars > options.max_line_chars {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "line_too_long",
            "line has \{line_chars} visible chars, above \{options.max_line_chars}",
          ),
        )
      }
    }
    if i + 1 < cues.length() {
      let next = cues[i + 1]
      if next.start_ms < cue.end_ms {
        out.push(
          diagnostic(
            cue.index,
            Error,
            "overlap",
            "overlaps cue \{next.index} by \{cue.end_ms - next.start_ms}ms",
          ),
        )
      } else if next.start_ms - cue.end_ms < options.min_gap_ms {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "gap_too_small",
            "gap to cue \{next.index} is \{next.start_ms - cue.end_ms}ms, below \{options.min_gap_ms}ms",
          ),
        )
      }
      if next.start_ms < cue.start_ms {
        out.push(
          diagnostic(
            cue.index,
            Error,
            "out_of_order",
            "cue \{next.index} starts before this cue",
          ),
        )
      }
    }
  }
  out
}

///|
/// Shift every cue by `delta_ms` (negative shifts earlier). Cues are clamped
/// to start at 0 and keep their original duration.
pub fn shift(cues : Array[Cue], delta_ms : Int32) -> Array[Cue] {
  let out : Array[Cue] = []
  for cue in cues {
    let duration = cue.end_ms - cue.start_ms
    let mut start = cue.start_ms + delta_ms
    if start < 0 {
      start = 0
    }
    out.push({
      index: cue.index,
      start_ms: start,
      end_ms: start + duration,
      text: cue.text,
    })
  }
  out
}

///|
/// Result of `auto_fix_with_report`: the repaired cues plus one human
/// readable line per change that was applied, in application order.
#derive(Eq, Debug)
pub(all) struct FixOutcome {
  cues : Array[Cue]
  changes : Array[String]
}

///|
fn cue_before(a : Cue, b : Cue) -> Bool {
  // Stable ordering key: start, then end, then original index.
  if a.start_ms != b.start_ms {
    a.start_ms < b.start_ms
  } else if a.end_ms != b.end_ms {
    a.end_ms < b.end_ms
  } else {
    a.index < b.index
  }
}

///|
/// Automatically repair timing problems, returning the fixed cues and a
/// description of every change.
///
/// Strategy (deliberately conservative, text is never touched):
/// 1. Sort cues by start time (stable for equal starts).
/// 2. Clamp negative starts to 0.
/// 3. Give every cue at least `options.min_duration_ms` on screen, which
///    also fixes non-positive durations.
/// 4. Resolve overlaps and too-small gaps by shifting the *later* cue
///    forward to `previous end + options.min_gap_ms`, preserving its
///    duration. Shifting (rather than truncating the earlier cue) keeps
///    both cues readable; the shift may cascade to following cues.
/// 5. Renumber cues sequentially from 1.
///
/// After fixing, `validate` reports no `overlap`, `gap_too_small`,
/// `non_positive_duration`, `duration_too_short` or `out_of_order`
/// diagnostics for the result.
pub fn auto_fix_with_report(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> FixOutcome {
  let min_gap = if options.min_gap_ms < 0 { 0 } else { options.min_gap_ms }
  let min_duration = if options.min_duration_ms < 1 {
    1
  } else {
    options.min_duration_ms
  }
  let changes : Array[String] = []
  // Insertion sort: subtitle files are small and stability is guaranteed
  // by the index tie-breaker in `cue_before`.
  let sorted : Array[Cue] = []
  for cue in cues {
    let mut pos = sorted.length()
    while pos > 0 && cue_before(cue, sorted[pos - 1]) {
      pos -= 1
    }
    sorted.insert(pos, cue)
  }
  let mut reordered = false
  for i in 0..<sorted.length() {
    if sorted[i].index != cues[i].index {
      reordered = true
    }
  }
  if reordered {
    changes.push("sorted cues by start time")
  }
  let out : Array[Cue] = []
  for cue in sorted {
    let mut start = cue.start_ms
    let mut end = cue.end_ms
    if start < 0 {
      changes.push("cue \{cue.index}: start clamped from \{start}ms to 0ms")
      start = 0
    }
    if end - start < min_duration {
      changes.push(
        "cue \{cue.index}: duration extended from \{end - start}ms to \{min_duration}ms",
      )
      end = start + min_duration
    }
    if out.length() > 0 {
      let prev_end = out[out.length() - 1].end_ms
      let earliest = prev_end + min_gap
      if start < earliest {
        let shift_by = earliest - start
        changes.push(
          "cue \{cue.index}: shifted later by \{shift_by}ms to clear previous cue and keep \{min_gap}ms gap",
        )
        start += shift_by
        end += shift_by
      }
    }
    out.push({
      index: out.length() + 1,
      start_ms: start,
      end_ms: end,
      text: cue.text,
    })
  }
  { cues: out, changes, }
}

///|
/// Automatically repair timing problems. See `auto_fix_with_report` for
/// the strategy; use that variant when you want a log of what changed.
pub fn auto_fix(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> Array[Cue] {
  auto_fix_with_report(cues, options~).cues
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
    out.write_string(cue.text + "\n\n")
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
    out.write_string(cue.text + "\n\n")
  }
  out.to_string()
}

///|
/// Format milliseconds as an ASS timestamp `H:MM:SS.cc` (centiseconds).
/// ASS has no millisecond precision, so the value is rounded to the
/// nearest centisecond; negative input clamps to zero.
pub fn format_ass_timestamp(ms : Int32) -> String {
  let clamped = if ms < 0 { 0 } else { ms }
  let centis_total = (clamped + 5) / 10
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
  let out = StringBuilder()
  for c in visible.to_array() {
    if c == '\n' {
      out.write_string("\\N")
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
  out.write_string("Title: " + title + "\n")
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
