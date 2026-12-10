---
title: "Discovery - 0000080-p0-draft-facts"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000080-p0-draft-facts

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000079-ship-draft-2026-12-10` |
| Git pre-flight | `feat/0000080-p0-draft-facts starts at origin/main (PR #40) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.31.0`.
- Prior features: `0000079-ship-draft` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0062 adds the P0 facts and `p0-draft.mjs`. ADR-0065 adds `ship-draft.mjs`. ADR-0063 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - In 0000078, `p0-draft.mjs` copied 13 stale facts, and P0 spent 4 responses on them.
  - The stale facts were the archive path, the PR number, the version, the prior feature, the comparison runs, the ADRs, and the backlog.
  - `run-start.mjs:145` sorts archives by name. Row ids no longer follow ship order, so it named `0000091` as the last archive after `0000079` shipped.
  - Each archived build log holds a `Pipeline start` time, which orders runs by start.
  - The draft wrote two sentences over 25 words in 0000078, and the commit hook stopped them.
  - A live `ship-draft.mjs` draft in 0000079 kept the like run's `**Feature:**` title.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
