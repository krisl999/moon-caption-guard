///|
/// Remove simple markup (`<i>...</i>`, `<font ...>`, ASS `{\pos(...)}`) so
/// length and reading-speed checks measure what a viewer actually reads.
pub fn visible_text(text : String) -> String {
  // Only tag-shaped spans are markup: `<` + optional `/` + ASCII letter
  // ... `>` (i, b, font, v, c, ruby, timestamps `<00:00:01.000>`), and
  // ASS override blocks `{\...}`. Literal text such as `3 < 5 > 2`,
  // `I <3 you` or `use {curly} braces` stays visible instead of being
  // swallowed, which would corrupt strip/convert and blind the checks.
  let chars = text.to_array()
  let out = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    let c = chars[i]
    if c == '<' && i + 1 < chars.length() {
      let n = chars[i + 1]
      let tag_like = (n >= 'a' && n <= 'z') ||
        (n >= 'A' && n <= 'Z') ||
        n.is_ascii_digit() ||
        (
          n == '/' &&
          i + 2 < chars.length() &&
          (
            (chars[i + 2] >= 'a' && chars[i + 2] <= 'z') ||
            (chars[i + 2] >= 'A' && chars[i + 2] <= 'Z')
          )
        )
      if tag_like {
        let mut j = i + 1
        while j < chars.length() && chars[j] != '>' && chars[j] != '\n' {
          j += 1
        }
        if j < chars.length() && chars[j] == '>' {
          i = j + 1
          continue
        }
      }
      out.write_char(c)
      i += 1
    } else if c == '{' && i + 1 < chars.length() && chars[i + 1] == '\\' {
      let mut j = i + 1
      while j < chars.length() && chars[j] != '}' && chars[j] != '\n' {
        j += 1
      }
      if j < chars.length() && chars[j] == '}' {
        i = j + 1
        continue
      }
      out.write_char(c)
      i += 1
    } else {
      out.write_char(c)
      i += 1
    }
  }
  out.to_string()
}

///|
/// True for code points that never start a new grapheme cluster on their
/// own: combining marks, variation selectors, emoji skin-tone modifiers
/// and the zero-width joiner itself. This is a deliberately small subset
/// of UAX #29 covering what subtitle text actually contains (accents,
/// CJK, emoji), not a full segmentation table.
fn is_grapheme_extend(cp : Int32) -> Bool {
  (cp >= 0x0300 && cp <= 0x036F) || // combining diacriticals
  (cp >= 0x0483 && cp <= 0x0489) ||
  (cp >= 0x0591 && cp <= 0x05BD) ||
  (cp >= 0x0610 && cp <= 0x061A) ||
  (cp >= 0x064B && cp <= 0x065F) ||
  cp == 0x0670 ||
  (cp >= 0x06D6 && cp <= 0x06DC) ||
  (cp >= 0x0E31 && cp <= 0x0E3A) || // Thai marks
  (cp >= 0x0E47 && cp <= 0x0E4E) ||
  (cp >= 0x1AB0 && cp <= 0x1AFF) ||
  (cp >= 0x1DC0 && cp <= 0x1DFF) ||
  (cp >= 0x20D0 && cp <= 0x20F0) ||
  (cp >= 0x3099 && cp <= 0x309A) ||
  (cp >= 0xFE00 && cp <= 0xFE0F) || // variation selectors
  (cp >= 0xFE20 && cp <= 0xFE2F) ||
  cp == 0x200D || // ZWJ joins the next code point into this cluster
  (cp >= 0x1F3FB && cp <= 0x1F3FF) || // skin tones
  (cp >= 0xE0100 && cp <= 0xE01EF) // variation selectors supplement
}

///|
/// Count grapheme clusters (user-perceived characters) in already-visible
/// text, ignoring whitespace. `e` + combining acute is one, a ZWJ family
/// emoji is one, a flag (regional-indicator pair) is one.
fn grapheme_count_visible(visible : String) -> Int32 {
  let chars = visible.to_array()
  let mut count = 0
  let mut prev_zwj = false
  let mut ri_pending = false // an unpaired regional indicator is open
  let mut prev_cp = -1
  for c in chars {
    if is_space(c) {
      prev_zwj = false
      ri_pending = false
      prev_cp = -1
      continue
    }
    let cp = c.to_int()
    let is_ri = cp >= 0x1F1E6 && cp <= 0x1F1FF
    // Hangul jamo L/V/T sequences form one syllable cluster.
    let jamo_join = (
        prev_cp >= 0x1100 && prev_cp <= 0x115F && cp >= 0x1160 && cp <= 0x11FF
      ) ||
      (prev_cp >= 0x1160 && prev_cp <= 0x11A7 && cp >= 0x11A8 && cp <= 0x11FF)
    if prev_zwj {
      prev_zwj = cp == 0x200D
      ri_pending = false
    } else if is_grapheme_extend(cp) && count > 0 && prev_cp >= 0 {
      // Extends the previous cluster. A leading mark/ZWJ/skin tone with
      // nothing before it is a cluster of its own (counted below).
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
  count
}

///|
/// Count visible characters, ignoring whitespace and markup. Counting is
/// by grapheme cluster, so combining accents and ZWJ emoji sequences
/// count once, matching what a viewer has to read.
pub fn visible_char_count(text : String) -> Int32 {
  grapheme_count_visible(visible_text(text))
}

///|
/// East Asian display width of one code point: 2 for Wide/Fullwidth
/// ranges (CJK, fullwidth forms, most emoji presentation), 0 for
/// combining/zero-width code points, 1 otherwise. A compact range table,
/// not the full EastAsianWidth database.
fn char_display_width(cp : Int32) -> Int32 {
  if is_grapheme_extend(cp) || cp == 0x200B || cp == 0xFEFF {
    0
  } else if (cp >= 0x1100 && cp <= 0x115F) || // Hangul Jamo
    (cp >= 0x2E80 && cp <= 0x303E) || // CJK radicals, ideographic desc.
    (cp >= 0x3041 && cp <= 0x33FF) || // Hiragana..CJK compat
    (cp >= 0x3400 && cp <= 0x4DBF) || // CJK ext A
    (cp >= 0x4E00 && cp <= 0x9FFF) || // CJK unified
    (cp >= 0xA000 && cp <= 0xA4CF) || // Yi
    (cp >= 0xAC00 && cp <= 0xD7A3) || // Hangul syllables
    (cp >= 0xF900 && cp <= 0xFAFF) || // CJK compat ideographs
    (cp >= 0xFE30 && cp <= 0xFE6F) || // CJK compat forms
    (cp >= 0xFF00 && cp <= 0xFF60) || // fullwidth forms
    (cp >= 0xFFE0 && cp <= 0xFFE6) ||
    (cp >= 0x1F300 && cp <= 0x1F64F) || // emoji presentation
    (cp >= 0x1F900 && cp <= 0x1F9FF) ||
    (cp >= 0x20000 && cp <= 0x2FFFD) || // CJK ext B+
    (cp >= 0x30000 && cp <= 0x3FFFD) {
    2
  } else {
    1
  }
}

///|
/// Display width of the visible text in terminal cells, ignoring markup:
/// CJK characters count 2, combining marks and ZWJ-joined emoji count
/// once for the whole cluster. Use this to compare line lengths across
/// scripts; `visible_char_count` remains the reading-speed measure.
pub fn visible_display_width(text : String) -> Int32 {
  let chars = visible_text(text).to_array()
  let mut width = 0
  let mut prev_zwj = false
  let mut ri_pending = false
  for c in chars {
    let cp = c.to_int()
    if is_space(c) {
      width += 1
      prev_zwj = false
      ri_pending = false
      continue
    }
    let is_ri = cp >= 0x1F1E6 && cp <= 0x1F1FF
    if prev_zwj || is_grapheme_extend(cp) || (is_ri && ri_pending) {
      // Part of the previous cluster: no extra cells.
    } else {
      width += char_display_width(cp)
    }
    prev_zwj = cp == 0x200D
    ri_pending = is_ri && !ri_pending && !prev_zwj
  }
  width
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
/// Indices of `cues` sorted by `before` on input positions,
/// merge-sorted so sweeps stay O(n log n) on feature-length files
/// (insertion sort is quadratic on reversed input, which the bench
/// suite exercises).
fn sort_cue_indices(
  cues : Array[Cue],
  before : (Int32, Int32) -> Bool,
) -> Array[Int32] {
  let n = cues.length()
  let order : Array[Int32] = []
  for i in 0..<n {
    order.push(i)
  }
  let buf : Array[Int32] = []
  for _ in 0..<n {
    buf.push(0)
  }
  let mut width = 1
  while width < n {
    let mut lo = 0
    while lo < n {
      let mid = if lo + width < n { lo + width } else { n }
      let hi = if lo + 2 * width < n { lo + 2 * width } else { n }
      let mut a = lo
      let mut b = mid
      let mut k = lo
      while k < hi {
        let take_a = if a >= mid {
          false
        } else if b >= hi {
          true
        } else {
          !before(order[b], order[a])
        }
        if take_a {
          buf[k] = order[a]
          a += 1
        } else {
          buf[k] = order[b]
          b += 1
        }
        k += 1
      }
      lo += 2 * width
    }
    for i in 0..<n {
      order[i] = buf[i]
    }
    width *= 2
  }
  order
}

///|
/// Indices sorted by (start_ms, input position) for the timing sweep.
fn cue_order_by_start(cues : Array[Cue]) -> Array[Int32] {
  sort_cue_indices(cues, fn(a, b) {
    cues[a].start_ms < cues[b].start_ms ||
    (cues[a].start_ms == cues[b].start_ms && a < b)
  })
}

///|
/// Overlap/gap diagnostics per input position. A sweep in start-time
/// order tracks the latest end seen so far, so a long cue covering
/// several later cues reports every covered cue (not just its input
/// neighbour), and unsorted input cannot hide an overlap. Each
/// diagnostic is attached to the earlier cue, as before; a cue that
/// starts inside an earlier cue's span is an overlap, otherwise the
/// silence since the latest end is the gap.
fn timing_diagnostics(
  cues : Array[Cue],
  options : QcOptions,
) -> Array[Array[Diagnostic]] {
  let per_cue : Array[Array[Diagnostic]] = []
  for _ in 0..<cues.length() {
    per_cue.push([])
  }
  let order = cue_order_by_start(cues)
  let mut max_end = 0
  let mut max_pos = -1
  for pos in order {
    let cue = cues[pos]
    if max_pos >= 0 {
      if cue.start_ms < max_end {
        let overlap_end = if cue.end_ms < max_end {
          cue.end_ms
        } else {
          max_end
        }
        let amount = overlap_end - cue.start_ms
        if amount > 0 {
          per_cue[max_pos].push(
            diagnostic(
              cues[max_pos].index,
              Error,
              "overlap",
              "overlaps cue \{cue.index} by \{amount}ms",
            ),
          )
        }
      } else if cue.start_ms - max_end < options.min_gap_ms {
        per_cue[max_pos].push(
          diagnostic(
            cues[max_pos].index,
            Warning,
            "gap_too_small",
            "gap to cue \{cue.index} is \{cue.start_ms - max_end}ms, below \{options.min_gap_ms}ms",
          ),
        )
      }
    }
    if max_pos < 0 || cue.end_ms > max_end {
      max_end = cue.end_ms
      max_pos = pos
    }
  }
  per_cue
}

///|
/// Run quality checks over parsed cues. Diagnostics are returned in cue
/// order; an empty array means the subtitles passed every rule.
/// Overlap and gap are judged in start-time order against the latest
/// end seen so far, so non-adjacent and unsorted overlaps are caught;
/// `out_of_order` still reports input-order inversions separately.
pub fn validate(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> Array[Diagnostic] {
  let out : Array[Diagnostic] = []
  let timing = timing_diagnostics(cues, options)
  for i in 0..<cues.length() {
    let cue = cues[i]
    let duration = cue.end_ms - cue.start_ms
    if cue.start_ms < 0 {
      out.push(
        diagnostic(cue.index, Error, "negative_start", "cue starts before 0ms"),
      )
    }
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
      // Exact comparison in Int64: chars/duration > max_cps/1000.
      // (Truncating cps to tenths missed 41 chars / 2040ms at limit 20,
      // and Int32 multiplication wrapped on huge texts.)
      if chars.to_int64() * 1000 >
        options.max_chars_per_second.to_int64() * duration.to_int64() {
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
    if visible_char_count(cue.text) == 0 {
      out.push(diagnostic(cue.index, Error, "empty_text", "cue has no text"))
    }
    // Trailing blank lines are not display lines.
    let raw_lines = split_lines(cue.text)
    let mut line_count = raw_lines.length()
    while line_count > 0 && raw_lines[line_count - 1].length() == 0 {
      line_count -= 1
    }
    let text_lines : Array[String] = []
    for li in 0..<line_count {
      text_lines.push(raw_lines[li])
    }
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
    for d in timing[i] {
      out.push(d)
    }
    if i + 1 < cues.length() && cues[i + 1].start_ms < cue.start_ms {
      out.push(
        diagnostic(
          cue.index,
          Error,
          "out_of_order",
          "cue \{cues[i + 1].index} starts before this cue",
        ),
      )
    }
  }
  out
}
