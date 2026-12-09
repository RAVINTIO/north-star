---
title: "ADR 0058: Loop continue Stop hook"
summary: "A Stop hook blocks the end of a turn while the north star is active and a roadmap row is open."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0058 - Loop continue Stop hook

**Skill:** plan
**Feature:** 0000071-loop-continue
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-09

## Context

On 2026-12-07 the agent ended a turn with a status reply while row 15 was still planned. The loop sat idle for 31 minutes. No hook checks the roadmap when a turn ends (backlog 0000069).

## Decision

1. A new Stop hook, `loop-continue.mjs`, runs in advisory mode. It prints a block decision when both of these hold:
   - `plan/north-star.md` reads `status: active`.
   - `plan/roadmap.md` holds a `planned` or `active` row.
2. It lets the stop through in four cases:
   - The payload sets `stop_hook_active`, so the hook blocks at most once in a row.
   - The first line of the last reply holds `Blocked:` or `Question:`.
   - `plan/current/pause.md` exists.
   - `plan/current/park.md` exists.
3. North-star Step 3 gains one rule. The agent answers a mid-run message with a status line and goes on. Before a row that needs `/clear`, it ends with a `Supervise: Question:` line (ADR-0057).

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Skill text only | No new hook | The skill already said "Go back to Step 3", and the agent still stopped | Text did not prevent the stop |
| Guard mode | A crash blocks too | A crash would block every stop, with no way out | Advisory mode fails open |
| Ignore `stop_hook_active` | The hook always holds | The turn could never end | Claude Code advises the flag to prevent a loop |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | A new hook, Stop wiring in both setup scripts, and one skill rule |

## Consequences

**Positive:**
- A status reply mid-run no longer ends the loop.

**Negative:**
- A stop the human asks for in chat costs one more response.

## Related ADRs

- ADR-0057 - related-to: the `/clear` stop before a re-measure row
