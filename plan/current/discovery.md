---
title: "Discovery - 0000076-subagent-wait"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000076-subagent-wait

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000074-remeasure-run-8-2026-12-09` |
| Git pre-flight | `feat/0000076-subagent-wait starts at origin/main (PR #32) plus the roadmap extension (ADR-0060)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.25.0`.
- Prior features: `0000074-remeasure-run-8` (2026-12-09) shipped the last row.
- Constraining ADRs: ADR-0058 adds the `loop-continue` hook. ADR-0060 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `ravintio-north-star/hooks/enforcement/loop-continue.mjs:97` lets a stop through on `stop_hook_active`, a pause file, or a park file.
  - `loop-continue.mjs:110` reads the reply from the payload or the transcript, and lets a `Blocked:` or `Question:` line through.
  - In the 0000071 transcript, a background Agent call returns a tool result that opens with `Async agent launched`.
  - The end of that subagent arrives later as a `<task-notification>` that names the same `<tool-use-id>`.
  - The 0000071 transcript shows a block at 03:47 while a launched subagent had no notification yet.
  - `.claude/hooks/enforcement/loop-continue.mjs` matches the pack copy.
  - `ravintio-north-star/standards/hook-enforcement.md:24` and `docs/architecture-overview.md:33` describe the hook.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000075-stop-during-subagent-wait` serves this row, so P0 pulls it in.
- Baseline: clean clone, 225 passed, 0 failed, 1 skipped.
