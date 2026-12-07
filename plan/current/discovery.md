---
title: "Discovery - 0000059-ack-session-id"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000059-ack-session-id

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000058-remeasure-run-4-2026-12-07` |
| Git pre-flight | `feat/0000059-ack-session-id starts at origin/main (92d92a0) plus the roadmap extension (ADR-0048)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.11.0`.
- Prior features: `0000058-remeasure-run-4` (2026-12-07) recorded the strict-mode banner cost in P3.
- Constraining ADRs: ADR-0033 sets the run scripts. ADR-0048 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `ravintio-north-star/scripts/run-start.mjs:114` writes the run time to `plan/.orchestrator-ack`.
  - `ravintio-north-star/hooks/enforcement/check-orchestrator-presence.mjs` stays silent only when the ack equals the prompt's `session_id`.
  - The Bash environment holds `CLAUDE_CODE_SESSION_ID`. In this session it equals the hook's `session_id`.
  - `ravintio-north-star/tests/run-scripts.test.mjs:48` pins the time in the ack. The test helper passes `process.env` through, so the variable reaches the script under test.
  - The orchestrator reference rule `p0-start-strict-ack` tells the agent to write the ack by hand.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000055-ack-session-id` serves this row, so P0 pulls it in. `0000056-bash-output-size` serves row 16.
- Baseline: 181 tests, 180 pass, 0 fail, 1 skipped.
