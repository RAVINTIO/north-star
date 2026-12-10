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

ADR-0061 lets the `loop-continue` hook pass a stop while a launched subagent has no notification. Its tests build the transcript lines by hand. No run has met the real lines.

## Decision

1. This run launches its docs edit pass as a background subagent and ends the turn while it works.
2. Before the turn ends, the agent feeds the hook this session's transcript and records the result.
3. A regression test copies the real line shapes, with no message text.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Test inside a re-measure | One row fewer | The subagent adds responses to the measure | ADR-0063 keeps the re-measures clean |
| Trust the hand-built tests | No live run | A format change in the host goes unseen | The goal asks for a live run |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One regression test |

## Consequences

**Positive:**
- The hook's subagent pass holds against the host's real lines.

**Negative:**
- The run spends the subagent's tokens on a docs pass that an inline pass could do.

## Related ADRs

- ADR-0061 - related-to: the subagent wait
- ADR-0063 - related-to: this row
