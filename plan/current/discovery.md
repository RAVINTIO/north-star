---
title: "Discovery - 0000090-consumer-pack-tests"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000090-consumer-pack-tests

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000078-remeasure-run-9-2026-12-10` |
| Git pre-flight | `feat/0000090-consumer-pack-tests starts at origin/main (PR #37) plus the roadmap extension (ADR-0063)` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.28.0`.
- Prior features: `0000078-remeasure-run-9` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0063 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - In a scratch repo with the pack and setup, `node --test ravintio-north-star/tests/*.test.mjs` gave 237 passed and 5 failed.
  - `housekeeping.test.mjs:42` and `response-cut.test.mjs:46` read `product.yml` at the repo root. A consumer repo has none.
  - `loop-continue.test.mjs:387` and `p0-draft.test.mjs:78` read `docs/architecture-overview.md` at the repo root.
  - `north-star.test.mjs:48` reads `docs/adr/0008-session-branches.md` at the repo root.
  - The human reported three failures. The two tests from 0000076 and 0000077 came later, which gives five.
  - `ci-pack-tests.test.mjs:39` already skips when a source-repo file is absent, with `{ skip: !existsSync(COPY) }`.
  - `product.yml` in this repo holds `id: "ravintio-north-star"`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 241 passed, 0 failed, 1 skipped.
