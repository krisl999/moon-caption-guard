// MoonCaptionGuard reproducible benchmark.
//
// Generates deterministic large subtitle documents in memory (no files, no
// network, fixed templates + a fixed-seed LCG), then times the public API:
// generation, parsing (flat and spec-layer), QC, repair and rendering.
// Every timed operation returns a checksum that is printed, and the parsed /
// repaired results are verified before timing, so a fast-but-wrong run
// cannot pass silently.
//
// Usage:
//   moon run bench --target native --release           # full: 1k/10k/50k cues
//   moon run bench --target native --release -- quick  # 1k/10k cues only
//
// Output is a Markdown table (median of the timed repetitions after one
// warm-up run, plus the minimum). See docs/BENCHMARKS.md for recorded runs.

///|
/// Deterministic pseudo-random source (Numerical Recipes LCG constants).
/// Same seed on every run and every target, so inputs are reproducible.
struct Lcg {
  mut state : Int64
}

///|
fn Lcg::next(self : Lcg, bound : Int32) -> Int32 {
  self.state = (self.state * 1664525L + 1013904223L) & 0xFFFFFFFFL
  ((self.state >> 16) % bound.to_int64()).to_int()
}

///|
/// Sentence templates resembling course / meeting subtitles. Chinese and
/// English alternate; lengths vary so reading-speed and line-length checks
/// do realistic work.
fn template_text(i : Int32, rng : Lcg) -> String {
  let zh = [
    "这一节我们先把时间轴的基本概念讲清楚", "注意看屏幕右上角的波形图，峰值就是说话的起点",
    "如果两条字幕重叠，播放器通常只会显示其中一条", "阅读速度太快时，观众会来不及看完就被下一条替换",
    "我们把阈值设为每秒十个字，这是中文的常用范围", "修复时优先后移后面的字幕，而不是截断前面的",
    "导出之前记得检查一遍间隔和最短显示时长", "这一条是故意写得比较长的，用来测试拆行逻辑是否稳定",
  ]
  let en = [
    "In this lesson we first clarify the basic timing concepts", "Watch the waveform in the corner; peaks mark speech onsets",
    "When two cues overlap, most players only show one of them", "If reading speed is too high, viewers cannot finish the line",
    "We set the threshold to twenty characters per second here", "Repair shifts the later cue instead of truncating the earlier",
    "Before exporting, check the gaps and minimum durations again", "This line is deliberately longer to exercise the wrap logic",
  ]
  let pick = rng.next(8)
  let base = if i % 2 == 0 { zh[pick] } else { en[pick] }
  // Every 17th cue carries simple markup, like real-world files do.
  if i % 17 == 16 {
    "<i>" + base + "</i>"
  } else if i % 11 == 10 {
    // Every 11th cue is two lines.
    base +
    "\n" +
    (if i % 2 == 0 { "第二行补充说明" } else { "second line note" })
  } else {
    base
  }
}

///|
/// A clean, well-spaced cue list: ~3s per cue, >=200ms gaps. 50,000 cues
/// is roughly 50 hours of media, far beyond any single real file; it exists
/// to show scaling, not to mimic one movie.
fn make_clean_cues(n : Int32) -> Array[@lib.Cue] {
  let rng = Lcg::{ state: 20261228L, }
  let cues : Array[@lib.Cue] = []
  let mut start = 1000
  for i in 0..<n {
    let duration = 2600 + rng.next(900)
    cues.push({
      index: i + 1,
      start_ms: start,
      end_ms: start + duration,
      text: template_text(i, rng),
    })
    start += duration + 200 + rng.next(400)
  }
  cues
}

///|
/// The same cues with realistic damage injected, still in start order:
/// every 10th cue flashes for 300ms, every 7th starts 500ms early and
/// overlaps its predecessor. This is what `auto_fix` has to repair.
fn make_messy_cues(clean : Array[@lib.Cue]) -> Array[@lib.Cue] {
  let out : Array[@lib.Cue] = []
  for i in 0..<clean.length() {
    let cue = clean[i]
    let mut start = cue.start_ms
    let mut end = cue.end_ms
    if i % 10 == 9 {
      end = start + 300
    }
    if i % 7 == 6 && i > 0 {
      start -= 500
    }
    out.push({ index: cue.index, start_ms: start, end_ms: end, text: cue.text, })
  }
  out
}

///|
/// Generate an SRT document from scratch (what a transcription pipeline
/// would hand to the parser). Timed separately as `generate_srt`.
fn generate_srt(n : Int32) -> String {
  @lib.to_srt(make_clean_cues(n))
}

///|
fn checksum_cues(cues : Array[@lib.Cue]) -> Int32 {
  let mut sum = cues.length()
  for cue in cues {
    sum = (sum + cue.start_ms % 1009 + cue.end_ms % 917 + cue.text.length()) %
      1000003
  }
  sum
}

///|
fn fmt_ms(microseconds : Double) -> String {
  let total_us = microseconds.round().to_int()
  let ms = total_us / 1000
  let frac = total_us % 1000
  let frac_text = if frac < 10 {
    "00\{frac}"
  } else if frac < 100 {
    "0\{frac}"
  } else {
    "\{frac}"
  }
  "\{ms}.\{frac_text}"
}

///|
/// Time `op`: one warm-up run, then `reps` timed runs; print one Markdown
/// row with median/min milliseconds, throughput and the op checksum.
fn bench_op(label : String, n : Int32, reps : Int32, op : () -> Int32) -> Unit {
  let mut checksum = op() // warm-up, also proves the op runs
  let samples : Array[Double] = []
  for _ in 0..<reps {
    let start = @core_bench.monotonic_clock_start()
    checksum = op()
    samples.push(@core_bench.monotonic_clock_end(start))
  }
  samples.sort()
  let median = samples[samples.length() / 2]
  let min = samples[0]
  let cues_per_sec = if median > 0.0 {
    (n.to_double() * 1000000.0 / median).round().to_int()
  } else {
    0
  }
  println(
    "| \{label} | \{n} | \{reps} | \{fmt_ms(median)} | \{fmt_ms(min)} | \{cues_per_sec} | \{checksum} |",
  )
}

///|
fn fail(message : String) -> Unit {
  println("BENCH VERIFICATION FAILED: \{message}")
  @env.exit(1)
}

///|
fn bench_size(n : Int32, reps : Int32) -> Unit {
  let clean = make_clean_cues(n)
  let messy = make_messy_cues(clean)
  let srt_text = @lib.to_srt(clean)
  let vtt_text = @lib.to_vtt(clean)
  let ass_text = @lib.to_ass(clean)

  // Verify correctness on the exact inputs that are about to be timed.
  let parsed = @lib.parse_subtitles(srt_text)
  if parsed.cues.length() != n || parsed.issues.length() != 0 {
    fail(
      "SRT round-trip: \{parsed.cues.length()} cues, \{parsed.issues.length()} issues, expected \{n}/0",
    )
  }
  let parsed_vtt = @lib.parse_vtt_document(vtt_text)
  if parsed_vtt.cues.length() != n || parsed_vtt.issues.length() != 0 {
    fail("VTT document parse mismatch at n=\{n}")
  }
  let parsed_ass = @lib.parse_ass_document(ass_text)
  if parsed_ass.events.length() != n || parsed_ass.issues.length() != 0 {
    fail("ASS document parse mismatch at n=\{n}")
  }
  let messy_diags = @lib.validate(messy)
  if messy_diags.length() == 0 {
    fail("messy input unexpectedly produced no diagnostics at n=\{n}")
  }
  let fixed = @lib.auto_fix_with_report(messy)
  for d in @lib.validate(fixed.cues) {
    if d.code == "overlap" ||
      d.code == "gap_too_small" ||
      d.code == "non_positive_duration" ||
      d.code == "duration_too_short" ||
      d.code == "out_of_order" {
      fail("auto_fix left a \{d.code} diagnostic at n=\{n}")
    }
  }
  println(
    "<!-- n=\{n}: srt=\{srt_text.length()} chars, vtt=\{vtt_text.length()} chars, ass=\{ass_text.length()} chars, messy diagnostics=\{messy_diags.length()}, fix changes=\{fixed.changes.length()} -->",
  )

  bench_op("generate_srt", n, reps, () => generate_srt(n).length() % 1000003)
  bench_op("parse_srt", n, reps, () => {
    let outcome = @lib.parse_subtitles(srt_text)
    checksum_cues(outcome.cues) + outcome.issues.length()
  })
  bench_op("parse_vtt", n, reps, () => {
    let outcome = @lib.parse_subtitles(vtt_text)
    checksum_cues(outcome.cues) + outcome.issues.length()
  })
  bench_op("parse_ass", n, reps, () => {
    let outcome = @lib.parse_ass(ass_text)
    checksum_cues(outcome.cues) + outcome.issues.length()
  })
  bench_op("parse_vtt_document (spec layer)", n, reps, () => {
    let doc = @lib.parse_vtt_document(vtt_text)
    doc.cues.length() + doc.issues.length()
  })
  bench_op("parse_ass_document (spec layer)", n, reps, () => {
    let doc = @lib.parse_ass_document(ass_text)
    doc.events.length() + doc.styles.length() + doc.issues.length()
  })
  bench_op("validate (default)", n, reps, () => @lib.validate(clean).length())
  bench_op("validate (zh preset)", n, reps, () => {
    @lib.validate(clean, options=@lib.QcOptions::chinese_preset()).length()
  })
  bench_op("auto_fix_with_report (messy, sorted)", n, reps, () => {
    let outcome = @lib.auto_fix_with_report(messy)
    checksum_cues(outcome.cues) + outcome.changes.length()
  })
  bench_op("wrap_lines (zh preset)", n, reps, () => {
    let outcome = @lib.wrap_lines(
      clean,
      options=@lib.QcOptions::chinese_preset(),
    )
    checksum_cues(outcome.cues) + outcome.changes.length()
  })
  bench_op("extend_for_reading_speed (zh)", n, reps, () => {
    let outcome = @lib.extend_for_reading_speed(
      messy,
      options=@lib.QcOptions::chinese_preset(),
    )
    checksum_cues(outcome.cues) + outcome.changes.length()
  })
  bench_op("to_srt", n, reps, () => @lib.to_srt(clean).length() % 1000003)
  bench_op("to_vtt", n, reps, () => @lib.to_vtt(clean).length() % 1000003)
  bench_op("to_ass", n, reps, () => @lib.to_ass(clean).length() % 1000003)
  bench_op("diagnostics_json (messy)", n, reps, () => {
    @lib.diagnostics_json({ cues: messy, issues: [], }, messy_diags).length() %
    1000003
  })
  bench_op("pipeline parse+validate+fix+to_srt", n, reps, () => {
    let outcome = @lib.parse_subtitles(srt_text)
    let _diags = @lib.validate(outcome.cues)
    let repaired = @lib.auto_fix(outcome.cues)
    @lib.to_srt(repaired).length() % 1000003 + _diags.length()
  })
}

///|
/// Worst-case shapes, benched separately because they scale differently:
/// `auto_fix` on reversed input (insertion sort) and `align_check`
/// (greedy pairwise matching). Sizes are capped so the run stays short.
fn bench_worst_cases(quick : Bool) -> Unit {
  let sizes = if quick { [1000, 5000] } else { [1000, 5000, 10000] }
  for n in sizes {
    let clean = make_clean_cues(n)
    let reversed : Array[@lib.Cue] = []
    for i in 0..<n {
      reversed.push(clean[n - 1 - i])
    }
    let secondary = @lib.shift(clean, 100)
    let aligned = @lib.align_check(clean, secondary)
    if aligned.matched != n {
      fail("align_check matched \{aligned.matched}/\{n}")
    }
    let reps = if n <= 1000 { 7 } else if n <= 5000 { 3 } else { 3 }
    bench_op("auto_fix_with_report (reversed input)", n, reps, () => {
      let outcome = @lib.auto_fix_with_report(reversed)
      checksum_cues(outcome.cues) + outcome.changes.length()
    })
    bench_op("align_check (zh vs shifted track)", n, reps, () => {
      let outcome = @lib.align_check(clean, secondary)
      outcome.matched +
      outcome.missing_in_secondary.length() +
      outcome.extra_in_secondary.length()
    })
  }
}

///|
fn main {
  let quick = @env.args().contains("quick")
  println("# MoonCaptionGuard benchmark")
  println("")
  println(
    "Deterministic in-memory inputs (fixed seed 20261228, zh/en templates, markup every 17th cue).",
  )
  println("One warm-up run, then the stated repetitions; median and min in ms.")
  println("")
  println(
    "| operation | cues | reps | median ms | min ms | cues/sec (median) | checksum |",
  )
  println("| --- | ---: | ---: | ---: | ---: | ---: | ---: |")
  bench_size(1000, 15)
  bench_size(10000, 7)
  if !quick {
    bench_size(50000, 3)
  }
  bench_worst_cases(quick)
  println("")
  println("All verification checks passed.")
}
