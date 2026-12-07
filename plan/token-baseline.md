---
title: "Token baseline"
summary: "The input tokens of one small pipeline run, the number each token cut compares against."
---
# Token baseline

ADR-0037 sets this record. Each later cut measures the same kind of run and compares its total with the one here.

| Field | Value |
|-------|-------|
| Feature | `0000044-baseline-run` |
| PR | [#3](https://github.com/RAVINTIO/north-star/pull/3) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-07T00:33:13Z` to `2026-12-07T00:39:50Z` |
| Measured | `2026-12-07T00:40:14Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000044-baseline-run-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

## Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 48 | 1834136 | 38193 | 1872377 | 24 |
| P1 | 14 | 720697 | 16203 | 736914 | 7 |
| P2 | 14 | 811386 | 10320 | 821720 | 7 |
| P3 | 22 | 1011981 | 57886 | 1069889 | 11 |
| P4 | 20 | 1437828 | 12337 | 1450185 | 10 |
| between phases | 4 | 226697 | 2329 | 229030 | 2 |
| Total | 122 | 6042725 | 137268 | 6180115 | 61 |

## Notes

- Cache reads make 97.8% of the total.
- P0 holds 30% of the total, the largest share of any phase.
- The window starts at the Pipeline start. The session start before it falls outside the count. That covers the first skill load and the resume check.

## Re-measure: 0000049-remeasure-run

ADR-0039 sets this section. The run measures the first token cut (ADR-0038).

| Field | Value |
|-------|-------|
| Feature | `0000049-remeasure-run` |
| PR | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-07T14:04:52Z` to `2026-12-07T14:10:40Z` |
| Measured | `2026-12-07T14:11:34Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000049-remeasure-run-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 36 | 1292497 | 35262 | 1327795 | 18 |
| P1 | 18 | 888555 | 17508 | 906081 | 9 |
| P2 | 14 | 784965 | 8540 | 793519 | 7 |
| P3 | 20 | 836820 | 51557 | 888397 | 10 |
| P4 | 26 | 1661862 | 14884 | 1676772 | 12 |
| Total | 114 | 5464699 | 127751 | 5592564 | 56 |

### Change from the baseline

| Measure | Baseline | This run | Change |
|---------|----------|----------|--------|
| Total input tokens | 6180115 | 5592564 | -587551 (-9.5%) |
| Responses | 61 | 56 | -5 (-8.2%) |
| Mean tokens per response | 101313 | 99867 | -1446 (-1.4%) |

### Notes

- Most of the drop comes from 5 fewer responses. The mean context per response fell by 1.4% only.
- The meter cannot split the response drop between the cut and the run's own path, so the cut's share is unknown.
- P0 fell by 544,582 tokens and 6 responses. P4 rose by 226,587 tokens and 2 responses.
- The session held a short exchange about the remote rename before the Pipeline start. That text stayed in each response's context, so this run reads slightly high.

## Re-measure: 0000051-remeasure-run-2

ADR-0039 sets this section. The run measures the response cut (ADR-0041).

| Field | Value |
|-------|-------|
| Feature | `0000051-remeasure-run-2` |
| PR | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` and one data ownership row in `docs/architecture-overview.md` |
| Run window | `2026-12-07T16:30:19Z` to `2026-12-07T16:34:51Z` |
| Measured | `2026-12-07T16:35:27Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000051-remeasure-run-2-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 18 | 861172 | 17956 | 879146 | 9 |
| P1 | 18 | 1025649 | 11058 | 1036725 | 9 |
| P2 | 6 | 359110 | 2776 | 361892 | 3 |
| P3 | 14 | 561907 | 43456 | 605377 | 7 |
| P4 | 14 | 925126 | 6322 | 931462 | 7 |
| Between phases | 4 | 210634 | 3150 | 213788 | 2 |
| Total | 74 | 3943598 | 84718 | 4028390 | 37 |

### Change from the baseline and from 0000049

| Measure | Baseline | 0000049 | This run | Change from baseline | Change from 0000049 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 5592564 | 4028390 | -2151725 (-34.8%) | -1564174 (-28.0%) |
| Responses | 61 | 56 | 37 | -24 (-39.3%) | -19 (-33.9%) |
| Mean tokens per response | 101313 | 99867 | 108875 | +7562 (+7.5%) | +9008 (+9.0%) |

### Notes

- The whole drop comes from fewer responses. The mean context per response rose by 7.5% from the baseline.
- A context compaction ran before the Pipeline start. The summary it left stayed in each response's context, so the mean reads high.
- The agent also put more commands in each call than the ADR-0041 rules ask, and it copied plan files from the 0000049 archive. The meter cannot split the drop between those habits and the rules.
- P4 fell by 745,310 tokens and 5 responses from 0000049, because the CI wait ended in one foreground call. P1 rose by 130,644 tokens, because the consistency check asked for a living docs unit.

## Re-measure: 0000054-remeasure-run-3

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run measures the context cut (ADR-0043).

| Field | Value |
|-------|-------|
| Feature | `0000054-remeasure-run-3` |
| PR | [#10](https://github.com/RAVINTIO/ravintio-north-star/pull/10) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md`, plus ADR-0044 and its row in `docs/decisions-index.md` |
| Run window | `2026-12-07T17:49:24Z` to `2026-12-07T17:54:54Z` |
| Measured | `2026-12-07T17:55:23Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000054-remeasure-run-3-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 32 | 1090292 | 29588 | 1119912 | 16 |
| P1 | 26 | 1233126 | 20131 | 1253283 | 13 |
| P2 | 10 | 525852 | 2741 | 528603 | 5 |
| P3 | 20 | 862326 | 50920 | 913266 | 10 |
| P4 | 22 | 1420129 | 15063 | 1435214 | 11 |
| Between phases | 2 | 81971 | 1714 | 83687 | 1 |
| Total | 112 | 5213696 | 120157 | 5333965 | 56 |

### Change from the baseline and from 0000051

| Measure | Baseline | 0000051 | This run | Change from baseline | Change from 0000051 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 4028390 | 5333965 | -846150 (-13.7%) | +1305575 (+32.4%) |
| Responses | 61 | 37 | 56 | -5 (-8.2%) | +19 (+51.4%) |
| Mean tokens per response | 101313 | 108875 | 95249 | -6064 (-6.0%) | -13626 (-12.5%) |

### Notes

- The mean per response fell to 6.0% below the baseline. It fell by 12.5% from 0000051.
- The session began after `/clear`, with no compacted summary. The 0000051 run carried a summary in each response. The meter cannot split the fall in the mean between that difference and the context cut.
- The total rose by 32.4% from 0000051, because the run used 19 more responses. P0 rose from 9 to 16 responses, and P1 from 9 to 13.
- Three hook blocks each added a response:
  - the strict-mode ack in P0 (backlog 0000055)
  - a sentence of 26 words in P1
  - a commit subject of 74 characters in P2
- The P1 consistency check asked for a write under `docs/`, so the plan added ADR-0044. That added responses in P1 and P3.

## Re-measure: 0000058-remeasure-run-4

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run measures the body trim (ADR-0046) and starts clean (ADR-0047).

| Field | Value |
|-------|-------|
| Feature | `0000058-remeasure-run-4` |
| PR | [#13](https://github.com/RAVINTIO/ravintio-north-star/pull/13) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md`, plus ADR-0047 and its row in `docs/decisions-index.md` |
| Run window | `2026-12-07T22:10:40Z` to `2026-12-07T22:15:10Z` |
| Measured | `2026-12-07T22:15:40Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000058-remeasure-run-4-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 20 | 697028 | 27975 | 725023 | 10 |
| P1 | 14 | 611764 | 11344 | 623122 | 7 |
| P2 | 6 | 288058 | 4996 | 293060 | 3 |
| P3 | 14 | 481971 | 48720 | 530705 | 7 |
| P4 | 16 | 947624 | 13872 | 961512 | 8 |
| Total | 70 | 3026445 | 106907 | 3133422 | 35 |

### Change from the baseline and from 0000054

| Measure | Baseline | 0000054 | This run | Change from baseline | Change from 0000054 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 5333965 | 3133422 | -3046693 (-49.3%) | -2200543 (-41.3%) |
| Responses | 61 | 56 | 35 | -26 (-42.6%) | -21 (-37.5%) |
| Mean tokens per response | 101313 | 95249 | 89526 | -11787 (-11.6%) | -5723 (-6.0%) |

### Notes

- The mean per response fell to 11.6% below the baseline. It fell by 6.0% from 0000054.
- Both 0000054 and this run began after `/clear`, so neither carried a compacted summary. The fall in the mean from 0000054 comes from the body trim and the run's own path. The meter cannot split the two.
- The total fell by 41.3% from 0000054, because the run used 21 fewer responses. P0 fell from 16 to 10 responses, P1 from 13 to 7, and P3 from 10 to 7.
- The agent copied the plan files from the 0000054 archive and put more commands in each call. That cut responses in P0 and P1.
- Three hook blocks each added a response:
  - a sentence of 29 words in the P0 build log
  - a sentence of 26 words in the design
  - the strict-mode banner in P3 (backlog 0000055)
