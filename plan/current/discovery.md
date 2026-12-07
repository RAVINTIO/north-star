---
title: "Discovery - 0000068-p1-manifest-phase"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000068-p1-manifest-phase

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000061-post-merge-traps-2026-12-07` |
| Git pre-flight | `feat/0000068-p1-manifest-phase starts at origin/main (9407f07) plus the 0000061 squash record and the row 14 insert` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.14.0`.
- Source: a bug report from the human, found in another repo on feature `0000018-walking-skeleton`. Severity high: a run that follows the plan skill cannot finish ship.
- Code findings:
  - `ravintio-north-star/scripts/build-log-check.mjs:274` sets the P2 paths to everything outside `plan/`, `docs/`, and `product.yml`.
  - `ravintio-north-star/skills/ravintio-plan/references/plan-conditional-artifacts.md:13` has P1 write `src/{component-id}/component.yml` and `src/{component-id}/docs/data-contract.md`.
  - A P1 that commits those files more than 60 s before P2 opens fails check 10 at ship. `run-archive.mjs` then refuses the archive.
  - `ravintio-north-star/tests/build-log-check.test.mjs:48` and `:54` hold the two cases for this check.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056-bash-output-size` serves row 17.
