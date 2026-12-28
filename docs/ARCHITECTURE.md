# 架构与设计取舍（Architecture）

MoonCaptionGuard 是一个纯 MoonBit 的字幕质检与修复基础库：解析
SRT / WebVTT / ASS，检查时间轴与阅读速度问题，给出可读的诊断，并提供
安全的修复原语。本文说明它为什么这样分层、每个决定换来了什么、又
放弃了什么。规范逐项覆盖情况见 [SPEC_COVERAGE.md](SPEC_COVERAGE.md)，
性能数字见 [BENCHMARKS.md](BENCHMARKS.md)。

## 一句话架构

库本身**不做任何 I/O**：调用方传入字幕文本（`String`），拿回 cue、
诊断或渲染好的文本。同一份代码因此能同时跑在命令行（native）、
网页演示（编译到 JS）和任何 MoonBit 包里，核心逻辑只写一遍。

```text
            ┌─────────────┐   ┌─────────────┐
 输入文本 ──▶│  parse.mbt  │──▶│  Cue 列表    │──▶ qc.mbt    validate ──▶ Diagnostic[]
 (SRT/VTT/  │  spec.mbt   │   │  (扁平模型)  │──▶ fix.mbt   auto_fix / wrap / extend …
  ASS)      └─────────────┘   └─────────────┘──▶ render.mbt to_srt/to_vtt/to_ass
                                  │             └─▶ analyze.mbt stats / align_check
                                  └─ spec 深度层：AssDocument / VttDocument / SrtOutcome
 适配层（不在库内）：cmd/main（CLI，native）、web/（MoonBit→JS 演示页）
```

## 文件地图

| 文件 | 职责 | 关键 API |
| --- | --- | --- |
| `types.mbt` | 核心类型与质检阈值预设 | `Cue`、`Diagnostic`、`ParseOutcome`、`QcOptions` 及五档预设 |
| `parse.mbt` | 三格式扁平解析、时间戳 | `parse_subtitles`、`parse_ass`、`parse_timestamp`、`format_timestamp` |
| `qc.mbt` | 可见文本统计与质检规则 | `visible_text`、`visible_char_count`、`validate` |
| `fix.mbt` | 修复原语 | `shift`、`auto_fix(_with_report)`、`wrap_lines`、`extend_for_reading_speed`、`scale_timing`、`strip_markup`、`remove_empty_cues` |
| `render.mbt` | 导出与报告 | `to_srt`、`to_vtt`、`to_ass`、`diagnostics_json`、`diagnostics_sarif`、`markdown_report` |
| `analyze.mbt` | 格式识别、统计、双语对齐 | `detect_format`、`stats`、`align_check` |
| `spec.mbt` | 规范深度层（见下） | `parse_ass_document`、`parse_vtt_document`、`parse_srt_detailed`、覆盖标签/实体工具 |
| `document.mbt` | 文档级保真渲染（spec 层写回） | `to_ass_document`、`to_vtt_document`、`to_srt_detailed`（幂等、规范化非字节原样；CLI `--preserve` 与网页同格式保真下载共用） |
| `cmd/main/` | CLI 适配层（native，唯一做文件 I/O 的地方） | 检查/修复/转换/统计、JSON/SARIF、0/1/2 退出码 |
| `web/` | 浏览器演示（MoonBit 编译到 JS，非 JS 复刻） | 粘贴/拖入、质检、修复、转换（同格式保真下载、跨格式/修复扁平有损提示）、下载 |
| `bench/` | 可复现基准 | `moon run bench --target native --release` |
| `examples/` | 示例字幕 | 含 36 条中英对齐课程样本 `course-zh.srt` / `course-en.srt` |

## 核心决定

### 1. 两层模型：扁平 `Cue` + spec 深度层

质检和修复只需要四件事：序号、起止毫秒、文本。所以核心模型故意
扁平——`Cue { index, start_ms, end_ms, text }`，三格式解析后都变成
它，质检/修复/互转只写一遍。

代价是格式专有信息（ASS 样式表、WebVTT cue settings、SRT 坐标）
在扁平层会被丢掉。补救办法不是把 `Cue` 撑大，而是 `spec.mbt`
提供**并行**的深度模型：`AssDocument`（样式表+逐事件元数据+覆盖
标签）、`VttDocument`（identifier/settings/voice/内嵌时间戳）、
`SrtOutcome`（源编号/坐标）。需要保真度的工具用深度层，只做质检
修复的工具用扁平层，两者互不拖累。深度层是纯增量：加它时原有
解析行为一个字节没变。

### 2. 错误分两类，永不中断

- **解析问题**（`ParseOutcome.issues`）：某个块/行坏了，记下块号或
  行号，跳过它，继续解析其余部分。一个坏块不该让整份字幕的质检
  报告开天窗。
- **质检诊断**（`Diagnostic`）：解析成功但质量有问题——重叠、闪现、
  阅读速度过快等。每条带稳定机器可读 `code`（如 `overlap`、
  `reading_speed_too_fast`）、严重度（error/warning）和人类可读
  说明。CI 用 code 和退出码做门禁，人看 message。

解析器因此是**宽容**的：BOM、CRLF/lone-CR、缺编号、分数位不足
三位、ASS 自定义 `Format:` 顺序都能吃。宽容的另一面是它不是
规范校验器——不合规但能读的文件会被读进来，问题留给质检层报告。
逐项取舍在 SPEC_COVERAGE.md 里诚实标注。

### 3. 整数毫秒、无浮点

所有时间是 `Int32` 毫秒；小数 quantities（ASS 字号、VTT 百分比、
阅读速度）用 ×100 / ×10 的整数存。好处：结果在 native / JS / Wasm
三目标逐位一致（基准的校验和跨目标相同就是证据），没有浮点舍入
差异，JSON/SARIF 输出稳定。代价：`Int32` 毫秒上限约 24.8 天，
对字幕绰绰有余；ASS 导出要四舍五入到百分之一秒，这是 ASS 格式
本身的精度上限，不是实现偷懒。

### 4. 修复保守且可解释

修复原语的共同纪律：**不动文本内容**（拆行/去标记是显式单独操作）、
**每处变更都记日志**（`*_with_report` / `FixOutcome.changes`）、
**修不好的明说**（如 `extend_for_reading_speed` 空档不够时报告还差
多少，而不是悄悄截断）。

`auto_fix` 的策略值得单独说：排序→钳制负开始→补最短时长→重叠时
把**后一条整体后移**（保时长、不截断前一条，推移可级联）→重新
编号。选后移而非截断，是因为截断会把前一条压到读不完；后移的
代价是时间轴可能整体漂移，所以它只在质检明确报重叠/间隔不足时
才动，且每步有日志。保证范围写死在文档里：修复后不再有
`overlap` / `gap_too_small` / `non_positive_duration` /
`duration_too_short` / `out_of_order` / `negative_start` 诊断；
阅读速度、行长等问题
不在它的保证内，分别由 `extend_for_reading_speed` / `wrap_lines`
处理，CLI 按固定顺序组合它们。

### 5. 阈值是数据，不是常量

质检规则本身固定（十一类诊断，含负开始时间 `negative_start`），但阈值全部在 `QcOptions` 里，
附五档预设：`default`（通用网页视频）、`chinese_preset`
（10 字/秒、18 字/行，参考流媒体中文 timed-text 常用范围）、
`short_video_preset`、`course_preset`、`film_preset`，可按名字查
`QcOptions::preset("zh")`，CLI 还能逐项覆盖。中文单独一档是因为
汉字信息密度高：英文的 20 字符/秒套到中文上等于逼观众速读。

### 6. 可见字符计数

阅读速度和行长按**观众实际读到的字**算：先剥 `<i>`、`<font>`、
ASS `{\...}` 标记，再按字素簇数非空白字符：组合重音、ZWJ emoji
序列、国旗对、肤色修饰各计 1（UAX #29 的实用子集，非完整分段表）。
另有 `visible_display_width` 按东亚宽度计终端格（汉字 2 格），
供跨脚本比行宽；阅读速度仍用字素数。只有「标签形状」的片段才算
标记（`<` + 可选 `/` + ASCII 字母 … `>`、内嵌时间戳、ASS `{\...}`
覆盖块）；字面文本如 `3 < 5 > 2`、`I <3 you`、`{curly}` 花括号
不被吞掉、照常计数。

## 复杂度与规模上限

实测数字见 BENCHMARKS.md；这里是算法层面的账：

| 操作 | 复杂度 | 说明 |
| --- | --- | --- |
| 解析 / 导出 / `wrap_lines` / `extend_*` | O(总字符数) | 单趟扫描 |
| `validate` | O(n log n + 总字符数) | 开始时间归并排序 + 最晚结束扫描，非相邻重叠不漏 |
| `auto_fix` | O(n log n) | 归并排序（start/end/index 稳定序），逆序输入不再二次方 |
| `align_check` | O(n+m) 有序 / O(n·m) 乱序 | 双轨有序时双指针贪心（结果与逐条扫描一致）；乱序回退逐条找对应 |
| 内存 | O(输入大小) | 整串进、整表出，无流式 API；50,000 条（约 400 万字符）无压力 |

## 格式互转的保真度

扁平层互转是**有损**的，丢什么写明在这里，不假装无损：

| 转换 | 保留 | 丢弃 |
| --- | --- | --- |
| SRT → WebVTT/ASS | 时间、文本（含简单标记去 ASS 时剥离） | 源编号、SRT 坐标 |
| WebVTT → SRT/ASS | 时间、文本原文 | identifier、cue settings、NOTE/STYLE/REGION |
| ASS → SRT/WebVTT | 时间（百分之一秒精度）、清洗后文本、换行 | 样式表、事件元数据、覆盖标签、Comment 行 |
| 任意 → ASS | 时间、文本、逗号、字面花括号（如 `{curly}`） | 原样式；导出只有 Default 样式，标签形状的标记与 `{\...}` 覆盖块剥离 |

需要保真往返用文档层（`document.mbt`）：`to_ass_document` /
`to_vtt_document` / `to_srt_detailed` 把 spec 层结构规范化写回
（样式表、事件元数据、Script Info 其余行、STYLE/REGION/NOTE、
identifier/settings、源编号/坐标），渲染幂等；不是字节原样，
边界见 SPEC_COVERAGE.md。CLI `--preserve` 与网页演示「格式转换」
页的同格式保真下载暴露同一能力；网页跨格式转换与修复结果导出
仍走扁平层，页面明示有损。

## 测试策略

138 个测试：104 个黑盒用例覆盖每条规则、每种格式边角与往返；
34 条属性/模糊测试用确定性随机生成器每条跑 200–500 个案例
（合计约一万案例/target），断言不变量而非样例输出——例如
`auto_fix` 后无重叠类诊断、解析永不崩溃、实体编解码往返恒等。
基准程序自带校验（条数、零解析问题、修复后无残留诊断），
性能回归和正确性回归用同一批输入盯。

## 非目标

- 不做音视频处理、不做语音识别、不做翻译；只处理字幕文本本身。
- 不做渲染排版（ASS 覆盖标签只提取结构，不计算像素位置）。
- 不做流式/增量解析；文件级整串处理足够覆盖字幕场景。
- 不猜编码：输入是已解码的 `String`，UTF-8/GBK 等字节解码由
  调用方（CLI）负责。
