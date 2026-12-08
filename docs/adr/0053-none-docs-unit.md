---
title: "ADR 0053: A living docs unit may write none"
summary: "Check 10 passes a living docs unit whose Writes cell reads none. A re-measure plan uses that form by default."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0053 - A living docs unit may write none

**Skill:** plan
**Feature:** 0000062-remeasure-docs-unit
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-08

## Context

Check 10 in `consistency-check.mjs` fails a plan unless a unit writes under `docs/`. A re-measure run changes no doc. Runs 0000054 and 0000058 each wrote an ADR and an index row only to pass the check. `docs-check.mjs ship` already fails a run that leaves a needed doc unchanged.

## Decision

1. Check 10 passes a unit whose name holds `living docs` and whose Writes cell reads `none`.
2. The plan skill asks for that form when the run changes no doc.
3. `ravintio-north-star/docs/token-meter.md` gives the row each re-measure plan uses by default.
4. The word limit of `docs/decisions-index.md` rises from 600 to 1,200. The index gains one row for each ADR, and row 53 passed 600 words.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Drop check 10 | No plan ever trips it | A plan could forget the docs unit with no prompt | The unit still prompts the planner to think about docs |
| Write the re-measure record under `docs/` | The unit has a real write | It moves `plan/token-baseline.md` and its links | It changes more than the fault needs |
| Skip check 10 for a re-measure | Only re-measures change | The check must detect a re-measure plan | A named `none` row is clearer |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `scripts/consistency-check.mjs`, `skills/ravintio-plan/SKILL.md`, `docs/token-meter.md` |
| docs | `docs/manifest/decisions-index.md.yml` word limit |

## Consequences

**Positive:**
- A re-measure plan passes the consistency check first time, with no extra ADR.

**Negative:**
- The index limit no longer flags a long index before 1,200 words.
- A planner can write `none` for a run that does change a doc.

**Risks:**
- `docs-check.mjs ship` stays the gate for a needed doc. If it misses one, `none` hides the gap.

## Related ADRs

- ADR-0048 - related-to: the roadmap row this ADR serves
- ADR-0047 - related-to: the re-measure rules in `token-meter.md`
