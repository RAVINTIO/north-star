---
title: "ADR 0061: Subagent wait pass"
summary: "The loop-continue hook lets a stop through while a launched subagent has no task notification."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0061 - Subagent wait pass

**Skill:** plan
**Feature:** 0000076-subagent-wait
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The agent ends a turn to wait on a background subagent. The `loop-continue` hook blocks that stop while a roadmap row is open. Each block costs one response (backlog 0000075).

## Decision

1. The hook reads the transcript once. It lists the tool-use id of each tool result that opens with `Async agent launched`.
2. It drops each id that a `<task-notification>` names.
3. If any id remains, the hook lets the stop through.
4. A background Bash command does not count.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A marker file the agent writes before it waits | No transcript parse | The agent must remember it, and a stale file passes every stop | It needs skill text and adds a failure mode |
| A `Resuming:` reply passes | No transcript parse | Any mid-run reply could use it to stop | It reopens backlog 0000069 |
| Count background Bash commands too | Covers long suites | A long-lived server passes every stop | Out of scope |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `loop-continue.mjs` gains one pass |

## Consequences

**Positive:**
- A subagent wait costs no extra response.

**Negative:**
- If a subagent ends with no notification, the hook passes every later stop in the session.

## Related ADRs

- ADR-0058 - related-to: the `loop-continue` Stop hook
- ADR-0060 - related-to: the roadmap row
