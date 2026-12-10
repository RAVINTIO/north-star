---
title: "Discovery - 0000091-pack-suite-on-main"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000091-pack-suite-on-main

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000090-consumer-pack-tests-2026-12-10` |
| Git pre-flight | `feat/0000091-pack-suite-on-main starts at origin/main (PR #38) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.29.0`.
- Prior features: `0000090-consumer-pack-tests` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0064 adds this row. ADR-0005 in a consumer repo gates `pack-tests` on a pack change.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - `ravintio-north-star/hooks/ravintio.yml:3` already triggers on a push to `main` or `master`.
  - `ravintio-north-star/hooks/ravintio.yml:138` limits `pack-tests` to an open or updated PR.
  - `.github/workflows/ravintio.yml` matches the pack file, and `ci-pack-tests.test.mjs:39` pins that.
  - `ci-pack-tests.test.mjs:30` pins the job's `if:` line.
  - `ci-wait.mjs` waits on runs for the PR head SHA, so a push run on the squash commit does not change its wait.
  - `docs/architecture-overview.md:39` says CI runs the pack suite on every open or updated PR.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 245 passed, 0 failed, 1 skipped.
