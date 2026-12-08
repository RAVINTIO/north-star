---
title: "Discovery - 0000063-inline-docs-pass"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000063-inline-docs-pass

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000062-remeasure-docs-unit-2026-12-08` |
| Git pre-flight | `feat/0000063-inline-docs-pass starts at origin/main (ef0d1a5) plus the PR #19 squash record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.16.0`.
- Source: roadmap row 16 and ADR-0048 item 1.
- Code findings:
  - `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md:91` dispatches a fresh-context subagent for every docs edit pass.
  - The last four runs each spent about 40,000 subagent tokens on a pass over one ADR, one index row, and a line or two.
  - `tests/response-cut.test.mjs` and `tests/run-metrics.test.mjs` read the validate skill.
  - The skill bodies sit 3 characters under the 62,100 cap in `tests/body-trim.test.mjs`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056-bash-output-size` serves row 17. `0000069-loop-stops-after-reply` stays in the backlog.
