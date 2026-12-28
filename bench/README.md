# bench

可复现基准程序：固定种子在内存生成 1,000 / 10,000 / 50,000 条
中英混合字幕，计时生成、解析（扁平层与 spec 深度层）、质检、
修复与导出，并先校验结果正确再计时。

```bash
moon run bench --target native --release          # 完整版
moon run bench --target native --release -- quick # 快速版（1k/10k）
moon run bench --target js --release -- quick     # JS 目标对照
```

方法、机器信息与实测数字见 [../docs/BENCHMARKS.md](../docs/BENCHMARKS.md)。
