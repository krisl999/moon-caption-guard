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
};

// 变更日志的中文对照（原文保留在下方小字）
const CHANGE_PATTERNS = [
  [/^sorted cues by start time$/, () => "按开始时间重新排序"],
  [/^cue (\d+): start clamped from (-?\d+)ms to 0ms$/,
    (m) => `第 ${m[1]} 条：开始时间从 ${m[2]}ms 钳制到 0`],
  [/^cue (\d+): duration extended from (\d+)ms to (\d+)ms$/,
    (m) => `第 ${m[1]} 条：显示时长从 ${m[2]}ms 补到最短 ${m[3]}ms`],
  [/^cue (\d+): shifted later by (\d+)ms to clear previous cue and keep (\d+)ms gap$/,
    (m) => `第 ${m[1]} 条：整体后移 ${m[2]}ms，避开上一条并保留 ${m[3]}ms 间隔`],
  [/^cue (\d+): re-wrapped to (\d+) line\(s\) of at most (\d+) visible chars$/,
    (m) => `第 ${m[1]} 条：拆成 ${m[2]} 行（每行 ≤ ${m[3]} 字）`],
  [/^cue (\d+): extended by (\d+)ms for reading speed \((\d+) chars needs (\d+)ms at (\d+) chars\/sec\)$/,
    (m) => `第 ${m[1]} 条：结束时间延后 ${m[2]}ms 以满足阅读速度（${m[3]} 字需 ${m[4]}ms）`],
  [/^cue (\d+): still too fast after extending to the limit \((\d+)ms of (\d+)ms needed\); shorten the text or move the next cue$/,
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

function thresholdsCsv() {
  return TH_FIELDS.map(([id]) => {
    const v = parseInt($(id).value, 10);
    return Number.isFinite(v) ? v : 0;
  }).join(",");
}
function applyPreset(name) {
  currentPreset = name;
  const p = presets[name];
  if (p) for (const [id, key] of TH_FIELDS) $(id).value = p[key];
  document.querySelectorAll("#presets .chip").forEach((b) =>
    b.classList.toggle("chip-active", b.dataset.preset === name));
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
  const shift = parseInt($("shift-ms").value, 10) || 0;
  let parsed;
  try {
    parsed = JSON.parse(engine.analyze(text, thresholdsCsv(), shift, scaleNum, scaleDen, flags));
  } catch (err) {
    toast("引擎调用失败：" + err.message);
    return;
  }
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
    : `识别格式：${r.format.toUpperCase()} · ${r.cues.length} 条 · ${inputText.length} 字符`;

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
        : r.errorCount > 0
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
  $("convert-preview").textContent = r.converted[exportFormat.convert] || "（无内容）";
  $("report-preview").textContent = r.markdown;
  $("count-diags").textContent = r.diagnostics.length + r.issues.length || "";
  $("count-cues").textContent = r.cues.length || "";
  $("count-fix").textContent = r.fixed.changes.length ? r.fixed.changes.length + " 处" : "";
}

function renderStats(r) {
  const s = r.stats, th = r.thresholds;
  const meter = (x10) => {
    const pct = Math.min(100, (x10 / 10 / Math.max(1, th.maxCps)) * 100);
    const over = x10 > th.maxCps * 10;
    return `<div class="meter${over ? " over" : ""}"><i style="width:${pct}%"></i></div>`;
  };
  $("stats").innerHTML = `
    <div class="stat"><div class="stat-label">字幕条</div>
      <div class="stat-value">${s.cueCount}</div>
      <div class="stat-note">${r.format.toUpperCase()} · 可见字符 ${s.visibleChars}</div></div>
    <div class="stat"><div class="stat-label">时间跨度</div>
      <div class="stat-value">${fmtSec(s.lastEnd)}</div>
      <div class="stat-note">在屏总时长 ${fmtSec(s.onScreenMs)}</div></div>
    <div class="stat"><div class="stat-label">阅读速度（平均 / 最快）</div>
      <div class="stat-value">${cps(s.avgCpsX10)} <small>/ ${cps(s.maxCpsX10)} 字/秒</small></div>
      <div class="stat-note">阈值 ≤ ${th.maxCps} 字/秒</div>${meter(s.maxCpsX10)}</div>`;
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
    box.innerHTML = `<div class="empty-note">暂无字幕条，时间轴为空。</div>`;
    axis.innerHTML = "";
    return;
  }
  const worst = worstByCue(r);
  box.innerHTML = r.cues.map((cue) => {
    const left = Math.max(0, (cue.start / span) * 100);
    const width = Math.max(0.6, ((cue.end - cue.start) / span) * 100);
    const sev = worst.get(cue.index);
    const cls = sev === "error" ? " err" : sev === "warning" ? " warn" : "";
    return `<div class="tl-row"><span class="tl-idx">#${cue.index}</span>
      <div class="tl-track"><button class="tl-bar${cls}" data-cue="${cue.index}"
        style="left:${left}%;width:${width}%"
        title="#${cue.index} ${esc(cue.startLabel)} → ${esc(cue.endLabel)}"></button></div></div>`;
  }).join("");
  axis.innerHTML = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => `<span>${fmtSec(Math.round(span * f))}</span>`).join("");
  box.querySelectorAll(".tl-bar").forEach((bar) =>
    bar.addEventListener("click", () => gotoCue(Number(bar.dataset.cue))));
}

function renderDiags(r) {
  $("issues").innerHTML = r.issues.map((issue) => `
    <div class="issue"><div class="diag-head">
      <span class="sev sev-issue">解析</span><span class="diag-title">无法解析的块</span></div>
      <div class="diag-msg">${esc(issue)}</div></div>`).join("");
  const list = r.diagnostics.filter((d) => diagFilter === "all" || d.severity === diagFilter);
  $("diag-list").innerHTML = !r.cues.length && !r.issues.length
    ? `<div class="empty-note">暂无诊断。粘贴字幕或载入示例后，这里会逐条列出问题。</div>`
    : list.length === 0
      ? `<div class="pass-note">✓ 当前筛选下没有诊断 — 这一档全部通过。</div>`
      : list.map((d) => `
        <button class="diag ${d.severity}" data-cue="${d.cue}">
          <span class="diag-head">
            <span class="sev sev-${d.severity}">${d.severity === "error" ? "错误" : "警告"}</span>
            <span class="diag-title">第 ${d.cue} 条 · ${esc(CODE_LABELS[d.code] || d.code)}</span>
            <span class="code-chip">${esc(d.code)}</span>
          </span>
          <span class="diag-msg">${esc(d.message)}</span>
        </button>`).join("");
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
    ? `<div class="empty-note">暂无字幕条。</div>`
    : r.cues.map((cue) => {
        const diags = byCue.get(cue.index) || [];
        const sev = diags.some((d) => d.severity === "error") ? "error"
          : diags.length ? "warning" : "ok";
        const cpsOver = cue.cpsX10 > th.maxCps * 10;
        return `<article class="cue-card ${sev}" id="cue-${cue.index}">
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
      }).join("");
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
  return (issues || []).map((issue) => `
    <div class="issue"><div class="diag-head">
      <span class="sev sev-issue">解析</span><span class="diag-title">规范层解析问题</span></div>
      <div class="diag-msg">${esc(issue)}</div></div>`).join("");
}

function renderSpecAss(spec) {
  const meta = [
    spec.title ? `标题：${esc(spec.title)}` : "",
    spec.playResX || spec.playResY ? `播放分辨率 ${spec.playResX}×${spec.playResY}` : "",
  ].filter(Boolean).join(" · ");
  const styles = spec.styles.map((s) => {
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
  const events = spec.events.map((e) => `<article class="cue-card ok">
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
  const cues = spec.cues.map((cue) => {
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
    ${specIssues(spec.issues)}`;
}

function renderSpecSrt(spec) {
  const interesting = spec.cues.filter(
    (c) => c.coordinates || c.sourceIndex !== c.index);
  const positioned = spec.cues.filter((c) => c.coordinates).length;
  const cards = interesting.map((c) => `<article class="cue-card ok">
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
    : `<div class="empty-note">尚未识别出 SRT / WebVTT / ASS 结构。载入「ASS 样式」或「VTT 设置」示例看看规范层细节。</div>`;
}

function renderFix(r) {
  const before = r.errorCount + r.warningCount;
  const after = r.fixed.errorCount + r.fixed.warningCount;
  $("fix-summary").innerHTML = !r.cues.length
    ? "暂无可修复的内容。"
    : `<span>修复前 <b>${before}</b> 个问题</span><span class="arrow">→</span>
       <span>修复后 <b>${after}</b> 个（错误 ${r.fixed.errorCount} · 警告 ${r.fixed.warningCount}）</span>
       <span class="meta">${r.fixed.changes.length} 处变更 · ${r.fixed.cues.length} 条字幕</span>
       ${after > 0 ? `<span class="meta">剩余多为阅读速度/行长类警告，可开「过快延时/拆行」或缩短文本</span>` : ""}`;
  $("change-list").innerHTML = r.fixed.changes.length
    ? r.fixed.changes.map((line) => {
        const zh = translateChange(line);
        return `<li>${zh ? `<span class="zh">${esc(zh)}</span>` : ""}<span class="orig">${esc(line)}</span></li>`;
      }).join("")
    : `<li>无需变更 — 时间轴已经干净。</li>`;
  $("fix-preview").textContent = r.fixed.renders[exportFormat.fix] || "（无内容）";
}

function renderAlign() {
  if (!engine) return;
  const secondary = $("align-input").value;
  const box = $("align-result");
  if (!secondary.trim()) {
    box.innerHTML = `<div class="empty-note">粘贴副轨后自动对齐检查，或点上方示例一键载入。</div>`;
    return;
  }
  const a = JSON.parse(engine.align($("input").value, secondary));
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
function switchTab(name) {
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("tab-active", t.dataset.tab === name));
  for (const page of ["diags", "cues", "spec", "fix", "convert", "report", "align"])
    $("page-" + page).hidden = page !== name;
}
function gotoCue(index) {
  switchTab("cues");
  const el = $("cue-" + index);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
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
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制" + what);
  } catch {
    toast("复制失败，请手动选择预览文本复制");
  }
}

function loadText(text, name) {
  $("input").value = text;
  if (name) fileBaseName = name.replace(/\.[^.]+$/, "") || "subtitles";
  analyze();
}
async function loadFile(file) {
  if (!file) return;
  const text = await file.text();
  loadText(text, file.name);
  toast("已载入 " + file.name);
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
    return;
  }
  $("engine-badge").textContent = "引擎：MoonBit → JS ✓";
  presets = JSON.parse(engine.presets());

  document.querySelectorAll("#examples .chip").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll("#examples .chip").forEach((b) =>
        b.classList.toggle("chip-active", b === btn));
      const ex = EXAMPLES[btn.dataset.example];
      loadText(ex.text, ex.name);
    }));
  document.querySelectorAll("#presets .chip").forEach((btn) =>
    btn.addEventListener("click", () => { applyPreset(btn.dataset.preset); analyze(); }));

  $("input").addEventListener("input", () => {
    document.querySelectorAll("#examples .chip").forEach((b) =>
      b.classList.remove("chip-active"));
    scheduleAnalyze();
  });
  for (const [id] of TH_FIELDS)
    $(id).addEventListener("input", () => {
      currentPreset = "custom";
      document.querySelectorAll("#presets .chip").forEach((b) =>
        b.classList.remove("chip-active"));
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
  document.querySelectorAll("[data-filter]").forEach((btn) =>
    btn.addEventListener("click", () => {
      diagFilter = btn.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) =>
        b.classList.toggle("chip-active", b === btn));
      if (result) renderDiags(result);
    }));
  document.querySelectorAll("[data-format-group]").forEach((group) => {
    const kind = group.dataset.formatGroup;
    group.querySelectorAll("[data-format]").forEach((btn) =>
      btn.addEventListener("click", () => {
        exportFormat[kind] = btn.dataset.format;
        group.querySelectorAll("[data-format]").forEach((b) =>
          b.classList.toggle("chip-active", b === btn));
        if (result) render($("input").value);
      }));
  });

  $("run-fix").addEventListener("click", () => {
    analyze();
    switchTab("fix");
    $("page-fix").scrollIntoView({ behavior: "smooth", block: "start" });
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
    if (result) download(`${fileBaseName}.${exportFormat.convert}`,
      result.converted[exportFormat.convert]);
  });
  $("copy-convert").addEventListener("click", () => {
    if (result) copyText(result.converted[exportFormat.convert], "转换结果");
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
    $("align-input").value = EXAMPLES.cleanEn.text;
    loadText(EXAMPLES.ass.text, EXAMPLES.ass.name);
    toast("已载入中文 ASS 主轨 + 英文 SRT 副轨");
  });

  $("open-file").addEventListener("click", () => $("file-input").click());
  $("file-input").addEventListener("change", (e) => loadFile(e.target.files[0]));

  // 全窗口拖放
  let dragDepth = 0;
  window.addEventListener("dragenter", (e) => {
    e.preventDefault();
    dragDepth += 1;
    $("drop-overlay").hidden = false;
  });
  window.addEventListener("dragleave", () => {
    dragDepth -= 1;
    if (dragDepth <= 0) { dragDepth = 0; $("drop-overlay").hidden = true; }
  });
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragDepth = 0;
    $("drop-overlay").hidden = true;
    loadFile(e.dataTransfer.files && e.dataTransfer.files[0]);
  });

  // 首屏：中文预设 + 问题样本，一打开就能看到诊断与修复
  applyPreset("zh");
  loadText(EXAMPLES.messy.text, EXAMPLES.messy.name);
}

document.addEventListener("DOMContentLoaded", init);
