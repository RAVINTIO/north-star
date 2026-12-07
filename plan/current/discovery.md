---
title: "Discovery - 0000044-baseline-run"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000044-baseline-run

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000043-token-meter-2026-12-07` |
| Git pre-flight | `feat/0000044-baseline-run at 081887a, equal to origin/main. 0000043-token-meter merged as PR 2` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.2.0`. `docs/about.md` does not exist.
- Prior features (`plan/_archive/`): `0000043-token-meter` (2026-12-07), the token meter script.
- Constraining ADRs: ADR-0035 sets the roadmap. Row 2 is a one-line text change through P0 to P4, measured with the meter.
- Component map: one component, `ravintio-north-star`. The meter doc is `ravintio-north-star/docs/token-meter.md`.
- Meter limits that shape this run:
  - The meter counts every session in the project folder that writes inside the run window. The run uses one session.
  - Ship sets the P4 End at the merge, so the meter measures the whole run only after the merge, from the archived build log.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000046-baseline-spec-reporter` is open. It is a script change, so it does not fit a one-line text change.
- Baseline: 169 tests, 169 pass. `baseline-failures.mjs record` cannot read the spec reporter (backlog 0000046), so the agent wrote `baseline-failures.md` by hand.
