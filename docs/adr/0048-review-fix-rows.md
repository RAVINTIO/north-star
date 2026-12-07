---
title: "ADR 0048: Review fix rows"
summary: "The roadmap gains seven fixes from the 0000058 review and the backlog, and two re-measure runs after them."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0048 - Review fix rows

**Skill:** north-star
**Feature:** 0000059-ack-session-id
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The 0000058 review found six improvements. The backlog holds two more, 0000055 and 0000056. The human asked the agent to fix them all under the north star. The agent extended the goal in `plan/north-star.md` and set it to `active`.

## Decision

1. Add one roadmap row per fix, rows 11 to 17. Order them by the responses each fix saves in every run:
   - 0000059: write the session id to the ack (backlog 0000055)
   - 0000060: run the prose check at write time
   - 0000061: document the post-merge traps
   - 0000062: give each re-measure a living docs unit
   - 0000063: keep the docs edit pass inline for a small diff
   - 0000064: shorten the Bash output (backlog 0000056)
   - 0000065: meter the loop end
2. Add rows 18 and 19, `0000066-remeasure-run-5` and `0000067-remeasure-run-6`. Each repeats the small run. The pair shows the spread between two matching runs, as the sixth review item asks.
3. Each fix row pulls in its backlog entry at P0, where one exists.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| One feature for all seven fixes | One pipeline run | A large diff, and one failure blocks every fix | Thin slices ship and revert alone |
| A re-measure after each fix | A number per fix | Seven extra runs, and one run cannot show the spread | Two runs at the end measure both the fixes and the noise |
| Meter the loop end last | The re-measures stay comparable with 0000058 | The re-measures would miss the loop-end cost | The meter must count it before the re-measures |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Scripts, skill text, hooks, and docs change across seven rows |

## Consequences

**Positive:**
- Each fix ships as a small PR with its own checks.

**Negative:**
- Nine pipeline runs cost more tokens than one combined run.

**Risks:**
- The re-measure rows run in a long session, not after `/clear`. ADR-0047 rule 2 then asks the record to note it.

## Related ADRs

- ADR-0045 - related-to: the last roadmap extension
- ADR-0047 - related-to: the clean start for each re-measure
