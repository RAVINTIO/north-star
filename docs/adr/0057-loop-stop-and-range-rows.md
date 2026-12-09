---
title: "ADR 0057: Loop stop and read range rows"
summary: "The roadmap gains the loop stop fix, the read-range rule, and a re-measure after each in a session started after /clear."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0057 - Loop stop and read range rows

**Skill:** north-star
**Feature:** 0000071-loop-continue
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-09

## Context

The human extended the north star. The goal now asks for the loop stop fix from backlog 0000069 and the read-range rule from backlog 0000070. Each fix needs a re-measure in a session started after `/clear`, so its mean compares with 0000058.

## Decision

1. Add rows 21 to 24 in the order the north star gives:
   - 0000071: the `loop-continue` Stop hook (backlog 0000069)
   - 0000072: the seventh re-measure run
   - 0000073: read ranges in place of whole files (backlog 0000070)
   - 0000074: the eighth re-measure run
2. A re-measure row needs a fresh session, which only the human can start. Before rows 22 and 24 start, the agent ends the turn with a `Supervise: Question:` line that asks the human to run `/clear`. The `loop-continue` hook lets that stop through.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Run each re-measure in this session | No human step | The mean would not compare with 0000058, against ADR-0047 | The north star asks for a session after `/clear` |
| Both fixes, then one re-measure | One fewer run | The north star asks for a re-measure after each fix | The goal names the order |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | A new Stop hook, skill text, and two re-measure records |

## Consequences

**Positive:**
- Each re-measure isolates one fix.

**Negative:**
- The loop pauses twice for the human to run `/clear`.

## Related ADRs

- ADR-0047 - related-to: the clean start for each re-measure
- ADR-0048 - related-to: the last roadmap extension
