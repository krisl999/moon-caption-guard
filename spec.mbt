// Structured access to the parts of the SRT / WebVTT / ASS specs that the
// plain `Cue` model intentionally flattens away: ASS style tables and
// per-event fields, ASS override tags, WebVTT cue settings, voice spans
// and inline timestamps, SRT positioning coordinates, and HTML entity
// escaping. Everything here is additive: the original parsers keep their
// behaviour, these APIs expose the extra structure for tools that need it.
//
// Conventions: the library stays float-free, so decimal quantities are
// stored multiplied by 100 (`font_size_x100` of 4850 means 48.5) and
// percentages likewise (`position_percent_x100` of 5000 means 50%).
// Unset string fields are `""` and unset numeric settings are `None`.

///|
/// Build a string from `chars[lo:hi]` without assuming string indices and
/// character indices coincide (they differ outside the BMP).
fn chars_slice(chars : Array[Char], lo : Int32, hi : Int32) -> String {
  let out = StringBuilder()
  let mut i = lo
  while i < hi && i < chars.length() {
    out.write_char(chars[i])
    i += 1
  }
  out.to_string()
}

///|
/// Parse a signed integer (`-12`, `+3`, ` 42 `). `None` for anything else,
/// including magnitudes outside the Int32 range: `-2147483648` parses,
/// `2147483648` and `-2147483649` do not, and nothing wraps.
fn parse_signed_int(s : String) -> Int32? {
  let text = trim_text(s)
  let chars = text.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = (1).to_int64()
  if chars[0] == '-' || chars[0] == '+' {
    if chars[0] == '-' {
      sign = (-1).to_int64()
    }
    i = 1
  }
  if i >= chars.length() {
    return None
  }
  // Magnitude in Int64, capped by sign so the Int32 minimum is
  // reachable; bail out the moment the cap is passed, however many
  // digits follow. Leading zeros never grow the value.
  let limit = if sign < (0).to_int64() {
    (2147483647).to_int64() + (1).to_int64()
  } else {
    (2147483647).to_int64()
  }
  let mut value = (0).to_int64()
  while i < chars.length() {
    if !chars[i].is_ascii_digit() {
      return None
    }
    value = value * (10).to_int64() +
      (chars[i].to_int() - '0'.to_int()).to_int64()
    if value > limit {
      return None
    }
    i += 1
  }
  Some((sign * value).to_int())
}

///|
/// Parse a decimal number into hundredths: `"48.5"` -> `4850`,
/// `"-2.25"` -> `-225`, `".5"` -> `50`, `"7"` -> `700`. Digits beyond
/// the second fractional place are truncated. `None` for malformed
/// input and for magnitudes whose hundredths leave the Int32 range
/// (`"21474836.47"` and `"-21474836.48"` are the extremes).
fn parse_decimal_x100(s : String) -> Int32? {
  let text = trim_text(s)
  let chars = text.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = 1
  if chars[0] == '-' || chars[0] == '+' {
    if chars[0] == '-' {
      sign = -1
    }
    i = 1
  }
  // Whole part in Int64. Once it passes 21474836 its hundredths
  // exceed even the negative Int32 limit, so bail out at once
  // instead of accumulating an over-wide digit run into a wrap.
  let mut whole = (0).to_int64()
  let mut whole_digits = 0
  while i < chars.length() && chars[i].is_ascii_digit() {
    whole = whole * (10).to_int64() +
      (chars[i].to_int() - '0'.to_int()).to_int64()
    if whole > (21474836).to_int64() {
      return None
    }
    whole_digits += 1
    i += 1
  }
  let mut frac = 0
  let mut frac_digits = 0
  if i < chars.length() && chars[i] == '.' {
    i += 1
    while i < chars.length() && chars[i].is_ascii_digit() {
      if frac_digits < 2 {
        frac = frac * 10 + (chars[i].to_int() - '0'.to_int())
      }
      frac_digits += 1
      i += 1
    }
  }
  if i != chars.length() || (whole_digits == 0 && frac_digits == 0) {
    return None
  }
  while frac_digits < 2 {
    frac *= 10
    frac_digits += 1
  }
  let magnitude = whole * (100).to_int64() + frac.to_int64()
  let limit = if sign < 0 {
    (2147483647).to_int64() + (1).to_int64()
  } else {
    (2147483647).to_int64()
  }
  if magnitude > limit {
    None
  } else {
    Some((sign.to_int64() * magnitude).to_int())
  }
}

///|
/// Format hundredths as a compact decimal: `4850` -> `"48.5"`,
/// `4800` -> `"48"`, `-225` -> `"-2.25"`, `50` -> `"0.5"`.
fn format_x100(value : Int32) -> String {
  let sign = if value < 0 { "-" } else { "" }
  // Magnitude in Int64: negating the Int32 minimum has no Int32
  // result and would wrap back to itself, so `-2147483648` must
  // still render as "-21474836.48".
  let magnitude = value.to_int64()
  let abs = if magnitude < (0).to_int64() { -magnitude } else { magnitude }
  let whole = (abs / (100).to_int64()).to_int()
  let frac = (abs % (100).to_int64()).to_int()
  if frac == 0 {
    sign + whole.to_string()
  } else if frac % 10 == 0 {
    sign + whole.to_string() + "." + (frac / 10).to_string()
  } else {
    sign + whole.to_string() + "." + pad(frac, 2)
  }
}

///|
/// Split on runs of whitespace (spaces, tabs, newlines).
fn split_whitespace(s : String) -> Array[String] {
  let out : Array[String] = []
  let chars = s.to_array()
  let mut start = -1
  for i in 0..<chars.length() {
    if is_space(chars[i]) {
      if start >= 0 {
        out.push(chars_slice(chars, start, i))
        start = -1
      }
    } else if start < 0 {
      start = i
    }
  }
  if start >= 0 {
    out.push(chars_slice(chars, start, chars.length()))
  }
  out
}

///|
/// Normalise line endings to LF and drop one leading UTF-8 BOM. Handles
/// CRLF (Windows), lone CR (old Mac) and mixed endings. The parsers in
/// this package already tolerate all of these; this is for callers that
/// want to preprocess or diff subtitle text themselves.
pub fn normalize_newlines(source : String) -> String {
  let chars = source.to_array()
  let out = StringBuilder()
  let mut i = 0
  if chars.length() > 0 && chars[0].to_int() == 0xFEFF {
    i = 1
  }
  while i < chars.length() {
    let c = chars[i]
    if c == '\r' {
      out.write_char('\n')
      if i + 1 < chars.length() && chars[i + 1] == '\n' {
        i += 1
      }
    } else {
      out.write_char(c)
    }
    i += 1
  }
  out.to_string()
}

///|
fn named_entity(name : String) -> Int32 {
  // The entities that realistically appear in subtitle text. Returns the
  // code point, or -1 when unknown (the caller then leaves the text as is).
  match name {
    "amp" => 0x26
    "lt" => 0x3C
    "gt" => 0x3E
    "quot" => 0x22
    "apos" => 0x27
    "nbsp" => 0xA0
    "copy" => 0xA9
    "reg" => 0xAE
    "trade" => 0x2122
    "hellip" => 0x2026
    "mdash" => 0x2014
    "ndash" => 0x2013
    "lsquo" => 0x2018
    "rsquo" => 0x2019
    "ldquo" => 0x201C
    "rdquo" => 0x201D
    "laquo" => 0xAB
    "raquo" => 0xBB
    "middot" => 0xB7
    "deg" => 0xB0
    "plusmn" => 0xB1
    "times" => 0xD7
    "divide" => 0xF7
    "eacute" => 0xE9
    "egrave" => 0xE8
    "agrave" => 0xE0
    "ccedil" => 0xE7
    "ouml" => 0xF6
    "uuml" => 0xFC
    "auml" => 0xE4
    "szlig" => 0xDF
    "ntilde" => 0xF1
    _ => -1
  }
}

///|
/// Decode HTML entities in cue text: the common named entities
/// (`&amp;`, `&lt;`, `&nbsp;`, `&hellip;`, ...), decimal (`&#8212;`)
/// and hexadecimal (`&#x2014;`) numeric references. Unknown or malformed
/// references (`&bogus;`, a bare `&`, out-of-range code points) are left
/// untouched, so decoding never loses text. WebVTT payloads escape
/// `&`, `<` and `>` this way; SRT files from HTML-ish tools often do too.
pub fn decode_html_entities(text : String) -> String {
  let chars = text.to_array()
  let out = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    if chars[i] != '&' {
      out.write_char(chars[i])
      i += 1
      continue
    }
    // Find the closing ';' within a sane window, with no spaces or '&'.
    let mut semi = -1
    let mut j = i + 1
    while j < chars.length() && j <= i + 12 {
      if chars[j] == ';' {
        semi = j
        break
      }
      if is_space(chars[j]) || chars[j] == '&' {
        break
      }
      j += 1
    }
    if semi < 0 || semi == i + 1 {
      out.write_char('&')
      i += 1
      continue
    }
    let body = chars_slice(chars, i + 1, semi)
    let mut code = -1
    if body.has_prefix("#x") || body.has_prefix("#X") {
      let hex = body.to_array()
      if hex.length() > 2 {
        code = 0
        for k in 2..<hex.length() {
          let c = hex[k]
          let digit = if c.is_ascii_digit() {
            c.to_int() - '0'.to_int()
          } else if c >= 'a' && c <= 'f' {
            c.to_int() - 'a'.to_int() + 10
          } else if c >= 'A' && c <= 'F' {
            c.to_int() - 'A'.to_int() + 10
          } else {
            -1
          }
          if digit < 0 {
            code = -1
            break
          }
          code = code * 16 + digit
          if code > 0x10FFFF {
            // Over-wide reference: mark it unusable (kept verbatim
            // below) instead of letting further digits wrap the
            // value back into range, e.g. `&#x100000041;` -> "A".
            code = -1
            break
          }
        }
      }
    } else if body.has_prefix("#") {
      // `parse_uint` rejects magnitudes past the Int32 range, so an
      // over-wide decimal reference is kept verbatim, never wrapped.
      code = match parse_uint(chars_slice(body.to_array(), 1, body.length())) {
        Some(v) => v
        None => -1
      }
    } else {
      code = named_entity(body)
    }
    if code <= 0 || code > 0x10FFFF || (code >= 0xD800 && code <= 0xDFFF) {
      // Not a usable entity: keep the original text verbatim.
      out.write_string(chars_slice(chars, i, semi + 1))
    } else {
      out.write_char(code.unsafe_to_char())
    }
    i = semi + 1
  }
  out.to_string()
}

///|
/// Escape cue text for embedding in WebVTT/HTML-ish payloads: `&`, `<`,
/// `>`, `"` and `'` become entities and a non-breaking space becomes
/// `&nbsp;`. `decode_html_entities(encode_html_entities(s)) == s` for
/// every `s`. Note `to_vtt` deliberately does not apply this, so markup
/// such as `<i>` in cue text survives rendering; apply it explicitly
/// when the text is literal.
pub fn encode_html_entities(text : String) -> String {
  let out = StringBuilder()
  for c in text.to_array() {
    if c == '&' {
      out.write_string("&amp;")
    } else if c == '<' {
      out.write_string("&lt;")
    } else if c == '>' {
      out.write_string("&gt;")
    } else if c == '"' {
      out.write_string("&quot;")
    } else if c == '\'' {
      out.write_string("&#39;")
    } else if c.to_int() == 0xA0 {
      out.write_string("&nbsp;")
    } else {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// One ASS override tag from a `{...}` block, e.g. `\pos(960,100)`,
/// `\an8` or `\c&H00FFFF&`. `name` is as written without the backslash
/// (`"pos"`, `"an"`, `"c"`, `"1c"`; case matters for `\K` karaoke); `args` holds the parenthesised
/// arguments split on top-level commas, or the single bare value for
/// tags like `\b1` / `\fnArial` (empty for valueless tags); `raw` is the
/// tag exactly as written, backslash included.
#derive(Eq, Debug)
pub(all) struct AssOverride {
  name : String
  args : Array[String]
  raw : String
}

///|
fn is_ascii_letter(c : Char) -> Bool {
  (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')
}

///|
/// Split override-tag arguments on commas that are not nested inside
/// parentheses, so `\t(0,500,\fs30)` and `\clip(m 0 0 l 100 0 100 100)`
/// keep their inner commas/structure intact.
fn split_top_level_commas(s : String) -> Array[String] {
  let chars = s.to_array()
  let out : Array[String] = []
  let mut depth = 0
  let mut start = 0
  for i in 0..<chars.length() {
    if chars[i] == '(' {
      depth += 1
    } else if chars[i] == ')' {
      if depth > 0 {
        depth -= 1
      }
    } else if chars[i] == ',' && depth == 0 {
      out.push(trim_text(chars_slice(chars, start, i)))
      start = i + 1
    }
  }
  let tail = trim_text(chars_slice(chars, start, chars.length()))
  if tail.length() > 0 || out.length() > 0 {
    out.push(tail)
  }
  out
}

///|
/// Longest known ASS tag name that prefixes `token`, or `""`. Bare-value
/// tags glue name and value together (`\fnArial`, `\rTop`, `\b1`), so
/// the name can only be recovered by matching the known tag vocabulary;
/// longest match keeps `\fscx100` from reading as `\fs` + `cx100` and
/// `\blur3` from reading as `\b` + `lur3`.
fn ass_known_tag_prefix(token : String) -> String {
  let known = [
    "pos", "move", "org", "an", "a", "fad", "fade", "clip", "iclip", "t", "c", "1c",
    "2c", "3c", "4c", "alpha", "1a", "2a", "3a", "4a", "b", "i", "u", "s", "bord",
    "xbord", "ybord", "shad", "xshad", "yshad", "be", "blur", "fn", "fs", "fscx",
    "fscy", "fsp", "frx", "fry", "frz", "fr", "fax", "fay", "fe", "k", "K", "kf",
    "ko", "kt", "q", "r", "pbo", "p",
  ]
  let mut best = ""
  for name in known {
    if token.has_prefix(name) && name.length() > best.length() {
      best = name
    }
  }
  best
}

///|
/// Extract every ASS override tag from cue text, in order. Only tags
/// inside `{...}` blocks count; `\N`, `\n` and `\h` outside braces are
/// line-break/hard-space escapes, not overrides, and are skipped.
/// Nested `\t(...)` transforms keep their inner tags inside `args`
/// rather than flattening them, mirroring how renderers apply them.
pub fn parse_ass_overrides(text : String) -> Array[AssOverride] {
  let chars = text.to_array()
  let out : Array[AssOverride] = []
  let mut i = 0
  while i < chars.length() {
    if chars[i] != '{' {
      i += 1
      continue
    }
    // Find the end of this override block.
    let mut block_end = i + 1
    while block_end < chars.length() && chars[block_end] != '}' {
      block_end += 1
    }
    let mut j = i + 1
    while j < block_end {
      if chars[j] != '\\' {
        j += 1
        continue
      }
      let tag_start = j
      j += 1
      // Scan the alphanumeric token after the backslash, then split it
      // into tag name and glued-on bare value (`fnArial` -> fn + Arial).
      // A following '(' means the whole token is the name.
      let name_start = j
      while j < block_end &&
            (chars[j].is_ascii_digit() || is_ascii_letter(chars[j])) {
        j += 1
      }
      if j == name_start {
        continue // a stray backslash, not a tag
      }
      let token = chars_slice(chars, name_start, j)
      let mut name = token
      if j >= block_end || chars[j] != '(' {
        let known = ass_known_tag_prefix(token)
        if known.length() > 0 && known.length() < token.length() {
          name = known
          j = name_start + known.length()
        }
      }
      let mut args : Array[String] = []
      if j < block_end && chars[j] == '(' {
        // Balanced parenthesised arguments.
        let args_start = j + 1
        let mut depth = 1
        j += 1
        while j < block_end && depth > 0 {
          if chars[j] == '(' {
            depth += 1
          } else if chars[j] == ')' {
            depth -= 1
          }
          j += 1
        }
        let args_end = if depth == 0 { j - 1 } else { j }
        args = split_top_level_commas(chars_slice(chars, args_start, args_end))
      } else {
        // Bare value up to the next tag or the end of the block.
        let value_start = j
        while j < block_end && chars[j] != '\\' {
          j += 1
        }
        let value = trim_text(chars_slice(chars, value_start, j))
        if value.length() > 0 {
          args = [value]
        }
      }
      out.push({ name, args, raw: chars_slice(chars, tag_start, j), })
    }
    i = block_end + 1
  }
  out
}

///|
/// Arguments of the last occurrence of override tag `name` in `text`
/// (later tags win in ASS), or `None` when the tag is absent.
pub fn ass_override_args(text : String, name : String) -> Array[String]? {
  let wanted = lower_ascii(name)
  let mut found : Array[String]? = None
  for tag in parse_ass_overrides(text) {
    if lower_ascii(tag.name) == wanted {
      found = Some(tag.args)
    }
  }
  found
}

///|
fn override_int_pair(text : String, name : String) -> (Int32, Int32)? {
  match ass_override_args(text, name) {
    Some(args) if args.length() >= 2 =>
      // Coordinates may be decimal; truncate towards zero to whole pixels.
      match (parse_decimal_x100(args[0]), parse_decimal_x100(args[1])) {
        (Some(x), Some(y)) => Some((x / 100, y / 100))
        _ => None
      }
    _ => None
  }
}

///|
/// The `\pos(x,y)` position override, if present.
pub fn ass_pos(text : String) -> (Int32, Int32)? {
  override_int_pair(text, "pos")
}

///|
/// The `\move(x1,y1,x2,y2[,t1,t2])` movement override as
/// `(x1, y1, x2, y2)`, if present. The optional time window is dropped;
/// read it via `ass_override_args(text, "move")` when needed.
pub fn ass_move(text : String) -> (Int32, Int32, Int32, Int32)? {
  match ass_override_args(text, "move") {
    Some(args) if args.length() >= 4 => {
      let values : Array[Int32] = []
      for k in 0..<4 {
        match parse_decimal_x100(args[k]) {
          Some(v) => values.push(v / 100)
          None => return None
        }
      }
      Some((values[0], values[1], values[2], values[3]))
    }
    _ => None
  }
}

///|
/// SSA alignment codes onto the ASS numpad grid: 1/2/3 bottom row,
/// 9/10/11 middle row, 5/6/7 top row. Values outside the SSA set
/// (including 4 and 8, which some mixed files already write as numpad
/// positions) are returned unchanged.
fn ssa_alignment_to_numpad(value : Int32) -> Int32 {
  match value {
    1 => 1
    2 => 2
    3 => 3
    9 => 4
    10 => 5
    11 => 6
    5 => 7
    6 => 8
    7 => 9
    _ => value
  }
}

///|
/// The alignment override as a numpad position 1-9: `\an8` directly, or
/// the legacy SSA `\a` codes mapped onto the same grid
/// (1/2/3 bottom, 9/10/11 middle, 5/6/7 top). When several alignment
/// tags appear the last valid one wins, whichever spelling it uses,
/// mirroring how renderers apply override blocks left to right;
/// invalid values are ignored. `None` when no valid tag is present.
pub fn ass_alignment(text : String) -> Int32? {
  let mut result : Int32? = None
  for tag in parse_ass_overrides(text) {
    let name = lower_ascii(tag.name)
    if (name == "an" || name == "a") && tag.args.length() >= 1 {
      match parse_signed_int(tag.args[0]) {
        Some(value) =>
          if name == "an" {
            if value >= 1 && value <= 9 {
              result = Some(value)
            }
          } else {
            match value {
              1 | 2 | 3 | 5 | 6 | 7 | 9 | 10 | 11 =>
                result = Some(ssa_alignment_to_numpad(value))
              _ => ()
            }
          }
        None => ()
      }
    }
  }
  result
}

///|
/// The `\fad(fade_in_ms,fade_out_ms)` override, if present.
pub fn ass_fad(text : String) -> (Int32, Int32)? {
  override_int_pair(text, "fad")
}

///|
/// A colour override exactly as written (usually `&HAABBGGRR&`):
/// `which` 1 is the primary colour (`\c` or `\1c`), 2 secondary,
/// 3 outline, 4 shadow/background. `None` when absent.
pub fn ass_colour(text : String, which~ : Int32 = 1) -> String? {
  let names = match which {
    1 => ["c", "1c"]
    2 => ["2c"]
    3 => ["3c"]
    4 => ["4c"]
    _ => []
  }
  let mut found : String? = None
  for tag in parse_ass_overrides(text) {
    if names.contains(lower_ascii(tag.name)) && tag.args.length() >= 1 {
      found = Some(tag.args[0])
    }
  }
  found
}

///|
/// One row of an ASS `[V4+ Styles]` / `[V4++ Styles]` table (SSA
/// `[V4 Styles]` rows are mapped onto the same fields by name, with
/// SSA alignment codes converted to numpad positions and
/// `TertiaryColour` standing in for the outline colour; fields that
/// format lacks keep their defaults). `&H...` colours are kept exactly
/// as written, while decimal colours (the SSA-era spelling) are
/// normalised to eight hex digits (`16777215` becomes `&H00FFFFFF`).
/// Decimal quantities are hundredths: `font_size_x100` 4850 is 48.5pt
/// and `scale_x_x100` 10000 is 100%. Boolean style flags accept the
/// ASS `-1`/`0` convention (any non-zero value is true).
#derive(Eq, Debug)
pub(all) struct AssStyle {
  name : String
  font_name : String
  font_size_x100 : Int32
  primary_colour : String
  secondary_colour : String
  outline_colour : String
  back_colour : String
  bold : Bool
  italic : Bool
  underline : Bool
  strike_out : Bool
  scale_x_x100 : Int32
  scale_y_x100 : Int32
  spacing_x100 : Int32
  angle_x100 : Int32
  border_style : Int32
  outline_x100 : Int32
  shadow_x100 : Int32
  alignment : Int32
  margin_l : Int32
  margin_r : Int32
  margin_v : Int32
  encoding : Int32
}

///|
/// The conventional `Default` style (Arial 48, white, bottom-centre),
/// matching the style `to_ass` writes.
pub fn AssStyle::default() -> AssStyle {
  {
    name: "Default",
    font_name: "Arial",
    font_size_x100: 4800,
    primary_colour: "&H00FFFFFF",
    secondary_colour: "&H000000FF",
    outline_colour: "&H00000000",
    back_colour: "&H00000000",
    bold: false,
    italic: false,
    underline: false,
    strike_out: false,
    scale_x_x100: 10000,
    scale_y_x100: 10000,
    spacing_x100: 0,
    angle_x100: 0,
    border_style: 1,
    outline_x100: 200,
    shadow_x100: 0,
    alignment: 2,
    margin_l: 10,
    margin_r: 10,
    margin_v: 40,
    encoding: 1,
  }
}

///|
/// One ASS `[Events]` row with every field exposed: the flattened cue
/// data plus `layer`, `style`, `name` (speaker), margins, `effect`,
/// the untouched `raw_text`, its cleaned `text` (override blocks
/// stripped, `\N` as line breaks, as in `parse_ass`) and the structured
/// `overrides`. `Comment:` rows are included with `is_comment` true.
#derive(Eq, Debug)
pub(all) struct AssEvent {
  index : Int32
  layer : Int32
  start_ms : Int32
  end_ms : Int32
  style : String
  name : String
  margin_l : Int32
  margin_r : Int32
  margin_v : Int32
  effect : String
  raw_text : String
  text : String
  overrides : Array[AssOverride]
  is_comment : Bool
}

///|
/// A section of an ASS document that the typed model does not
/// interpret, kept verbatim: `[Fonts]` and `[Graphics]` embedded data,
/// `[Aegisub Project Garbage]` / `[Aegisub Extradata]`, and any
/// unknown section. `name` is the header text as written, without the
/// brackets (`"Fonts"`, `"Aegisub Project Garbage"`); the empty name
/// is the preamble, the lines before the first section header.
/// `lines` are the section body exactly as written, internal blank
/// lines included (blank lines at the edges are separators and are
/// stripped). `after_events` records whether the section appeared
/// after the `[Events]` header, which is where `to_ass_document`
/// writes it back; preamble sections are written at the very top.
#derive(Eq, Debug)
pub(all) struct AssRawSection {
  name : String
  lines : Array[String]
  after_events : Bool
}

///|
/// A whole ASS document: `[Script Info]` title and play resolution
/// (0 when absent), the remaining script-info lines verbatim
/// (`WrapStyle: 0`, `YCbCr Matrix: TV.709`, comments, ...; `Title`,
/// `PlayResX/Y` and `ScriptType` are not repeated there), the style
/// table, style-section lines that are not usable `Style:` rows
/// (`other_styles`, verbatim), every Dialogue/Comment event, other
/// event rows verbatim (`Picture:`/`Sound:`/`Movie:`/`Command:` lines
/// and malformed Dialogue/Comment rows), uninterpreted sections
/// verbatim (`extra_sections`), and parse issues in the same style as
/// `ParseOutcome.issues`.
#derive(Eq, Debug)
pub(all) struct AssDocument {
  title : String
  play_res_x : Int32
  play_res_y : Int32
  script_info : Array[String]
  styles : Array[AssStyle]
  other_styles : Array[String]
  events : Array[AssEvent]
  other_events : Array[String]
  extra_sections : Array[AssRawSection]
  issues : Array[String]
}

///|
/// An empty document: no title, resolution, styles, events or extra
/// sections. Rendering it produces the canonical empty skeleton.
pub fn AssDocument::default() -> AssDocument {
  {
    title: "",
    play_res_x: 0,
    play_res_y: 0,
    script_info: [],
    styles: [],
    other_styles: [],
    events: [],
    other_events: [],
    extra_sections: [],
    issues: [],
  }
}

///|
/// First field among `names` (alias priority order) that is present in
/// `format` with a non-empty value, as `(index, value)`; `(-1, "")`
/// when none qualifies. Present-but-empty counts as absent, so an
/// empty `OutlineColour` still falls back to `TertiaryColour`.
fn ass_first_field(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
) -> (Int32, String) {
  for name in names {
    let at = ass_field_index(format, name)
    if at >= 0 && at < fields.length() && fields[at].length() > 0 {
      return (at, fields[at])
    }
  }
  (-1, "")
}

///|
fn ass_field_any(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
) -> String {
  ass_first_field(fields, format, names).1
}

///|
/// A non-empty value that fails to parse is a data problem worth
/// reporting, not silently defaulting: record it (naming the field as
/// written in the `Format:` line) and use the fallback. Empty or
/// absent fields use the fallback quietly.
fn ass_numeric_issue(
  issues : Array[String],
  line_no : Int32,
  label : String,
  value : String,
) -> Unit {
  issues.push("line \{line_no}: invalid numeric value for \{label}: '\{value}'")
}

///|
fn ass_checked_int(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
  fallback : Int32,
  line_no : Int32,
  issues : Array[String],
) -> Int32 {
  let (at, value) = ass_first_field(fields, format, names)
  if at < 0 {
    return fallback
  }
  match parse_signed_int(value) {
    Some(parsed) => parsed
    None => {
      ass_numeric_issue(issues, line_no, format[at], value)
      fallback
    }
  }
}

///|
fn ass_checked_x100(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
  fallback : Int32,
  line_no : Int32,
  issues : Array[String],
) -> Int32 {
  let (at, value) = ass_first_field(fields, format, names)
  if at < 0 {
    return fallback
  }
  match parse_decimal_x100(value) {
    Some(parsed) => parsed
    None => {
      ass_numeric_issue(issues, line_no, format[at], value)
      fallback
    }
  }
}

///|
/// Boolean style flag: ASS `-1`/`0` (any non-zero is true), plus the
/// `true`/`false`/`yes`/`no` spellings some tools write. Anything
/// else non-empty is reported and read as false.
fn ass_checked_bool(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
  line_no : Int32,
  issues : Array[String],
) -> Bool {
  let (at, value) = ass_first_field(fields, format, names)
  if at < 0 {
    return false
  }
  let lower = lower_ascii(value)
  if lower == "true" || lower == "yes" {
    true
  } else if lower == "false" || lower == "no" {
    false
  } else {
    match parse_signed_int(value) {
      Some(parsed) => parsed != 0
      None => {
        ass_numeric_issue(issues, line_no, format[at], value)
        false
      }
    }
  }
}

///|
/// Decimal colour value as `&H` plus eight uppercase hex digits,
/// interpreting the value as an unsigned 32-bit `AABBGGRR` word (so
/// SSA white `16777215` becomes `&H00FFFFFF` and `-1` becomes
/// `&HFFFFFFFF`).
fn ass_decimal_colour(value : Int32) -> String {
  let digits = "0123456789ABCDEF".to_array()
  let mut rest = value.to_int64()
  if rest < (0).to_int64() {
    rest += (2147483647).to_int64() * (2).to_int64() + (2).to_int64()
  }
  let reversed : Array[Int32] = []
  for _ in 0..<8 {
    reversed.push((rest % (16).to_int64()).to_int())
    rest /= (16).to_int64()
  }
  let out = StringBuilder()
  out.write_string("&H")
  let mut i = 7
  while i >= 0 {
    out.write_char(digits[reversed[i]])
    i -= 1
  }
  out.to_string()
}

///|
/// True for `&H` followed by 1-8 hex digits and an optional trailing
/// `&`, the colour spellings ASS/SSA actually use.
fn ass_is_hex_colour(value : String) -> Bool {
  let lower = lower_ascii(value)
  if !lower.has_prefix("&h") {
    return false
  }
  let chars = lower.to_array()
  let mut hi = chars.length()
  if hi > 2 && chars[hi - 1] == '&' {
    hi -= 1
  }
  if hi - 2 < 1 || hi - 2 > 8 {
    return false
  }
  for i in 2..<hi {
    let c = chars[i]
    if !c.is_ascii_digit() && !(c >= 'a' && c <= 'f') {
      return false
    }
  }
  true
}

///|
/// Colour field: `&H...` values are kept exactly as written, decimal
/// values are normalised by `ass_decimal_colour`, empty/absent uses
/// the fallback, and anything else is reported and kept verbatim so
/// no information is lost.
fn ass_checked_colour(
  fields : Array[String],
  format : Array[String],
  names : Array[String],
  fallback : String,
  line_no : Int32,
  issues : Array[String],
) -> String {
  let (at, value) = ass_first_field(fields, format, names)
  if at < 0 {
    return fallback
  }
  if ass_is_hex_colour(value) {
    value
  } else {
    match parse_signed_int(value) {
      Some(parsed) => ass_decimal_colour(parsed)
      None => {
        issues.push(
          "line \{line_no}: invalid colour value for \{format[at]}: '\{value}'",
        )
        value
      }
    }
  }
}

///|
/// Vertical margin with `MarginB`/`MarginT` fallback: some ASS
/// variants write bottom/top margins instead of `MarginV`. `MarginV`
/// wins when present; otherwise the margin matching the row's
/// alignment row is preferred (`prefer_top` for top-aligned styles,
/// bottom otherwise, which is also the event-row default). A present
/// but unparseable value is reported and the next candidate is tried.
fn ass_margin_v(
  fields : Array[String],
  format : Array[String],
  prefer_top : Bool,
  fallback : Int32,
  line_no : Int32,
  issues : Array[String],
) -> Int32 {
  let names = if prefer_top {
    ["marginv", "marginvertical", "margint", "marginb"]
  } else {
    ["marginv", "marginvertical", "marginb", "margint"]
  }
  for name in names {
    let at = ass_field_index(format, name)
    if at >= 0 && at < fields.length() && fields[at].length() > 0 {
      match parse_signed_int(fields[at]) {
        Some(parsed) => return parsed
        None => ass_numeric_issue(issues, line_no, format[at], fields[at])
      }
    }
  }
  fallback
}

///|
/// Event layer: the `Layer` field, or SSA's `Marked` field whose
/// values look like `Marked=0`. Unparseable non-empty values are
/// reported and read as layer 0.
fn ass_layer_value(
  fields : Array[String],
  format : Array[String],
  line_no : Int32,
  issues : Array[String],
) -> Int32 {
  let (at, value) = ass_first_field(fields, format, ["layer", "marked"])
  if at < 0 {
    return 0
  }
  let chars = value.to_array()
  let mut digits = value
  for i in 0..<chars.length() {
    if chars[i] == '=' {
      digits = trim_text(chars_slice(chars, i + 1, chars.length()))
      break
    }
  }
  match parse_signed_int(digits) {
    Some(parsed) => parsed
    None => {
      ass_numeric_issue(issues, line_no, format[at], value)
      0
    }
  }
}

///|
fn ass_default_style_format() -> Array[String] {
  [
    "Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "OutlineColour",
    "BackColour", "Bold", "Italic", "Underline", "StrikeOut", "ScaleX", "ScaleY",
    "Spacing", "Angle", "BorderStyle", "Outline", "Shadow", "Alignment", "MarginL",
    "MarginR", "MarginV", "Encoding",
  ]
}

///|
/// The 18-field SSA `[V4 Styles]` order assumed when that section has
/// no `Format:` line: no Underline/StrikeOut/Scale/Spacing/Angle, and
/// `TertiaryColour` / `AlphaLevel` where ASS has outline/alpha bytes.
fn ssa_default_style_format() -> Array[String] {
  [
    "Name", "Fontname", "Fontsize", "PrimaryColour", "SecondaryColour", "TertiaryColour",
    "BackColour", "Bold", "Italic", "BorderStyle", "Outline", "Shadow", "Alignment",
    "MarginL", "MarginR", "MarginV", "AlphaLevel", "Encoding",
  ]
}

///|
fn ass_default_event_format() -> Array[String] {
  [
    "Layer", "Start", "End", "Style", "Name", "MarginL", "MarginR", "MarginV", "Effect",
    "Text",
  ]
}

///|
/// Drop blank lines at both edges of a raw section body; internal
/// blank lines are content and stay.
fn ass_trim_blank_edges(lines : Array[String]) -> Array[String] {
  let mut lo = 0
  while lo < lines.length() && trim_text(lines[lo]).length() == 0 {
    lo += 1
  }
  let mut hi = lines.length()
  while hi > lo && trim_text(lines[hi - 1]).length() == 0 {
    hi -= 1
  }
  let out : Array[String] = []
  for i in lo..<hi {
    out.push(lines[i])
  }
  out
}

///|
fn parse_ass_style_row(
  fields : Array[String],
  format : Array[String],
  is_ssa : Bool,
  line_no : Int32,
  issues : Array[String],
) -> AssStyle {
  let d = AssStyle::default()
  // Checked in row order so issues read top-to-bottom.
  let font_name_value = ass_field_any(fields, format, ["fontname", "font"])
  let font_size_x100 = ass_checked_x100(
    fields,
    format,
    ["fontsize", "size"],
    d.font_size_x100,
    line_no,
    issues,
  )
  let primary_colour = ass_checked_colour(
    fields,
    format,
    ["primarycolour", "primarycolor"],
    d.primary_colour,
    line_no,
    issues,
  )
  let secondary_colour = ass_checked_colour(
    fields,
    format,
    ["secondarycolour", "secondarycolor"],
    d.secondary_colour,
    line_no,
    issues,
  )
  let outline_colour = ass_checked_colour(
    fields,
    format,
    ["outlinecolour", "outlinecolor", "tertiarycolour", "tertiarycolor"],
    d.outline_colour,
    line_no,
    issues,
  )
  let back_colour = ass_checked_colour(
    fields,
    format,
    ["backcolour", "backcolor", "backgroundcolour", "backgroundcolor"],
    d.back_colour,
    line_no,
    issues,
  )
  let bold = ass_checked_bool(fields, format, ["bold"], line_no, issues)
  let italic = ass_checked_bool(fields, format, ["italic"], line_no, issues)
  let underline = ass_checked_bool(
    fields,
    format,
    ["underline"],
    line_no,
    issues,
  )
  let strike_out = ass_checked_bool(
    fields,
    format,
    ["strikeout", "strikethrough"],
    line_no,
    issues,
  )
  let scale_x_x100 = ass_checked_x100(
    fields,
    format,
    ["scalex"],
    d.scale_x_x100,
    line_no,
    issues,
  )
  let scale_y_x100 = ass_checked_x100(
    fields,
    format,
    ["scaley"],
    d.scale_y_x100,
    line_no,
    issues,
  )
  let spacing_x100 = ass_checked_x100(
    fields,
    format,
    ["spacing"],
    d.spacing_x100,
    line_no,
    issues,
  )
  let angle_x100 = ass_checked_x100(
    fields,
    format,
    ["angle"],
    d.angle_x100,
    line_no,
    issues,
  )
  let border_style = ass_checked_int(
    fields,
    format,
    ["borderstyle"],
    d.border_style,
    line_no,
    issues,
  )
  let outline_x100 = ass_checked_x100(
    fields,
    format,
    ["outline", "outlinewidth"],
    d.outline_x100,
    line_no,
    issues,
  )
  let shadow_x100 = ass_checked_x100(
    fields,
    format,
    ["shadow", "shadowdepth"],
    d.shadow_x100,
    line_no,
    issues,
  )
  let alignment_raw = ass_checked_int(
    fields,
    format,
    ["alignment"],
    d.alignment,
    line_no,
    issues,
  )
  let alignment = if is_ssa {
    ssa_alignment_to_numpad(alignment_raw)
  } else {
    alignment_raw
  }
  let margin_l = ass_checked_int(
    fields,
    format,
    ["marginl", "marginleft"],
    d.margin_l,
    line_no,
    issues,
  )
  let margin_r = ass_checked_int(
    fields,
    format,
    ["marginr", "marginright"],
    d.margin_r,
    line_no,
    issues,
  )
  let margin_v = ass_margin_v(
    fields,
    format,
    alignment >= 7 && alignment <= 9,
    d.margin_v,
    line_no,
    issues,
  )
  let encoding = ass_checked_int(
    fields,
    format,
    ["encoding", "charset"],
    d.encoding,
    line_no,
    issues,
  )
  {
    name: ass_field_any(fields, format, ["name"]),
    font_name: if font_name_value.length() > 0 {
      font_name_value
    } else {
      d.font_name
    },
    font_size_x100,
    primary_colour,
    secondary_colour,
    outline_colour,
    back_colour,
    bold,
    italic,
    underline,
    strike_out,
    scale_x_x100,
    scale_y_x100,
    spacing_x100,
    angle_x100,
    border_style,
    outline_x100,
    shadow_x100,
    alignment,
    margin_l,
    margin_r,
    margin_v,
    encoding,
  }
}

///|
/// Parse a full ASS/SSA document into script info, styles, events and
/// verbatim raw sections. Field order in both tables follows each
/// section's `Format:` line (looked up by name, so reordered tables
/// work; US spellings such as `PrimaryColor`, SSA's `TertiaryColour`
/// and `Marked`, the event speaker alias `Actor`, and `MarginB` /
/// `MarginT` in place of `MarginV` are recognised). Without a
/// `Format:` line the standard ASS order is assumed, except in an SSA
/// `[V4 Styles]` section, which assumes the 18-field SSA order and
/// converts SSA alignment codes to numpad positions. `[V4++ Styles]`
/// is read like `[V4+ Styles]`, and section headers tolerate trailing
/// comments (`[Events] ;comment`).
///
/// Nothing is silently dropped: `[Fonts]`, `[Graphics]`, Aegisub and
/// unknown sections (and any preamble before the first header) are
/// kept verbatim in `extra_sections`, unusable style-section lines in
/// `other_styles`, and malformed Dialogue/Comment rows in
/// `other_events`, each with an entry in `issues`. The one exception
/// is an events `Format:` with no `Text` field: its Dialogue/Comment
/// rows cannot be interpreted at all, so they are reported once at
/// the `Format:` line and not preserved. Non-empty numeric values
/// that fail to parse are likewise reported in `issues` and replaced
/// by their defaults; empty fields default quietly.
pub fn parse_ass_document(source : String) -> AssDocument {
  let raw_lines = split_raw_lines(source)
  let mut title = ""
  let mut play_res_x = 0
  let mut play_res_y = 0
  let script_info : Array[String] = []
  let styles : Array[AssStyle] = []
  let other_styles : Array[String] = []
  let events : Array[AssEvent] = []
  let other_events : Array[String] = []
  let extra_sections : Array[AssRawSection] = []
  let issues : Array[String] = []
  let mut style_format = ass_default_style_format()
  let mut style_format_broken = false
  let mut styles_is_ssa = false
  let mut event_format = ass_default_event_format()
  // "preamble" | "script" | "styles" | "events" | "extra"
  let mut section = "preamble"
  let mut seen_events = false
  let mut extra_name = ""
  let mut extra_lines : Array[String] = []
  let mut extra_after_events = false
  for line_no in 0..<raw_lines.length() {
    let raw_line = raw_lines[line_no]
    let line = trim_text(raw_line)
    let header_name = match ass_section_name(line) {
      Some(name) => name
      None => ""
    }
    // Inside [Fonts]/[Graphics] a bracketed line such as `[FOO]` is
    // embedded data, not a header; only recognised sections end them.
    let extra_normalized = normalize_ass_section_name(extra_name)
    let in_binary_section = section == "extra" &&
      (extra_normalized == "fonts" || extra_normalized == "graphics")
    let is_header = header_name.length() > 0 &&
      (
        !in_binary_section ||
        ass_is_recognised_section(normalize_ass_section_name(header_name))
      )
    if is_header {
      if section == "extra" || section == "preamble" {
        let body = ass_trim_blank_edges(extra_lines)
        // Named sections are kept even when empty; a preamble is
        // kept only when it has content.
        if section == "extra" || body.length() > 0 {
          extra_sections.push({
            name: extra_name,
            lines: body,
            after_events: extra_after_events,
          })
        }
      }
      let normalized = normalize_ass_section_name(header_name)
      if normalized == "scriptinfo" {
        section = "script"
      } else if normalized == "v4styles" {
        section = "styles"
        styles_is_ssa = true
        style_format = ssa_default_style_format()
        style_format_broken = false
      } else if normalized == "v4+styles" || normalized == "v4++styles" {
        section = "styles"
        styles_is_ssa = false
        style_format = ass_default_style_format()
        style_format_broken = false
      } else if normalized == "events" {
        section = "events"
        seen_events = true
        event_format = ass_default_event_format()
      } else {
        section = "extra"
        extra_name = header_name
        extra_lines = []
        extra_after_events = seen_events
      }
      continue
    }
    if section == "preamble" || section == "extra" {
      extra_lines.push(raw_line)
      continue
    }
    if line.length() == 0 {
      continue
    }
    if section == "script" {
      // `Key: value` pairs; the value may itself contain colons.
      let chars = line.to_array()
      let mut colon = -1
      for i in 0..<chars.length() {
        if chars[i] == ':' {
          colon = i
          break
        }
      }
      if colon > 0 {
        let key = normalize_ass_field_name(
          trim_text(chars_slice(chars, 0, colon)),
        )
        let value = trim_text(chars_slice(chars, colon + 1, chars.length()))
        if key == "title" {
          title = value
        } else if key == "playresx" || key == "playresy" {
          match parse_signed_int(value) {
            Some(parsed) =>
              if key == "playresx" {
                play_res_x = parsed
              } else {
                play_res_y = parsed
              }
            None =>
              if value.length() > 0 {
                ass_numeric_issue(
                  issues,
                  line_no + 1,
                  if key == "playresx" {
                    "PlayResX"
                  } else {
                    "PlayResY"
                  },
                  value,
                )
              }
          }
        } else if key != "scripttype" {
          script_info.push(line)
        }
      } else {
        // Comment (`;...`) or free-form script-info line: keep verbatim.
        script_info.push(line)
      }
    } else if section == "styles" {
      if starts_with_ci(line, "Format:") {
        let parsed_format = line[7:]
          .to_owned()
          .split(",")
          .to_array()
          .map(f => trim_text(f.to_owned()))
        if ass_field_index(parsed_format, "name") < 0 {
          issues.push("line \{line_no + 1}: styles Format must include Name")
          style_format_broken = true
        } else {
          style_format = parsed_format
          style_format_broken = false
        }
      } else if starts_with_ci(line, "Style:") {
        if style_format_broken {
          // No usable field order: preserve the row verbatim; the
          // Format line already carries the diagnostic.
          other_styles.push(line)
        } else {
          let body = chars_slice(line.to_array(), 6, line.to_array().length())
          match
            split_ass_fields(body, style_format, style_format.length() - 1) {
            Some(fields) =>
              styles.push(
                parse_ass_style_row(
                  fields,
                  style_format,
                  styles_is_ssa,
                  line_no + 1,
                  issues,
                ),
              )
            None => {
              issues.push(
                "line \{line_no + 1}: Style has too few fields for the Format",
              )
              other_styles.push(line)
            }
          }
        }
      } else {
        // Comments and any other style-section line: verbatim.
        other_styles.push(line)
      }
    } else if section == "events" {
      if starts_with_ci(line, "Format:") {
        event_format = line[7:]
          .to_owned()
          .split(",")
          .to_array()
          .map(f => trim_text(f.to_owned()))
        if ass_field_index_any(event_format, ["start", "starttime"]) < 0 ||
          ass_field_index_any(event_format, ["end", "endtime"]) < 0 ||
          ass_field_index(event_format, "text") < 0 {
          issues.push(
            "line \{line_no + 1}: events Format must include Start, End and Text",
          )
        }
      } else if starts_with_ci(line, "Dialogue:") ||
        starts_with_ci(line, "Comment:") {
        let is_comment = starts_with_ci(line, "Comment:")
        let prefix_len = if is_comment { 8 } else { 9 }
        let body = chars_slice(
          line.to_array(),
          prefix_len,
          line.to_array().length(),
        )
        let text_at = ass_field_index(event_format, "text")
        if text_at < 0 {
          // Format without Text: reported at the Format line; rows
          // are not preserved (see the function documentation).
          continue
        }
        match split_ass_fields(body, event_format, text_at) {
          None => {
            issues.push(
              "line \{line_no + 1}: event has too few fields for the Format",
            )
            other_events.push(line)
          }
          Some(fields) => {
            let start = parse_ass_timestamp(
              ass_field_any(fields, event_format, ["start", "starttime"]),
            )
            let end = parse_ass_timestamp(
              ass_field_any(fields, event_format, ["end", "endtime"]),
            )
            match (start, end) {
              (Some(start_ms), Some(end_ms)) => {
                let layer = ass_layer_value(
                  fields,
                  event_format,
                  line_no + 1,
                  issues,
                )
                let margin_l = ass_checked_int(
                  fields,
                  event_format,
                  ["marginl", "marginleft"],
                  0,
                  line_no + 1,
                  issues,
                )
                let margin_r = ass_checked_int(
                  fields,
                  event_format,
                  ["marginr", "marginright"],
                  0,
                  line_no + 1,
                  issues,
                )
                let margin_v = ass_margin_v(
                  fields,
                  event_format,
                  false,
                  0,
                  line_no + 1,
                  issues,
                )
                let raw_text = fields[text_at]
                events.push({
                  index: events.length() + 1,
                  layer,
                  start_ms,
                  end_ms,
                  style: ass_field_any(fields, event_format, [
                    "style", "stylename",
                  ]),
                  name: ass_field_any(fields, event_format, [
                    "name", "actor", "speaker",
                  ]),
                  margin_l,
                  margin_r,
                  margin_v,
                  effect: ass_field_any(fields, event_format, ["effect"]),
                  raw_text,
                  text: clean_ass_text(raw_text),
                  overrides: parse_ass_overrides(raw_text),
                  is_comment,
                })
              }
              _ => {
                issues.push(
                  "line \{line_no + 1}: event has invalid Start/End time",
                )
                other_events.push(line)
              }
            }
          }
        }
      } else {
        // Picture:/Sound:/Movie:/Command: and any other event row:
        // preserved verbatim so a document round-trip loses nothing.
        other_events.push(line)
      }
    }
  }
  if section == "extra" || section == "preamble" {
    let body = ass_trim_blank_edges(extra_lines)
    if section == "extra" || body.length() > 0 {
      extra_sections.push({
        name: extra_name,
        lines: body,
        after_events: extra_after_events,
      })
    }
  }
  {
    title,
    play_res_x,
    play_res_y,
    script_info,
    styles,
    other_styles,
    events,
    other_events,
    extra_sections,
    issues,
  }
}

///|
/// Just the `[V4+ Styles]` / `[V4 Styles]` table of an ASS document.
pub fn parse_ass_styles(source : String) -> Array[AssStyle] {
  parse_ass_document(source).styles
}

///|
/// Look a style up by name (case-insensitive, as ASS renderers treat
/// style names). `None` when the table has no such style.
pub fn find_ass_style(styles : Array[AssStyle], name : String) -> AssStyle? {
  let wanted = lower_ascii(trim_text(name))
  for style in styles {
    if lower_ascii(style.name) == wanted {
      return Some(style)
    }
  }
  None
}

///|
/// Render one style as a standard-order `Style:` line. Booleans use the
/// ASS `-1`/`0` convention. Round-trips through `parse_ass_styles` when
/// placed under a `[V4+ Styles]` header with the standard `Format:`.
pub fn format_ass_style(style : AssStyle) -> String {
  let flag = fn(b : Bool) -> String { if b { "-1" } else { "0" } }
  "Style: " +
  style.name +
  "," +
  style.font_name +
  "," +
  format_x100(style.font_size_x100) +
  "," +
  style.primary_colour +
  "," +
  style.secondary_colour +
  "," +
  style.outline_colour +
  "," +
  style.back_colour +
  "," +
  flag(style.bold) +
  "," +
  flag(style.italic) +
  "," +
  flag(style.underline) +
  "," +
  flag(style.strike_out) +
  "," +
  format_x100(style.scale_x_x100) +
  "," +
  format_x100(style.scale_y_x100) +
  "," +
  format_x100(style.spacing_x100) +
  "," +
  format_x100(style.angle_x100) +
  "," +
  style.border_style.to_string() +
  "," +
  format_x100(style.outline_x100) +
  "," +
  format_x100(style.shadow_x100) +
  "," +
  style.alignment.to_string() +
  "," +
  style.margin_l.to_string() +
  "," +
  style.margin_r.to_string() +
  "," +
  style.margin_v.to_string() +
  "," +
  style.encoding.to_string()
}

///|
/// WebVTT cue settings (the `align:center position:50%` tail of a timing
/// line). Percentages are hundredths of a percent. `line` is either a
/// percentage (`line_percent_x100`) or a line number (`line_number`,
/// negative counts from the bottom), never both. Empty strings and
/// `None` mean the setting was absent or invalid.
#derive(Eq, Debug)
pub(all) struct VttCueSettings {
  vertical : String
  line_percent_x100 : Int32?
  line_number : Int32?
  line_align : String
  position_percent_x100 : Int32?
  position_align : String
  size_percent_x100 : Int32?
  align : String
  region : String
}

///|
/// No settings set: the player defaults apply.
pub fn VttCueSettings::default() -> VttCueSettings {
  {
    vertical: "",
    line_percent_x100: None,
    line_number: None,
    line_align: "",
    position_percent_x100: None,
    position_align: "",
    size_percent_x100: None,
    align: "",
    region: "",
  }
}

///|
fn parse_percent_x100(s : String) -> Int32? {
  let text = trim_text(s)
  let chars = text.to_array()
  if chars.length() == 0 || chars[chars.length() - 1] != '%' {
    return None
  }
  parse_decimal_x100(chars_slice(chars, 0, chars.length() - 1))
}

///|
/// Parse a WebVTT cue-settings string such as
/// `"align:end line:90% position:50%,center size:80% vertical:rl"`.
/// Unknown keys and invalid values are ignored (matching how browsers
/// treat settings they do not understand); valid settings around them
/// still parse. Percentages are kept as written, even outside 0-100,
/// so QC code can flag them.
pub fn parse_vtt_cue_settings(s : String) -> VttCueSettings {
  let mut vertical = ""
  let mut line_percent : Int32? = None
  let mut line_number : Int32? = None
  let mut line_align = ""
  let mut position_percent : Int32? = None
  let mut position_align = ""
  let mut size_percent : Int32? = None
  let mut align = ""
  let mut region = ""
  for token in split_whitespace(s) {
    let chars = token.to_array()
    let mut colon = -1
    for i in 0..<chars.length() {
      if chars[i] == ':' {
        colon = i
        break
      }
    }
    if colon <= 0 {
      continue
    }
    let key = lower_ascii(chars_slice(chars, 0, colon))
    let value = chars_slice(chars, colon + 1, chars.length())
    // `line` and `position` may carry a `,align` suffix.
    let parts = value.split(",").to_array().map(StringView::to_owned)
    let main = if parts.length() > 0 { parts[0] } else { "" }
    let suffix = if parts.length() > 1 { lower_ascii(parts[1]) } else { "" }
    if key == "align" {
      let v = lower_ascii(value)
      if ["start", "center", "end", "left", "right"].contains(v) {
        align = v
      }
    } else if key == "vertical" {
      let v = lower_ascii(value)
      if v == "rl" || v == "lr" {
        vertical = v
      }
    } else if key == "line" {
      match parse_percent_x100(main) {
        Some(p) => {
          line_percent = Some(p)
          line_number = None
        }
        None =>
          match parse_signed_int(main) {
            Some(n) => {
              line_number = Some(n)
              line_percent = None
            }
            None => ()
          }
      }
      if ["start", "center", "end"].contains(suffix) {
        line_align = suffix
      }
    } else if key == "position" {
      match parse_percent_x100(main) {
        Some(p) => position_percent = Some(p)
        None => ()
      }
      if ["line-left", "center", "line-right"].contains(suffix) {
        position_align = suffix
      }
    } else if key == "size" {
      match parse_percent_x100(value) {
        Some(p) => size_percent = Some(p)
        None => ()
      }
    } else if key == "region" {
      region = value
    }
  }
  {
    vertical,
    line_percent_x100: line_percent,
    line_number,
    line_align,
    position_percent_x100: position_percent,
    position_align,
    size_percent_x100: size_percent,
    align,
    region,
  }
}

///|
/// Render cue settings back to timing-line form, e.g.
/// `"line:90% position:50%,center align:end"`. Only set fields are
/// emitted; `parse_vtt_cue_settings(format_vtt_cue_settings(s)) == s`.
pub fn format_vtt_cue_settings(settings : VttCueSettings) -> String {
  let parts : Array[String] = []
  if settings.vertical.length() > 0 {
    parts.push("vertical:" + settings.vertical)
  }
  let line_suffix = if settings.line_align.length() > 0 {
    "," + settings.line_align
  } else {
    ""
  }
  match settings.line_percent_x100 {
    Some(p) => parts.push("line:" + format_x100(p) + "%" + line_suffix)
    None =>
      match settings.line_number {
        Some(n) => parts.push("line:" + n.to_string() + line_suffix)
        None => ()
      }
  }
  match settings.position_percent_x100 {
    Some(p) => {
      let suffix = if settings.position_align.length() > 0 {
        "," + settings.position_align
      } else {
        ""
      }
      parts.push("position:" + format_x100(p) + "%" + suffix)
    }
    None => ()
  }
  match settings.size_percent_x100 {
    Some(p) => parts.push("size:" + format_x100(p) + "%")
    None => ()
  }
  if settings.align.length() > 0 {
    parts.push("align:" + settings.align)
  }
  if settings.region.length() > 0 {
    parts.push("region:" + settings.region)
  }
  let out = StringBuilder()
  for i in 0..<parts.length() {
    if i > 0 {
      out.write_char(' ')
    }
    out.write_string(parts[i])
  }
  out.to_string()
}

///|
/// One `<v ...>...</v>` voice span from WebVTT cue text: the speaker
/// name, any classes (`<v.loud Roger>` gives `classes == ["loud"]`)
/// and the spoken text with inner markup stripped and entities decoded.
#derive(Eq, Debug)
pub(all) struct VttVoiceSpan {
  voice : String
  classes : Array[String]
  text : String
}

///|
/// Extract voice spans from WebVTT cue text. A span without a closing
/// `</v>` runs to the end of the text. Text outside voice spans is not
/// returned; use the cue text itself for that.
pub fn extract_vtt_voices(text : String) -> Array[VttVoiceSpan] {
  let chars = text.to_array()
  let out : Array[VttVoiceSpan] = []
  let mut i = 0
  while i + 2 < chars.length() {
    let is_voice_open = chars[i] == '<' &&
      chars[i + 1] == 'v' &&
      (
        chars[i + 2] == ' ' ||
        chars[i + 2] == '\t' ||
        chars[i + 2] == '.' ||
        chars[i + 2] == '>'
      )
    if !is_voice_open {
      i += 1
      continue
    }
    // Tag content up to '>'.
    let mut tag_end = i + 2
    while tag_end < chars.length() && chars[tag_end] != '>' {
      tag_end += 1
    }
    if tag_end >= chars.length() {
      break
    }
    let tag = trim_text(chars_slice(chars, i + 1, tag_end))
    // First token is `v` plus dot classes; the rest is the voice name.
    let tag_chars = tag.to_array()
    let mut split_at = tag_chars.length()
    for k in 0..<tag_chars.length() {
      if is_space(tag_chars[k]) {
        split_at = k
        break
      }
    }
    let head = chars_slice(tag_chars, 0, split_at)
    let voice = trim_text(chars_slice(tag_chars, split_at, tag_chars.length()))
    let classes : Array[String] = []
    for part in head.split(".").to_array().map(StringView::to_owned) {
      if part.length() > 0 && part != "v" {
        classes.push(part)
      }
    }
    // Spoken text up to </v> or the end.
    let body_start = tag_end + 1
    let mut body_end = chars.length()
    let mut next = chars.length()
    let mut j = body_start
    while j + 3 < chars.length() {
      if chars[j] == '<' &&
        chars[j + 1] == '/' &&
        chars[j + 2] == 'v' &&
        chars[j + 3] == '>' {
        body_end = j
        next = j + 4
        break
      }
      j += 1
    }
    let spoken = decode_html_entities(
      visible_text(chars_slice(chars, body_start, body_end)),
    )
    out.push({ voice, classes, text: trim_text(spoken), })
    i = next
  }
  out
}

///|
/// Extract inline WebVTT timestamps (`<00:01.500>`, karaoke-style) from
/// cue text, in milliseconds and in order of appearance.
pub fn extract_vtt_timestamps(text : String) -> Array[Int32] {
  let chars = text.to_array()
  let out : Array[Int32] = []
  let mut i = 0
  while i < chars.length() {
    if chars[i] != '<' {
      i += 1
      continue
    }
    let mut j = i + 1
    while j < chars.length() && chars[j] != '>' && chars[j] != '<' {
      j += 1
    }
    if j < chars.length() && chars[j] == '>' && j > i + 1 {
      match parse_timestamp(chars_slice(chars, i + 1, j)) {
        Some(ms) => out.push(ms)
        None => ()
      }
      i = j + 1
    } else {
      i += 1
    }
  }
  out
}

///|
/// One WebVTT cue with identifier, settings, voice spans and inline
/// timestamps exposed. `text` is the raw payload (markup kept), exactly
/// as `parse_subtitles` would return it.
#derive(Eq, Debug)
pub(all) struct VttCue {
  index : Int32
  identifier : String
  start_ms : Int32
  end_ms : Int32
  settings : VttCueSettings
  text : String
  voices : Array[VttVoiceSpan]
  timestamps : Array[Int32]
}

///|
/// A WebVTT `REGION` block definition. Percentages are hundredths of a
/// percent; anchors are `x%,y%` pairs in hundredths. `raw` keeps the
/// block body verbatim (settings lines joined by `\n`) so unknown or
/// future region settings survive a round-trip even when the typed
/// fields do not model them.
#derive(Eq, Debug)
pub(all) struct VttRegion {
  id : String
  width_percent_x100 : Int32?
  lines : Int32?
  region_anchor_x100 : (Int32, Int32)?
  viewport_anchor_x100 : (Int32, Int32)?
  scroll : String
  raw : String
}

///|
/// A WebVTT document: the header title (text after `WEBVTT`, often
/// empty), raw header metadata lines (`Kind: captions`, ...), `STYLE`
/// block bodies and `NOTE` block bodies verbatim, `REGION`
/// definitions, cues and parse issues. Block order relative to cues is
/// canonicalised on render (style/region/note blocks first, as the
/// spec requires for STYLE/REGION); content is never dropped.
#derive(Eq, Debug)
pub(all) struct VttDocument {
  header : String
  metadata : Array[String]
  styles : Array[String]
  regions : Array[VttRegion]
  notes : Array[String]
  cues : Array[VttCue]
  issues : Array[String]
}

///|
/// Parse the body lines of a `REGION` block (`id:foo`, `width:40%`,
/// `lines:3`, `regionanchor:0%,100%`, `viewportanchor:10%,90%`,
/// `scroll:up`). Unknown settings are ignored in the typed fields but
/// remain in `raw`.
pub fn parse_vtt_region(body : String) -> VttRegion {
  let mut id = ""
  let mut width : Int32? = None
  let mut lines : Int32? = None
  let mut region_anchor : (Int32, Int32)? = None
  let mut viewport_anchor : (Int32, Int32)? = None
  let mut scroll = ""
  for line in split_lines(body) {
    for token in split_whitespace(line) {
      let chars = token.to_array()
      let mut colon = -1
      for i in 0..<chars.length() {
        if chars[i] == ':' {
          colon = i
          break
        }
      }
      if colon <= 0 {
        continue
      }
      let key = lower_ascii(chars_slice(chars, 0, colon))
      let value = chars_slice(chars, colon + 1, chars.length())
      if key == "id" {
        id = value
      } else if key == "width" {
        width = parse_percent_x100(value)
      } else if key == "lines" {
        lines = parse_signed_int(value)
      } else if key == "scroll" {
        if lower_ascii(value) == "up" {
          scroll = "up"
        }
      } else if key == "regionanchor" || key == "viewportanchor" {
        let parts = value.split(",").to_array().map(StringView::to_owned)
        if parts.length() == 2 {
          match (parse_percent_x100(parts[0]), parse_percent_x100(parts[1])) {
            (Some(x), Some(y)) =>
              if key == "regionanchor" {
                region_anchor = Some((x, y))
              } else {
                viewport_anchor = Some((x, y))
              }
            _ => ()
          }
        }
      }
    }
  }
  {
    id,
    width_percent_x100: width,
    lines,
    region_anchor_x100: region_anchor,
    viewport_anchor_x100: viewport_anchor,
    scroll,
    raw: body,
  }
}

///|
/// True when a line is a WebVTT `NOTE` block start: exactly `NOTE`, or
/// `NOTE` followed by space/tab (a cue identifier like `NOTEfoo` is
/// not a comment).
fn is_vtt_note_start(line : String) -> Bool {
  if line == "NOTE" {
    true
  } else if line.has_prefix("NOTE ") || line.has_prefix("NOTE\t") {
    true
  } else {
    false
  }
}

///|
/// Parse WebVTT with cue identifiers and settings exposed. A missing
/// `WEBVTT` header is reported in `issues` but cues are still parsed,
/// so a mislabelled SRT-ish file degrades gracefully.
pub fn parse_vtt_document(source : String) -> VttDocument {
  let lines = split_lines(source)
  let mut header = ""
  let metadata : Array[String] = []
  let styles : Array[String] = []
  let regions : Array[VttRegion] = []
  let notes : Array[String] = []
  let cues : Array[VttCue] = []
  let issues : Array[String] = []
  let mut i = 0
  while i < lines.length() && lines[i].length() == 0 {
    i += 1
  }
  if i < lines.length() &&
    (
      lines[i] == "WEBVTT" ||
      lines[i].has_prefix("WEBVTT ") ||
      lines[i].has_prefix("WEBVTT\t")
    ) {
    header = trim_text(
      chars_slice(lines[i].to_array(), 6, lines[i].to_array().length()),
    )
    i += 1
    while i < lines.length() &&
          lines[i].length() > 0 &&
          lines[i].contains(":") &&
          find_arrow(lines[i]) < 0 {
      metadata.push(lines[i])
      i += 1
    }
  } else {
    issues.push("missing WEBVTT header")
  }
  let mut block_no = 0
  while i < lines.length() {
    if lines[i].length() == 0 {
      i += 1
      continue
    }
    if is_vtt_note_start(lines[i]) ||
      lines[i] == "STYLE" ||
      lines[i] == "REGION" {
      let kind = lines[i]
      let body_lines : Array[String] = []
      if is_vtt_note_start(kind) && kind.length() > 4 {
        // `NOTE comment text` on the first line is part of the body.
        body_lines.push(
          trim_text(chars_slice(kind.to_array(), 4, kind.to_array().length())),
        )
      }
      i += 1
      while i < lines.length() && lines[i].length() > 0 {
        body_lines.push(lines[i])
        i += 1
      }
      let body = join_lines(body_lines)
      if kind == "STYLE" {
        styles.push(body)
      } else if kind == "REGION" {
        regions.push(parse_vtt_region(body))
      } else {
        notes.push(body)
      }
      continue
    }
    block_no += 1
    let mut timing_at = i
    let mut identifier = ""
    if find_arrow(lines[i]) < 0 {
      identifier = lines[i]
      timing_at = i + 1
    }
    if timing_at >= lines.length() || find_arrow(lines[timing_at]) < 0 {
      issues.push("block \{block_no}: missing timing line")
      while i < lines.length() && lines[i].length() > 0 {
        i += 1
      }
      continue
    }
    let timing_line = lines[timing_at]
    let timing = parse_timing_line(timing_line)
    // Settings are everything after the end timestamp token.
    let mut settings = VttCueSettings::default()
    let arrow = find_arrow(timing_line)
    let rest = trim_text(
      chars_slice(
        timing_line.to_array(),
        arrow + 3,
        timing_line.to_array().length(),
      ),
    )
    let rest_tokens = split_whitespace(rest)
    if rest_tokens.length() > 1 {
      let tail = StringBuilder()
      for k in 1..<rest_tokens.length() {
        if k > 1 {
          tail.write_char(' ')
        }
        tail.write_string(rest_tokens[k])
      }
      settings = parse_vtt_cue_settings(tail.to_string())
    }
    i = timing_at + 1
    let text_lines : Array[String] = []
    while i < lines.length() && lines[i].length() > 0 {
      text_lines.push(lines[i])
      i += 1
    }
    match timing {
      Some((start_ms, end_ms)) => {
        let text = join_lines(text_lines)
        cues.push({
          index: cues.length() + 1,
          identifier,
          start_ms,
          end_ms,
          settings,
          text,
          voices: extract_vtt_voices(text),
          timestamps: extract_vtt_timestamps(text),
        })
      }
      None => issues.push("block \{block_no}: invalid timestamp")
    }
  }
  { header, metadata, styles, regions, notes, cues, issues, }
}

///|
/// SRT positioning coordinates from a timing line such as
/// `00:00:01,000 --> 00:00:03,000 X1:100 X2:600 Y1:400 Y2:450`
/// (a legacy extension some players honour).
#derive(Eq, Debug)
pub(all) struct SrtCoordinates {
  x1 : Int32
  x2 : Int32
  y1 : Int32
  y2 : Int32
}

///|
/// Extract SRT coordinates from a timing line or just its tail
/// (`"X1:100 X2:600 Y1:400 Y2:450"`). Keys are case-insensitive and may
/// appear in any order; all four must be present, else `None`.
pub fn parse_srt_coordinates(s : String) -> SrtCoordinates? {
  let mut x1 : Int32? = None
  let mut x2 : Int32? = None
  let mut y1 : Int32? = None
  let mut y2 : Int32? = None
  for token in split_whitespace(s) {
    let chars = token.to_array()
    if chars.length() < 4 || chars[2] != ':' {
      continue
    }
    let key = lower_ascii(chars_slice(chars, 0, 2))
    let value = parse_signed_int(chars_slice(chars, 3, chars.length()))
    match value {
      Some(v) =>
        if key == "x1" {
          x1 = Some(v)
        } else if key == "x2" {
          x2 = Some(v)
        } else if key == "y1" {
          y1 = Some(v)
        } else if key == "y2" {
          y2 = Some(v)
        }
      None => ()
    }
  }
  match (x1, x2, y1, y2) {
    (Some(a), Some(b), Some(c), Some(d)) =>
      Some({ x1: a, x2: b, y1: c, y2: d, })
    _ => None
  }
}

///|
/// Render SRT coordinates in timing-line tail form.
pub fn format_srt_coordinates(coords : SrtCoordinates) -> String {
  "X1:\{coords.x1} X2:\{coords.x2} Y1:\{coords.y1} Y2:\{coords.y2}"
}

///|
/// One SRT cue with the file's own numbering and positioning
/// coordinates exposed. `index` is sequential from 1 (as elsewhere in
/// this package); `source_index` is the number written in the file, or
/// 0 when the block had no numeric identifier.
#derive(Eq, Debug)
pub(all) struct SrtCue {
  index : Int32
  source_index : Int32
  start_ms : Int32
  end_ms : Int32
  coordinates : SrtCoordinates?
  text : String
}

///|
/// Result of `parse_srt_detailed`.
#derive(Eq, Debug)
pub(all) struct SrtOutcome {
  cues : Array[SrtCue]
  issues : Array[String]
}

///|
/// Parse SRT keeping source numbering and `X1:`/`Y1:` coordinates,
/// which `parse_subtitles` flattens away. Malformed blocks are
/// reported in `issues` exactly as in `parse_subtitles`.
pub fn parse_srt_detailed(source : String) -> SrtOutcome {
  let lines = split_lines(source)
  let cues : Array[SrtCue] = []
  let issues : Array[String] = []
  let mut i = 0
  let mut block_no = 0
  while i < lines.length() {
    if lines[i].length() == 0 {
      i += 1
      continue
    }
    block_no += 1
    let mut timing_at = i
    let mut source_index = 0
    if find_arrow(lines[i]) < 0 {
      source_index = match parse_uint(lines[i]) {
        Some(v) => v
        None => 0
      }
      timing_at = i + 1
    }
    if timing_at >= lines.length() || find_arrow(lines[timing_at]) < 0 {
      issues.push("block \{block_no}: missing timing line")
      while i < lines.length() && lines[i].length() > 0 {
        i += 1
      }
      continue
    }
    let timing_line = lines[timing_at]
    let timing = parse_timing_line(timing_line)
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
          source_index,
          start_ms,
          end_ms,
          coordinates: parse_srt_coordinates(timing_line),
          text: join_lines(text_lines),
        })
      None => issues.push("block \{block_no}: invalid timestamp")
    }
  }
  { cues, issues, }
}
