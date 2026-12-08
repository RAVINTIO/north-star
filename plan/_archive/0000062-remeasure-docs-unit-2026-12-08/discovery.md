---
title: "Discovery - 0000062-remeasure-docs-unit"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000062-remeasure-docs-unit

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000068-p1-manifest-phase-2026-12-07` |
| Git pre-flight | `feat/0000062-remeasure-docs-unit starts at origin/main (87526af) plus the PR #18 squash record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.15.0`.
- Source: roadmap row 15 and ADR-0048 item 1.
- Code findings:
  - `ravintio-north-star/scripts/consistency-check.mjs:217` fails a plan unless some unit writes a path under `docs/`.
  - A re-measure run changes no doc. Runs 0000054 and 0000058 each wrote an ADR and an index row only to pass check 10.
  - `ravintio-north-star/skills/ravintio-plan/SKILL.md:126` asks for a living docs unit that writes the changed docs.
  - `ravintio-north-star/docs/token-meter.md:20` to `:22` hold the re-measure rules.
  - `docs-check.mjs ship` already fails a run that leaves a needed doc unchanged.
  - The skill bodies sit 3 characters under the 62,100 cap in `tests/body-trim.test.mjs`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056-bash-output-size` serves row 17.
