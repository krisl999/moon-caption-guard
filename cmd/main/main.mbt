///|
/// MoonCaptionGuard CLI: check, fix, convert and inspect SRT / WebVTT /
/// ASS subtitle files.
///
/// Examples:
///   moon run cmd/main --target native -- examples/messy.srt
///   moon run cmd/main --target native -- --preset zh --strict subs.srt
///   moon run cmd/main --target native -- --fix -o fixed.srt subs.srt
///   moon run cmd/main --target native -- --format ass -o subs.ass subs.srt
///   cat subs.vtt | moon run cmd/main --target native -- --json -
/// With no input file it runs a small built-in demo instead.
///
/// Exit codes: 0 = ok, 1 = quality check failed (errors, parse issues,
/// or warnings under `--strict`; alignment gaps under `--compare`),
/// 2 = usage or file I/O error. That makes `--json` / `--sarif` output
/// plus the exit code directly usable as a CI gate.

///|
async fn eprintln(msg : String) -> Unit {
  @stdio.stderr.write(@utf8.encode("\{msg}\n")) catch {
    _ => ()
  }
}

///|
async fn write_stdout(text : String) -> Unit {
  @stdio.stdout.write(@utf8.encode(text)) catch {
    _ => ()
  }
}

///|
fn flag(matches : @argparse.Matches, key : String) -> Bool {
  matches.flags.get(key).unwrap_or(false)
}

///|
fn option(matches : @argparse.Matches, key : String) -> String? {
  match matches.values.get(key) {
    Some(values) => values.get(0)
    None => None
  }
}

///|
fn parse_cli_int(raw : String) -> Int32? {
  let chars = raw.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = 1
  if chars[0] == '-' {
    sign = -1
    i = 1
  } else if chars[0] == '+' {
    i = 1
  }
  if i >= chars.length() {
    return None
  }
  let mut value = 0
  while i < chars.length() {
    if !chars[i].is_ascii_digit() {
      return None
    }
    value = value * 10 + (chars[i].to_int() - '0'.to_int())
    i += 1
  }
  Some(sign * value)
}

///|
async fn int_option(matches : @argparse.Matches, key : String) -> Int32? {
  match option(matches, key) {
    None => None
    Some(raw) =>
      match parse_cli_int(raw) {
        Some(value) => Some(value)
        None => {
          eprintln("error: --\{key} expects an integer, got '\{raw}'")
          @env.exit(2)
        }
      }
  }
}

///|
async fn read_input(path : String) -> String {
  if path == "-" {
    let bytes = @stdio.stdin.read_all() catch {
      err => {
        eprintln("error: failed to read stdin: \{Repr(err)}")
        @env.exit(2)
      }
    }
    @utf8.decode(bytes) catch {
      _ => {
        eprintln("error: stdin is not valid UTF-8 text")
        @env.exit(2)
      }
    }
  } else {
    @fs.read_text(path) catch {
      err => {
        eprintln("error: failed to read '\{path}': \{Repr(err)}")
        @env.exit(2)
      }
    }
  }
}

///|
async fn write_output(path : String?, text : String) -> Unit {
  match path {
    None | Some("-") => write_stdout(text)
    Some(out_path) =>
      @fs.write_text(out_path, text) catch {
        err => {
          eprintln("error: failed to write '\{out_path}': \{Repr(err)}")
          @env.exit(2)
        }
      }
  }
}

///|
fn render(cues : Array[@lib.Cue], format : String) -> String {
  match format {
    "vtt" => @lib.to_vtt(cues)
    "ass" => @lib.to_ass(cues)
    _ => @lib.to_srt(cues)
  }
}

///|
fn format_from_path(path : String) -> String {
  let lower = path.to_lower()
  if lower.has_suffix(".vtt") {
    "vtt"
  } else if lower.has_suffix(".ass") || lower.has_suffix(".ssa") {
    "ass"
  } else {
    "srt"
  }
}

///|
fn run_demo() -> Unit {
  let sample = "1\n00:00:01,000 --> 00:00:03,000\nHello world\n\n" +
    "2\n00:00:03,050 --> 00:00:03,600\nThis cue flashes by far too quickly to read\n\n" +
    "3\n00:00:03,500 --> 00:00:06,000\nAnd this one overlaps the previous cue\n"
  let outcome = @lib.parse_subtitles(sample)
  let diagnostics = @lib.validate(outcome.cues)
  println(@lib.markdown_report(outcome, diagnostics))
  let fixed = @lib.auto_fix_with_report(outcome.cues)
  println("--- auto-fix changes ---")
  for change in fixed.changes {
    println("- " + change)
  }
  println("--- repaired subtitles (WebVTT) ---")
  println(@lib.to_vtt(fixed.cues))
  println("--- repaired subtitles (ASS) ---")
  println(@lib.to_ass(fixed.cues, title="MoonCaptionGuard demo"))
  println("--- diagnostics (JSON, for CI) ---")
  println(@lib.diagnostics_json(outcome, diagnostics))
  println("--- run with --help to check your own subtitle files ---")
}

///|
async fn main {
  let cmd = @argparse.Command(
    "moon-caption-guard",
    version="0.7.0",
    about="Check, fix, convert and inspect SRT / WebVTT / ASS subtitles. Exit 0 ok, 1 quality check failed, 2 usage/IO error. No input file runs a built-in demo.",
    flags=[
      FlagArg(
        "fix",
        long="fix",
        about="Repair timing problems (sort, clamp, extend, de-overlap, renumber) and write the result",
      ),
      FlagArg(
        "info",
        long="info",
        about="Print format and statistics instead of a QC report",
      ),
      FlagArg(
        "json",
        long="json",
        about="Print diagnostics as JSON (check mode, for CI)",
      ),
      FlagArg(
        "sarif",
        long="sarif",
        about="Print diagnostics as SARIF 2.1.0 (check mode, for GitHub code scanning)",
      ),
      FlagArg(
        "strict",
        long="strict",
        about="Fail (exit 1) on warnings too, not only errors",
      ),
      FlagArg(
        "extend",
        long="extend",
        about="Extend too-fast cues into the following gap so reading speed fits (never moves start times)",
      ),
      FlagArg(
        "strip-markup",
        long="strip-markup",
        about="Remove <i>/<font> and ASS override markup from cue text",
      ),
      FlagArg(
        "remove-empty",
        long="remove-empty",
        about="Drop cues with no visible text and renumber",
      ),
      FlagArg(
        "wrap",
        long="wrap",
        about="Re-wrap lines longer than the line limit at punctuation",
      ),
      FlagArg(
        "quiet",
        short='q',
        long="quiet",
        about="Suppress the auto-fix change log on stderr",
      ),
      FlagArg(
        "demo",
        long="demo",
        about="Run the built-in demo (same as giving no input file)",
      ),
    ],
    options=[
      OptionArg(
        "output",
        short='o',
        long="output",
        about="Write fixed/converted subtitles to this path (default: stdout)",
      ),
      OptionArg(
        "format",
        long="format",
        about="Output format for --fix / conversion: srt, vtt or ass (default: from --output extension, else srt). Giving --format without --fix converts without repairing",
      ),
      OptionArg(
        "preset",
        long="preset",
        default_values=["default"],
        about="QC preset: default, zh, short, course or film",
      ),
      OptionArg(
        "shift",
        long="shift",
        allow_hyphen_values=true,
        about="Shift every cue by this many milliseconds (may be negative)",
      ),
      OptionArg(
        "scale",
        long="scale",
        about="Scale all timestamps by NUM/DEN for frame-rate conversion, e.g. --scale 23976/25000 (23.976fps timing onto 25fps video)",
      ),
      OptionArg(
        "compare",
        long="compare",
        about="Second subtitle track to alignment-check against the input (check mode)",
      ),
      OptionArg(
        "min-duration",
        long="min-duration",
        about="Override minimum cue duration in ms",
      ),
      OptionArg(
        "max-duration",
        long="max-duration",
        about="Override maximum cue duration in ms",
      ),
      OptionArg(
        "min-gap",
        long="min-gap",
        about="Override minimum gap between cues in ms",
      ),
      OptionArg(
        "max-cps",
        long="max-cps",
        about="Override maximum reading speed in visible chars/sec",
      ),
      OptionArg(
        "max-line",
        long="max-line",
        about="Override maximum visible chars per line",
      ),
      OptionArg(
        "max-lines",
        long="max-lines",
        about="Override maximum lines per cue",
      ),
    ],
    positionals=[
      PositionArg(
        "input",
        num_args=ValueRange(lower=0, upper=1),
        about="Subtitle file (.srt/.vtt/.ass), or '-' for stdin",
      ),
    ],
  )
  let matches = cmd.parse(env=@env.get_env_vars())
  let input_path = option(matches, "input")
  if flag(matches, "demo") || input_path is None {
    run_demo()
    return
  }
  let path = input_path.unwrap()
  let preset_name = option(matches, "preset").unwrap_or("default")
  let base_options = match @lib.QcOptions::preset(preset_name) {
    Some(options) => options
    None => {
      eprintln(
        "error: unknown preset '\{preset_name}' (use default, zh, short, course or film)",
      )
      @env.exit(2)
    }
  }
  let options : @lib.QcOptions = {
    min_duration_ms: int_option(matches, "min-duration").unwrap_or(
      base_options.min_duration_ms,
    ),
    max_duration_ms: int_option(matches, "max-duration").unwrap_or(
      base_options.max_duration_ms,
    ),
    min_gap_ms: int_option(matches, "min-gap").unwrap_or(
      base_options.min_gap_ms,
    ),
    max_chars_per_second: int_option(matches, "max-cps").unwrap_or(
      base_options.max_chars_per_second,
    ),
    max_line_chars: int_option(matches, "max-line").unwrap_or(
      base_options.max_line_chars,
    ),
    max_lines: int_option(matches, "max-lines").unwrap_or(
      base_options.max_lines,
    ),
  }
  let source = read_input(path)
  let outcome = @lib.parse_subtitles(source)
  let shift_ms = int_option(matches, "shift").unwrap_or(0)
  let cues = if shift_ms != 0 {
    @lib.shift(outcome.cues, shift_ms)
  } else {
    outcome.cues
  }
  let shifted_outcome : @lib.ParseOutcome = { cues, issues: outcome.issues, }
  if flag(matches, "info") {
    write_stdout("format: \{@lib.detect_format(source)}\n")
    write_stdout(@lib.stats_report(@lib.stats(cues)))
    if outcome.issues.length() > 0 {
      println("parse issues: \{outcome.issues.length()}")
      for issue in outcome.issues {
        println("- \{issue}")
      }
      @env.exit(1)
    }
    return
  }
  let format_option = option(matches, "format")
  let scale_option = option(matches, "scale")
  if flag(matches, "fix") ||
    flag(matches, "extend") ||
    flag(matches, "strip-markup") ||
    flag(matches, "remove-empty") ||
    flag(matches, "wrap") ||
    scale_option is Some(_) ||
    format_option is Some(_) {
    let output_path = option(matches, "output")
    let format = match format_option {
      Some(name) =>
        if name == "srt" || name == "vtt" || name == "ass" {
          name
        } else {
          eprintln("error: unknown format '\{name}' (use srt, vtt or ass)")
          @env.exit(2)
        }
      None =>
        match output_path {
          Some(out_path) => format_from_path(out_path)
          None => "srt"
        }
    }
    let mut result_cues = cues
    match scale_option {
      Some(raw) => {
        let parts = raw.split("/").to_array()
        let ratio = if parts.length() == 2 {
          match
            (
              parse_cli_int(parts[0].to_owned()),
              parse_cli_int(parts[1].to_owned()),
            ) {
            (Some(num), Some(den)) if num > 0 && den > 0 => Some((num, den))
            _ => None
          }
        } else {
          None
        }
        match ratio {
          Some((num, den)) =>
            result_cues = @lib.scale_timing(result_cues, num, den)
          None => {
            eprintln(
              "error: --scale expects NUM/DEN with positive integers, got '\{raw}'",
            )
            @env.exit(2)
          }
        }
      }
      None => ()
    }
    if flag(matches, "fix") {
      let fixed = @lib.auto_fix_with_report(cues, options~)
      result_cues = fixed.cues
      if !flag(matches, "quiet") {
        for change in fixed.changes {
          eprintln(change)
        }
      }
    }
    // Text/timing refinements, in a fixed documented order:
    // strip markup, drop empty cues, extend fast cues, then wrap.
    let report = async fn(changes : Array[String]) {
      if !flag(matches, "quiet") {
        for change in changes {
          eprintln(change)
        }
      }
    }
    if flag(matches, "strip-markup") {
      let stripped = @lib.strip_markup(result_cues)
      result_cues = stripped.cues
      report(stripped.changes)
    }
    if flag(matches, "remove-empty") {
      let cleaned = @lib.remove_empty_cues(result_cues)
      result_cues = cleaned.cues
      report(cleaned.changes)
    }
    if flag(matches, "extend") {
      let extended = @lib.extend_for_reading_speed(result_cues, options~)
      result_cues = extended.cues
      report(extended.changes)
    }
    if flag(matches, "wrap") {
      let wrapped = @lib.wrap_lines(result_cues, options~)
      result_cues = wrapped.cues
      report(wrapped.changes)
    }
    write_output(output_path, render(result_cues, format))
    if outcome.issues.length() > 0 {
      eprintln(
        "warning: \{outcome.issues.length()} parse issue(s); unparseable blocks were dropped",
      )
      @env.exit(1)
    }
    return
  }
  // Check mode (default).
  let diagnostics = @lib.validate(cues, options~)
  if flag(matches, "json") {
    println(@lib.diagnostics_json(shifted_outcome, diagnostics))
  } else if flag(matches, "sarif") {
    println(@lib.diagnostics_sarif(shifted_outcome, diagnostics, uri=path))
  } else {
    write_stdout(@lib.markdown_report(shifted_outcome, diagnostics))
  }
  let mut failed = outcome.issues.length() > 0
  for d in diagnostics {
    match d.severity {
      Error => failed = true
      Warning => if flag(matches, "strict") { failed = true }
    }
  }
  match option(matches, "compare") {
    Some(other_path) => {
      let other = @lib.parse_subtitles(read_input(other_path))
      let alignment = @lib.align_check(cues, other.cues)
      write_stdout(@lib.alignment_report(alignment))
      if alignment.missing_in_secondary.length() > 0 ||
        alignment.extra_in_secondary.length() > 0 ||
        other.issues.length() > 0 {
        failed = true
      }
    }
    None => ()
  }
  if failed {
    @env.exit(1)
  }
}
