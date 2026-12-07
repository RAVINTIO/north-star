---
title: "ADR 0047: A clean session start for each re-measure"
summary: "Each re-measure run starts after /clear, so no compacted summary inflates the mean per response."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0047 - A clean session start for each re-measure

**Skill:** plan
**Feature:** 0000058-remeasure-run-4
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The 0000051 run began after a context compaction. Its summary sat in the context of each response, so the mean per response read high. The 0000054 run began after `/clear`, and its mean fell by 12.5%. The record could not split that fall between the clean start and the context cut. No rule yet asks a re-measure to start clean.

## Decision

1. Each re-measure run starts in a session that begins after `/clear`.
2. If a run starts after a compaction, its record notes it as a comparability finding.
3. `ravintio-north-star/docs/token-meter.md` gains one line that states this rule.
4. ADR-0039 and ADR-0044 stay in force for the rest of the record.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Subtract the summary size from each response | Keeps runs that started after a compaction | The meter cannot see the summary size | No source for the number |
| Leave the start state open | No new rule | Two runs differ in a way the meter cannot split | The north star compares like runs |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The meter doc gains one line |

## Consequences

**Positive:**
- Each re-measure compares with the last one on the same start state.

**Negative:**
- The 0000051 record stays less comparable than the rest.

**Risks:**
- The human starts the session, so the agent cannot force a clean start. Rule 2 covers that case.

## Related ADRs

- ADR-0039 - related-to: extends the re-measure record
- ADR-0044 - related-to: the mean this rule protects
- ADR-0045 - related-to: adds the roadmap row this ADR serves
