# 三格式规范覆盖矩阵（Spec Coverage）

本文逐项说明 MoonCaptionGuard 对 SRT / WebVTT / ASS-SSA 的支持程度，
包括**明确未覆盖**和**宽容处理**（能读但不按规范严格校验）的地方。
图例：

- ✅ 支持：解析且可通过 API 取得（导出方向单独标注）
- 🟡 部分：能读/能提取，但有损、宽容或只覆盖子集
- ❌ 未覆盖：不解析、不保留或不导出
- — 不适用

先说总原则：本库是**质检与修复工具**，不是规范校验器。解析器宽容
（坏块记 issue 跳过、其余继续），严格性放在质检层（`validate` 的
诊断）。扁平层 `Cue` 只留序号/起止/文本；格式专有结构在 spec
深度层（`spec.mbt`）取得。两层都不做的，就是 ❌。

## 通用

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| 输入编码 | 🟡 | 库接收已解码 `String`，不做 UTF-8/GBK 等字节编码探测；CLI 负责读文件解码 |
| BOM | ✅ | UTF-8 BOM 在行首被剥离；`normalize_newlines` 可单独调用 |
| 换行 | ✅ | LF / CRLF / lone-CR 混排都认；每行首尾空白被 trim（字幕文本的刻意缩进会丢） |
| 时间精度 | ✅/🟡 | 内部整数毫秒；ASS 只有百分之一秒，导出四舍五入（格式上限） |
| 时间范围 | ✅/🟡 | `Int32` 毫秒，上限约 24.8 天（`596:31:23,647`）；超宽字段有溢出守卫，超限返回 `None` 不回绕；负时间戳不解析，修复时钳制到 0 |
| 坏块处理 | ✅ | 记 issue（块号/行号）跳过，不中断整份解析 |
| 流式解析 | ❌ | 整串进、整表出，无增量 API |
| 可见字符计数 | ✅/🟡 | 剥标记后按字素簇计数（组合标记/ZWJ/国旗/肤色各计 1，UAX #29 实用子集）；`visible_display_width` 另按东亚宽度计格（紧凑区间表，非完整数据库） |

## SRT（SubRip）

SRT 没有官方规范，下表按播放器/编辑器事实惯例。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| 编号行 | ✅/🟡 | 可有可无；扁平层重新顺序编号，源编号在 `parse_srt_detailed` 的 `source_index`（无编号为 0） |
| 时间戳 `HH:MM:SS,mmm` | ✅ | 小时可多位；`MM:SS.mmm`、点号分隔也宽容接受；分数位不足三位补齐、超过截断（规范惯例是恰好三位） |
| 多行文本 | ✅ | 空行分块；文本内空行会结束该 cue（格式固有限制） |
| 简单标记 `<i>` `<b>` `<font>` | 🟡 | 文本原文保留；质检计数时剥离标签形状片段（`<`+可选 `/`+ASCII 字母…`>`）；`strip_markup` 可显式去除；不校验配对；字面 `3 < 5 > 2`、`<3`、`{curly}` 不是标记，照常计数 |
| 坐标扩展 `X1:… X2:… Y1:… Y2:…` | 🟡 | `parse_srt_detailed` 可提取（四值齐全才返回，键大小写不敏感、顺序任意）；扁平层忽略；`to_srt_detailed` 导出写回坐标与源编号 |
| 导出 `to_srt` | ✅ | 顺序重编号、逗号毫秒；文本原文输出（含标记） |
| 样式/位置语义 | ❌ | 除坐标提取外不解释任何呈现语义 |

## WebVTT（W3C）

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| `WEBVTT` 头与标题 | ✅/🟡 | `parse_vtt_document` 保留标题文本且严格认头（恰好 `WEBVTT` 或其后空格/Tab，`WEBVTTXYZ` 报缺头）；扁平层只查前缀、较宽容 |
| 头部元数据 `Kind:`/`Language:` 等 | 🟡 | spec 层以原始行保留在 `metadata`；不解析语义。识别靠「含冒号且无 `-->`」的启发式，元数据后缺空行时可能吞掉首条 cue 的 identifier 行 |
| 缺失文件头 | 🟡 | spec 层记 `missing WEBVTT header` issue 但仍解析 cue；扁平层当 SRT 式文本读 |
| `NOTE` 块 | ✅/🟡 | spec 层保留正文并可写回（`notes`，含首行 `NOTE 文本`）；严格认 `NOTE`/空格/Tab，`NOTEfoo` 是 identifier。扁平层跳过且按前缀宽容匹配 |
| `STYLE` 块（CSS） | ✅/🟡 | spec 层保留正文并写回（`styles`）；不解析 CSS 语义。扁平层跳过 |
| `REGION` 块定义 | ✅/🟡 | spec 层解析 id/width/lines/regionanchor/viewportanchor/scroll（`VttRegion`），原文 `raw` 保留未知设置并写回；不做布局计算。扁平层跳过 |
| cue identifier | ✅/🟡 | spec 层保留；扁平层丢弃；导出 `to_vtt` 不写 identifier。含 `-->` 的 identifier 不可能（会被当时间行） |
| 时间戳 | ✅/🟡 | `HH:MM:SS.mmm` 与 `MM:SS.mmm`；分数位宽容补齐/截断（规范要求恰好三位）；结束≤开始不是解析错误，由质检报 `non_positive_duration` |
| cue settings | ✅/🟡 | spec 层结构化提取 `vertical`、`line`（百分比或行号，含 `,align` 后缀）、`position`（含 `,align`）、`size`、`align`（含旧值 `left`/`right`）、`region`；`format_vtt_cue_settings` 可格式化回时间行尾，往返恒等。宽容点：未知键/非法值静默忽略（与浏览器行为一致）、百分比超 0–100 原样保留供质检、重复键后者胜。**扁平 `to_vtt` 不写 settings，`to_vtt_document` 写回** |
| voice 标签 `<v 名字>` / `<v.class 名字>` | ✅/🟡 | `extract_vtt_voices` 提取说话人、classes、去标记并解实体的台词；无闭合 `</v>` 时延到文本末尾。嵌套结构不建树 |
| 内嵌时间戳标签 `<00:01.500>` | ✅ | `extract_vtt_timestamps` 按出现顺序提取毫秒；不做卡拉 OK 逐字时序模型 |
| 其他内嵌标签 `<c.class>` `<b>` `<i>` `<u>` `<ruby>` `<rt>` `<lang>` | 🟡 | 文本原文保留，计数时剥离；不结构化提取 class/lang 等属性 |
| HTML 实体 | 🟡 | `decode_html_entities` 支持 32 个常用命名实体 + 十进制/十六进制数字引用，未知/非法原样保留；`encode_html_entities` 转义 `& < > " '` 与 NBSP，编解码往返恒等。完整 HTML 命名实体表（2231 个）未覆盖。注意 `to_vtt` 故意不自动转义，以免破坏 `<i>` 等标记 |
| 导出 `to_vtt` / `to_vtt_document` | ✅/🟡 | 扁平版只写头+时间+文本；文档版写回 header/metadata/identifier/settings/text 并幂等。STYLE/REGION/NOTE 写回时规范化移到 cue 前 |

## ASS / SSA（Advanced SubStation Alpha）

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| 格式识别 | ✅ | `[Events]` 段，或 `[Script Info]`+`Dialogue:`；无段头的 Format/Dialogue 碎片也能解析 |
| `[Script Info]` | ✅/🟡 | spec 层提取 `Title`、`PlayResX`、`PlayResY`，其余行（含注释）原文保留在 `script_info` 并写回；`ScriptType` 导出固定 `v4.00+` |
| `[V4+ Styles]` / SSA `[V4 Styles]` | ✅/🟡 | 按各自 `Format:` 字段名映射到同一 `AssStyle`（23 字段：字体、字号、色、粗斜下划删除线、缩放、间距、角度、边框、阴影、对齐、三边距、编码）；缺字段用默认值；小数以 ×100 整数存（两位后截断）；布尔认 ASS 的 `-1/0`（非零即真）。颜色原样保留字符串（`&HAABBGGRR&` / SSA `&HBBGGRR`），**不解析色值、不做 ASS↔SSA 颜色与对齐编号换算** |
| 样式行格式化 | ✅ | `format_ass_style` 输出标准字段序 `Style:` 行，可被 `parse_ass_styles` 往返；整份文档经 `to_ass_document` 写回 ✅（见下） |
| `[Events]` Format 自定义顺序 | ✅ | 按字段名取 Start/End/Text 等，Text 中逗号保留（Text 前字段取首批逗号、后字段取末批逗号）；Format 缺 Start/End/Text 记 issue |
| `Dialogue:` 事件 | ✅ | 扁平层得清洗文本；spec 层另得 Layer/Style/Name/三边距/Effect 原文、`raw_text`、结构化覆盖标签 |
| `Comment:` 事件 | ✅/🟡 | 扁平层跳过；spec 层保留并标 `is_comment` |
| 其他事件类型 `Picture:`/`Sound:`/`Movie:`/`Command:` | ✅/🟡 | spec 层原文保留在 `other_events` 并写回；不解释语义。扁平层忽略 |
| `[Fonts]` / `[Graphics]` 嵌入段 | ❌ | 不解析、不保留（段被跳过，不影响事件解析） |
| 时间戳 `H:MM:SS.cc` | ✅/🟡 | 百分之一秒；解析宽容接受其他分数位数并归一到毫秒 |
| 文本转义 `\N` `\n` `\h` | ✅ | 分别转行、转行、转普通空格；导出换行转 `\N` |
| 覆盖标签 `{...}` 提取 | ✅/🟡 | `parse_ass_overrides` 按约 50 个已知标签名（`\pos \move \org \an \a \fad \fade \clip \iclip \t \c \1c–\4c \alpha \1a–\4a \b \i \u \s \bord \xbord \ybord \shad \xshad \yshad \be \blur \fn \fs \fscx \fscy \fsp \frx \fry \frz \fr \fax \fay \fe \k \K \kf \ko \q \r \pbo \p`）切分 name/args/raw，最长名优先（`\fscx` 不误读为 `\fs`）；未知标签名按原文 token 保留在 args 结构外层。`\t(...)` 内层标签留在 args 里不摊平 |
| 覆盖标签类型化取值 | 🟡 | 仅 `\pos`、`\move`、`\an`、`\fad`、`\c`（及 1c–4c）有专用 API；其余标签只有字符串 args，需调用方自行解释 |
| 卡拉 OK `\k \K \kf \ko` | 🟡 | 标签可提取；不建逐音节时序模型，不渲染 |
| 绘图 `\p` / `\clip` 路径 | 🟡 | 路径作为 args 原文保留；不解析绘图命令、不渲染 |
| Effect 字段（`Banner;`/`Scroll up;`/`Karaoke` 等） | 🟡 | spec 层原文保留；不解释滚动/横幅语义 |
| 样式继承与 `\r` 重置 | ❌ | 不解析事件实际生效样式；边距 0 表示「用样式值」的语义不做解析（原样返回 0） |
| 导出 `to_ass` / `to_ass_document` | ✅/🟡 | 扁平版生成完整文档（单个 Default 样式，标记剥离）；文档版写回 title/PlayRes/全部样式/事件元数据/Comment/raw_text（含覆盖标签）并幂等，缺失字段不虚构。Script Info 其余行与 other_events 一并写回 |

## 质检与修复的覆盖边界

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| 诊断规则 | ✅ | 十一类：`non_positive_duration`、`empty_text`、`overlap`、`out_of_order`、`negative_start`（error）；`duration_too_short`、`duration_too_long`、`gap_too_small`、`reading_speed_too_fast`、`too_many_lines`、`line_too_long`（warning）。阈值可配，五档预设 |
| 重叠/顺序检查范围 | ✅ | 按开始时间排序扫描最晚结束点：长 cue 覆盖多条、乱序输入的重叠都报；间隔按实际静默（最晚结束到下一开始）计。`out_of_order` 另报输入顺序倒置 |
| `auto_fix` 保证 | ✅ | 修复后无 overlap/gap/duration/order/`negative_start` 类诊断；不保证阅读速度与行长（分别用 `extend_for_reading_speed`、`wrap_lines`） |
| 网页演示导出 | 🟡 | 「格式转换」页同格式为保真重渲染下载（`preserved`，同 CLI `--preserve`）；跨格式转换与修复结果导出走扁平层（有损，页面明示） |
| 拆行 `wrap_lines` | 🟡 | 按空格与中英文句读断行；被拆的行丢失原标记；结果可能超 `max_lines`，由质检如实报告而非隐藏 |
| 双语对齐 `align_check` | 🟡 | 时间重叠即对应、贪心一对一；合并/拆分翻译会报缺失/多余，不做多对多匹配 |
| 帧率缩放 `scale_timing` | ✅ | 比例缩放四舍五入到毫秒，正时长至少保留 1ms；非正比例原样返回 |

## 明确不在路线内的

音视频处理、语音识别、翻译、ASS 像素级渲染排版、WebVTT CSS
样式计算、字节编码探测。这些不是「还没做完」，是本库的非目标
（见 ARCHITECTURE.md）。
