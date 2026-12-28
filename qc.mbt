///|
/// Whitespace for QC counting: the ASCII/BOM/NBSP set from `is_space`
/// plus the Unicode spaces subtitle text actually contains, notably
/// U+3000 IDEOGRAPHIC SPACE in CJK text (and U+2000..U+200A, U+202F,
/// U+205F, U+1680). These separate words; they are not read as
/// characters, so they must not inflate reading-speed or line-length
/// counts.
fn is_qc_space(c : Char) -> Bool {
  let cp = c.to_int()
  is_space(c) ||
  cp == 0x1680 ||
  (cp >= 0x2000 && cp <= 0x200A) ||
  cp == 0x202F ||
  cp == 0x205F ||
  cp == 0x3000
}

///|
fn is_tag_letter(c : Char) -> Bool {
  (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')
}

///|
/// Scan a WebVTT inline timestamp tag at `chars[i] == '<'`, e.g.
/// `<00:00:01.000>` or `<01:02.500>`. Returns the index just past `>`,
/// or -1 when the text is not exactly that shape (`<3 you>` is literal
/// text, not a timestamp).
fn scan_timestamp_tag(chars : Array[Char], i : Int32) -> Int32 {
  let n = chars.length()
  let mut j = i + 1
  // One or two colon-separated digit groups, then `.mmm>`.
  let mut groups = 0
  while true {
    let start = j
    while j < n && chars[j].is_ascii_digit() {
      j += 1
    }
    let width = j - start
    if width == 0 || (groups > 0 && width != 2) {
      return -1
    }
    groups += 1
    if j < n && chars[j] == ':' && groups < 3 {
      j += 1
      continue
    }
    break
  }
  if groups < 2 || j >= n || chars[j] != '.' {
    return -1
  }
  j += 1
  let frac_start = j
  while j < n && chars[j].is_ascii_digit() {
    j += 1
  }
  if j - frac_start != 3 || j >= n || chars[j] != '>' {
    return -1
  }
  j + 1
}

///|
/// Scan a markup tag at `chars[i] == '<'`. Returns the index just past
/// the closing `>`, or -1 when this is literal text.
///
/// Only tag-shaped spans count as markup:
/// - `<name>`, `</name>`, `<name/>` and WebVTT class forms
///   `<name.class>` for any tag name (`i`, `b`, `c`, `ruby`, ...);
/// - `<v Speaker>` / `<v.class Speaker>` voice spans and
///   `<lang en>` language spans (the two WebVTT tags that carry a
///   free-text annotation);
/// - attribute forms `<font color="red">`, `<span style="...">` where
///   every attribute is a `name=value` pair;
/// - inline timestamps `<00:00:01.000>`.
///
/// Literal text such as `3 < 5 > 2`, `I <3 you`, `<b and c>` or
/// `<i think>` therefore stays visible instead of being swallowed up
/// to the next `>`, which would corrupt strip/convert and blind the
/// checks. The scan is linear: a failed attempt stops at the first
/// character that breaks the grammar (in particular a nested `<`
/// always breaks it), so no input is rescanned quadratically.
fn scan_tag(chars : Array[Char], i : Int32) -> Int32 {
  let n = chars.length()
  if i + 1 >= n {
    return -1
  }
  if chars[i + 1].is_ascii_digit() {
    return scan_timestamp_tag(chars, i)
  }
  let mut j = i + 1
  let mut closing = false
  if chars[j] == '/' {
    closing = true
    j += 1
  }
  if j >= n || !is_tag_letter(chars[j]) {
    return -1
  }
  let name_start = j
  while j < n &&
        (
          is_tag_letter(chars[j]) ||
          chars[j].is_ascii_digit() ||
          chars[j] == '-'
        ) {
    j += 1
  }
  // Lower-cased tag name, for the annotation-tag check below.
  let name_builder = StringBuilder()
  for k in name_start..<j {
    let c = chars[k]
    name_builder.write_char(
      if c >= 'A' && c <= 'Z' {
        (c.to_int() + 32).unsafe_to_char()
      } else {
        c
      },
    )
  }
  let name = name_builder.to_string()
  if j >= n {
    return -1
  }
  if closing {
    return if chars[j] == '>' { j + 1 } else { -1 }
  }
  if chars[j] == '>' {
    return j + 1
  }
  if chars[j] == '/' {
    return if j + 1 < n && chars[j + 1] == '>' { j + 2 } else { -1 }
  }
  // WebVTT classes: `<c.term>`, `<v.loud Speaker>`.
  while j < n && chars[j] == '.' {
    j += 1
    let class_start = j
    while j < n &&
          (
            is_tag_letter(chars[j]) ||
            chars[j].is_ascii_digit() ||
            chars[j] == '-' ||
            chars[j] == '_' ||
            chars[j].to_int() > 127
          ) {
      j += 1
    }
    if j == class_start {
      return -1
    }
  }
  if j >= n {
    return -1
  }
  if chars[j] == '>' {
    return j + 1
  }
  if chars[j] == '/' {
    return if j + 1 < n && chars[j + 1] == '>' { j + 2 } else { -1 }
  }
  if chars[j] != ' ' && chars[j] != '\t' {
    return -1
  }
  // Whitespace after the name: only voice/language annotations and
  // `name=value` attribute lists are markup. Free words (`<b and c>`)
  // are literal text.
  while j < n && (chars[j] == ' ' || chars[j] == '\t') {
    j += 1
  }
  if j >= n {
    return -1
  }
  if name == "v" {
    // Voice annotation: any text up to `>`, but no nested `<` or
    // newline, and not empty.
    let start = j
    while j < n && chars[j] != '>' && chars[j] != '<' && chars[j] != '\n' {
      j += 1
    }
    if j >= n || chars[j] != '>' || j == start {
      return -1
    }
    return j + 1
  }
  if name == "lang" {
    let start = j
    while j < n &&
          (
            is_tag_letter(chars[j]) ||
            chars[j].is_ascii_digit() ||
            chars[j] == '-'
          ) {
      j += 1
    }
    if j == start {
      return -1
    }
    while j < n && (chars[j] == ' ' || chars[j] == '\t') {
      j += 1
    }
    return if j < n && chars[j] == '>' { j + 1 } else { -1 }
  }
  // Attribute list: one or more `name=value` pairs.
  let mut attributes = 0
  while true {
    if j < n && chars[j] == '>' {
      return if attributes > 0 { j + 1 } else { -1 }
    }
    if j >= n || !is_tag_letter(chars[j]) {
      return -1
    }
    while j < n &&
          (
            is_tag_letter(chars[j]) ||
            chars[j].is_ascii_digit() ||
            chars[j] == '-' ||
            chars[j] == '_' ||
            chars[j] == ':'
          ) {
      j += 1
    }
    while j < n && (chars[j] == ' ' || chars[j] == '\t') {
      j += 1
    }
    if j >= n || chars[j] != '=' {
      return -1
    }
    j += 1
    while j < n && (chars[j] == ' ' || chars[j] == '\t') {
      j += 1
    }
    if j >= n {
      return -1
    }
    if chars[j] == '"' || chars[j] == '\'' {
      let quote = chars[j]
      j += 1
      while j < n && chars[j] != quote && chars[j] != '<' && chars[j] != '\n' {
        j += 1
      }
      if j >= n || chars[j] != quote {
        return -1
      }
      j += 1
    } else {
      let value_start = j
      while j < n &&
            chars[j] != ' ' &&
            chars[j] != '\t' &&
            chars[j] != '>' &&
            chars[j] != '<' &&
            chars[j] != '\n' &&
            chars[j] != '"' &&
            chars[j] != '\'' {
        j += 1
      }
      if j == value_start {
        return -1
      }
    }
    attributes += 1
    // Attributes are separated by whitespace (or end the tag).
    if j < n &&
      chars[j] != '>' &&
      chars[j] != ' ' &&
      chars[j] != '\t' &&
      chars[j] != '/' {
      return -1
    }
    while j < n && (chars[j] == ' ' || chars[j] == '\t') {
      j += 1
    }
    if j + 1 < n && chars[j] == '/' && chars[j + 1] == '>' {
      return if attributes > 0 { j + 2 } else { -1 }
    }
  } nobreak {
    -1
  }
}

///|
/// Remove simple markup (`<i>...</i>`, `<font ...>`, ASS `{\pos(...)}`)
/// and decode HTML entities (`&amp;` -> `&`, `&nbsp;` -> a space) so
/// length and reading-speed checks measure what a viewer actually
/// reads. Literal text that merely contains `<`/`>` (`I <3 you`,
/// `<b and c>`, `use {curly} braces`) stays visible; see `scan_tag`
/// for exactly what counts as a tag. Runs in linear time.
pub fn visible_text(text : String) -> String {
  let chars = text.to_array()
  let out = StringBuilder()
  let mut i = 0
  // Once an ASS override scan reaches end-of-text without a `}`, no
  // later `{\` can close either; remembering that keeps a text full
  // of unclosed `{\` linear instead of rescanning to the end each time.
  let mut ass_never_closes = false
  while i < chars.length() {
    let c = chars[i]
    if c == '<' {
      let end = scan_tag(chars, i)
      if end > i {
        i = end
        continue
      }
      out.write_char(c)
      i += 1
    } else if c == '{' &&
      i + 1 < chars.length() &&
      chars[i + 1] == '\\' &&
      !ass_never_closes {
      let mut j = i + 2
      while j < chars.length() &&
            chars[j] != '}' &&
            chars[j] != '\n' &&
            chars[j] != '{' {
        j += 1
      }
      if j < chars.length() && chars[j] == '}' {
        i = j + 1
        continue
      }
      if j >= chars.length() {
        ass_never_closes = true
      }
      out.write_char(c)
      i += 1
    } else {
      out.write_char(c)
      i += 1
    }
  }
  // Entities decode after markup removal, so `&lt;i&gt;` becomes the
  // literal text `<i>` a viewer sees (counted as three characters),
  // while a real `<i>` tag above was already stripped.
  decode_html_entities(out.to_string())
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
    if is_qc_space(c) {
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
    if is_qc_space(c) {
      width += if cp == 0x3000 { 2 } else { 1 }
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
        let amount = overlap_end.to_int64() - cue.start_ms.to_int64()
        if amount > (0).to_int64() {
          per_cue[max_pos].push(
            diagnostic(
              cues[max_pos].index,
              Error,
              "overlap",
              "overlaps cue \{cue.index} by \{amount}ms",
            ),
          )
        }
      } else if cue.start_ms.to_int64() - max_end.to_int64() <
        options.min_gap_ms.to_int64() {
        let gap = cue.start_ms.to_int64() - max_end.to_int64()
        per_cue[max_pos].push(
          diagnostic(
            cues[max_pos].index,
            Warning,
            "gap_too_small",
            "gap to cue \{cue.index} is \{gap}ms, below \{options.min_gap_ms}ms",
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
/// end seen so far, so non-adjacent and unsorted overlaps are caught.
/// `out_of_order` is judged in input order against the latest start
/// seen so far (not just the previous cue), so every cue that starts
/// before some earlier cue is reported, attached to that cue. Blank
/// lines (empty, whitespace-only or markup-only, anywhere in the cue)
/// are not display lines and do not count towards `max_lines`;
/// `line_too_long` messages carry the 1-based line number within the
/// cue text. Durations are computed in Int64, so a cue spanning
/// nearly the whole Int32 millisecond range cannot wrap negative.
pub fn validate(
  cues : Array[Cue],
  options~ : QcOptions = QcOptions::default(),
) -> Array[Diagnostic] {
  let out : Array[Diagnostic] = []
  let timing = timing_diagnostics(cues, options)
  let mut max_start = 0
  let mut max_start_index = 0
  let mut seen_any = false
  for i in 0..<cues.length() {
    let cue = cues[i]
    let duration = cue.end_ms.to_int64() - cue.start_ms.to_int64()
    if cue.start_ms < 0 {
      out.push(
        diagnostic(cue.index, Error, "negative_start", "cue starts before 0ms"),
      )
    }
    if duration <= (0).to_int64() {
      out.push(
        diagnostic(
          cue.index,
          Error,
          "non_positive_duration",
          "cue ends at or before it starts",
        ),
      )
    } else {
      if duration < options.min_duration_ms.to_int64() {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "duration_too_short",
            "on screen for \{duration}ms, below \{options.min_duration_ms}ms",
          ),
        )
      }
      if duration > options.max_duration_ms.to_int64() {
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
        options.max_chars_per_second.to_int64() * duration {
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
    // Blank lines anywhere (leading, interior or trailing) are not
    // display lines. A line with no visible characters -- empty,
    // whitespace-only (including U+3000) or markup-only -- is blank.
    // Line numbers in messages are the original 1-based positions.
    let raw_lines = split_lines(cue.text)
    let mut display_lines = 0
    for line in raw_lines {
      if visible_char_count(line) > 0 {
        display_lines += 1
      }
    }
    if display_lines > options.max_lines {
      out.push(
        diagnostic(
          cue.index,
          Warning,
          "too_many_lines",
          "\{display_lines} lines, above \{options.max_lines}",
        ),
      )
    }
    for li in 0..<raw_lines.length() {
      let line_chars = visible_char_count(raw_lines[li])
      if line_chars > options.max_line_chars {
        out.push(
          diagnostic(
            cue.index,
            Warning,
            "line_too_long",
            "line \{li + 1} has \{line_chars} visible chars, above \{options.max_line_chars}",
          ),
        )
      }
    }
    for d in timing[i] {
      out.push(d)
    }
    if seen_any && cue.start_ms < max_start {
      out.push(
        diagnostic(
          cue.index,
          Error,
          "out_of_order",
          "starts \{max_start.to_int64() - cue.start_ms.to_int64()}ms before cue \{max_start_index}",
        ),
      )
    }
    if !seen_any || cue.start_ms > max_start {
      max_start = cue.start_ms
      max_start_index = cue.index
    }
    seen_any = true
  }
  out
}
