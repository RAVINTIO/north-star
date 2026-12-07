---
title: "ADR 0037: Baseline record"
summary: "The baseline run changes one doc line and records the meter output in plan/token-baseline.md after the merge."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0037 - Baseline record

**Skill:** orchestrator
**Feature:** 0000044-baseline-run
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

Roadmap row 2 runs a one-line text change through P0 to P4 and keeps its input tokens as the baseline. The meter reads the build log for the run window. Ship sets the P4 End at the merge, so a full count exists only after the merge.

## Decision

1. The one-line change adds a line to `ravintio-north-star/docs/token-meter.md`. The line says to run the meter on the archived log after the merge to count P4.
2. After the merge, the agent runs the meter on the archived build log. It writes the table to `plan/token-baseline.md` with the feature id, the PR, and the time.
3. That record commits on the next branch with the post-merge records, and ships with the next feature.
4. Each later cut measures the same kind of run and compares it with this file.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Record the baseline in the PR, measured at P3 | The record ships with the feature | Leaves out P4, so it is not a whole run | The north star compares whole runs |
| Pick up backlog 0000046 as the change | Fixes a real script gap | A script change is not a one-line text change | The baseline must stay a minimal run |
| Keep the baseline in the pack docs | Ships to every repo | The number belongs to this repo's runs | `plan/` holds project records |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One doc line. The baseline record lives in `plan/`. |

## Consequences

**Positive:**
- The baseline covers P0 to P4 in full.

**Negative:**
- The record lands one PR after the feature.

**Risks:**
- A second session in the project folder inside the run window inflates the count. The run uses one session.

## Related ADRs

- ADR-0035 - related-to: sets the roadmap row this ADR serves
