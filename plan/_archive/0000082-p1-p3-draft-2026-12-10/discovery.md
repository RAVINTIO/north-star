---
title: "Discovery - 0000082-p1-p3-draft"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000082-p1-p3-draft

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000081-error-cuts-2026-12-10` |
| Git pre-flight | `feat/0000082-p1-p3-draft starts at origin/main (PR #42) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.33.0`.
- Prior features: `0000081-error-cuts` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0062 adds `p0-draft.mjs`. ADR-0066 adds the current facts. ADR-0063 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `p0-draft.mjs` drafts only `discovery.md`, `design.md`, and `feature-brief.md`.
  - In 0000078, P1 wrote nine files and P3 wrote three reports by hand from a like run.
  - A re-measure row keeps the same requirement names, so a like run's P1 and P3 files fit with id and version swaps.
  - The skill bodies hold 62,007 of 62,100 characters.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
