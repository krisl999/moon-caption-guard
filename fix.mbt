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
fn is_break_char(c : Char) -> Bool {
  // Preferred wrap points: spaces (break before the next word) and
  // sentence punctuation (break right after it, the usual CJK rule).
  c == ' ' ||
  c == '，' ||
  c == '。' ||
  c == '！' ||
  c == '？' ||
  c == '；' ||
  c == '：' ||
  c == '、' ||
  c == ',' ||
  c == '.' ||
  c == '!' ||
  c == '?' ||
  c == ';' ||
  c == ':'
}

///|
fn wrap_one_line(line : String, max_chars : Int32) -> Array[String] {
  let visible = visible_text(line)
  if visible_char_count(line) <= max_chars {
    return [line]
  }
  // Too long: wrap the visible text (markup on this line is dropped,
  // which is documented behaviour of `wrap_lines`).
  let chars = visible.to_array()
  let out : Array[String] = []
  let mut start = 0
  while start < chars.length() {
    // Skip spaces at the start of a wrapped segment.
    while start < chars.length() && chars[start] == ' ' {
      start += 1
    }
    if start >= chars.length() {
      break
    }
    // Find how far `max_chars` visible (non-space) chars reach.
    let mut seen = 0
    let mut end = start
    while end < chars.length() && seen < max_chars {
      if chars[end] != ' ' {
        seen += 1
      }
      end += 1
    }
    if end >= chars.length() {
      out.push(trim_text(visible[start:].to_owned()))
      break
    }
    // Prefer the last break opportunity inside the window, but not so
    // early that the segment becomes silly (below half the limit).
    let mut cut = end
    let mut probe = end - 1
    while probe > start {
      if is_break_char(chars[probe]) &&
        visible_char_count(visible[start:probe + 1].to_owned()) * 2 >= max_chars {
        cut = if chars[probe] == ' ' { probe } else { probe + 1 }
        break
      }
      probe -= 1
    }
    out.push(trim_text(visible[start:cut].to_owned()))
    start = cut
  }
  out
}

///|
/// Re-wrap cue text so no line exceeds `options.max_line_chars` visible
/// characters, breaking at spaces or sentence punctuation where
/// possible (hard-breaking only when a segment has no break point).
/// Timing is untouched. Lines already within the limit keep their
/// original text including markup; a line that has to be wrapped loses
/// its markup, because wrapping operates on visible text. Returns the
/// new cues plus one change line per cue that was re-wrapped. Note the
/// result may exceed `options.max_lines` for very long cues — that is
/// reported by `validate` as `too_many_lines` rather than hidden here.
pub fn wrap_lines(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> FixOutcome {
  let max_chars = if options.max_line_chars < 4 {
    4
  } else {
    options.max_line_chars
  }
  let changes : Array[String] = []
  let out : Array[Cue] = []
  for cue in cues {
    let wrapped : Array[String] = []
    for line in split_lines(cue.text) {
      for segment in wrap_one_line(line, max_chars) {
        wrapped.push(segment)
      }
    }
    let text = join_lines(wrapped)
    if text != cue.text {
      changes.push(
        "cue \{cue.index}: re-wrapped to \{wrapped.length()} line(s) of at most \{max_chars} visible chars",
      )
    }
    out.push({
      index: cue.index,
      start_ms: cue.start_ms,
      end_ms: cue.end_ms,
      text,
    })
  }
  { cues: out, changes, }
}
