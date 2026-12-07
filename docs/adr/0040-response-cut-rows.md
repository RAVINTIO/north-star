---
title: "ADR 0040: Response cut rows"
summary: "The roadmap gains a second token cut that lowers the response count of a small run, and a re-measure row after it."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0040 - Response cut rows

**Skill:** north-star
**Feature:** 0000049-remeasure-run
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The re-measure run (`plan/token-baseline.md`) used 5,592,564 input tokens, 9.5% below the baseline. It made 56 responses against 61. The mean context per response fell by 1.4% only. Each response re-reads the whole context, so the response count drives the total. ADR-0038 named the response count as the lever with the largest effect, and deferred it as too wide for the first cut.

The north star asks the agent to reduce the input tokens of a run. It sets no target, so one cut with a small effect does not meet it.

## Decision

1. Add roadmap row 5, `0000050-response-cut`. It lowers the number of responses a small run needs, for example by joining tool calls that the phase steps make one after another.
2. Add roadmap row 6, `0000051-remeasure-run-2`. It repeats the small run and records it in `plan/token-baseline.md` as ADR-0039 sets.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| End the loop and report | No more runs | A 9.5% drop leaves the largest lever unused | The north star asks to reduce tokens, and the data names a clear next cut |
| A second text-size cut | Smaller change | The mean context per response moved 1.4% after the first one | The data shows less gain than from fewer responses |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Row 5 changes phase steps or scripts. Its own P0 names which |

## Consequences

**Positive:**
- The next cut targets the measured driver of the total.

**Negative:**
- Two more runs before the loop ends.

**Risks:**
- Fewer responses can mean fewer commits, and the commit cadence rules pin some of them. Row 5's P0 checks each rule it touches.

## Related ADRs

- ADR-0038 - related-to: named the response count as a later cut
- ADR-0039 - related-to: sets the record each re-measure writes
