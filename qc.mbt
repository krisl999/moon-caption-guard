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
