---
title: "Discovery - 0000083-phase-next"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000083-phase-next

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000082-p1-p3-draft-2026-12-10` |
| Git pre-flight | `feat/0000083-phase-next starts at origin/main (PR #43) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.34.0`.
- Prior features: `0000082-p1-p3-draft` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0063 adds this row. The phase-invocation rules ask for a `close` and an `open` per phase change.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - Each phase change runs `build-log-phase.mjs close {n}`, a commit, a push, and `build-log-phase.mjs open {n+1}`.
  - Rows 31 to 33 ran the two commands in one shell chain four times per run.
  - `open` refuses while another block is open, so the order matters.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
