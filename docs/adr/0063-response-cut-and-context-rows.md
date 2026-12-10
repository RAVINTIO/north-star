---
title: "ADR 0063: Response cut and context rows"
summary: "The roadmap gains the consumer test fix, seven response cuts, two re-measures, a light-track context cut, and one more re-measure."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0063 - Response cut and context rows

**Skill:** north-star
**Feature:** 0000090-consumer-pack-tests
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The human extended the north star after the review of 0000078. In that run, P4 took 12 of the 50 responses, and five responses fixed avoidable errors. The mean per response stayed near 87,000 tokens. The human also reported that three pack tests fail in a repo that imports the pack. The goal now asks for these rows:

- the consumer test fix
- seven response cuts
- two re-measures after `/clear`
- a cut to the fixed context of a light-track run
- one more re-measure

## Decision

1. Add rows 28 to 39 in the order the north star gives:
   - 0000090: `pack-tests` passes in a repo that imports the pack
   - 0000079 to 0000085: the seven response cuts, the subagent live check last
   - 0000086 and 0000087: two re-measures after `/clear`
   - 0000088: the light-track context cut
   - 0000089: a re-measure after `/clear`
2. The consumer test fix goes first, because the failure blocks CI in every repo that imports the pack.
3. Before each re-measure row starts, the agent ends the turn with a `Supervise: Question:` line that asks the human to run `/clear` (ADR-0057).
4. The subagent live check is its own row, so no re-measure starts a subagent and the re-measures stay comparable.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Test the subagent wait inside a re-measure | One row fewer | The subagent adds responses, so the re-measure no longer compares | Comparability matters more |
| Context cut before the response cuts | The re-measures then show both | The meter cannot split the two | The goal names the order |
| One re-measure after the response cuts | One fewer `/clear` step | No spread for the pair | The goal asks for two |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The pack tests, ship, P0, P1, and P3 drafts, phase scripts, the meter, and the skill load of a light-track run |

## Consequences

**Positive:**
- The pair of re-measures shows the spread for the seven cuts together.

**Negative:**
- The meter cannot split the effect of the seven cuts.

## Related ADRs

- ADR-0060 - related-to: the last roadmap extension
- ADR-0062 - related-to: the P0 draft that row 29 extends
