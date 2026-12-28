# 基准测试（Benchmarks）

MoonCaptionGuard 的性能数字不是估算：`bench/` 是一个可复现的 MoonBit
基准程序，输入由固定种子在内存中确定性生成，计时前先校验解析/修复结果
正确，校验不过直接以非零码退出。本文记录 2026-12-28 在一台共享云主机上
实测的一次完整运行，任何人用同一条命令都能复现同量级的结果（校验和应
逐项一致，毫秒数随机器浮动）。

## 怎么跑

```bash
# 完整版：1,000 / 10,000 / 50,000 条 cue，约 15 秒（含编译）
moon run bench --target native --release

# 快速版：只跑 1,000 / 10,000 条
moon run bench --target native --release -- quick

# 网页演示同款 JS 目标
moon run bench --target js --release -- quick
```

## 方法

- **输入**：固定种子 `20261228` 的 LCG + 中英文课程字幕模板交替生成，
  每 17 条带 `<i>` 标记、每 11 条是双行；时长 2.6–3.5 秒、间隔
  200–600ms。10,000 条约等于 9 小时媒体，50,000 条约 48 小时，远超
  任何单个真实文件，目的是看缩放趋势。
- **损坏样本**：`messy` 输入在干净样本上注入真实损伤——每 10 条一条
  300ms 闪现、每 7 条一条提前 500ms 与上一条重叠（10,000 条时产生
  8,264 条质检诊断、修复产生 2,332 处变更）。
- **计时**：`moonbitlang/core/bench` 的单调时钟；每项先热身 1 次，
  再计时重复（1k×15、10k×7、50k×3），报中位数与最小值。每个操作
  返回校验和并打印，防止编译器把计算优化掉，也便于跨机器核对
  「算的是同一件事」。
- **校验**：计时前断言 SRT/VTT/ASS 往返解析条数与零解析问题、
  `auto_fix` 后无重叠/间隔/时长/顺序/负开始诊断、`align_check` 全部匹配；
  失败打印 `BENCH VERIFICATION FAILED` 并退出码 1。
- **不含 I/O**：库本身无文件 I/O，基准测的是纯计算；CLI 读文件与
  进程启动不在内。

## 机器与工具链（记录运行）

| 项 | 值 |
| --- | --- |
| 日期 | 2026-12-28 |
| CPU | AMD EPYC 9D25（容器可见 4 vCPU，基准单线程） |
| 内存 | 7.8 GiB（容器） |
| 系统 | Linux 7.0.0 x86_64 |
| MoonBit | moon 0.1.20261218，moonc v1.0.0-rc3 |
| 命令 | `moon run bench --target native --release` |

共享云主机会有噪声：同日另一次快速运行中，10,000 条 `parse_srt`
中位数为 27.0ms（下表 26.6ms），`pipeline` 为 49.9ms（下表
44.2ms）。请把数字读作量级与相对关系，不要当作跨机器承诺。

## 输入规模

| cues | SRT 字符数 | WebVTT 字符数 | ASS 字符数 | messy 诊断数 | 修复变更数 |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 77,305 | 73,420 | 92,627 | 827 | 234 |
| 10,000 | 784,342 | 735,456 | 922,724 | 8,264 | 2,332 |
| 50,000 | 3,965,909 | 3,677,023 | 4,690,357 | 41,325 | 11,691 |

## Native 完整结果（实测原文）

| operation | cues | reps | median ms | min ms | cues/sec (median) | checksum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
<!-- n=1000: srt=77305 chars, vtt=73420 chars, ass=92627 chars, messy diagnostics=827, fix changes=234 -->
| generate_srt | 1000 | 15 | 0.508 | 0.489 | 1968651 | 77305 |
| parse_srt | 1000 | 15 | 2.629 | 2.594 | 380355 | 990957 |
| parse_vtt | 1000 | 15 | 2.534 | 2.475 | 394702 | 990957 |
| parse_ass | 1000 | 15 | 6.009 | 5.879 | 166407 | 991718 |
| parse_vtt_document (spec layer) | 1000 | 15 | 2.719 | 2.676 | 367826 | 1000 |
| parse_ass_document (spec layer) | 1000 | 15 | 9.423 | 9.388 | 106118 | 1001 |
| validate (default) | 1000 | 15 | 1.152 | 1.130 | 868246 | 533 |
| validate (zh preset) | 1000 | 15 | 1.336 | 1.295 | 748686 | 1453 |
| auto_fix_with_report (messy, sorted) | 1000 | 15 | 0.077 | 0.076 | 13001196 | 3876 |
| wrap_lines (zh preset) | 1000 | 15 | 1.909 | 1.856 | 523778 | 991969 |
| extend_for_reading_speed (zh) | 1000 | 15 | 0.556 | 0.541 | 1799487 | 15951 |
| to_srt | 1000 | 15 | 0.469 | 0.445 | 2133502 | 77305 |
| to_vtt | 1000 | 15 | 0.416 | 0.395 | 2405795 | 73420 |
| to_ass | 1000 | 15 | 0.865 | 0.853 | 1155845 | 92627 |
| diagnostics_json (messy) | 1000 | 15 | 0.480 | 0.468 | 2084250 | 86796 |
| pipeline parse+validate+fix+to_srt | 1000 | 15 | 4.358 | 4.297 | 229457 | 77838 |
<!-- n=10000: srt=784342 chars, vtt=735456 chars, ass=922724 chars, messy diagnostics=8264, fix changes=2332 -->
| generate_srt | 10000 | 7 | 5.222 | 5.172 | 1915139 | 784342 |
| parse_srt | 10000 | 7 | 26.554 | 26.247 | 376590 | 47776 |
| parse_vtt | 10000 | 7 | 25.769 | 25.276 | 388065 | 47776 |
| parse_ass | 10000 | 7 | 64.000 | 61.983 | 156251 | 42497 |
| parse_vtt_document (spec layer) | 10000 | 7 | 28.562 | 27.707 | 350119 | 10000 |
| parse_ass_document (spec layer) | 10000 | 7 | 97.120 | 94.553 | 102965 | 10001 |
| validate (default) | 10000 | 7 | 11.563 | 11.385 | 864844 | 5279 |
| validate (zh preset) | 10000 | 7 | 14.845 | 13.548 | 673636 | 14464 |
| auto_fix_with_report (messy, sorted) | 10000 | 7 | 0.808 | 0.801 | 12373282 | 41209 |
| wrap_lines (zh preset) | 10000 | 7 | 20.250 | 19.066 | 493831 | 57676 |
| extend_for_reading_speed (zh) | 10000 | 7 | 5.606 | 5.452 | 1783787 | 134695 |
| to_srt | 10000 | 7 | 4.668 | 4.603 | 2142249 | 784342 |
| to_vtt | 10000 | 7 | 4.066 | 4.037 | 2459184 | 735456 |
| to_ass | 10000 | 7 | 8.719 | 8.650 | 1146967 | 922724 |
| diagnostics_json (messy) | 10000 | 7 | 4.902 | 4.686 | 2039811 | 875879 |
| pipeline parse+validate+fix+to_srt | 10000 | 7 | 44.230 | 42.889 | 226092 | 789621 |
<!-- n=50000: srt=3965909 chars, vtt=3677023 chars, ass=4690357 chars, messy diagnostics=41325, fix changes=11691 -->
| generate_srt | 50000 | 3 | 27.407 | 26.323 | 1824325 | 965900 |
| parse_srt | 50000 | 3 | 159.598 | 146.205 | 313287 | 243902 |
| parse_vtt | 50000 | 3 | 142.504 | 135.513 | 350869 | 243902 |
| parse_ass | 50000 | 3 | 320.825 | 316.619 | 155848 | 249334 |
| parse_vtt_document (spec layer) | 50000 | 3 | 151.623 | 149.250 | 329764 | 50000 |
| parse_ass_document (spec layer) | 50000 | 3 | 496.997 | 494.661 | 100604 | 50001 |
| validate (default) | 50000 | 3 | 58.991 | 57.682 | 847585 | 26331 |
| validate (zh preset) | 50000 | 3 | 68.678 | 67.622 | 728038 | 72392 |
| auto_fix_with_report (messy, sorted) | 50000 | 3 | 4.383 | 4.268 | 11408768 | 270734 |
| wrap_lines (zh preset) | 50000 | 3 | 103.063 | 100.790 | 485138 | 293339 |
| extend_for_reading_speed (zh) | 50000 | 3 | 30.303 | 30.176 | 1649989 | 397600 |
| to_srt | 50000 | 3 | 24.058 | 23.455 | 2078276 | 965900 |
| to_vtt | 50000 | 3 | 20.502 | 20.455 | 2438827 | 677014 |
| to_ass | 50000 | 3 | 51.096 | 50.193 | 978558 | 690345 |
| diagnostics_json (messy) | 50000 | 3 | 33.264 | 32.606 | 1503121 | 419020 |
| pipeline parse+validate+fix+to_srt | 50000 | 3 | 255.104 | 254.579 | 195998 | 992231 |

> ⚠️ 下面 6 行（reversed input / align_check）是 **v1.1.0 优化前**
> 的历史数字（插入排序 + 逐条扫描的二次方行为），已过时，仅作
> 优化前对照保留，勿当作当前性能。v1.1.0 起 `auto_fix` 改归并
> 排序、`align_check` 有序双轨走双指针，同机复测：5,000 条逆序
> `auto_fix_with_report` 中位数 0.37ms（下表旧值 34.734ms）、
> 5,000×5,000 `align_check` 中位数 0.02ms（下表旧值 7.860ms）；
> 详见「怎么读这些数字」。整表刷新待下一次完整基准运行。

| operation | cues | reps | median ms | min ms | cues/sec (median) | checksum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| auto_fix_with_report (reversed input) | 1000 | 7 | 1.335 | 1.307 | 749006 | 990958 |
| align_check (zh vs shifted track) | 1000 | 7 | 0.336 | 0.289 | 2975712 | 1000 |
| auto_fix_with_report (reversed input) | 5000 | 3 | 34.734 | 32.970 | 143950 | 34038 |
| align_check (zh vs shifted track) | 5000 | 3 | 7.860 | 7.325 | 636126 | 5000 |
| auto_fix_with_report (reversed input) | 10000 | 3 | 132.569 | 131.897 | 75433 | 47777 |
| align_check (zh vs shifted track) | 10000 | 3 | 30.954 | 30.424 | 323063 | 10000 |

All verification checks passed.

## JS 目标对照（快速版，10,000 条节选）

网页演示走 JS 目标，同日同机 `moon run bench --target js --release
-- quick` 实测；校验和与 native 逐项相同，证明两目标算的是同一件事。

| operation | cues | median ms（JS） | median ms（native） |
| --- | ---: | ---: | ---: |
| parse_srt | 10,000 | 91.147 | 26.554 |
| parse_ass_document（spec layer） | 10,000 | 297.680 | 97.120 |
| validate（default） | 10,000 | 44.440 | 11.563 |
| auto_fix_with_report（messy, sorted） | 10,000 | 0.849 | 0.808 |
| pipeline parse+validate+fix+to_srt | 10,000 | 142.960 | 44.230 |

同机 wasm-gc 快速版（`moon run bench --target wasm-gc --release
-- quick`）10,000 条 pipeline 中位数 62.226ms，校验和同样一致，
介于 native 与 JS 之间。

## 怎么读这些数字

- **真实文件毫无压力**：一部电影约 1,500 条字幕。1,000 条的完整
  流水线（解析+质检+修复+导出 SRT）中位数 4.4ms；10,000 条
  44ms；即便是 50,000 条的极端文件也只要 255ms。瓶颈在解析，
  不在质检或修复。
- **解析是主要成本**：`parse_srt` 约 37 万条/秒。ASS 更慢
  （约 15.6 万条/秒），因为要按 `Format:` 切字段并清洗覆盖标签；
  spec 深度层 `parse_ass_document` 还要建样式表与逐条覆盖标签
  结构，约 10 万条/秒——只在需要样式/元数据时才用它。
- **修复本身很便宜**：已排序的损坏输入 `auto_fix_with_report`
  在 50,000 条时只要 4.4ms。v1.1.0 起排序改为归并排序，逆序输入
  不再二次方：同机快速版复测 5,000 条逆序中位数 0.37ms
  （旧插入排序同规模约 202ms）。
- **`align_check` 有序双轨走双指针**（v1.1.0）：5,000×5,000 条
  复测中位数 0.02ms（旧逐条扫描约 263ms）；双轨乱序时回退
  O(n·m) 贪心扫描，结果一致。
- **质检含 O(n log n) 排序扫描**（非相邻重叠检测）：`validate`
  约 85 万条/秒量级；
  `wrap_lines`（中文预设）约 49 万条/秒，是修复类操作里最贵的，
  因为逐行算可见字符并找断点。
- **导出比解析便宜数倍**：`to_srt`/`to_vtt` 约 210–240
  万条/秒，`to_ass` 约 110 万条/秒。

## 已知局限

- 只测了模板化合成输入；真实文件若有超长行、大量标记或异常块，
  相对比例会变，但线性操作的量级不变。
- 未测内存占用与冷启动；库是整串输入、整表输出，无流式 API，
  超大文件内存与输入大小成正比。
- 50,000 条只重复 3 次，中位数噪声大于 1k/10k 档。
