---
title: "Discovery - 0000084-meter-loop-tail"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000084-meter-loop-tail

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000083-phase-next-2026-12-10` |
| Git pre-flight | `feat/0000084-meter-loop-tail starts at origin/main (PR #44) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.35.0`.
- Prior features: `0000083-phase-next` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0036 adds `token-meter.mjs`. ADR-0056 adds `--until`. ADR-0063 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `--until` takes a typed time. The time rules forbid a typed time.
  - In 0000067, the `--until` bound was the record time, so the post-merge row left out the loop end.
  - The loop end writes its report and merges its PR after the last re-measure record. No meter covers it.
  - The downloadable report comes after the final merge, so it can hold a meter table with no extra commit.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
