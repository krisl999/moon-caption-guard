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
