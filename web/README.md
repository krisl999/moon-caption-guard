# MoonCaptionGuard 网页演示（字幕质检工作室）

浏览器里直接可玩的成品演示：粘贴或拖入 SRT / WebVTT / ASS 字幕，选质检预设，
看逐条诊断与时间轴，一键自动修复，SRT ⇄ WebVTT ⇄ ASS 互转并下载，
另有 Markdown / JSON / SARIF 质检报告、双语对齐检查，以及「规范详情」页签：
ASS 样式表与覆盖标签、WebVTT cue settings / 说话人 / 内嵌时间戳、
SRT 编号与定位坐标（对应 CLI 的 `--inspect` / `--styles` / `--settings`）。

## 怎么打开

直接双击 `index.html`（`file://` 即可），或起个静态服务：

```bash
python3 -m http.server -d web 8000   # 然后打开 http://localhost:8000
```

无外部 CDN、无网络请求，离线可用；字幕内容只在本机浏览器处理，不上传。

## 这是真库，不是 JS 复刻

所有解析、质检、修复、导出都由 MoonCaptionGuard 的 MoonBit 源码执行。
做法：`web/bridge/` 是一个只依赖本仓库库的小 MoonBit 包，用
`extern "js"` 把三个函数注册到 `globalThis.MoonCaptionGuard`：

| 函数 | 作用 |
|---|---|
| `analyze(text, thresholdsCsv, shiftMs, scaleNum, scaleDen, flagsCsv)` | 解析 + 质检 + 修复管线 + 三格式导出 + Markdown/JSON/SARIF 报告 + `spec` 规范层详情（ASS 样式/事件/覆盖标签、VTT settings/voice、SRT 坐标），一次返回 JSON 字符串 |
| `align(primaryText, secondaryText)` | 双语对齐检查（库的 `align_check`） |
| `presets()` | 五档预设的阈值（直接来自库的 `QcOptions::preset`，页面不硬编码数字） |

MoonBit 的 `String` 在 js 目标下就是 JS 字符串，函数值可直接传给 JS，
所以桥接层不需要任何序列化垫片；JSON 由桥接层拼装返回，页面
`app.js` 只负责界面渲染（诊断 code 与变更日志的中文名是显示层对照，
原文同时展示）。修复管线顺序与 CLI 一致：`auto_fix_with_report` →
`strip_markup` → `remove_empty_cues` → `extend_for_reading_speed` →
`wrap_lines`，最后 `scale_timing` / `shift`。

## 文件

- `index.html` / `style.css` / `app.js` — 页面（深色工作室界面，无框架）
- `moon-caption-guard.js` — 编译产物（已提交，免构建直接打开）
- `bridge/bridge.mbt` + `bridge/moon.pkg` — MoonBit 桥接包（`supported_targets = "js"`）
- `build.sh` — 重新构建引擎
- `screenshot.png` — 首屏截图（中文预设 + 问题样本）

## 重新构建

改了库或桥接层后：

```bash
./web/build.sh
# 等价于：
#   export PATH="$HOME/.moon/bin:$PATH"
#   moon build web/bridge --target js --release --deny-warn
#   cp _build/js/release/build/web/bridge/bridge.js web/moon-caption-guard.js
```

产物约 293KB（release，含整个库与规范层），是普通经典脚本（IIFE），
`<script src>` 直接引入即可，不需要模块加载器或 Wasm 宿主。

## 验证记录

- `moon build web/bridge --target js --release --deny-warn` 零警告通过。
- Node 中直接加载产物，对 `examples/` 全部样本跑 `analyze`/`align`/`presets`：
  格式识别、诊断数、修复后复检、转义（引号/反斜杠/控制字符/emoji）均正确。
- 无头 Chromium 打开页面：无 JS 错误；示例切换、预设切换、一键修复、
  格式转换、双语对齐、下载内容逐项自动检查通过（见提交说明）。
- 「规范详情」页签（v0.8.0）：Node 中以 DOM 桩运行真实 `app.js` + 引擎，
  对 `examples/styled.ass` / `examples/settings.vtt` / 带坐标 SRT 断言
  样式卡、颜色色块（`&H0000FFFF` → 黄）、覆盖标签、settings 徽章、
  说话人与内嵌时间戳均正确渲染，恶意样式名被转义不注入；
  `examples/` 全部样本的 `analyze` 结果 `spec.kind` 与识别格式一致。
