# MoonCaptionGuard 网页演示（字幕质检工作室）

浏览器里直接可玩的成品演示：粘贴或拖入 SRT / WebVTT / ASS 字幕，选质检预设，
看逐条诊断与时间轴，一键自动修复，SRT ⇄ WebVTT ⇄ ASS 互转并下载，
另有 Markdown / JSON / SARIF 质检报告、双语对齐检查，以及「规范详情」页签：
ASS 样式表与覆盖标签、WebVTT cue settings / 说话人 / 内嵌时间戳、
SRT 编号与定位坐标（对应 CLI 的 `--inspect` / `--styles` / `--settings`）。

示例一键载入：除问题/干净/VTT/ASS 等小样本外，还有「VTT 区域/样式」
（`examples/regions.vtt`，STYLE/REGION/NOTE + cue settings，配合同格式
保真下载演示往返不丢结构）与两个真实感样本——
「影视双语」（`examples/film-bilingual.srt`，雨夜车站中英双行 14 条，
含音效提示与双人对话，故意留一处重叠与一条过快，载入时自动切「影视」预设）
与「课程含标记」（`examples/course-markup.vtt`，含说话人 `<v>`、强调/术语标记、
cue settings 与内嵌时间戳，故意留一条阅读速度过快，载入时自动切「课程」预设）。
「双语对齐」页签的示例即该影视场景的中/英单语双轨（各 14 条）。

界面细节：页签支持方向键/Home/End 键盘导航（WAI-ARIA tabs 模式），
示例/预设/筛选/格式按钮带 `aria-pressed`，结论与提示走 `aria-live`，
时间轴色条与诊断条目有完整 `aria-label` 且可键盘定位，
`Ctrl`/`⌘`+`Enter` 一键修复；空输入时各页签给出空状态与一键载入按钮、
导出按钮禁用；拖放只响应文件拖拽，不支持的扩展名/空文件/超过 10MB
会明确报错且不覆盖当前输入，也可直接粘贴文件载入；
统计区含健康度（无诊断条占比），诊断页含按问题类型的问题构成条；
超长文件列表只渲染前 300 条（计数/修复/导出仍按全部），移动端单列布局、
页签横向滚动，并尊重 `prefers-reduced-motion`。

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
| `analyze(text, thresholdsCsv, shiftMs, scaleNum, scaleDen, flagsCsv)` | 解析 + 质检 + 修复管线 + 三格式扁平导出（`converted`）+ 同格式保真重渲染（`preserved: {format, text}`，库的 `to_ass_document` / `to_vtt_document` / `to_srt_detailed`）+ Markdown/JSON/SARIF 报告 + `spec` 规范层详情（ASS 样式/事件/覆盖标签、VTT settings/voice、SRT 坐标），一次返回 JSON 字符串 |
| `align(primaryText, secondaryText)` | 双语对齐检查（库的 `align_check`） |
| `presets()` | 五档预设的阈值（直接来自库的 `QcOptions::preset`，页面不硬编码数字） |

MoonBit 的 `String` 在 js 目标下就是 JS 字符串，函数值可直接传给 JS，
所以桥接层不需要任何序列化垫片；JSON 由桥接层拼装返回，页面
`app.js` 只负责界面渲染（诊断 code 与变更日志的中文名是显示层对照，
原文同时展示）。修复管线顺序固定：`scale_timing` → `shift` →
`auto_fix_with_report` → `strip_markup` → `remove_empty_cues` →
`extend_for_reading_speed` → `wrap_lines`（先缩放后平移，平移量在
目标帧率时间轴上生效）。格式转换页签：目标格式与输入相同时预览/
复制/下载走保真重渲染（`preserved`，保留样式表、settings/
identifier、STYLE/REGION/NOTE、源编号/坐标，规范化输出非字节
原样，下载名为 `*.preserved.*`）；跨格式走扁平导出（有损，只保留
时间与文本，页面明示）。修复结果导出同样是扁平有损，页面亦有
提示。命令行同款保真：`--preserve`。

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

产物约 407KB（407,471 字节，release，含整个库、规范层与文档保真渲染），是普通经典脚本（IIFE），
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
- 保真下载（v0.12.0）：重跑 `./web/build.sh` 后 Node 直接加载产物
  验证——`regions.vtt` 的 `preserved` 保留 STYLE/REGION/NOTE/
  `region:fred` settings 而扁平 `converted.vtt` 丢弃之，
  `styled.ass` 保留样式表与 `\pos` 覆盖标签，带坐标/跳号 SRT
  保留源编号与坐标，未知格式 `preserved.text` 为空，管线
  scale→shift（10s cue ×2 再 +1s = 21s）与变更日志顺序正确；
  `examples/` 全部样本 `preserved.format` 与识别格式一致。
  `app.js` 内嵌 `regions` 示例与 `examples/regions.vtt` 逐字一致，
  同格式选保真、跨格式选扁平（脚本断言）。
- 成品打磨（v0.9.0）：`node --check web/app.js` 通过；无头 Chromium 真点击
  20 项断言全过（影视双语/课程含标记载入与预设自动切换、问题构成条、
  页签方向键导航与 roving tabindex、清空后的空状态与导出禁用、
  空状态按钮重新载入、双语对齐 14/14 配对、阈值非法值 `aria-invalid`、
  非字幕文本的无条目状态、全程无 JS 错误）；桌面 1280px 与移动 390px
  截图人工检查无溢出/挤压。内嵌示例文本与 `examples/` 对应文件逐字一致
  （脚本校验）。
