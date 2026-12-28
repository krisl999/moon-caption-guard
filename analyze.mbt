///|
/// Detect the subtitle format of `source` without fully parsing it:
/// `"ass"` when an `[Events]` section (or `[Script Info]` plus
/// `Dialogue:` lines) is present, `"vtt"` for a `WEBVTT` header,
/// `"srt"` when a timing line (`-->`) is present, else `"unknown"`.
/// The detection mirrors `parse_subtitles`, so the two never disagree
/// about which parser a document goes through.
pub fn detect_format(source : String) -> String {
  let lines = split_lines(source)
  let mut has_events = false
  let mut has_script_info = false
  let mut has_dialogue = false
  let mut has_timing = false
  for line in lines {
    let lower = lower_ascii(line)
    if lower == "[events]" {
      has_events = true
    } else if lower == "[script info]" {
      has_script_info = true
    } else if lower.has_prefix("dialogue:") {
      has_dialogue = true
    }
    if find_arrow(line) >= 0 {
      has_timing = true
    }
  }
  if has_events || (has_script_info && has_dialogue) {
    "ass"
  } else if lines.length() > 0 &&
    (
      lines[0].has_prefix("WEBVTT") ||
      (lines.length() > 1 && lines[1].has_prefix("WEBVTT"))
    ) {
    "vtt"
  } else if has_timing {
    "srt"
  } else {
    "unknown"
  }
}

///|
/// Aggregate numbers describing a cue list, for `--info`-style summaries
/// and dashboards. Rates are stored multiplied by 10 (`avg_cps_x10` of
/// 123 means 12.3 visible chars/sec) so the library stays float-free.
#derive(Eq, Debug)
pub(all) struct SubtitleStats {
  cue_count : Int32
  first_start_ms : Int32
  last_end_ms : Int32
  total_on_screen_ms : Int32
  total_visible_chars : Int32
  avg_cps_x10 : Int32
  max_cps_x10 : Int32
}

///|
/// Compute `SubtitleStats` for `cues`. Cues with non-positive duration
/// still count towards the totals but are skipped for reading-speed
/// rates. An empty list yields all zeros.
pub fn stats(cues : Array[Cue]) -> SubtitleStats {
  let mut first_start = 0
  let mut last_end = 0
  let mut on_screen = 0
  let mut chars_total = 0
  let mut max_cps_x10 = 0
  for i in 0..<cues.length() {
    let cue = cues[i]
    if i == 0 || cue.start_ms < first_start {
      first_start = cue.start_ms
    }
    if cue.end_ms > last_end {
      last_end = cue.end_ms
    }
    let duration = cue.end_ms - cue.start_ms
    let chars = visible_char_count(cue.text)
    chars_total += chars
    if duration > 0 {
      on_screen += duration
      let cps_x10 = chars * 10000 / duration
      if cps_x10 > max_cps_x10 {
        max_cps_x10 = cps_x10
      }
    }
  }
  let avg_cps_x10 = if on_screen > 0 {
    chars_total * 10000 / on_screen
  } else {
    0
  }
  {
    cue_count: cues.length(),
    first_start_ms: first_start,
    last_end_ms: last_end,
    total_on_screen_ms: on_screen,
    total_visible_chars: chars_total,
    avg_cps_x10,
    max_cps_x10,
  }
}

///|
fn format_cps_x10(value : Int32) -> String {
  "\{value / 10}.\{value % 10}"
}

///|
/// Render `SubtitleStats` as a short human-readable summary (one
/// `key: value` per line), as printed by the CLI `--info` mode.
pub fn stats_report(s : SubtitleStats) -> String {
  "cues: \{s.cue_count}\n" +
  "first cue starts: \{format_timestamp(s.first_start_ms)}\n" +
  "last cue ends: \{format_timestamp(s.last_end_ms)}\n" +
  "total on-screen: \{s.total_on_screen_ms}ms\n" +
  "visible chars: \{s.total_visible_chars}\n" +
  "average reading speed: \{format_cps_x10(s.avg_cps_x10)} chars/sec\n" +
  "fastest cue: \{format_cps_x10(s.max_cps_x10)} chars/sec\n"
}

///|
/// Result of comparing two subtitle tracks that should share one
/// timeline (e.g. a Chinese and an English track of the same video).
/// Cue indices refer to each track's own `Cue.index`.
#derive(Eq, Debug)
pub(all) struct AlignmentOutcome {
  matched : Int32
  missing_in_secondary : Array[Int32]
  extra_in_secondary : Array[Int32]
}

///|
/// Check that every cue in `primary` has a counterpart in `secondary`
/// (and vice versa). Two cues are counterparts when their time ranges
/// overlap; matching is greedy in cue order and each secondary cue can
/// cover at most one primary cue, so a merged or split translation
/// shows up as missing/extra entries instead of silently passing.
pub fn align_check(
  primary : Array[Cue],
  secondary : Array[Cue],
) -> AlignmentOutcome {
  let used : Array[Bool] = []
  for _ in secondary {
    used.push(false)
  }
  let missing : Array[Int32] = []
  let mut matched = 0
  for cue in primary {
    let mut found = -1
    for j in 0..<secondary.length() {
      let other = secondary[j]
      if !used[j] && other.start_ms < cue.end_ms && cue.start_ms < other.end_ms {
        found = j
        break
      }
    }
    if found >= 0 {
      used[found] = true
      matched += 1
    } else {
      missing.push(cue.index)
    }
  }
  let extra : Array[Int32] = []
  for j in 0..<secondary.length() {
    if !used[j] {
      extra.push(secondary[j].index)
    }
  }
  { matched, missing_in_secondary: missing, extra_in_secondary: extra, }
}

///|
/// Render an `AlignmentOutcome` as a short human-readable summary.
pub fn alignment_report(outcome : AlignmentOutcome) -> String {
  let out = StringBuilder()
  out.write_string("matched cues: \{outcome.matched}\n")
  out.write_string(
    "missing in secondary: \{outcome.missing_in_secondary.length()}",
  )
  if outcome.missing_in_secondary.length() > 0 {
    out.write_string(" (cue")
    for index in outcome.missing_in_secondary {
      out.write_string(" \{index}")
    }
    out.write_string(")")
  }
  out.write_string("\n")
  out.write_string("extra in secondary: \{outcome.extra_in_secondary.length()}")
  if outcome.extra_in_secondary.length() > 0 {
    out.write_string(" (cue")
    for index in outcome.extra_in_secondary {
      out.write_string(" \{index}")
    }
    out.write_string(")")
  }
  out.write_string("\n")
  out.to_string()
}
