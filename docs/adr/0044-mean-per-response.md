---
title: "ADR 0044: Mean per response in the re-measure record"
summary: "Each re-measure record compares the mean input tokens per response with the baseline and with the run before."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0044 - Mean per response in the re-measure record

**Skill:** plan
**Feature:** 0000054-remeasure-run-3
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

ADR-0039 sets the re-measure record. It compares the total and the response count with the baseline. The north star now asks the agent to lower the context that each response re-reads. The 0000051 record added a mean per response row by hand, and that row showed the rise of 7.5%. ADR-0039 does not require the row, so a later record could leave it out.

## Decision

1. Each re-measure section in `plan/token-baseline.md` holds a `Mean tokens per response` row. The row divides the total by the response count.
2. The row compares the mean with the baseline and with the run before.
3. `ravintio-north-star/docs/token-meter.md` gains one line that states this rule.
4. ADR-0039 stays in force for the rest of the record.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Print the mean in the meter output | The script computes it once | Changes a script in a measured run, so the run is no longer a one-line change | Keeps the small run comparable |
| Leave the row optional | No new rule | A record can drop the measure the north star now targets | The north star targets the mean |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The meter doc gains one line |

## Consequences

**Positive:**
- Each record shows the measure that the context cut aims at.

**Negative:**
- The agent computes the mean by hand in each record.

**Risks:**
- A hand-computed mean can carry a rounding slip. The record shows the total and the count, so a reader can check it.

## Related ADRs

- ADR-0039 - related-to: extends the re-measure record
- ADR-0042 - related-to: adds the roadmap row this ADR serves
