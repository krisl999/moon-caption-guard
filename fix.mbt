///|
/// Shift every cue by `delta_ms` (negative shifts earlier). Cues are clamped
/// to start at 0 and keep their original duration.
pub fn shift(cues : Array[Cue], delta_ms : Int32) -> Array[Cue] {
  let out : Array[Cue] = []
  for cue in cues {
    let duration = cue.end_ms - cue.start_ms
    // Int64 arithmetic + clamping: a huge delta must saturate, not wrap
    // Int32 and silently land at 0.
    let shifted = cue.start_ms.to_int64() + delta_ms.to_int64()
    let max_start = (2147483647).to_int64() - duration.to_int64()
    let start = if shifted < 0 {
      0
    } else if shifted > max_start {
      if max_start < 0 {
        0
      } else {
        max_start.to_int()
      }
    } else {
      shifted.to_int()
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
  // Merge sort by (start, end, index): O(n log n) even on reversed
  // input, where insertion sort was quadratic (see bench/).
  let sorted : Array[Cue] = []
  for pos in sort_cue_indices(cues, fn(a, b) { cue_before(cues[a], cues[b]) }) {
    sorted.push(cues[pos])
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
    // Int64 working values, saturated back into Int32 at the end: near
    // the 596-hour ceiling, prev_end + min_gap must not wrap negative
    // and turn a repaired cue into a negative-duration one.
    let mut start = cue.start_ms.to_int64()
    let mut end = cue.end_ms.to_int64()
    if start < 0 {
      changes.push(
        "cue \{cue.index}: start clamped from \{cue.start_ms}ms to 0ms (duration preserved)",
      )
      end -= start
      start = 0
    }
    if end - start < min_duration.to_int64() {
      changes.push(
        "cue \{cue.index}: duration extended from \{(end - start).to_int()}ms to \{min_duration}ms",
      )
      end = start + min_duration.to_int64()
    }
    if out.length() > 0 {
      let prev_end = out[out.length() - 1].end_ms.to_int64()
      let earliest = prev_end + min_gap.to_int64()
      if start < earliest {
        let shift_by = earliest - start
        changes.push(
          "cue \{cue.index}: shifted later by \{shift_by.to_int()}ms to clear previous cue and keep \{min_gap}ms gap",
        )
        start += shift_by
        end += shift_by
      }
    }
    // Saturate into the representable range keeping end > start.
    let ceiling = (2147483647).to_int64()
    if end > ceiling {
      end = ceiling
    }
    if start >= end {
      start = end - 1
    }
    out.push({
      index: out.length() + 1,
      start_ms: start.to_int(),
      end_ms: end.to_int(),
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
  // which is documented behaviour of `wrap_lines`). Counting matches
  // `visible_char_count` (grapheme clusters, whitespace ignored) via a
  // prefix-count array, so the break search is linear instead of
  // recounting the prefix at every candidate break.
  let chars = visible.to_array()
  let n = chars.length()
  // prefix[i] = visible clusters in chars[0:i]
  let prefix : Array[Int32] = [0]
  let mut prev_zwj = false
  let mut ri_pending = false
  let mut prev_cp = -1
  let mut count = 0
  for c in chars {
    if is_space(c) {
      prev_zwj = false
      ri_pending = false
      prev_cp = -1
    } else {
      let cp = c.to_int()
      let is_ri = cp >= 0x1F1E6 && cp <= 0x1F1FF
      let jamo_join = (
          prev_cp >= 0x1100 && prev_cp <= 0x115F && cp >= 0x1160 && cp <= 0x11FF
        ) ||
        (prev_cp >= 0x1160 && prev_cp <= 0x11A7 && cp >= 0x11A8 && cp <= 0x11FF)
      if prev_zwj {
        prev_zwj = cp == 0x200D
        ri_pending = false
      } else if is_grapheme_extend(cp) && count > 0 && prev_cp >= 0 {
        prev_zwj = cp == 0x200D
        ri_pending = false
      } else if is_ri && ri_pending {
        ri_pending = false
      } else if jamo_join {
        ri_pending = false
      } else {
        count += 1
        ri_pending = is_ri
        prev_zwj = cp == 0x200D
      }
      prev_cp = cp
    }
    prefix.push(count)
  }
  let out : Array[String] = []
  let mut start = 0
  while start < n {
    while start < n && chars[start] == ' ' {
      start += 1
    }
    if start >= n {
      break
    }
    // Furthest index whose segment holds at most max_chars clusters;
    // never split inside a cluster (prefix only grows at cluster starts,
    // so stopping where the count would exceed keeps clusters whole,
    // except a single cluster longer than the limit).
    let mut end = start
    while end < n && prefix[end + 1] - prefix[start] <= max_chars {
      end += 1
    }
    if end == start {
      end = start + 1
    }
    if end >= n {
      out.push(trim_text(chars_slice(chars, start, n)))
      break
    }
    // Prefer the last break opportunity inside the window, but not so
    // early that the segment becomes silly (below half the limit), and
    // never leave closing punctuation at the start of the next line.
    let mut cut = end
    let mut probe = end - 1
    while probe > start {
      if is_break_char(chars[probe]) &&
        (prefix[probe + 1] - prefix[start]) * 2 >= max_chars {
        cut = if chars[probe] == ' ' { probe } else { probe + 1 }
        break
      }
      probe -= 1
    }
    if cut < n &&
      (
        chars[cut] == '。' ||
        chars[cut] == '，' ||
        chars[cut] == '！' ||
        chars[cut] == '？' ||
        chars[cut] == '、' ||
        chars[cut] == '；' ||
        chars[cut] == '：'
      ) {
      if prefix[cut + 1] - prefix[start] <= max_chars {
        cut += 1
      } else if cut > start + 1 {
        cut -= 1
      }
    }
    // Never split inside a grapheme cluster: a segment starting with
    // a combining mark / ZWJ continuation / second regional indicator
    // would count one more standalone than the prefix difference.
    while cut > start + 1 &&
          cut < n &&
          !is_space(chars[cut]) &&
          prefix[cut + 1] == prefix[cut] {
      cut -= 1
    }
    out.push(trim_text(chars_slice(chars, start, cut)))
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

///|
/// Extend cues that are too fast to read into the gap that follows them.
///
/// For every cue whose visible reading speed exceeds
/// `options.max_chars_per_second`, the end time is pushed later until
/// the speed fits, but never past the next cue's start minus
/// `options.min_gap_ms` and never beyond `options.max_duration_ms` on
/// screen. Start times and text are untouched, so the timeline never
/// drifts; a cue that still cannot fit is extended to its limit and
/// the shortfall is reported instead of hidden. Cues are processed in
/// the order given (run `auto_fix` first for unsorted input).
pub fn extend_for_reading_speed(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> FixOutcome {
  let max_cps = if options.max_chars_per_second < 1 {
    1
  } else {
    options.max_chars_per_second
  }
  let min_gap = if options.min_gap_ms < 0 { 0 } else { options.min_gap_ms }
  let changes : Array[String] = []
  let out : Array[Cue] = []
  for i in 0..<cues.length() {
    let cue = cues[i]
    let duration = cue.end_ms - cue.start_ms
    let chars = visible_char_count(cue.text)
    // Smallest duration whose reading speed fits: ceil(chars*1000/cps),
    // computed in Int64 and capped so huge texts cannot wrap.
    let needed64 = (chars.to_int64() * 1000 + max_cps.to_int64() - 1) /
      max_cps.to_int64()
    let needed = if needed64 > (2147483647).to_int64() {
      2147483647
    } else {
      needed64.to_int()
    }
    let mut end = cue.end_ms
    if needed > duration && chars > 0 {
      let mut limit = cue.start_ms + options.max_duration_ms
      if i + 1 < cues.length() {
        let gap_limit = cues[i + 1].start_ms - min_gap
        if gap_limit < limit {
          limit = gap_limit
        }
      }
      // Never shorten: a cue already past max_duration (or already
      // overlapping the next cue) keeps its end; extending is the only
      // move this function makes.
      if limit < cue.end_ms {
        limit = cue.end_ms
      }
      let target64 = cue.start_ms.to_int64() + needed.to_int64()
      let target = if target64 > (2147483647).to_int64() {
        2147483647
      } else {
        target64.to_int()
      }
      end = if target < limit { target } else { limit }
      if end > cue.end_ms {
        changes.push(
          "cue \{cue.index}: extended by \{end - cue.end_ms}ms for reading speed (\{chars} chars needs \{needed}ms at \{max_cps} chars/sec)",
        )
      }
      if end < target {
        changes.push(
          "cue \{cue.index}: still too fast at the limit (\{end - cue.start_ms}ms of \{needed}ms needed); shorten the text or move the next cue",
        )
      }
    }
    out.push({
      index: cue.index,
      start_ms: cue.start_ms,
      end_ms: end,
      text: cue.text,
    })
  }
  { cues: out, changes, }
}

///|
/// Scale every timestamp by `numerator / denominator`, for frame-rate
/// conversion (e.g. subtitles timed for 23.976fps shown on 25fps
/// video: `scale_timing(cues, 23976, 25000)`). Results round to the
/// nearest millisecond and clamp at zero; a cue with positive duration
/// keeps at least 1ms. A non-positive numerator or denominator returns
/// the input unchanged.
pub fn scale_timing(
  cues : Array[Cue],
  numerator : Int32,
  denominator : Int32,
) -> Array[Cue] {
  if numerator <= 0 || denominator <= 0 {
    return cues
  }
  let scale = fn(ms : Int32) -> Int32 {
    if ms <= 0 {
      0
    } else {
      // Int64 headroom: a 3-hour film at ratio 25000 is ~2.7e11.
      let scaled = (
          ms.to_int64() * numerator.to_int64() + (denominator / 2).to_int64()
        ) /
        denominator.to_int64()
      if scaled > (2147483647).to_int64() {
        2147483647
      } else {
        scaled.to_int()
      }
    }
  }
  let out : Array[Cue] = []
  for cue in cues {
    let mut start = scale(cue.start_ms)
    let mut end = scale(cue.end_ms)
    if cue.end_ms > cue.start_ms && end <= start {
      // Keep 1ms without overflowing at the Int32 ceiling.
      if start >= 2147483647 {
        start = 2147483646
        end = 2147483647
      } else {
        end = start + 1
      }
    }
    out.push({ index: cue.index, start_ms: start, end_ms: end, text: cue.text, })
  }
  out
}

///|
/// Remove markup (`<i>`, `<font ...>`, ASS `{\...}`) from cue text,
/// trimming each line and dropping lines that become empty. Timing is
/// untouched. Useful before handing subtitles to a player or platform
/// that renders tags literally.
pub fn strip_markup(cues : Array[Cue]) -> FixOutcome {
  let changes : Array[String] = []
  let out : Array[Cue] = []
  for cue in cues {
    let kept : Array[String] = []
    for line in split_lines(visible_text(cue.text)) {
      if line.length() > 0 {
        kept.push(line)
      }
    }
    let text = join_lines(kept)
    if text != cue.text {
      changes.push("cue \{cue.index}: markup stripped")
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

///|
/// Drop cues with no visible text (empty, whitespace-only or markup
/// only) and renumber the rest from 1. Timing of kept cues is
/// untouched.
pub fn remove_empty_cues(cues : Array[Cue]) -> FixOutcome {
  let changes : Array[String] = []
  let out : Array[Cue] = []
  for cue in cues {
    if visible_char_count(cue.text) == 0 {
      changes.push("cue \{cue.index}: removed (no visible text)")
    } else {
      out.push({
        index: out.length() + 1,
        start_ms: cue.start_ms,
        end_ms: cue.end_ms,
        text: cue.text,
      })
    }
  }
  { cues: out, changes, }
}
