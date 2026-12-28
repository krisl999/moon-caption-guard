// Document-level renderers: the inverse of `parse_ass_document`,
// `parse_vtt_document` and `parse_srt_detailed` in `spec.mbt`.
//
// Unlike `to_ass` / `to_vtt` / `to_srt`, which render the flattened
// `Cue` model, these keep the structure the detailed parsers exposed:
// ASS style tables and per-event fields, WebVTT header metadata, cue
// identifiers and settings, and SRT source numbering and positioning
// coordinates. Rendering is canonicalising, not byte-preserving: field
// order, spacing and blank lines are normalised, so
// `render(parse(render(parse(source)))) == render(parse(source))`
// (idempotent) rather than `render(parse(source)) == source`.

///|
/// ASS `raw_text` is a single physical line. Parser-produced values
/// already are; for hand-built events, turn real line breaks into the
/// ASS `\N` escape (CRLF counts once) instead of emitting extra lines
/// that would be lost or misread on reparse. Everything else, override
/// blocks included, is kept verbatim.
fn ass_document_raw_text(raw_text : String) -> String {
  let chars = raw_text.to_array()
  let out = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    if chars[i] == '\r' || chars[i] == '\n' {
      out.write_string("\\N")
      if chars[i] == '\r' && i + 1 < chars.length() && chars[i + 1] == '\n' {
        i += 1 // CRLF is a single break
      }
    } else {
      out.write_char(chars[i])
    }
    i += 1
  }
  out.to_string()
}

///|
/// Render a whole ASS document, preserving everything
/// `parse_ass_document` exposes: title, play resolution, the full
/// style table, every event including `Comment:` rows, layer, style,
/// speaker name, margins, effect and the untouched `raw_text`
/// (override tags and `\N` escapes included), and the verbatim raw
/// sections (`[Fonts]`, `[Graphics]`, Aegisub and unknown sections),
/// which are written before `[Events]` or after it according to
/// `after_events`; the preamble (empty section name) goes back to the
/// very top.
///
/// Honest limits, all consequences of what the struct does not hold
/// or of the ASS format itself:
///
/// - `issues` are diagnostics, not document content, and are not
///   rendered. Other `[Script Info]` lines, unusable style-section
///   lines and non-Dialogue/Comment event rows are written back
///   verbatim from `script_info` / `other_styles` / `other_events`
///   (after the parsed styles/events, so interleaving is lost, and a
///   preserved malformed row is diagnosed again on reparse);
///   `ScriptType: v4.00+` is always written. Raw sections keep their
///   body verbatim but move to the canonical position for their
///   `after_events` flag, and trailing comments on their original
///   header line are not kept.
/// - An empty title and a play resolution of 0 mean "absent" in the
///   parser, so they are omitted rather than invented (no default
///   1920x1080); each dimension is written only when non-zero, and
///   reparsing yields 0 for the omitted one. An empty style table
///   likewise stays empty: no `Default` style is fabricated.
/// - Times go through `format_ass_timestamp`, so they are rounded to
///   centiseconds (ASS has no millisecond precision) and negative
///   values clamp to zero: `start_ms` 1005 reparses as 1010.
/// - Style/event fields are written verbatim in the standard field
///   order, so hand-built values must not contain commas or newlines
///   in `name` / `style` / `effect`-style fields, and leading or
///   trailing spaces are trimmed on reparse. Parser-produced
///   documents always satisfy this. A real newline in `raw_text`
///   becomes `\N`.
///
/// For a parser-produced document whose times are whole centiseconds,
/// `parse_ass_document(to_ass_document(doc))` equals `doc` except for
/// `issues`, which come back empty for a well-formed render (a
/// document carrying preserved malformed rows in `other_styles` /
/// `other_events` is diagnosed again for those rows). Hand-built raw
/// sections must use a non-empty name that is not a recognised
/// section (`Events`, `V4+ Styles`, ...) and contains no `]` or
/// newline, or they will be read back as that section.
pub fn to_ass_document(doc : AssDocument) -> String {
  let out = StringBuilder()
  // Preamble (empty section name) first, then the canonical sections.
  for section in doc.extra_sections {
    if section.name.length() == 0 && section.lines.length() > 0 {
      for line in section.lines {
        out.write_string(line + "\n")
      }
      out.write_string("\n")
    }
  }
  out.write_string("[Script Info]\n")
  if doc.title.length() > 0 {
    out.write_string("Title: " + doc.title + "\n")
  }
  out.write_string("ScriptType: v4.00+\n")
  for line in doc.script_info {
    out.write_string(line + "\n")
  }
  if doc.play_res_x != 0 {
    out.write_string("PlayResX: \{doc.play_res_x}\n")
  }
  if doc.play_res_y != 0 {
    out.write_string("PlayResY: \{doc.play_res_y}\n")
  }
  out.write_string("\n[V4+ Styles]\n")
  out.write_string(
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n",
  )
  for style in doc.styles {
    out.write_string(format_ass_style(style) + "\n")
  }
  for line in doc.other_styles {
    out.write_string(line + "\n")
  }
  for section in doc.extra_sections {
    if section.name.length() > 0 && !section.after_events {
      out.write_string("\n[" + section.name + "]\n")
      for line in section.lines {
        out.write_string(line + "\n")
      }
    }
  }
  out.write_string("\n[Events]\n")
  out.write_string(
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n",
  )
  for event in doc.events {
    let kind = if event.is_comment { "Comment: " } else { "Dialogue: " }
    out.write_string(
      kind +
      event.layer.to_string() +
      "," +
      format_ass_timestamp(event.start_ms) +
      "," +
      format_ass_timestamp(event.end_ms) +
      "," +
      event.style +
      "," +
      event.name +
      "," +
      event.margin_l.to_string() +
      "," +
      event.margin_r.to_string() +
      "," +
      event.margin_v.to_string() +
      "," +
      event.effect +
      "," +
      ass_document_raw_text(event.raw_text) +
      "\n",
    )
  }
  for line in doc.other_events {
    out.write_string(line + "\n")
  }
  for section in doc.extra_sections {
    if section.name.length() > 0 && section.after_events {
      out.write_string("\n[" + section.name + "]\n")
      for line in section.lines {
        out.write_string(line + "\n")
      }
    }
  }
  out.to_string()
}

///|
/// Render a whole WebVTT document, preserving everything
/// `parse_vtt_document` exposes: the header title (text after
/// `WEBVTT`, written back after one space, so a parsed header of
/// `"- settings demo"` renders as `WEBVTT - settings demo`), the raw
/// header metadata lines, and each cue's identifier, settings and
/// payload text (voice spans and inline timestamps ride along inside
/// `text`, from which they are re-derived on reparse).
///
/// Honest limits:
///
/// - `issues` are not rendered. `STYLE` / `REGION` / `NOTE` blocks
///   are written back (in that order) before the first cue, whatever
///   their original position; a `NOTE` body that itself starts with a
///   blank line cannot be represented and is not produced by the
///   parser.
/// - Settings are written by `format_vtt_cue_settings` in its
///   canonical order; an orphan `line_align` / `position_align` with
///   no line / position value (only reachable from a malformed
///   settings string such as `line:foo,center`) is dropped.
/// - Metadata lines are written verbatim directly under the header,
///   so hand-built ones must contain a `:` and no `-->` to be read
///   back as metadata, as parser-produced ones always do. Cue
///   identifiers must be a single line without `-->` and must not
///   start with `NOTE` or be exactly `STYLE` / `REGION`.
/// - Cue text is written verbatim; blank lines inside it would end
///   the cue on reparse, and each line is trimmed there, matching
///   what the parser produced. Negative times clamp to zero via
///   `format_timestamp`.
///
/// For a parser-produced document,
/// `parse_vtt_document(to_vtt_document(doc))` equals `doc` except for
/// `issues`, which come back empty for a well-formed render. An
/// empty document renders as just `"WEBVTT\n\n"`.
pub fn to_vtt_document(doc : VttDocument) -> String {
  let out = StringBuilder()
  if doc.header.length() > 0 {
    out.write_string("WEBVTT " + doc.header + "\n")
  } else {
    out.write_string("WEBVTT\n")
  }
  for line in doc.metadata {
    out.write_string(line + "\n")
  }
  out.write_string("\n")
  for body in doc.styles {
    out.write_string("STYLE\n" + body + "\n\n")
  }
  for region in doc.regions {
    out.write_string("REGION\n" + region.raw + "\n\n")
  }
  for body in doc.notes {
    if body.length() == 0 {
      out.write_string("NOTE\n\n")
    } else {
      out.write_string("NOTE\n" + body + "\n\n")
    }
  }
  for cue in doc.cues {
    if cue.identifier.length() > 0 {
      out.write_string(cue.identifier + "\n")
    }
    out.write_string(
      format_timestamp(cue.start_ms, vtt=true) +
      " --> " +
      format_timestamp(cue.end_ms, vtt=true),
    )
    let settings = format_vtt_cue_settings(cue.settings)
    if settings.length() > 0 {
      out.write_string(" " + settings)
    }
    out.write_string("\n" + cue.text + "\n\n")
  }
  out.to_string()
}

///|
/// Render SRT from `parse_srt_detailed` output, preserving the
/// file's own cue numbering and positioning coordinates, which
/// `to_srt` renumbers and drops. A cue whose `source_index` is 0
/// (the block had no numeric identifier) is numbered with its
/// sequential `index` instead, so every rendered block carries a
/// number; non-positive hand-built values take the same path.
/// Duplicate or out-of-order source numbers are kept as written.
///
/// `issues` are not rendered. Cue text is written verbatim, so blank
/// lines inside it would end the cue on reparse and each line is
/// trimmed there, matching what the parser produced; negative times
/// clamp to zero via `format_timestamp`. An outcome with no cues
/// renders as the empty string.
///
/// For a parser-produced outcome with all `source_index > 0`,
/// `parse_srt_detailed(to_srt_detailed(outcome))` equals `outcome`
/// except for `issues`; a 0 `source_index` reparses as the `index`
/// that was written for it, after which rendering is stable.
pub fn to_srt_detailed(outcome : SrtOutcome) -> String {
  let out = StringBuilder()
  for cue in outcome.cues {
    let number = if cue.source_index > 0 { cue.source_index } else { cue.index }
    out.write_string("\{number}\n")
    out.write_string(
      format_timestamp(cue.start_ms) + " --> " + format_timestamp(cue.end_ms),
    )
    match cue.coordinates {
      Some(coords) => out.write_string(" " + format_srt_coordinates(coords))
      None => ()
    }
    out.write_string("\n" + cue.text + "\n\n")
  }
  out.to_string()
}
