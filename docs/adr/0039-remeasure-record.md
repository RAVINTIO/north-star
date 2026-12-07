---
title: "ADR 0039: Re-measure record"
summary: "Each re-measure run adds its meter table and its change from the baseline to plan/token-baseline.md."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0039 - Re-measure record

**Skill:** plan
**Feature:** 0000049-remeasure-run
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

ADR-0038 adds roadmap row 4 to measure the first token cut. The run repeats the baseline run: one changed line in `ravintio-north-star/docs/token-meter.md`, metered after the merge. The north star asks the agent to compare each new measurement with the baseline. ADR-0037 keeps the baseline in `plan/token-baseline.md` but sets no place for later runs.

## Decision

1. The run adds one line to `ravintio-north-star/docs/token-meter.md`. The line names `plan/token-baseline.md` as the record each cut compares against.
2. After the merge, the agent meters the archived build log, as ADR-0037 does.
3. The agent adds a `## Re-measure: {feature-id}` section to `plan/token-baseline.md` below the baseline. It holds the same table, the run window, and the change in total and in responses from the baseline.
4. The section names each known difference from the baseline run, such as context before the Pipeline start.
5. The baseline table stays as it stands.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A new file per re-measure | Each record stands alone | The reader joins two files to compare | One file keeps the baseline and each change side by side |
| Replace the baseline with the new run | One table to read | Loses the number every cut compares against | The north star compares each run with the baseline |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The meter doc gains one line |

## Consequences

**Positive:**
- One file shows the baseline and each later run.

**Negative:**
- The file grows by one section per re-measure.

**Risks:**
- A session that held other work before the Pipeline start inflates the count. Step 4 names it.

## Related ADRs

- ADR-0037 - related-to: sets the baseline record this ADR extends
- ADR-0038 - related-to: adds the roadmap row this ADR serves
