---
title: "ADR 0060: Subagent wait and P0 cut rows"
summary: "The roadmap gains the subagent wait fix, a P0 response cut, and one re-measure after /clear."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0060 - Subagent wait and P0 cut rows

**Skill:** north-star
**Feature:** 0000076-subagent-wait
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The human extended the north star. The goal now asks for the subagent wait fix from backlog 0000075 and a cut to the P0 response count. In 0000074, P0 took 28 of the 62 responses. The goal asks for one re-measure after `/clear` once both changes merge.

## Decision

1. Add rows 25 to 27 in the order the north star gives:
   - 0000076: the `loop-continue` hook allows a subagent wait (backlog 0000075)
   - 0000077: cut the responses P0 takes in the small run
   - 0000078: the ninth re-measure run
2. Before row 27 starts, the agent ends the turn with a `Supervise: Question:` line that asks the human to run `/clear` (ADR-0057).

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A re-measure after each fix | Isolates each fix | One more human `/clear` step | The goal asks for one re-measure |
| P0 cut first | The re-measure then follows the larger change | Breaks the goal's order | The goal names the order |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The Stop hook, P0 skill text, and one re-measure record |

## Consequences

**Positive:**
- One clean re-measure covers both changes.

**Negative:**
- The meter cannot split the effect of the two changes.

## Related ADRs

- ADR-0057 - related-to: the last roadmap extension
- ADR-0058 - related-to: the `loop-continue` Stop hook
