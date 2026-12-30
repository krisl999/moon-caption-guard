// Learn more about moon.mod configuration:
// https://docs.moonbitlang.com/en/latest/toolchain/moon/module.html
//
// To add a dependency, run this command in your terminal:
//   moon add moonbitlang/x
//
// Or manually declare it in `import`, for example:
// import {
//   "moonbitlang/x@0.4.6",
// }

name = "krisl999/moon_caption_guard"

version = "0.12.0"

readme = "README.mbt.md"

repository = "https://github.com/krisl999/moon-caption-guard"

license = "Apache-2.0"

keywords = [ "subtitle", "srt", "webvtt", "ass", "caption", "qc", "video" ]

preferred_target = "wasm"

description = "Subtitle parsing, quality checks and repair primitives for SRT/WebVTT/ASS in pure MoonBit"
