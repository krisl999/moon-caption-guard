# Changelog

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
