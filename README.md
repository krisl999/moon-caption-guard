# MoonCaptionGuard

纯 MoonBit 实现的字幕质检与修复基础库：解析 SRT / WebVTT / ASS，检查时间轴与
阅读速度问题，输出可读的质检报告，并提供安全的修复原语（整体平移、格式
互转、重新编号）。

面向场景：AI 生成视频、短视频剪辑、课程与会议录像在发布前，字幕经常出现
重叠、闪现、单行过长、阅读速度过快等问题。MoonCaptionGuard 把这些检查做成
可复用的库和可运行示例，后续可接入 CLI 与 CI 流水线，在字幕发布前自动拦截。

## 当前能力（v0.5.0）

- 解析 SRT 与 WebVTT（自动识别 `WEBVTT` 头，支持 cue 标识、cue settings、
  `NOTE` / `STYLE` / `REGION` 块）；格式错误按块报告，不中断整体解析。
- 解析 ASS/SSA：`parse_subtitles` 自动识别 `[Events]` 段并转交
  `parse_ass`；按 `Format:` 字段顺序取 Start/End/Text（自定义顺序亦可，
  Text 中的逗号保留），跳过 `Comment:` 行，剥离 `{\...}` 覆盖标签，
  `\N` 转为换行；格式错误按行号报告。
- 时间戳解析与格式化：`HH:MM:SS,mmm`、`HH:MM:SS.mmm`、`MM:SS.mmm`，
  以及 ASS 的 `H:MM:SS.cc`（百分之一秒）。
- 质检规则（阈值可配置，见 `QcOptions`）：
  - 非正时长、空文本、时间重叠、顺序错误（error）
  - 时长过短 / 过长、间隔过小、阅读速度过快（可见字符/秒）、
    行数过多、单行过长（warning）
- 可见文本统计：忽略 `<i>` 等简单标记与 ASS `{\...}` 覆盖标签后计数，
  中英文均按字符计。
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
  非正时长、时长过短与顺序错误诊断。
- 中文阅读速度预设 `QcOptions::chinese_preset()`：按汉字信息密度设定
  10 字/秒、单行 18 字、最短显示 1 秒、最小间隔 100ms（参考流媒体
  中文 timed-text 常用范围），影视可收紧到 9 字/秒。
- Markdown 质检报告：汇总 cue 数、解析问题、error/warning 数与逐条诊断
  （稳定机器可读 `code` + 人类可读说明），适合贴进 CI 日志或 issue。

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
moon build
moon test
moon run cmd/main
```

## 快速开始

```bash
moon test        # 运行测试
moon run cmd/main  # 运行演示：质检报告 + 自动修复 + WebVTT/ASS 导出 + JSON 诊断
```

```moonbit nocheck
let outcome = @moon_caption_guard.parse_subtitles(srt_text)
let diagnostics = @moon_caption_guard.validate(outcome.cues)
println(@moon_caption_guard.markdown_report(outcome, diagnostics))
let fixed = @moon_caption_guard.auto_fix_with_report(outcome.cues)
println(@moon_caption_guard.to_srt(fixed.cues))
```

示例字幕在 `examples/`：`messy.srt`（闪现+重叠的待修复样本）与
`clean.ass`（干净的 ASS 样本）。

## 项目结构

- `types.mbt` — 核心类型（`Cue`、`Diagnostic`、`QcOptions` 及中文预设）
- `parse.mbt` — SRT / WebVTT / ASS 解析与时间戳处理
- `qc.mbt` — 可见文本统计与 `validate` 质检规则
- `fix.mbt` — `shift` 平移与 `auto_fix` 自动修复
- `render.mbt` — SRT / WebVTT / ASS 导出、JSON 诊断、Markdown 报告
- `cmd/main/` — 可运行演示（质检报告 + 自动修复 + 三格式导出 + JSON）
- `examples/` — 示例字幕（待修复的 `messy.srt`、干净的 `clean.ass`）
- `moon_caption_guard_test.mbt` — 25 个黑盒测试，覆盖解析、质检全部
  诊断码、修复、互转往返与 JSON 导出

持续集成（`.github/workflows/stable_check.yml`）在 Ubuntu / macOS /
Windows 上运行 `moon check --deny-warn`、格式检查、`moon build` 与
`moon test --target all`（含 release）。

## 路线图

- [x] ASS/SSA 解析（Dialogue 行、样式剥离）
- [x] ASS/SSA 导出 `to_ass`（含往返测试）
- [x] 自动修复：重叠消解、最小间隔、非正时长、排序与重新编号
- [ ] 自动修复进阶：过长行按标点拆行、过快 cue 延时
- [x] 中文阅读速度预设 `chinese_preset`
- [ ] 中文断行规则与短视频 / 课程 / 影视三档预设
- [ ] CLI：读取文件、输出 JSON/SARIF 诊断、非零退出码供 CI 使用
- [ ] 双语字幕对齐检查（同一时间轴两份字幕的 cue 对应与缺失检测）
- [ ] 发布到 mooncakes.io（元数据与发布包已备好，待账号发布）

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。
