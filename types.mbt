// MoonCaptionGuard: subtitle parsing, quality checks and safe repair
// primitives for SRT / WebVTT / ASS, implemented in pure MoonBit.
//
// The library is deliberately I/O-free: callers pass subtitle text in and
// receive cues, diagnostics or rendered text back. That keeps the same code
// usable from a CLI, a Wasm page, or another MoonBit package.

///|
/// One subtitle cue. Times are milliseconds from the start of the media.
#derive(Eq, Debug)
pub(all) struct Cue {
  index : Int32
  start_ms : Int32
  end_ms : Int32
  text : String
}

///|
/// Severity of a quality diagnostic.
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// A single quality problem found in a cue. `code` is stable and machine
/// readable; `message` is meant for humans.
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  cue_index : Int32
  severity : Severity
  code : String
  message : String
}

///|
/// Result of parsing a subtitle document. Malformed blocks are reported in
/// `issues` instead of aborting the whole parse, so a QC tool can still show
/// everything that did parse.
#derive(Eq, Debug)
pub(all) struct ParseOutcome {
  cues : Array[Cue]
  issues : Array[String]
}

///|
/// Tunable quality thresholds. Use `QcOptions::default()` and override the
/// fields that a particular platform or language needs.
#derive(Eq, Debug)
pub(all) struct QcOptions {
  min_duration_ms : Int32
  max_duration_ms : Int32
  min_gap_ms : Int32
  max_chars_per_second : Int32
  max_line_chars : Int32
  max_lines : Int32
}

///|
/// Defaults aimed at general web video: at least 0.8s on screen, at most 7s,
/// a small gap between cues, 20 visible chars/sec, 42 chars per line and at
/// most two lines per cue.
pub fn QcOptions::default() -> QcOptions {
  {
    min_duration_ms: 800,
    max_duration_ms: 7000,
    min_gap_ms: 80,
    max_chars_per_second: 20,
    max_line_chars: 42,
    max_lines: 2,
  }
}

///|
/// Preset tuned for Simplified Chinese subtitles.
///
/// A Chinese character carries roughly a whole syllable/word of meaning,
/// so comfortable reading speed is far lower than for alphabetic text:
/// streaming timed-text guides for Chinese typically allow about 9-10
/// characters per second and 16-18 characters per line. This preset takes
/// the slightly relaxed end of that range (10 chars/sec, 18 chars/line),
/// keeps cues on screen at least a second so viewers can fixate, and uses
/// a 100ms minimum gap. Tighten `max_chars_per_second` towards 9 for
/// film/drama, or relax it for fast-paced short video.
pub fn QcOptions::chinese_preset() -> QcOptions {
  {
    min_duration_ms: 1000,
    max_duration_ms: 7000,
    min_gap_ms: 100,
    max_chars_per_second: 10,
    max_line_chars: 18,
    max_lines: 2,
  }
}

///|
/// Preset for fast-paced short video (vertical feeds): viewers skim, so
/// reading speed and line length relax, but cues must not linger.
pub fn QcOptions::short_video_preset() -> QcOptions {
  {
    min_duration_ms: 600,
    max_duration_ms: 4000,
    min_gap_ms: 40,
    max_chars_per_second: 25,
    max_line_chars: 24,
    max_lines: 2,
  }
}

///|
/// Preset for course / lecture recordings: dense terminology needs more
/// time on screen and longer lines are acceptable on a desktop player.
pub fn QcOptions::course_preset() -> QcOptions {
  {
    min_duration_ms: 1200,
    max_duration_ms: 9000,
    min_gap_ms: 120,
    max_chars_per_second: 16,
    max_line_chars: 48,
    max_lines: 2,
  }
}

///|
/// Preset for film / drama: the strictest reading speed, following
/// theatrical timed-text practice (about 17 chars/sec for alphabetic
/// text; combine with `chinese_preset` values for Chinese film subs).
pub fn QcOptions::film_preset() -> QcOptions {
  {
    min_duration_ms: 1000,
    max_duration_ms: 7000,
    min_gap_ms: 80,
    max_chars_per_second: 17,
    max_line_chars: 42,
    max_lines: 2,
  }
}

///|
/// Look a preset up by name: `"default"`, `"zh"` / `"chinese"`,
/// `"short"` / `"short-video"`, `"course"` or `"film"`. Returns `None`
/// for unknown names so CLI front-ends can report a usage error.
pub fn QcOptions::preset(name : String) -> QcOptions? {
  match name {
    "default" => Some(QcOptions::default())
    "zh" | "chinese" => Some(QcOptions::chinese_preset())
    "short" | "short-video" => Some(QcOptions::short_video_preset())
    "course" => Some(QcOptions::course_preset())
    "film" => Some(QcOptions::film_preset())
    _ => None
  }
}
