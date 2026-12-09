---
title: "Discovery - 0000071-loop-continue"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000071-loop-continue

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000067-remeasure-run-6-2026-12-08` |
| Git pre-flight | `feat/0000071-loop-continue starts at origin/main (ca53d14) plus the roadmap extension (ADR-0057)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.21.0`.
- Prior features: `0000067-remeasure-run-6` (2026-12-08) shipped the last row.
- Constraining ADRs: ADR-0047 asks each re-measure to start after `/clear`. ADR-0057 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - The Stop hooks in `.claude/settings.json` run `check-reply-prefix.mjs` and `check-reply-writing.mjs`. Both warn and never block.
  - `ravintio-north-star/setup.sh:810` and `ravintio-north-star/setup.ps1:650` wire the Stop entries.
  - `ravintio-north-star/scripts/install-lifecycle.mjs:34` lists the wired hooks.
  - `guard-run.mjs` in advisory mode passes stdout and exit 0 through, so a hook can return a block decision.
  - The skill bodies hold 62,090 characters against the 62,100 cap in `body-trim.test.mjs`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000069-loop-stops-after-reply` serves this row, so P0 pulls it in. `0000070-read-ranges` serves row 23.
- Baseline: 203 tests, 202 pass, 0 fail, 1 skipped.
