---
title: "ADR 0042: Context cut rows"
summary: "The roadmap gains a cut to the context each response re-reads, and a third re-measure after it."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0042 - Context cut rows

**Skill:** north-star
**Feature:** 0000053-context-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The human extended the north star. It now asks the agent to lower the context that each response re-reads. The second re-measure (`plan/token-baseline.md`) used 4,028,390 input tokens over 37 responses. The mean per response rose to 108,875 tokens, 7.5% above the baseline. Backlog 0000052 asks the agent to rank the remaining input sources and cut the largest one the pack owns.

## Decision

1. Add roadmap row 7, `0000053-context-cut`. Its P0 ranks the input sources of the 0000051 run by weighted size. The row then cuts the largest source that the pack owns, and pulls in backlog 0000052.
2. Add roadmap row 8, `0000054-remeasure-run-3`. It repeats the small run and records it in `plan/token-baseline.md` as ADR-0039 sets.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Name the source to cut now | Row 7 starts with a fixed target | The ranking from ADR-0038 predates two cuts | The P0 of row 7 can rank the current run |
| A further response cut | The response count drove the last drop | The north star now asks for less context per response | The goal names the mean per response |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Row 7 changes the source it picks. Its own P0 names which |

## Consequences

**Positive:**
- The next cut targets the source that the goal names.

**Negative:**
- Two more runs before the loop ends.

**Risks:**
- The largest source can belong to the harness. Row 7 then cuts the largest source the pack owns, and its record names the gap.

## Related ADRs

- ADR-0038 - related-to: ranked the input sources of the baseline
- ADR-0039 - related-to: sets the record each re-measure writes
- ADR-0040 - related-to: added the last pair of rows
