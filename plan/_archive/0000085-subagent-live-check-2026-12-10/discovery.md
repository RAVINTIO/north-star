---
title: "Discovery - 0000085-subagent-live-check"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000085-subagent-live-check

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000084-meter-loop-tail-2026-12-10` |
| Git pre-flight | `feat/0000085-subagent-live-check starts at origin/main (PR #45) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.36.0`.
- Prior features: `0000084-meter-loop-tail` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0061 adds the subagent wait to `loop-continue.mjs`. ADR-0063 makes this check its own row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `loop-continue.mjs` lets a stop through while a launched subagent has no task notification.
  - Its tests build the launch result and the notification by hand. No run has met the real transcript lines.
  - The hook reads the `Async agent launched` tool result and the `<tool-use-id>` in a `<task-notification>`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
