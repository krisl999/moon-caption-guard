# Changelog

## 0.12.0

- First mooncakes.io release. The registry does not currently enable
  publishing major versions greater than 0, so the package version is
  0.12.0; the code and features are the same as the internal 1.2.0
  milestone described below.

## 1.2.0

- ASS document fidelity completed: `[Fonts]` / `[Graphics]` / unknown
  and Aegisub sections preserved verbatim (`AssDocument.extra_sections`,
  `AssRawSection`), unknown/bad style rows in `other_styles`, bad
  Dialogue/Comment rows kept in `other_events`, section headers tolerate
  trailing comments, `[V4++ Styles]` parsed. SSA semantics converted on
  the way to ASS (alignment numbering, TertiaryColour, decimal colours,
  SSA default Format). `AssStyle.scale_x/scale_y` became
  `scale_x_x100/scale_y_x100` (breaking); invalid numeric fields now
  report issues instead of silently defaulting.
- CLI honesty: usage errors exit 2, mode conflicts and flag-without-input
  are rejected instead of silently ignored, transform results are
  re-validated (residual errors exit 1), pipeline order is
  scale -> shift everywhere. `visible_text` is linear and no longer
  swallows literal `<3 you >` text; entities and U+3000 count correctly;
  `extend_for_reading_speed` is safe on unordered input; saturation in
  fix/shift/scale is logged, never wraps. `validate` uses Int64
  durations, blank lines do not count as display lines,
  `line_too_long` carries the line number, `out_of_order` compares
  against the latest start seen.

- Web demo fidelity download: the bridge `analyze` result gains a
  `preserved` field (`{format, text}`) with the same-format document
  re-render (`to_ass_document` / `to_vtt_document` /
  `to_srt_detailed`), so the conversion tab previews/copies/downloads
  the preserved rendering (styles, settings, STYLE/REGION/NOTE,
  source numbering/coordinates) when the target format matches the
  input; cross-format conversion and fixed-result export stay flat
  and are now explicitly labelled lossy in the page. One-click
  `regions.vtt` sample added. Web repair pipeline order unified to
  scale -> shift -> auto_fix -> strip -> remove-empty -> extend ->
  wrap. Engine bundle rebuilt (~407KB).
- Documentation corrections: eleven diagnostic categories including
  `negative_start` (also in the `auto_fix` guarantee), literal
  `<...>`/`{...}` text is not markup, stale pre-1.1.0 benchmark rows
  annotated, CLI modes completed (`--inspect`/`--styles`/
  `--settings`/`--preserve`/`--demo`), `document.mbt` added to the
  architecture file map, web flat-export disclosure in README.
  Tests 115 -> 138 (104 blackbox + 34 property; final count
  calibrated at release).

## 1.1.0

- WebVTT `STYLE` / `REGION` / `NOTE` blocks are preserved
  (`VttDocument.styles/regions/notes`, typed `VttRegion` +
  `parse_vtt_region`) and written back by `to_vtt_document`; strict
  `WEBVTT`/`NOTE` header recognition (`WEBVTTXYZ`, `NOTEfoo` are no
  longer magic). ASS `script_info` extra lines and `other_events`
  (Picture/Sound/Movie/Command rows) round-trip likewise. Note:
  `AssDocument`/`VttDocument` gained fields.
- `validate` overlap/gap sweep in start-time order: non-adjacent and
  unsorted overlaps are caught, O(n log n). `auto_fix` sorting and
  sorted-track `align_check` are no longer quadratic.
- `visible_char_count` counts grapheme clusters; new
  `visible_display_width` (East Asian width).
- Fixes from adversarial audit: CLI `--fix --scale` no longer drops
  the scale; `extend_for_reading_speed` never shortens a cue;
  `shift`/`scale_timing`/CLI integer parsing saturate or reject
  instead of wrapping Int32; `--json/--sarif --compare` keeps stdout
  machine-readable; web demo invalid thresholds keep last valid
  values, spec/issue lists are capped, verdict accounts for parse
  issues.
- Adversarial-audit fixes: astral-plane characters (emoji/CJK ext)
  no longer truncated by UTF-16/code-point index mixing; literal
  `<...>`/`{...}` text is not treated as markup; ASS detection no
  longer triggers on cue text; missing blank-line separators recover
  the next cue; `wrap_lines` is linear and grapheme-aware; `auto_fix`
  saturates at the Int32 ceiling and preserves duration when clamping
  negative starts; exact CPS comparison; new `negative_start`
  diagnostic; render blank-line/title injection guards; CLI usage
  errors for conflicting modes and invalid thresholds. Tests 103 -> 115.

## 1.0.0

- Document-level round-trip rendering (`document.mbt`):
  `to_ass_document` / `to_vtt_document` / `to_srt_detailed` write the
  spec layer back out (ASS styles, event metadata and comments,
  WebVTT header/identifiers/settings, SRT source numbering and
  coordinates); rendering is idempotent. CLI `--preserve` exposes it.
- Overflow guards: over-wide timestamps, coordinates, percentages,
  style decimals and HTML entities are rejected/kept verbatim instead
  of silently wrapping Int32.
- Web demo polish: full keyboard/ARIA support, empty/error states,
  one-click realistic samples, health/issue-composition views,
  mobile layout. New examples `film-bilingual.srt`,
  `course-markup.vtt`. Tests 86 -> 103.

## 0.9.0

- CLI `--inspect`: structured spec detail per format (ASS styles and
  event metadata with override tags, WebVTT header/settings/voices/
  inline timestamps, SRT numbering/coordinates).
- Web demo spec panel showing the same structured detail.
- Reproducible benchmark (`bench/`, deterministic inputs, correctness
  checks before timing) with recorded numbers in `docs/BENCHMARKS.md`;
  `docs/ARCHITECTURE.md` and `docs/SPEC_COVERAGE.md`.
- Realistic course subtitle pair `examples/course-zh.srt` /
  `course-en.srt`.

## 0.8.0

- Web demo (`web/`): real MoonBit compiled to JS calling this library
  (bridge package in `web/bridge/`), paste/drop subtitles, QC report,
  one-click fix, conversion and download, fully offline.
- Spec-depth layer (`spec.mbt`, all additive): ASS style table
  parsing/formatting, `parse_ass_document` with event metadata
  (Style/Name/Margin/Effect), structured override-tag extraction
  (pos/move/an/fad/colour), WebVTT `parse_vtt_document` preserving
  cue identifiers and settings, voice/timestamp tag extraction, SRT
  coordinates and `parse_srt_detailed`, HTML entity codec,
  BOM/CRLF/lone-CR handling.
- Tests 39 -> 86: 13 new spec tests plus 34 property/fuzz tests
  (200-500 deterministic random cases each, ~10k cases per target).
- Examples: `styled.ass`, `settings.vtt`.

## 0.7.0

- Library: `extend_for_reading_speed` (extend too-fast cues into the
  following gap, capped by next cue and max duration, shortfall
  reported), `scale_timing` (frame-rate conversion ratio, rounded to
  ms), `strip_markup`, `remove_empty_cues`. All additive; no existing
  behaviour changed.
- CLI: `--extend`, `--strip-markup`, `--remove-empty`, `--scale
  NUM/DEN`; `--wrap` now also works without `--fix`. Fixed pipeline
  order: scale, shift, fix, strip, remove-empty, extend, wrap.
- Examples: `clean.vtt`, `markup.srt`. Tests 32 -> 39.

## 0.6.0

- Real CLI in `cmd/main` (native): check / `--fix` / `--info` /
  conversion modes, file and stdin input, `--output`, `--format`,
  `--preset`, `--shift`, `--compare`, threshold overrides, `--json` /
  `--sarif` reports, exit codes 0/1/2 for CI gating. No input file
  still runs the built-in demo.
- Library: `detect_format`, `stats` / `stats_report`,
  `align_check` / `alignment_report` (bilingual track alignment),
  `wrap_lines` (re-wrap over-long lines at punctuation),
  `diagnostics_sarif` (SARIF 2.1.0), and short-video / course / film
  QC presets with `QcOptions::preset` lookup.
- Examples: `clean.srt`, `clean-en.srt` (alignment pair for
  `clean.ass`), `long-line.srt` (wrap demo). Tests 25 -> 32.

## 0.5.0

- Split the single source file into `types` / `parse` / `qc` / `fix` /
  `render`; tests 21 -> 25 covering every diagnostic code; README
  install/structure/CI sections; mooncakes publish metadata ready.

## 0.4.0

- ASS/SSA export `to_ass` (SRT/WebVTT/ASS now interconvertible),
  JSON diagnostics export, upgraded demo and example subtitles.

## 0.3.0

- ASS/SSA parsing with custom `Format:` order, Chinese reading-speed
  preset.

## 0.2.0

- `auto_fix` timing repair with change report.

## 0.1.0

- SRT/WebVTT parsing, QC rules, Markdown report, shift and conversion.
