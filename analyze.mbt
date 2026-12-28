///|
/// Detect the subtitle format of `source` without fully parsing it:
/// `"ass"` when an `[Events]` section (or `[Script Info]` plus
/// `Dialogue:` lines) is present, `"vtt"` for a `WEBVTT` header,
/// `"srt"` when a timing line (`-->`) is present, else `"unknown"`.
/// The detection mirrors `parse_subtitles`, so the two never disagree
/// about which parser a document goes through.
pub fn detect_format(source : String) -> String {
  let lines = split_lines(source)
  let mut has_timing = false
  let mut first_content = ""
  for line in lines {
    if first_content.length() == 0 && line.length() > 0 {
      first_content = line
    }
    if find_arrow(line) >= 0 {
      has_timing = true
    }
  }
  if looks_like_ass(lines) {
    "ass"
  } else if first_content.has_prefix("WEBVTT") {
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
  let mut on_screen = (0).to_int64()
  let mut chars_total = (0).to_int64()
  let mut timed_chars = (0).to_int64()
  let mut max_cps_x10 = 0
  for i in 0..<cues.length() {
    let cue = cues[i]
    if i == 0 || cue.start_ms < first_start {
      first_start = cue.start_ms
    }
    if i == 0 || cue.end_ms > last_end {
      last_end = cue.end_ms
    }
    let duration = cue.end_ms - cue.start_ms
    let chars = visible_char_count(cue.text)
    chars_total += chars.to_int64()
    if duration > 0 {
      on_screen += duration.to_int64()
      timed_chars += chars.to_int64()
      let cps64 = chars.to_int64() * 10000 / duration.to_int64()
      let cps_x10 = if cps64 > (2147483647).to_int64() {
        2147483647
      } else {
        cps64.to_int()
      }
      if cps_x10 > max_cps_x10 {
        max_cps_x10 = cps_x10
      }
    }
  }
  let avg64 = if on_screen > (0).to_int64() {
    timed_chars * 10000 / on_screen
  } else {
    (0).to_int64()
  }
  let cap = fn(v : Int64) -> Int32 {
    if v > (2147483647).to_int64() {
      2147483647
    } else {
      v.to_int()
    }
  }
  {
    cue_count: cues.length(),
    first_start_ms: first_start,
    last_end_ms: last_end,
    total_on_screen_ms: cap(on_screen),
    total_visible_chars: cap(chars_total),
    avg_cps_x10: cap(avg64),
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
  // Fast path: both tracks in start order (the normal case for two
  // subtitle tracks) allows a two-pointer sweep with the same greedy
  // result as the quadratic scan below. A secondary cue ending at or
  // before the current primary start can never match a later primary.
  let mut both_sorted = true
  for i in 1..<primary.length() {
    if primary[i].start_ms < primary[i - 1].start_ms {
      both_sorted = false
    }
  }
  for i in 1..<secondary.length() {
    if secondary[i].start_ms < secondary[i - 1].start_ms {
      both_sorted = false
    }
  }
  if both_sorted {
    let mut j = 0
    for cue in primary {
      while j < secondary.length() && secondary[j].end_ms <= cue.start_ms {
        j += 1
      }
      if j < secondary.length() && secondary[j].start_ms < cue.end_ms {
        used[j] = true
        matched += 1
        j += 1
      } else {
        missing.push(cue.index)
      }
    }
    let extra : Array[Int32] = []
    for k in 0..<secondary.length() {
      if !used[k] {
        extra.push(secondary[k].index)
      }
    }
    return {
      matched,
      missing_in_secondary: missing,
      extra_in_secondary: extra,
    }
  }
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
