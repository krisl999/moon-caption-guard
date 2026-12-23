///|
/// Runnable demo: parse a small SRT sample, run QC and print the report.
/// Run with `moon run cmd/main` from the project root.
fn main {
  let sample = "1\n00:00:01,000 --> 00:00:03,000\nHello world\n\n" +
    "2\n00:00:03,050 --> 00:00:03,600\nThis cue flashes by far too quickly to read\n\n" +
    "3\n00:00:03,500 --> 00:00:06,000\nAnd this one overlaps the previous cue\n"
  let outcome = @lib.parse_subtitles(sample)
  let diagnostics = @lib.validate(outcome.cues)
  println(@lib.markdown_report(outcome, diagnostics))
  println("--- repaired timing (shifted +500ms, as WebVTT) ---")
  println(@lib.to_vtt(@lib.shift(outcome.cues, 500)))
}
