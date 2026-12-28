// MoonCaptionGuard web studio — UI only.
//
// Every subtitle computation (parse / validate / auto-fix / convert /
// report / align) runs in the MoonBit library compiled to JS
// (moon-caption-guard.js, built from web/bridge). This file only
// collects input, calls globalThis.MoonCaptionGuard, and renders the
// JSON it returns. No subtitle logic is reimplemented here; the only
// mappings below are display labels (Chinese names for diagnostic
// codes and change-log lines the library returns in English).
"use strict";

const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ── 示例（与仓库 examples/ 中的文件一致）─────────────────────────────
const EXAMPLES = {
  messy: {
    name: "messy.srt",
    text: `1
00:00:01,000 --> 00:00:03,000
大家好，欢迎来到今天的课程

2
00:00:03,050 --> 00:00:03,600
这一条闪得太快根本来不及看完

3
00:00:03,500 --> 00:00:06,000
这一条又和上一条重叠了
`,
  },
  clean: {
    name: "clean.srt",
    text: `1
00:00:01,000 --> 00:00:03,000
大家好，欢迎来到今天的课程

2
00:00:03,500 --> 00:00:06,000
这一条时间轴是干净的
`,
  },
  vtt: {
    name: "clean.vtt",
    text: `WEBVTT

NOTE clean WebVTT sample with identifier and cue settings

intro
00:00:01.000 --> 00:00:03.000 align:center
大家好，欢迎来到今天的课程

00:00:03.500 --> 00:00:06.000
这一条时间轴是干净的
`,
  },
  ass: {
    name: "clean.ass",
    text: `[Script Info]
Title: Clean demo
ScriptType: v4.00+

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,40,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.00,0:00:03.00,Default,,0,0,0,,大家好，欢迎来到今天的课程
Dialogue: 0,0:00:03.50,0:00:06.00,Default,,0,0,0,,这一条时间轴是干净的
`,
  },
  styled: {
    name: "styled.ass",
    text: `[Script Info]
Title: Styled demo
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,2,0,2,20,20,30,1
Style: Title,Arial,72,&H0000FFFF,&H000000FF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,3,1,8,20,20,40,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.00,0:00:03.50,Title,,0,0,0,,{\\pos(960,120)\\fad(200,200)}MoonCaptionGuard 演示
Dialogue: 0,0:00:04.00,0:00:06.50,Default,Narrator,0,0,0,,{\\an2\\c&H00FF00&}带样式与定位的字幕，逗号保留
`,
  },
  settings: {
    name: "settings.vtt",
    text: `WEBVTT - settings demo

NOTE
Cue settings, voice and timestamp tags demo.

intro
00:00:01.000 --> 00:00:03.500 align:center position:50% line:90% size:80%
<v Narrator>欢迎使用 <b>MoonCaptionGuard</b></v>

00:00:04.000 --> 00:00:06.500 align:start position:10%
第二条 <00:00:05.000>带时间戳标签
`,
  },
  regions: {
    name: "regions.vtt",
    text: `WEBVTT - region and style demo
Kind: captions
Language: zh-CN

STYLE
::cue { background: rgba(0,0,0,0.75); color: #fff }
::cue(.highlight) { color: #ffd75e }

REGION
id:fred width:40% lines:3 regionanchor:0%,100% viewportanchor:10%,90% scroll:up

NOTE
Region + STYLE preservation demo for --preserve / --inspect.

00:00:01.000 --> 00:00:03.500 region:fred align:start
<c.highlight>区域字幕</c>，样式与区域定义都会保留。

00:00:04.000 --> 00:00:06.500
普通 cue，往返不丢 STYLE / REGION / NOTE。
`,
  },
  longline: {
    name: "long-line.srt",
    text: `1
00:00:01,000 --> 00:00:05,000
大家好，欢迎来到今天的课程，这一节我们讲字幕质检与自动修复

2
00:00:05,500 --> 00:00:08,000
短句不用拆
`,
  },
  markup: {
    name: "markup.srt",
    text: `1
00:00:01,000 --> 00:00:03,000
<i>带斜体标记的一条</i>

2
00:00:03,500 --> 00:00:06,000
<font color="yellow">带颜色标记的一条</font>

3
00:00:06,500 --> 00:00:09,000
没有标记的一条
`,
  },
  film: {
    name: "film-bilingual.srt",
    preset: "film",
    text: `1
00:00:04,200 --> 00:00:07,600
[雨声渐强，远处传来汽笛]
[Rain swells; a whistle sounds far away]

2
00:00:08,100 --> 00:00:11,400
末班车已经开走了吗？
Has the last train already left?

3
00:00:11,900 --> 00:00:15,800
刚走五分钟。下一班要等到天亮。
It left five minutes ago. Next one is at dawn.

4
00:00:16,300 --> 00:00:19,700
那我只能在候车室过夜了。
Then I will have to spend the night here.

5
00:00:20,200 --> 00:00:24,100
靠窗的位置还空着，暖气也开着。
The seat by the window is free, and warm.

6
00:00:24,600 --> 00:00:28,300
谢谢。你每天都值夜班吗？
Thanks. Are you on the night shift daily?

7
00:00:28,800 --> 00:00:32,900
冬天是。车站安静下来，我反而睡不着。
In winter, yes. Quiet stations keep me awake.

8
00:00:33,400 --> 00:00:36,800
我也是，太安静时总想起旧事。
Same here. Silence brings back old memories.

9
00:00:37,300 --> 00:00:38,500
- 茶还是咖啡？ - 茶，谢谢。
- Tea or coffee? - Tea, thanks.

10
00:00:39,000 --> 00:00:43,200
这杯算我的。夜里赶路的人都不容易。
This one is on me. Night travellers need it.

11
00:00:43,700 --> 00:00:47,500
等天亮了，我请你吃车站对面的早餐。
At dawn, breakfast across the street is mine.

12
00:00:47,300 --> 00:00:51,200
一言为定。先把湿外套挂到暖气旁吧。
Deal. Hang your wet coat by the heater first.

13
00:00:51,700 --> 00:00:55,600
[广播] 前往临海的列车开始检票
[PA] Boarding begins for the train to Linhai

14
00:00:56,100 --> 00:01:00,000
天快亮了。走吧，别误了这一班。
It is almost dawn. Come on, do not miss it.
`,
  },
  courseMarkup: {
    name: "course-markup.vtt",
    preset: "course",
    text: `WEBVTT - 字幕质检入门 · 第 3 讲

NOTE
课程样本：含说话人、强调标记、术语类与内嵌时间戳。
时间轴按「课程」预设排布，个别条目故意过快，供质检演示。

chapter-03-intro
00:00:01.000 --> 00:00:05.200 align:center position:50% line:90%
<v 讲师>欢迎回来，这一讲我们聊 <b>阅读速度</b></v>

00:00:05.600 --> 00:00:10.000
<v 讲师>先记住一个词：<c.term>CPS</c>，也就是每秒字符数</v>

00:00:10.400 --> 00:00:15.000 align:start position:10%
<v 讲师>中文观众通常在 <00:00:12.000>每秒九到十个字时最舒服</v>

00:00:15.400 --> 00:00:19.800
<v 学员>那英文为什么可以更快一些呢？</v>

00:00:20.200 --> 00:00:25.000
<v 讲师>因为英文单词之间有空格，<i>扫读</i>时更容易切分</v>

00:00:25.400 --> 00:00:26.600
<v 讲师>这一条故意闪得太快，根本来不及看完就消失了</v>

00:00:27.400 --> 00:00:32.200 align:center
<v 讲师>解决办法有两种：<b>延时</b>，或者把句子改短</v>

00:00:32.600 --> 00:00:37.400
<v 讲师>延时不能无限延，还要给下一条留出间隔</v>

00:00:37.800 --> 00:00:42.600
<v 学员>如果下一条马上就要开始了怎么办？</v>

00:00:43.000 --> 00:00:48.000 align:center position:50% line:90%
<v 讲师>那就优先缩短文本，下一讲我们动手改一条</v>
`,
  },
  // 双语对齐示例的两条单语轨（与 film-bilingual.srt 同一场景、同一时间轴）
  filmZh: { name: "film-zh.srt", text: `1
00:00:04,200 --> 00:00:07,600
[雨声渐强，远处传来汽笛]

2
00:00:08,100 --> 00:00:11,400
末班车已经开走了吗？

3
00:00:11,900 --> 00:00:15,800
刚走五分钟。下一班要等到天亮。

4
00:00:16,300 --> 00:00:19,700
那我只能在候车室过夜了。

5
00:00:20,200 --> 00:00:24,100
靠窗的位置还空着，暖气也开着。

6
00:00:24,600 --> 00:00:28,300
谢谢。你每天都值夜班吗？

7
00:00:28,800 --> 00:00:32,900
冬天是。车站安静下来，我反而睡不着。

8
00:00:33,400 --> 00:00:36,800
我也是，太安静时总想起旧事。

9
00:00:37,300 --> 00:00:38,500
- 茶还是咖啡？ - 茶，谢谢。

10
00:00:39,000 --> 00:00:43,200
这杯算我的。夜里赶路的人都不容易。

11
00:00:43,700 --> 00:00:47,500
等天亮了，我请你吃车站对面的早餐。

12
00:00:47,300 --> 00:00:51,200
一言为定。先把湿外套挂到暖气旁吧。

13
00:00:51,700 --> 00:00:55,600
[广播] 前往临海的列车开始检票

14
00:00:56,100 --> 00:01:00,000
天快亮了。走吧，别误了这一班。
` },
  filmEn: { name: "film-en.srt", text: `1
00:00:04,200 --> 00:00:07,600
[Rain swells; a whistle sounds far away]

2
00:00:08,100 --> 00:00:11,400
Has the last train already left?

3
00:00:11,900 --> 00:00:15,800
It left five minutes ago. Next one is at dawn.

4
00:00:16,300 --> 00:00:19,700
Then I will have to spend the night here.

5
00:00:20,200 --> 00:00:24,100
The seat by the window is free, and warm.

6
00:00:24,600 --> 00:00:28,300
Thanks. Are you on the night shift daily?

7
00:00:28,800 --> 00:00:32,900
In winter, yes. Quiet stations keep me awake.

8
00:00:33,400 --> 00:00:36,800
Same here. Silence brings back old memories.

9
00:00:37,300 --> 00:00:38,500
- Tea or coffee? - Tea, thanks.

10
00:00:39,000 --> 00:00:43,200
This one is on me. Night travellers need it.

11
00:00:43,700 --> 00:00:47,500
At dawn, breakfast across the street is mine.

12
00:00:47,300 --> 00:00:51,200
Deal. Hang your wet coat by the heater first.

13
00:00:51,700 --> 00:00:55,600
[PA] Boarding begins for the train to Linhai

14
00:00:56,100 --> 00:01:00,000
It is almost dawn. Come on, do not miss it.
` },
  cleanEn: {
    name: "clean-en.srt",
    text: `1
00:00:01,000 --> 00:00:03,000
Hello everyone, welcome to today's lesson

2
00:00:03,500 --> 00:00:06,000
This cue has a clean timeline
`,
  },
};

// 诊断 code 的中文名（code 与 message 本身来自库，原样展示）
const CODE_LABELS = {
  non_positive_duration: "非正时长",
  duration_too_short: "显示太短（闪现）",
  duration_too_long: "显示太长",
  reading_speed_too_fast: "阅读速度过快",
  empty_text: "空文本",
  too_many_lines: "行数过多",
  line_too_long: "单行过长",
  overlap: "与下一条重叠",
  gap_too_small: "与下一条间隔过小",
  out_of_order: "顺序错误",
  negative_start: "开始时间为负",
};

// 变更日志的中文对照（原文保留在下方小字）
const CHANGE_PATTERNS = [
  [/^sorted cues by start time$/, () => "按开始时间重新排序"],
  [/^cue (\d+): start clamped from (-?\d+)ms to 0ms$/,
    (m) => `第 ${m[1]} 条：开始时间从 ${m[2]}ms 钳制到 0`],
  [/^cue (\d+): duration extended from (-?\d+)ms to (\d+)ms$/,
    (m) => `第 ${m[1]} 条：显示时长从 ${m[2]}ms 补到最短 ${m[3]}ms`],
  [/^cue (\d+): shifted later by (\d+)ms to clear previous cue and keep (\d+)ms gap$/,
    (m) => `第 ${m[1]} 条：整体后移 ${m[2]}ms，避开上一条并保留 ${m[3]}ms 间隔`],
  [/^cue (\d+): re-wrapped to (\d+) line\(s\) of at most (\d+) visible chars$/,
    (m) => `第 ${m[1]} 条：拆成 ${m[2]} 行（每行 ≤ ${m[3]} 字）`],
  [/^cue (\d+): extended by (\d+)ms for reading speed \((\d+) chars needs (\d+)ms at (\d+) chars\/sec\)$/,
    (m) => `第 ${m[1]} 条：结束时间延后 ${m[2]}ms 以满足阅读速度（${m[3]} 字需 ${m[4]}ms）`],
  [/^cue (\d+): still too fast at the limit \((\d+)ms of (\d+)ms needed\); shorten the text or move the next cue$/,
    (m) => `第 ${m[1]} 条：延到上限仍太快（${m[2]}ms / 需要 ${m[3]}ms），需缩短文本或挪动下一条`],
  [/^cue (\d+): markup stripped$/, (m) => `第 ${m[1]} 条：去除标记`],
  [/^cue (\d+): removed \(no visible text\)$/, (m) => `第 ${m[1]} 条：删除（无可见文本）`],
  [/^scaled all timestamps by (\d+)\/(\d+)$/,
    (m) => `全部时间戳按 ${m[1]}/${m[2]} 缩放`],
  [/^shifted all timestamps by (-?\d+)ms$/,
    (m) => `全部时间戳平移 ${m[1]}ms`],
];
function translateChange(line) {
  for (const [re, fn] of CHANGE_PATTERNS) {
    const m = line.match(re);
    if (m) return fn(m);
  }
  return null;
}

// ── 状态 ─────────────────────────────────────────────────────────────
const engine = globalThis.MoonCaptionGuard;
let presets = {};
let currentPreset = "zh";
let result = null;          // 最近一次 analyze() 的结果
let fileBaseName = "subtitles";
let currentFileName = "";
const MAX_RENDER = 300;              // 长文件只渲染前 N 条，避免页面卡死（计数仍是总数）
const MAX_FILE_BYTES = 10 * 1024 * 1024;
let diagFilter = "all";
const exportFormat = { fix: "srt", convert: "srt" };

const TH_FIELDS = [
  ["th-min-duration", "minDurationMs"],
  ["th-max-duration", "maxDurationMs"],
  ["th-min-gap", "minGapMs"],
  ["th-max-cps", "maxCps"],
  ["th-max-line", "maxLineChars"],
  ["th-max-lines", "maxLines"],
];

const lastValidThresholds = {};
function thresholdsCsv() {
  // Invalid/empty fields keep their last valid value (never 0, which
  // would manufacture zero-duration "fixes" while the user retypes).
  return TH_FIELDS.map(([id, key]) => {
    const el = $(id);
    const raw = String(el.value).trim();
    const v = /^-?\d+$/.test(raw) ? parseInt(raw, 10) : NaN;
    const min = key === "minGapMs" ? 0 : 1;
    const ok = Number.isFinite(v) && v >= min && v <= 2147483647;
    el.setAttribute("aria-invalid", ok ? "false" : "true");
    el.classList.toggle("invalid", !ok);
    if (ok) lastValidThresholds[id] = v;
    const fallback = (presets[currentPreset] || {})[key];
    return ok ? v : (lastValidThresholds[id] ?? fallback ?? min);
  }).join(",");
}
// 同步一组 chip 的选中态（视觉 class + aria-pressed 保持一致）
function syncPressed(buttons, isActive) {
  buttons.forEach((b) => {
    const on = isActive(b);
    b.classList.toggle("chip-active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function emptyState(message, exampleKey, exampleLabel) {
  return `<div class="empty-state"><p>${esc(message)}</p>` +
    (exampleKey
      ? `<button type="button" class="btn btn-ghost" data-load-example="${exampleKey}">载入${esc(exampleLabel || "示例")}</button>`
      : "") + `</div>`;
}
function capNote(total, noun) {
  return total > MAX_RENDER
    ? `<div class="empty-note">共 ${total} ${noun}，为保持流畅只显示前 ${MAX_RENDER} 条；计数、修复与导出仍按全部计算。</div>`
    : "";
}
function showAppError(message) {
  const box = $("app-error");
  box.textContent = "⚠ " + message;
  box.hidden = false;
}
function clearAppError() { $("app-error").hidden = true; }
// 无字幕条时禁用导出类按钮，避免下载空文件
function setExportEnabled(enabled, reportEnabled = enabled) {
  for (const id of ["run-fix", "copy-fix", "download-fix", "apply-fix",
                    "copy-convert", "download-convert"])
    $(id).disabled = !enabled;
  // Reports exist even when every block failed to parse.
  for (const id of ["copy-report", "download-md", "download-json", "download-sarif"])
    $(id).disabled = !reportEnabled;
}
function applyPreset(name) {
  currentPreset = name;
  const p = presets[name];
  if (p) for (const [id, key] of TH_FIELDS) $(id).value = p[key];
  syncPressed(document.querySelectorAll("#presets .chip"),
    (b) => b.dataset.preset === name);
  $("thresholds-meta").textContent = p
    ? `预设阈值由库的 QcOptions 返回：最短 ${p.minDurationMs}ms · ≤${p.maxCps} 字/秒 · 单行 ≤${p.maxLineChars} 字`
    : "来自库的预设，可改";
}

// ── 核心：调用 MoonBit 引擎并渲染 ────────────────────────────────────
function analyze() {
  if (!engine) return;
  const text = $("input").value;
  const flags = ["wrap", "extend", "strip", "empty"]
    .filter((f) => $("flag-" + f).checked).join(",");
  const [scaleNum, scaleDen] = $("scale").value.split("/").map(Number);
  const shiftRaw = String($("shift-ms").value).trim();
  let shift = /^-?\d+$/.test(shiftRaw) ? parseInt(shiftRaw, 10) : 0;
  const shiftOk = shiftRaw === "" || (/^-?\d+$/.test(shiftRaw) &&
    shift >= -2147483648 && shift <= 2147483647);
  $("shift-ms").setAttribute("aria-invalid", shiftOk ? "false" : "true");
  $("shift-ms").classList.toggle("invalid", !shiftOk);
  if (!shiftOk) shift = Math.max(-2147483648, Math.min(2147483647, shift || 0));
  let parsed;
  try {
    parsed = JSON.parse(engine.analyze(text, thresholdsCsv(), shift, scaleNum, scaleDen, flags));
  } catch (err) {
    showAppError("引擎调用失败：" + err.message + "。输入内容未丢失，可修改后重试。");
    return;
  }
  clearAppError();
  result = parsed;
  render(text);
  renderAlign();
}

const fmtSec = (ms) => (ms / 1000).toFixed(ms % 1000 === 0 ? 0 : 2) + "s";
const cps = (x10) => (x10 / 10).toFixed(1);

function render(inputText) {
  const r = result;
  const hasCues = r.cues.length > 0;
  const empty = inputText.trim() === "";

  $("input-meta").textContent = empty
    ? "尚未输入"
    : `${currentFileName ? currentFileName + " · " : ""}识别格式：${r.format.toUpperCase()} · ${r.cues.length} 条 · ${inputText.length} 字符`;
  $("clear-input").disabled = empty;
  setExportEnabled(hasCues, hasCues || r.issues.length > 0);

  // 结论横幅
  const verdict = $("verdict");
  const clean = hasCues && r.errorCount === 0 && r.warningCount === 0 && r.issues.length === 0;
  verdict.dataset.state = empty || !hasCues ? "" : r.errorCount > 0 || r.issues.length > 0 ? "err" : r.warningCount > 0 ? "warn" : "ok";
  $("verdict-icon").textContent = empty || !hasCues ? "…" : clean ? "✓" : r.errorCount > 0 || r.issues.length > 0 ? "✕" : "!";
  $("verdict-title").textContent = empty
    ? "等待输入"
    : !hasCues
      ? "没有解析出字幕条"
      : clean
        ? "质检通过"
        : r.errorCount > 0 || r.issues.length > 0
          ? "质检未通过 — 有错误需要修复"
          : "基本可用 — 有警告可优化";
  $("verdict-sub").textContent = empty
    ? "载入示例或粘贴字幕后自动质检"
    : !hasCues
      ? "检查格式是否为 SRT / WebVTT / ASS，解析问题见诊断页"
      : clean
        ? `${r.cues.length} 条字幕全部符合当前阈值`
        : `修复后：错误 ${r.fixed.errorCount} · 警告 ${r.fixed.warningCount}（见「修复结果」）`;
  $("verdict-counts").innerHTML = hasCues || r.issues.length
    ? `<span class="count-pill count-err">错误 <b>${r.errorCount}</b></span>
       <span class="count-pill count-warn">警告 <b>${r.warningCount}</b></span>
       ${r.issues.length ? `<span class="count-pill count-issue">解析问题 <b>${r.issues.length}</b></span>` : ""}
       <span class="count-pill count-ok">修复后 <b>${r.fixed.errorCount + r.fixed.warningCount}</b> 个问题</span>`
    : "";

  renderStats(r);
  renderTimeline(r);
  renderDiags(r);
  renderCues(r);
  renderSpec(r);
  renderFix(r);
  renderConvert(r);
  $("report-preview").textContent = hasCues || r.issues.length
    ? r.markdown
    : "（暂无报告：载入示例或粘贴字幕后，这里显示 Markdown 质检报告）";
  $("count-diags").textContent = r.diagnostics.length + r.issues.length || "";
  $("count-cues").textContent = r.cues.length || "";
  $("count-fix").textContent = r.fixed.changes.length ? r.fixed.changes.length + " 处" : "";
}

function renderStats(r) {
  const s = r.stats, th = r.thresholds;
  const meter = (pct, over, label) =>
    `<div class="meter${over ? " over" : ""}" role="progressbar" aria-label="${esc(label)}"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(100, Math.max(0, pct)))}">
       <i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>`;
  const badCues = new Set(r.diagnostics.map((d) => d.cue)).size;
  const healthy = s.cueCount ? Math.round(((s.cueCount - badCues) / s.cueCount) * 100) : 0;
  const avgDur = s.cueCount ? Math.round(s.onScreenMs / s.cueCount) : 0;
  $("stats").innerHTML = `
    <div class="stat"><div class="stat-label">字幕条</div>
      <div class="stat-value">${s.cueCount}</div>
      <div class="stat-note">${r.format.toUpperCase()} · 可见字符 ${s.visibleChars} · 平均 ${avgDur}ms/条</div></div>
    <div class="stat"><div class="stat-label">时间跨度</div>
      <div class="stat-value">${fmtSec(s.lastEnd)}</div>
      <div class="stat-note">在屏总时长 ${fmtSec(s.onScreenMs)}</div></div>
    <div class="stat"><div class="stat-label">阅读速度（平均 / 最快）</div>
      <div class="stat-value">${cps(s.avgCpsX10)} <small>/ ${cps(s.maxCpsX10)} 字/秒</small></div>
      <div class="stat-note">阈值 ≤ ${th.maxCps} 字/秒</div>
      ${meter((s.maxCpsX10 / 10 / Math.max(1, th.maxCps)) * 100,
              s.maxCpsX10 > th.maxCps * 10, "最快阅读速度占阈值比例")}</div>
    <div class="stat"><div class="stat-label">健康度</div>
      <div class="stat-value">${s.cueCount ? healthy + "%" : "—"}</div>
      <div class="stat-note">${s.cueCount ? `无诊断条 ${s.cueCount - badCues}/${s.cueCount} · 错误 ${r.errorCount} · 警告 ${r.warningCount}${r.issues.length ? ` · 解析问题 ${r.issues.length}` : ""}` : "暂无字幕条"}</div>
      ${meter(healthy, healthy < 100 && r.errorCount > 0, "健康度")}</div>`;
}

function worstByCue(r) {
  const map = new Map();
  for (const d of r.diagnostics) {
    if (d.severity === "error" || !map.has(d.cue)) map.set(d.cue, d.severity);
  }
  return map;
}

function renderTimeline(r) {
  const box = $("timeline"), axis = $("timeline-axis");
  const span = Math.max(1, r.stats.lastEnd);
  $("timeline-meta").textContent = r.cues.length ? `0 → ${fmtSec(r.stats.lastEnd)}` : "";
  if (!r.cues.length) {
    box.innerHTML = `<div class="empty-note">暂无字幕条，时间轴为空。载入示例或粘贴字幕后，这里按时间比例画出每条字幕。</div>`;
    axis.innerHTML = "";
    return;
  }
  const worst = worstByCue(r);
  box.innerHTML = r.cues.slice(0, MAX_RENDER).map((cue) => {
    const left = Math.min(99.4, Math.max(0, (cue.start / span) * 100));
    const width = Math.min(100 - left,
      Math.max(0.6, ((cue.end - cue.start) / span) * 100));
    const sev = worst.get(cue.index);
    const cls = sev === "error" ? " err" : sev === "warning" ? " warn" : "";
    const sevLabel = sev === "error" ? "，有错误" : sev === "warning" ? "，有警告" : "，正常";
    const snippet = cue.text.replace(/\s+/g, " ").slice(0, 40);
    return `<div class="tl-row"><span class="tl-idx" aria-hidden="true">#${cue.index}</span>
      <div class="tl-track"><button type="button" class="tl-bar${cls}" data-cue="${cue.index}"
        style="left:${left}%;width:${width}%"
        aria-label="第 ${cue.index} 条${sevLabel}，${esc(cue.startLabel)} 到 ${esc(cue.endLabel)}：${esc(snippet)}"
        title="#${cue.index} ${esc(cue.startLabel)} → ${esc(cue.endLabel)}"></button></div></div>`;
  }).join("") + capNote(r.cues.length, "条");
  axis.innerHTML = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => `<span>${fmtSec(Math.round(span * f))}</span>`).join("");
  box.querySelectorAll(".tl-bar").forEach((bar) =>
    bar.addEventListener("click", () => gotoCue(Number(bar.dataset.cue))));
}

function renderDiagBreakdown(r) {
  const box = $("diag-breakdown");
  if (!r.diagnostics.length) { box.innerHTML = ""; return; }
  const byCode = new Map();
  for (const d of r.diagnostics) {
    const entry = byCode.get(d.code) || { count: 0, severity: d.severity };
    entry.count += 1;
    if (d.severity === "error") entry.severity = "error";
    byCode.set(d.code, entry);
  }
  const rows = [...byCode.entries()].sort((a, b) => b[1].count - a[1].count);
  const max = rows[0][1].count;
  box.innerHTML = `<div class="breakdown" role="group" aria-label="诊断构成">
    <div class="breakdown-title">问题构成（共 ${r.diagnostics.length} 条诊断）</div>` +
    rows.map(([code, e]) => `
      <div class="breakdown-row">
        <span class="breakdown-label">${esc(CODE_LABELS[code] || code)}
          <span class="code-chip">${esc(code)}</span></span>
        <span class="breakdown-bar"><i class="${e.severity}" style="width:${Math.round((e.count / max) * 100)}%"></i></span>
        <span class="breakdown-count">${e.count}</span>
      </div>`).join("") + `</div>`;
}

function renderDiags(r) {
  renderDiagBreakdown(r);
  $("issues").innerHTML = r.issues.slice(0, MAX_RENDER).map((issue) => `
    <div class="issue"><div class="diag-head">
      <span class="sev sev-issue">解析</span><span class="diag-title">无法解析的块</span></div>
      <div class="diag-msg">${esc(issue)}</div></div>`).join("") +
    capNote(r.issues.length, "个解析问题");
  const list = r.diagnostics.filter((d) => diagFilter === "all" || d.severity === diagFilter);
  $("diag-list").innerHTML = !r.cues.length && !r.issues.length
    ? emptyState("暂无诊断。粘贴字幕、拖入文件，或一键载入示例，这里会逐条列出问题并可点击定位。", "film", "影视双语示例")
    : list.length === 0
      ? (r.issues.length
          ? `<div class="pass-note">当前筛选下没有诊断，但上方有 ${r.issues.length} 个解析问题未通过。</div>`
          : `<div class="pass-note">✓ 当前筛选下没有诊断 — 这一档全部通过。</div>`)
      : list.slice(0, MAX_RENDER).map((d) => `
        <button type="button" class="diag ${d.severity}" data-cue="${d.cue}"
          aria-label="第 ${d.cue} 条，${d.severity === "error" ? "错误" : "警告"}：${esc(CODE_LABELS[d.code] || d.code)}，点击定位">
          <span class="diag-head">
            <span class="sev sev-${d.severity}">${d.severity === "error" ? "错误" : "警告"}</span>
            <span class="diag-title">第 ${d.cue} 条 · ${esc(CODE_LABELS[d.code] || d.code)}</span>
            <span class="code-chip">${esc(d.code)}</span>
          </span>
          <span class="diag-msg">${esc(d.message)}</span>
        </button>`).join("") + capNote(list.length, "条诊断");
  $("diag-list").querySelectorAll(".diag").forEach((el) =>
    el.addEventListener("click", () => gotoCue(Number(el.dataset.cue))));
}

function renderCues(r) {
  const th = r.thresholds;
  const byCue = new Map();
  for (const d of r.diagnostics) {
    if (!byCue.has(d.cue)) byCue.set(d.cue, []);
    byCue.get(d.cue).push(d);
  }
  $("cue-list").innerHTML = !r.cues.length
    ? emptyState("暂无字幕条。输入字幕后，这里逐条显示时间、时长、阅读速度与诊断。", "courseMarkup", "课程含标记示例")
    : r.cues.slice(0, MAX_RENDER).map((cue) => {
        const diags = byCue.get(cue.index) || [];
        const sev = diags.some((d) => d.severity === "error") ? "error"
          : diags.length ? "warning" : "ok";
        const cpsOver = cue.cpsX10 > th.maxCps * 10;
        return `<article class="cue-card ${sev}" id="cue-${cue.index}" tabindex="-1"
          aria-label="第 ${cue.index} 条字幕">
          <div class="cue-head">
            <span class="cue-idx">#${cue.index}</span>
            <span class="cue-time">${esc(cue.startLabel)} → ${esc(cue.endLabel)}</span>
            <span class="cue-badges">
              <span class="mini-badge">${cue.duration}ms</span>
              <span class="mini-badge${cpsOver ? " over" : ""}">${cps(cue.cpsX10)} 字/秒</span>
              <span class="mini-badge">${cue.visible} 字</span>
            </span>
          </div>
          <div class="cue-text">${esc(cue.text)}</div>
          ${diags.length ? `<div class="cue-diags">${diags.map((d) =>
            `<div class="cue-diag ${d.severity}"><b>${d.severity === "error" ? "错误" : "警告"}</b>
             ${esc(CODE_LABELS[d.code] || d.code)} <span class="code-chip">${esc(d.code)}</span></div>`).join("")}</div>` : ""}
        </article>`;
      }).join("") + capNote(r.cues.length, "条");
}

// ── 规范详情（库 spec 层：ASS 样式/覆盖标签、VTT settings/voice、SRT 坐标）──
const ALIGN_LABELS = {
  1: "左下", 2: "中下", 3: "右下", 4: "左中", 5: "正中",
  6: "右中", 7: "左上", 8: "中上", 9: "右上",
};
const fmtX100 = (v) => String(v / 100);
const fmtPct = (x100) => fmtX100(x100) + "%";

// ASS 颜色 &HAABBGGRR（AA 为透明度，00=不透明）→ CSS 颜色，仅作色块展示
function assColourCss(colour) {
  const m = /^&H([0-9A-Fa-f]{6,8})&?$/.exec(String(colour).trim());
  if (!m) return null;
  const hex = m[1].padStart(8, "0");
  const alpha = (255 - parseInt(hex.slice(0, 2), 16)) / 255;
  const b = parseInt(hex.slice(2, 4), 16);
  const g = parseInt(hex.slice(4, 6), 16);
  const rr = parseInt(hex.slice(6, 8), 16);
  return `rgba(${rr},${g},${b},${alpha.toFixed(2)})`;
}
function colourChip(label, colour) {
  const css = assColourCss(colour);
  return `<span class="colour-chip">${css ? `<i class="swatch" style="background:${css}"></i>` : ""}${esc(label)} <code>${esc(colour)}</code></span>`;
}
function specIssues(issues) {
  return (issues || []).slice(0, MAX_RENDER).map((issue) => `
    <div class="issue"><div class="diag-head">
      <span class="sev sev-issue">解析</span><span class="diag-title">规范层解析问题</span></div>
      <div class="diag-msg">${esc(issue)}</div></div>`).join("");
}

function renderSpecAss(spec) {
  const meta = [
    spec.title ? `标题：${esc(spec.title)}` : "",
    spec.playResX || spec.playResY ? `播放分辨率 ${spec.playResX}×${spec.playResY}` : "",
  ].filter(Boolean).join(" · ");
  const styles = spec.styles.slice(0, MAX_RENDER).map((s) => {
    const flags = [
      s.bold && "粗体", s.italic && "斜体", s.underline && "下划线", s.strikeOut && "删除线",
    ].filter(Boolean);
    return `<article class="style-card">
      <div class="cue-head">
        <span class="cue-idx">${esc(s.name)}</span>
        <span class="cue-time">${esc(s.fontName)} ${fmtX100(s.fontSizeX100)}pt</span>
        <span class="cue-badges">
          ${flags.map((f) => `<span class="mini-badge">${f}</span>`).join("")}
          <span class="mini-badge">对齐 ${s.alignment}${ALIGN_LABELS[s.alignment] ? "（" + ALIGN_LABELS[s.alignment] + "）" : ""}</span>
          <span class="mini-badge">边距 L${s.marginL} R${s.marginR} V${s.marginV}</span>
          <span class="mini-badge">描边 ${fmtX100(s.outlineX100)} · 阴影 ${fmtX100(s.shadowX100)}</span>
        </span>
      </div>
      <div class="spec-chips">
        ${colourChip("主色", s.primaryColour)}${colourChip("次色", s.secondaryColour)}${colourChip("描边色", s.outlineColour)}${colourChip("背景色", s.backColour)}
      </div>
      <div class="spec-line">${esc(s.line)}</div>
    </article>`;
  }).join("");
  const events = spec.events.slice(0, MAX_RENDER).map((e) => `<article class="cue-card ok">
      <div class="cue-head">
        <span class="cue-idx">#${e.index}</span>
        <span class="cue-time">${esc(e.startLabel)} → ${esc(e.endLabel)}</span>
        <span class="cue-badges">
          <span class="mini-badge">样式 ${esc(e.style || "（无）")}</span>
          ${e.name ? `<span class="mini-badge">说话人 ${esc(e.name)}</span>` : ""}
          ${e.layer ? `<span class="mini-badge">层 ${e.layer}</span>` : ""}
          ${e.effect ? `<span class="mini-badge">效果 ${esc(e.effect)}</span>` : ""}
          ${e.comment ? `<span class="mini-badge">注释行</span>` : ""}
        </span>
      </div>
      ${e.overrides.length ? `<div class="spec-chips">${e.overrides.map((t) =>
        `<span class="override-chip">${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="cue-text">${esc(e.text)}</div>
    </article>`).join("");
  return `${meta ? `<p class="spec-meta">${meta}</p>` : ""}
    <h3 class="subhead">样式表 <span class="meta">${spec.styles.length} 个样式 · 库的 <code>parse_ass_document</code></span></h3>
    ${styles || `<div class="empty-note">没有样式行。</div>`}
    <h3 class="subhead">事件与覆盖标签 <span class="meta">${spec.events.length} 条 · <code>{\\pos(…)\\fad(…)}</code> 等结构化拆解</span></h3>
    ${events || `<div class="empty-note">没有事件行。</div>`}
    ${capNote(spec.events.length, "条事件")}
    ${(spec.scriptInfo || []).length ? `<h3 class="subhead">Script Info 其余行</h3>` +
      spec.scriptInfo.slice(0, MAX_RENDER).map((l) =>
        `<div class="spec-line">${esc(l)}</div>`).join("") : ""}
    ${(spec.otherEvents || []).length ? `<h3 class="subhead">其他事件行（Picture/Sound 等，保真保留）</h3>` +
      spec.otherEvents.slice(0, MAX_RENDER).map((l) =>
        `<div class="spec-line">${esc(l)}</div>`).join("") : ""}
    ${specIssues(spec.issues)}`;
}

function settingsBadges(f) {
  const badges = [];
  if (f.align) badges.push(`对齐 ${f.align}`);
  if (f.positionPercentX100 != null)
    badges.push(`位置 ${fmtPct(f.positionPercentX100)}${f.positionAlign ? "（" + f.positionAlign + "）" : ""}`);
  if (f.linePercentX100 != null)
    badges.push(`行 ${fmtPct(f.linePercentX100)}${f.lineAlign ? "（" + f.lineAlign + "）" : ""}`);
  if (f.lineNumber != null) badges.push(`行号 ${f.lineNumber}`);
  if (f.sizePercentX100 != null) badges.push(`尺寸 ${fmtPct(f.sizePercentX100)}`);
  if (f.vertical) badges.push(`竖排 ${f.vertical}`);
  if (f.region) badges.push(`区域 ${f.region}`);
  return badges;
}

function renderSpecVtt(spec) {
  const meta = [
    spec.header ? `文件头：${esc(spec.header)}` : "",
    ...(spec.metadata || []).map((m) => esc(m)),
  ].filter(Boolean).join(" · ");
  const cues = spec.cues.slice(0, MAX_RENDER).map((cue) => {
    const badges = settingsBadges(cue.settingsFields);
    return `<article class="cue-card ok">
      <div class="cue-head">
        <span class="cue-idx">#${cue.index}</span>
        ${cue.identifier ? `<span class="mini-badge">id: ${esc(cue.identifier)}</span>` : ""}
        <span class="cue-time">${esc(cue.startLabel)} → ${esc(cue.endLabel)}</span>
        <span class="cue-badges">${badges.map((b) =>
          `<span class="mini-badge">${esc(b)}</span>`).join("")}</span>
      </div>
      ${cue.settings
        ? `<div class="spec-chips">${cue.settings.split(" ").map((t) =>
            `<span class="override-chip">${esc(t)}</span>`).join("")}</div>`
        : `<div class="spec-meta">无 cue settings（播放器默认位置）</div>`}
      ${cue.voices.map((v) => `<div class="spec-meta">说话人 <b>${esc(v.voice || "（未命名）")}</b>${v.classes.length ? ` · 类 ${esc(v.classes.join(", "))}` : ""}：${esc(v.text)}</div>`).join("")}
      ${cue.timestampLabels.length ? `<div class="spec-meta">内嵌时间戳：${cue.timestampLabels.map(esc).join("、")}</div>` : ""}
      <div class="cue-text">${esc(cue.text)}</div>
    </article>`;
  }).join("");
  return `${meta ? `<p class="spec-meta">${meta}</p>` : ""}
    <h3 class="subhead">Cue settings / 说话人 / 内嵌时间戳 <span class="meta">${spec.cues.length} 条 · 库的 <code>parse_vtt_document</code></span></h3>
    ${cues || `<div class="empty-note">没有字幕条。</div>`}
    ${capNote(spec.cues.length, "条")}
    ${(spec.styles || []).length ? `<h3 class="subhead">STYLE 块（保真保留）</h3>` +
      spec.styles.slice(0, MAX_RENDER).map((b) =>
        `<div class="spec-line">${esc(b)}</div>`).join("") : ""}
    ${(spec.regions || []).length ? `<h3 class="subhead">REGION 定义</h3>` +
      spec.regions.slice(0, MAX_RENDER).map((rg) =>
        `<div class="spec-line">${esc(rg.raw)}</div>`).join("") : ""}
    ${(spec.notes || []).length ? `<h3 class="subhead">NOTE 注释</h3>` +
      spec.notes.slice(0, MAX_RENDER).map((b) =>
        `<div class="spec-line">${esc(b)}</div>`).join("") : ""}
    ${specIssues(spec.issues)}`;
}

function renderSpecSrt(spec) {
  const interesting = spec.cues.filter(
    (c) => c.coordinates || c.sourceIndex !== c.index);
  const positioned = spec.cues.filter((c) => c.coordinates).length;
  const cards = interesting.slice(0, MAX_RENDER).map((c) => `<article class="cue-card ok">
      <div class="cue-head">
        <span class="cue-idx">#${c.index}</span>
        <span class="cue-time">${esc(c.startLabel)} → ${esc(c.endLabel)}</span>
        <span class="cue-badges">
          ${c.sourceIndex === 0
            ? `<span class="mini-badge">文件内无编号</span>`
            : c.sourceIndex !== c.index
              ? `<span class="mini-badge">文件内编号 #${c.sourceIndex}</span>` : ""}
          ${c.coordinates ? `<span class="mini-badge">定位坐标</span>` : ""}
        </span>
      </div>
      ${c.coordinates ? `<div class="spec-chips"><span class="override-chip">${esc(c.coordinates)}</span></div>` : ""}
      <div class="cue-text">${esc(c.text)}</div>
    </article>`).join("");
  return `<h3 class="subhead">编号与定位坐标 <span class="meta">${spec.cues.length} 条 · ${positioned} 条带 <code>X1:/Y1:</code> 坐标 · 库的 <code>parse_srt_detailed</code></span></h3>
    ${cards || `<div class="empty-note">编号整齐、没有定位坐标——SRT 规范层没有额外信息。带 <code>X1:100 X2:600 Y1:400 Y2:450</code> 坐标或跳号的文件会在这里列出。</div>`}
    ${capNote(interesting.length, "条")}
    ${specIssues(spec.issues)}`;
}

function renderSpec(r) {
  const spec = r.spec || { kind: "unknown" };
  const count =
    spec.kind === "ass" ? spec.styles.length
    : spec.kind === "vtt" ? spec.cues.filter((c) =>
        c.settings || c.voices.length || c.timestampLabels.length).length
    : spec.kind === "srt" ? spec.cues.filter((c) =>
        c.coordinates || c.sourceIndex !== c.index).length
    : 0;
  $("count-spec").textContent = count || "";
  $("spec-body").innerHTML =
    spec.kind === "ass" ? renderSpecAss(spec)
    : spec.kind === "vtt" ? renderSpecVtt(spec)
    : spec.kind === "srt" ? renderSpecSrt(spec)
    : emptyState("尚未识别出 SRT / WebVTT / ASS 结构。载入含标记的课程样本，可看到说话人、cue settings 与内嵌时间戳。", "courseMarkup", "课程含标记示例");
}

function renderFix(r) {
  const before = r.errorCount + r.warningCount;
  const after = r.fixed.errorCount + r.fixed.warningCount;
  $("fix-summary").innerHTML = !r.cues.length
    ? "暂无可修复的内容 — 先载入示例或粘贴字幕，修复结果与变更日志会出现在这里。"
    : `<span>修复前 <b>${before}</b> 个问题</span><span class="arrow">→</span>
       <span>修复后 <b>${after}</b> 个（错误 ${r.fixed.errorCount} · 警告 ${r.fixed.warningCount}）</span>
       <span class="meta">${r.fixed.changes.length} 处变更 · ${r.fixed.cues.length} 条字幕</span>
       ${after > 0 ? `<span class="meta">剩余多为阅读速度/行长类警告，可开「过快延时/拆行」或缩短文本</span>` : ""}`;
  $("change-list").innerHTML = r.fixed.changes.length
    ? r.fixed.changes.slice(0, MAX_RENDER).map((line) => {
        const zh = translateChange(line);
        return `<li>${zh ? `<span class="zh">${esc(zh)}</span>` : ""}<span class="orig">${esc(line)}</span></li>`;
      }).join("") + (r.fixed.changes.length > MAX_RENDER
        ? `<li>…共 ${r.fixed.changes.length} 处变更，只显示前 ${MAX_RENDER} 处。</li>` : "")
    : `<li>${r.cues.length ? "无需变更 — 时间轴已经干净。" : "暂无变更。"}</li>`;
  $("fix-preview").textContent = r.cues.length
    ? r.fixed.renders[exportFormat.fix]
    : "（暂无内容：载入示例或粘贴字幕后，这里显示修复后的字幕）";
}

// 格式转换：目标格式与输入相同时走保真重渲染（桥接的 preserved，
// 库的 to_ass_document / to_vtt_document / to_srt_detailed，保留
// 样式/settings/STYLE/REGION/NOTE/源编号等结构）；跨格式只能走扁平
// 模型（converted），有损——只保留时间与文本。预览、复制、下载三者
// 始终是同一份文本。
const PRESERVED_FN = {
  ass: "to_ass_document", vtt: "to_vtt_document", srt: "to_srt_detailed",
};
function convertOutput(r) {
  const target = exportFormat.convert;
  if (r.preserved && r.preserved.format === target && r.preserved.text)
    return { text: r.preserved.text, preserved: true };
  return { text: r.converted[target], preserved: false };
}
function renderConvert(r) {
  const hasCues = r.cues.length > 0;
  const out = convertOutput(r);
  $("convert-preview").textContent = hasCues
    ? out.text
    : "（暂无内容：载入示例或粘贴字幕后，这里显示转换结果）";
  $("convert-note").innerHTML = !hasCues
    ? "同格式为保真重渲染（保留样式/settings 等文档结构）；跨格式为扁平转换（有损，只保留时间与文本）。不修复时间轴；ASS 时间精度为百分之一秒。"
    : out.preserved
      ? `同格式保真重渲染（库的 <code>${PRESERVED_FN[exportFormat.convert]}</code>）：保留样式表、cue settings/identifier、STYLE/REGION/NOTE、源编号/坐标等文档结构，规范化输出（非字节原样），不修复时间轴。`
      : `跨格式扁平转换（有损，库的 <code>to_${exportFormat.convert}</code>）：只保留时间与文本，会丢 ASS 样式表、WebVTT settings/identifier/STYLE/REGION/NOTE、SRT 源编号/坐标等格式专有结构；切回与输入相同的格式可保真下载。不修复时间轴；ASS 时间精度为百分之一秒。`;
  $("download-convert").textContent = out.preserved && hasCues
    ? "⬇ 下载保真版" : "⬇ 下载（扁平）";
}

function renderAlign() {
  if (!engine) return;
  const secondary = $("align-input").value;
  const box = $("align-result");
  if (!$("input").value.trim()) {
    box.innerHTML = emptyState("主轨（左侧输入框）还是空的。先载入主轨，再粘贴副轨做对齐检查。", "film", "影视双语示例");
    return;
  }
  if (!secondary.trim()) {
    box.innerHTML = `<div class="empty-note">粘贴副轨后自动对齐检查，或点上方示例一键载入中英双轨。</div>`;
    return;
  }
  let a;
  try {
    a = JSON.parse(engine.align($("input").value, secondary));
  } catch (err) {
    box.innerHTML = `<div class="issue" role="alert">对齐检查失败：${esc(err.message)}</div>`;
    return;
  }
  const ok = a.missing.length === 0 && a.extra.length === 0 && a.matched > 0;
  box.innerHTML = `
    <div class="${ok ? "pass-note" : "fix-summary"}">
      ${ok ? "✓ " : ""}主轨 ${a.primaryCount} 条（${esc(a.primaryFormat.toUpperCase())}）·
      副轨 ${a.secondaryCount} 条（${esc(a.secondaryFormat.toUpperCase())}）·
      成功配对 <b>${a.matched}</b> 条
      ${a.missing.length ? `· 副轨缺失对应主轨第 ${a.missing.join("、")} 条` : ""}
      ${a.extra.length ? `· 副轨多出第 ${a.extra.join("、")} 条` : ""}
    </div>
    <pre class="preview" style="margin-top:10px">${esc(a.report)}</pre>`;
}

// ── 交互 ─────────────────────────────────────────────────────────────
const TAB_NAMES = ["diags", "cues", "spec", "fix", "convert", "report", "align"];
function switchTab(name, focusTab = false) {
  document.querySelectorAll(".tab").forEach((t) => {
    const on = t.dataset.tab === name;
    t.classList.toggle("tab-active", on);
    t.setAttribute("aria-selected", on ? "true" : "false");
    t.tabIndex = on ? 0 : -1;
    if (on && focusTab) t.focus();
  });
  for (const page of TAB_NAMES)
    $("page-" + page).hidden = page !== name;
}
function gotoCue(index) {
  switchTab("cues");
  const el = $("cue-" + index);
  if (!el) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  el.focus({ preventScroll: true });
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

let toastTimer = null;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}
function download(filename, text, type = "text/plain;charset=utf-8") {
  if (!text) { toast("暂无可下载的内容，先载入字幕"); return; }
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast("已下载 " + filename);
}
async function copyText(text, what) {
  if (!text) { toast("暂无可复制的内容"); return; }
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制" + what);
    return;
  } catch { /* file:// 等环境可能无剪贴板权限，走下面的兜底 */ }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  toast(ok ? "已复制" + what : "复制失败，请手动选择预览文本复制");
}

function loadText(text, name) {
  $("input").value = text;
  currentFileName = name || "";
  if (name) fileBaseName = name.replace(/\.[^.]+$/, "") || "subtitles";
  analyze();
}
function loadExample(key) {
  const ex = EXAMPLES[key];
  if (!ex) return;
  syncPressed(document.querySelectorAll("#examples .chip"),
    (b) => b.dataset.example === key);
  // Every example is self-contained: reset to its intended preset so a
  // previous example's preset cannot hide its diagnostics.
  const EXAMPLE_PRESETS = { messy: "zh", clean: "default", vtt: "default",
    ass: "default", styled: "default", settings: "default",
    regions: "default",
    longline: "zh", markup: "default" };
  applyPreset(ex.preset || EXAMPLE_PRESETS[key] || "zh");
  loadText(ex.text, ex.name);
}
async function loadFile(file, extraCount = 0) {
  if (!file) return;
  if (!/\.(srt|vtt|ass|ssa|txt)$/i.test(file.name)) {
    showAppError(`「${file.name}」不是支持的字幕文件（需要 .srt / .vtt / .ass / .ssa / .txt），未载入。`);
    toast("不支持的文件类型");
    return;
  }
  if (file.size > MAX_FILE_BYTES) {
    showAppError(`「${file.name}」超过 10MB，浏览器演示不处理这么大的文件，未载入。`);
    toast("文件过大，未载入");
    return;
  }
  let text;
  try {
    text = await file.text();
  } catch (err) {
    showAppError(`读取「${file.name}」失败：${err.message}`);
    return;
  }
  if (!text.trim()) {
    showAppError(`「${file.name}」是空文件，未载入。`);
    toast("空文件，未载入");
    return;
  }
  syncPressed(document.querySelectorAll("#examples .chip"), () => false);
  loadText(text, file.name);
  toast("已载入 " + file.name +
    (extraCount > 0 ? `（其余 ${extraCount} 个文件已忽略，一次只载入一个）` : ""));
}

let debounce = null;
function scheduleAnalyze() {
  clearTimeout(debounce);
  debounce = setTimeout(analyze, 160);
}

function init() {
  if (!engine) {
    $("engine-error").hidden = false;
    $("engine-badge").textContent = "引擎未加载";
    setExportEnabled(false);
    $("verdict-title").textContent = "引擎未加载";
    $("verdict-sub").textContent = "moon-caption-guard.js 缺失或加载失败，质检功能不可用（见上方提示）";
    return;
  }
  $("engine-badge").textContent = "引擎：MoonBit → JS ✓";
  try {
    presets = JSON.parse(engine.presets());
  } catch (err) {
    showAppError("读取质检预设失败：" + err.message);
    presets = {};
  }

  document.querySelectorAll("#examples .chip").forEach((btn) =>
    btn.addEventListener("click", () => {
      loadExample(btn.dataset.example);
      const ex = EXAMPLES[btn.dataset.example];
      if (ex.preset)
        toast(`已载入示例，并切换到「${{ film: "影视", course: "课程" }[ex.preset]}」预设`);
    }));
  // 空状态里的一键载入按钮（动态渲染，用事件委托）
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-load-example]");
    if (btn) loadExample(btn.dataset.loadExample);
  });
  $("clear-input").addEventListener("click", () => {
    syncPressed(document.querySelectorAll("#examples .chip"), () => false);
    loadText("", "");
    $("input").focus();
    toast("已清空输入");
  });
  document.querySelectorAll("#presets .chip").forEach((btn) =>
    btn.addEventListener("click", () => { applyPreset(btn.dataset.preset); analyze(); }));

  $("input").addEventListener("input", () => {
    syncPressed(document.querySelectorAll("#examples .chip"), () => false);
    currentFileName = "";
    scheduleAnalyze();
  });
  for (const [id] of TH_FIELDS)
    $(id).addEventListener("input", () => {
      currentPreset = "custom";
      syncPressed(document.querySelectorAll("#presets .chip"), () => false);
      $("thresholds-meta").textContent = "自定义阈值";
      scheduleAnalyze();
    });
  for (const f of ["wrap", "extend", "strip", "empty"])
    $("flag-" + f).addEventListener("change", analyze);
  $("shift-ms").addEventListener("input", scheduleAnalyze);
  $("scale").addEventListener("change", analyze);
  document.querySelectorAll("[data-shift]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const v = Number(btn.dataset.shift);
      $("shift-ms").value = v === 0 ? 0 : (parseInt($("shift-ms").value, 10) || 0) + v;
      analyze();
    }));

  document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => switchTab(t.dataset.tab)));
  // 页签键盘导航：←/→ 切换，Home/End 跳到首尾（WAI-ARIA tabs 模式）
  document.querySelector(".tabs").addEventListener("keydown", (e) => {
    const current = TAB_NAMES.indexOf(
      document.querySelector(".tab-active").dataset.tab);
    let next = null;
    if (e.key === "ArrowRight") next = (current + 1) % TAB_NAMES.length;
    else if (e.key === "ArrowLeft") next = (current - 1 + TAB_NAMES.length) % TAB_NAMES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TAB_NAMES.length - 1;
    if (next === null) return;
    e.preventDefault();
    switchTab(TAB_NAMES[next], true);
  });
  document.querySelectorAll("[data-filter]").forEach((btn) =>
    btn.addEventListener("click", () => {
      diagFilter = btn.dataset.filter;
      syncPressed(document.querySelectorAll("[data-filter]"), (b) => b === btn);
      if (result) renderDiags(result);
    }));
  document.querySelectorAll("[data-format-group]").forEach((group) => {
    const kind = group.dataset.formatGroup;
    group.querySelectorAll("[data-format]").forEach((btn) =>
      btn.addEventListener("click", () => {
        exportFormat[kind] = btn.dataset.format;
        syncPressed(group.querySelectorAll("[data-format]"), (b) => b === btn);
        if (result) render($("input").value);
      }));
  });

  const runFix = () => {
    if (!result || !result.cues.length) {
      toast("先载入字幕再修复");
      $("input").focus();
      return;
    }
    analyze();
    switchTab("fix");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("page-fix").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    $("page-fix").focus({ preventScroll: true });
  };
  $("run-fix").addEventListener("click", runFix);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runFix();
    }
  });
  $("download-fix").addEventListener("click", () => {
    if (result) download(`${fileBaseName}.fixed.${exportFormat.fix}`,
      result.fixed.renders[exportFormat.fix]);
  });
  $("copy-fix").addEventListener("click", () => {
    if (result) copyText(result.fixed.renders[exportFormat.fix], "修复结果");
  });
  $("apply-fix").addEventListener("click", () => {
    if (!result) return;
    loadText(result.fixed.renders[exportFormat.fix],
      fileBaseName + ".fixed." + exportFormat.fix);
    switchTab("diags");
    toast("已用修复结果替换输入，可继续质检");
  });
  $("download-convert").addEventListener("click", () => {
    if (!result) return;
    const out = convertOutput(result);
    download(out.preserved
      ? `${fileBaseName}.preserved.${exportFormat.convert}`
      : `${fileBaseName}.${exportFormat.convert}`, out.text);
  });
  $("copy-convert").addEventListener("click", () => {
    if (result) copyText(convertOutput(result).text, "转换结果");
  });
  $("copy-report").addEventListener("click", () => {
    if (result) copyText(result.markdown, " Markdown 报告");
  });
  $("download-md").addEventListener("click", () => {
    if (result) download(`${fileBaseName}.qc.md`, result.markdown, "text/markdown;charset=utf-8");
  });
  $("download-json").addEventListener("click", () => {
    if (result) download(`${fileBaseName}.diagnostics.json`, result.diagnosticsJson, "application/json");
  });
  $("download-sarif").addEventListener("click", () => {
    if (result) download(`${fileBaseName}.sarif`, result.sarif, "application/json");
  });

  $("align-input").addEventListener("input", scheduleAnalyze);
  $("align-example").addEventListener("click", () => {
    $("align-input").value = EXAMPLES.filmEn.text;
    syncPressed(document.querySelectorAll("#examples .chip"), () => false);
    applyPreset("film");
    loadText(EXAMPLES.filmZh.text, EXAMPLES.filmZh.name);
    toast("已载入影视双语的中文主轨 + 英文副轨（各 14 条）");
  });

  $("open-file").addEventListener("click", () => $("file-input").click());
  $("file-input").addEventListener("change", (e) => {
    loadFile(e.target.files[0], e.target.files.length - 1);
    e.target.value = "";
  });

  // 全窗口拖放：只对拖文件作出反应（拖选中文本不弹遮罩）
  let dragDepth = 0;
  const draggingFiles = (e) =>
    e.dataTransfer && [...e.dataTransfer.types].includes("Files");
  const hideDrop = () => { dragDepth = 0; $("drop-overlay").hidden = true; };
  window.addEventListener("dragenter", (e) => {
    if (!draggingFiles(e)) return;
    e.preventDefault();
    dragDepth += 1;
    $("drop-overlay").hidden = false;
  });
  window.addEventListener("dragleave", (e) => {
    if (!draggingFiles(e)) return;
    dragDepth -= 1;
    if (dragDepth <= 0) hideDrop();
  });
  window.addEventListener("dragover", (e) => {
    if (!draggingFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    $("drop-overlay").hidden = false;
  });
  window.addEventListener("drop", (e) => {
    if (!draggingFiles(e)) return;
    e.preventDefault();
    hideDrop();
    const files = e.dataTransfer.files;
    loadFile(files && files[0], files ? files.length - 1 : 0);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideDrop();
  });
  // 直接粘贴文件（从文件管理器复制后 Ctrl+V）也能载入
  document.addEventListener("paste", (e) => {
    const files = e.clipboardData && e.clipboardData.files;
    if (files && files.length) {
      e.preventDefault();
      loadFile(files[0], files.length - 1);
    }
  });

  // 首屏：中文预设 + 问题样本，一打开就能看到诊断与修复
  applyPreset("zh");
  loadText(EXAMPLES.messy.text, EXAMPLES.messy.name);
}

document.addEventListener("DOMContentLoaded", init);
