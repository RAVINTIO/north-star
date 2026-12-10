---
title: "ADR 0070: Meter the loop tail"
summary: "The meter takes --until now, and the review report meters the loop end after its final merge."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0070 - Meter the loop tail

**Skill:** plan
**Feature:** 0000084-meter-loop-tail
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The last re-measure record lands before the loop end. No meter covers the loop-end report, its PR, or its merge. `--until` also takes a typed time, and the time rules forbid one.

## Decision

1. `token-meter.mjs --until now` reads the clock.
2. The review report template gains a `## Loop tail` section. After the final merge, the agent meters the last run's build log with `--until now` and copies the post-merge row.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A repo record of the tail | Kept in git | No PR follows the final merge | The report needs no commit |
| Meter in the loop-end PR | Kept in git | The window would end before the merge | The goal names the final merge |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One flag value and one template section |

## Consequences

**Positive:**
- The report shows the loop-end cost through the final merge.

**Negative:**
- The tail lives only in the downloadable report.

## Related ADRs

- ADR-0056 - amends: `--until` takes `now`
