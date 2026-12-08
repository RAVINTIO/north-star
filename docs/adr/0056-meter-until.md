---
title: "ADR 0056: Meter the post-merge work with --until"
summary: "token-meter.mjs takes --until, which counts the responses after the latest phase End in a post-merge row."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0056 - Meter the post-merge work with --until

**Skill:** plan
**Feature:** 0000065-meter-loop-end
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-08

## Context

`token-meter.mjs` ends its window at the latest phase End. `post-squash.mjs` sets the P4 End to the merge time. No re-measure counted the work that comes after it:

- the close-run wait
- the merge records
- the loop-end report

## Decision

1. `--until {ISO-8601 UTC}` moves the window end to that time.
2. A response after the latest End counts under a `post-merge` row.
3. The meter refuses with exit 2 if `--until`:
   - has no value
   - holds a bad time
   - holds a time before the latest End
4. A re-measure passes the next run's Pipeline start as `--until`. After the last run, it passes the time of the loop-end line.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Read the next run's start from its build log | No flag to pass | The meter must find the next log, and the last run has none | A flag covers both cases |
| Extend P4 to the post-merge work | No new row | P4 then holds work after the merge | The merge time is the P4 close (ADR-0020) |
| Count until now | No flag | A late meter run counts other work | The count would drift with time |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `scripts/token-meter.mjs`, `docs/token-meter.md` |

## Consequences

**Positive:**
- A re-measure counts the whole run, including its post-merge work.

**Negative:**
- Totals with `--until` exceed the earlier records. A comparison must use the same bound.

**Risks:**
- A late `--until` counts the next run's work.

## Related ADRs

- ADR-0036 - related-to: how the meter places responses by phase
- ADR-0048 - related-to: the roadmap row this ADR serves
