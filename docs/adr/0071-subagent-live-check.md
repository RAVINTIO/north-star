---
title: "ADR 0071: Subagent live check"
summary: "A run waits on a real background subagent, and a test keeps the real line shapes."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0071 - Subagent live check

**Skill:** plan
**Feature:** 0000085-subagent-live-check
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

ADR-0061 lets the `loop-continue` hook pass a stop while a launched subagent has no notification. Its tests build the transcript lines by hand. No run has tested the hook against real transcript lines.

## Decision

1. This run launches its docs edit pass as a background subagent and ends the turn while it works.
2. Before the turn ends, the agent feeds the hook this session's transcript and records the result.
3. A regression test copies the real line shapes, with no message text.

## Result

- During the wait, the hook read this session's transcript, exited 0, and wrote no block.
- After the notification, the same hook blocked the stop.
- The notification arrived as an `api-request-blob` line, a shape the hand-built tests lacked. The hook read it with no change.
- The subagent ended in 8.6 seconds, before the agent's turn ended. So the turn did not end during a wait.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Test inside a re-measure | No extra roadmap row | The subagent's responses distort the re-measure | ADR-0063 keeps the re-measures clean |
| Trust the hand-built tests | No live run | A format change in the host goes unseen | The north star requires a live run |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One regression test |

## Consequences

**Positive:**
- The live run shows that the hook's subagent pass accepts the host's real lines.

**Negative:**
- The run spends the subagent's tokens on a docs pass that an inline pass could do.

## Related ADRs

- ADR-0061 - related-to: the subagent wait
- ADR-0063 - related-to: re-measures stay free of subagent responses
