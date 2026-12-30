# MoonCaptionGuard

纯 MoonBit 实现的字幕质检与修复基础库：解析 SRT / WebVTT / ASS，检查时间轴与
阅读速度问题，输出可读的质检报告，并提供安全的修复原语（整体平移、格式
互转、重新编号）。

面向场景：AI 生成视频、短视频剪辑、课程与会议录像在发布前，字幕经常出现
重叠、闪现、单行过长、阅读速度过快等问题。MoonCaptionGuard 把这些检查做成
可复用的库和命令行工具，可接入 CI 流水线，在字幕发布前自动拦截。

## 当前能力（v0.12.0）

- 解析 SRT 与 WebVTT（自动识别 `WEBVTT` 头，支持 cue 标识、cue settings、
  `NOTE` / `STYLE` / `REGION` 块）；格式错误按块报告，不中断整体解析。
- 解析 ASS/SSA：`parse_subtitles` 自动识别 `[Events]` 段并转交
  `parse_ass`；按 `Format:` 字段顺序取 Start/End/Text（自定义顺序亦可，
  Text 中的逗号保留），跳过 `Comment:` 行，剥离 `{\...}` 覆盖标签，
  `\N` 转为换行；格式错误按行号报告。
- 时间戳解析与格式化：`HH:MM:SS,mmm`、`HH:MM:SS.mmm`、`MM:SS.mmm`，
  以及 ASS 的 `H:MM:SS.cc`（百分之一秒）。
- 质检规则（十一类诊断，阈值可配置，见 `QcOptions`）：
  - 非正时长、空文本、时间重叠、顺序错误、负开始时间
    `negative_start`（error）
  - 时长过短 / 过长、间隔过小、阅读速度过快（可见字符/秒）、
    行数过多、单行过长（warning）
- 可见文本统计：忽略 `<i>` 等简单标记与 ASS `{\...}` 覆盖标签后按
  字素簇计数（组合重音、ZWJ emoji、国旗对各计 1）；另有
  `visible_display_width` 按东亚宽度计终端格（汉字 2 格）。
  重叠/间隔检查按开始时间扫描最晚结束点，非相邻、乱序重叠不漏报。
- 修复原语：整体平移时间轴（钳制到 0 起点并保持时长）、SRT ⇄ WebVTT
  互转、重新编号。
- ASS/SSA 导出 `to_ass`：生成带 `[Script Info]`、Default 样式与标准
  `[Events]` 字段序的完整文档，时间四舍五入到百分之一秒（ASS 精度
  上限），换行转 `\N`、简单标记剥离、文本逗号保留，可被 `parse_ass`
  往返解析。SRT/WebVTT/ASS 三格式至此可任意互转。
- JSON 诊断导出 `diagnostics_json`：机器可读的解析问题与诊断列表
  （cue、severity、稳定 code、message），供 CI 工具消费。
- 自动修复 `auto_fix` / `auto_fix_with_report`：按开始时间排序、钳制负
  开始、把时长补到最小值（修复非正时长与闪现）、重叠或间隔不足时把
  后一条整体后移并保持其时长（不截断前一条，推移可级联）、重新编号；
  带 report 的版本返回逐条变更说明。修复后不再有重叠、间隔过小、
  非正时长、时长过短、顺序错误与负开始时间（`negative_start`）诊断。
- 中文阅读速度预设 `QcOptions::chinese_preset()`：按汉字信息密度设定
  10 字/秒、单行 18 字、最短显示 1 秒、最小间隔 100ms（参考流媒体
  中文 timed-text 常用范围），影视可收紧到 9 字/秒。
- Markdown 质检报告：汇总 cue 数、解析问题、error/warning 数与逐条诊断
  （稳定机器可读 `code` + 人类可读说明），适合贴进 CI 日志或 issue。
- 命令行工具（`cmd/main`，native）：检查 / 修复（`--fix`）/ 转换
  （`--format`）/ 统计（`--info`）/ 规范详情（`--inspect`，另有
  `--styles` / `--settings`）/ 保真重渲染（`--preserve`）/ 双语对齐
  （`--compare`）/ 内置演示（`--demo` 或无参数）等模式，读文件或
  stdin，支持预设、阈值覆盖、整体平移与帧率缩放，JSON / SARIF
  报告与 0/1/2 退出码，可直接做 CI 门禁（见下）。
- 格式识别 `detect_format`、统计 `stats`（cue 数、总时长、平均/最快
  阅读速度）、双语对齐检查 `align_check`（两条字幕轨的 cue 对应与
  缺失/多余检测）、过长行拆行 `wrap_lines`（按标点断行）、
  SARIF 2.1.0 诊断导出 `diagnostics_sarif`（GitHub code scanning）。
- 三档场景预设：短视频 `short_video_preset`、课程 `course_preset`、
  影视 `film_preset`，可按名字查 `QcOptions::preset("zh")`。
- 过快 cue 自动延时 `extend_for_reading_speed`：把结束时间延进后面的
  空档直到阅读速度达标，不动开始时间、不让时间轴漂移；空档不够时
  延到上限并在变更日志里明说还差多少。
- 帧率缩放 `scale_timing`：全部时间戳按比例缩放（如 23.976fps 字幕
  配 25fps 视频用 23976/25000），四舍五入到毫秒。
- 文本清理 `strip_markup` / `remove_empty_cues`：去掉 `<i>`、`<font>`
  与 ASS 覆盖标记，删除无可见文本的 cue 并重新编号。
- 规范深度层（`spec.mbt`，全部新增 API）：ASS `[V4+ Styles]` 样式表
  解析与往返格式化、`parse_ass_document` 保留 Style/Name/Margin/
  Effect 等事件元数据、覆盖标签结构化提取（`\pos`/`\move`/`\an`/
  `\fad`/`\c` 等）；WebVTT `parse_vtt_document` 保留 cue identifier
  与 settings（align/position/line/size/vertical），voice 与内嵌
  时间戳标签提取；SRT 坐标解析、`parse_srt_detailed`；HTML 实体
  编解码；BOM/CRLF/lone-CR 边界处理。
- 网页演示（`web/`）：真用 MoonBit 编译到 JS 调用本库（非 JS 复刻），
  浏览器打开 `web/index.html` 即可粘贴/拖入字幕、质检、修复、
  转换、下载，离线可用、无外部依赖。格式转换页同格式提供保真
  重渲染下载（保留样式/settings/STYLE/REGION/NOTE 等结构）；
  跨格式转换与修复结果导出走扁平模型（有损，会丢格式专有结构，
  页面上有明确提示）。重建见 `web/build.sh`。
- 文档级往返保真（`document.mbt`）：`to_ass_document` /
  `to_vtt_document` / `to_srt_detailed` 把 spec 层结构完整写回——
  ASS 样式表、事件元数据、Comment、其余 Script Info 行与
  Picture/Sound 等事件行，WebVTT 头/identifier/settings 及
  STYLE/REGION/NOTE 块，SRT 源编号与坐标；
  `render(parse(render(parse(s))))` 幂等（规范化重渲染，非字节原样：
  ASS 时间百分之一秒、块顺序规范化等边界见 `docs/SPEC_COVERAGE.md`），
  CLI `--preserve` 直接可用。超宽数值（时间戳、坐标、百分比等）
  有溢出守卫，超限拒绝而非静默回绕。

库本身不做文件 I/O：调用方传入字幕文本，拿回 cue、诊断或渲染结果，
同一份代码可用于 CLI、Wasm 页面或其他 MoonBit 包。

## 安装

作为库加入已有的 MoonBit 模块（发布到 mooncakes.io 后）：

```bash
moon add krisl999/moon_caption_guard
```

或从源码构建、运行示例与测试（需要 MoonBit 工具链，moonc 不低于
1.0.0-rc3）：

```bash
git clone https://github.com/krisl999/moon-caption-guard.git
cd moon-caption-guard
moon check --deny-warn
moon build --target all
moon test --target all
moon run cmd/main --target native -- examples/messy.srt
```

## 快速开始

```bash
moon test --target all   # 运行测试（138 个）
moon run cmd/main --target native -- --help          # CLI 帮助
moon run cmd/main --target native -- examples/messy.srt   # 质检（有问题退出码 1）
moon run cmd/main --target native                    # 无参数运行内置演示
```

## 命令行工具

```bash
# 质检：Markdown 报告；有 error 或解析问题退出码 1，--strict 时 warning 也失败
moon run cmd/main --target native -- --preset zh --strict subs.srt
# CI 门禁：JSON 或 SARIF 报告 + 退出码
moon run cmd/main --target native -- --json subs.srt
moon run cmd/main --target native -- --sarif subs.srt > results.sarif
# 自动修复并拆长行，写到文件（变更日志走 stderr，-q 可关）
moon run cmd/main --target native -- --fix --wrap --preset zh -o fixed.srt subs.srt
# 格式转换（不修复）：按 --format 或输出文件扩展名决定目标格式
moon run cmd/main --target native -- --format ass -o subs.ass subs.srt
# 整体平移 500ms 后导出；负数提前
moon run cmd/main --target native -- --shift -500 --format srt subs.srt
# 统计信息；双语对齐检查（中文轨 vs 英文轨）
moon run cmd/main --target native -- --info subs.ass
moon run cmd/main --target native -- --compare subs-en.srt subs.srt
# 过快延时 + 去标记 + 去空 cue（可与 --fix 组合，顺序固定）
moon run cmd/main --target native -- --fix --extend --strip-markup --remove-empty --preset zh subs.srt
# 帧率转换：23.976fps 时间轴配 25fps 视频
moon run cmd/main --target native -- --scale 23976/25000 subs.srt
# 保真重渲染：保留样式/settings/编号等文档结构（不与修复类参数组合）
moon run cmd/main --target native -- --preserve -o out.ass subs.ass
# 规范详情：ASS 样式/事件/覆盖标签、VTT settings/voice、SRT 编号/坐标（--json 出 JSON）
moon run cmd/main --target native -- --inspect subs.ass
moon run cmd/main --target native -- --styles subs.ass     # 只看 ASS 样式表
moon run cmd/main --target native -- --settings subs.vtt   # 只看 VTT cue settings
moon run cmd/main --target native -- --demo                # 内置演示（同无参数）
# stdin 输入
cat subs.vtt | moon run cmd/main --target native -- --json -
```

输入须为 UTF-8（GBK 等编码请先转码）。退出码：0 正常，1 质检未通过（error / 解析问题 / `--strict` 下的
warning / 对齐缺失），2 用法或文件读写错误。阈值可用
`--min-duration`、`--max-cps`、`--max-line` 等参数覆盖预设。

```moonbit nocheck
let outcome = @moon_caption_guard.parse_subtitles(srt_text)
let diagnostics = @moon_caption_guard.validate(outcome.cues)
println(@moon_caption_guard.markdown_report(outcome, diagnostics))
let fixed = @moon_caption_guard.auto_fix_with_report(outcome.cues)
println(@moon_caption_guard.to_srt(fixed.cues))
```

示例字幕在 `examples/`：`messy.srt`（闪现+重叠的待修复样本）、
`clean.ass` / `clean.srt` / `clean.vtt`（干净样本）、`clean-en.srt`
（与 `clean.ass` 对齐的英文轨，供 `--compare` 演示）、
`long-line.srt`（拆行演示）、`markup.srt`（去标记演示）、
`styled.ass`（样式/定位演示）、`settings.vtt`（cue settings 演示）、
`course-zh.srt` / `course-en.srt`（真实感课程字幕中英对齐长样本）、
`film-bilingual.srt`（影视双语）、`course-markup.vtt`（课程含标记）、`regions.vtt`（STYLE/REGION/NOTE 保真）。
架构、规范覆盖矩阵与基准数字见 `docs/`。

## 项目结构

- `types.mbt` — 核心类型（`Cue`、`Diagnostic`、`QcOptions` 及中文预设）
- `parse.mbt` — SRT / WebVTT / ASS 解析与时间戳处理
- `qc.mbt` — 可见文本统计与 `validate` 质检规则
- `fix.mbt` — `shift` 平移、`auto_fix` 自动修复、过快延时、帧率缩放、
  去标记与去空 cue
- `render.mbt` — SRT / WebVTT / ASS 导出、JSON/SARIF 诊断、Markdown 报告
- `analyze.mbt` — 格式识别、统计、双语对齐检查
- `cmd/main/` — 命令行工具（检查/修复/转换/统计/规范详情/保真，native；无参数跑演示）
- `examples/` — 示例字幕（待修复、干净、中英对齐、长行拆行样本）
- `spec.mbt` — 规范深度层：ASS 样式表/事件元数据/覆盖标签、
  WebVTT cue settings/voice/时间戳标签、SRT 坐标、实体转义
- `web/` — 网页演示（MoonBit 编译到 JS，浏览器直接打开 `web/index.html`）
- `document.mbt` — 文档级往返保真渲染（三格式结构完整写回）
- 测试共 138 个：104 个黑盒用例（含 `document_test.mbt` 往返、
  `overflow_test.mbt` 溢出边界、`v11_test.mbt`）+ 34 条属性/模糊测试
  （每条 200–500 个确定性随机案例，合计约 1 万案例/target）

持续集成（`.github/workflows/stable_check.yml`）在 Ubuntu / macOS /
Windows 上运行 `moon check --deny-warn`、格式检查、`moon build` 与
`moon test --target all`（含 release）。

## 路线图

- [x] ASS/SSA 解析（Dialogue 行、样式剥离）
- [x] ASS/SSA 导出 `to_ass`（含往返测试）
- [x] 自动修复：重叠消解、最小间隔、非正时长、排序与重新编号
- [x] 自动修复进阶：过长行按标点拆行 `wrap_lines`
- [x] 过快 cue 自动延时 `extend_for_reading_speed`（延进空档、不漂移）
- [x] 帧率缩放 `scale_timing`、去标记与去空 cue
- [x] 中文阅读速度预设 `chinese_preset`
- [x] 短视频 / 课程 / 影视三档预设
- [x] CLI：读取文件、输出 JSON/SARIF 诊断、非零退出码供 CI 使用
- [x] 双语字幕对齐检查 `align_check`
- [x] 规范深度层：ASS 样式/覆盖标签、VTT settings/voice、SRT 坐标
- [x] 网页演示（MoonBit → JS，`web/index.html`）
- [x] 属性/模糊测试（34 条，约 1 万随机案例/target）
- [x] CLI `--inspect` 结构化规范详情、网页演示规范面板
- [x] 可复现基准（`bench/`）与架构/规范覆盖文档（`docs/`）
- [x] 文档级往返保真 + CLI `--preserve`、超宽数值溢出守卫
- [x] STYLE/REGION/NOTE 与 Script Info 保真、非相邻重叠扫描、字素计数
- [x] 网页同格式保真下载与扁平有损提示、`regions.vtt` 一键样本（v0.12.0）
- [ ] 发布到 mooncakes.io（元数据与发布包已备好，待账号发布）

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。
