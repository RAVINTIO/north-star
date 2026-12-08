---
title: "Backlog Entry: 0000069 - The loop stops after a mid-run reply"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "high"
theme: "loop-control"
---
# Backlog Entry: 0000069 - The loop stops after a mid-run reply

**Source feature:** 0000068-p1-manifest-phase

**Source phase:** P4

**Deferral source:** human request

**Date filed:** 2026-12-08

---

## Problem

The agent ended its turn while the roadmap still held planned rows. The run sat idle from 23:36 to 00:07 UTC, until the human asked for a status.

The sequence:

1. The human sent a mid-turn message that asked for a bug fix during the run.
2. The agent shipped the fix as PR #18 and recorded the merge.
3. The agent wrote a status reply for the human. The reply said "The loop goes on with row 15".
4. That reply was the last text of the turn, so the turn ended. Row 15 did not start.

Causes:

- A final status reply ends the turn in Claude Code. The north-star skill says "Go back to Step 3" after a merge. It does not say that a reply to the human must stay inside the same turn.
- Nothing checks for this. The Stop hooks in `.claude/settings.json` run `check-reply-prefix.mjs` only. No hook notices that `plan/north-star.md` reads `status: active` while a roadmap row is still `planned` or `active`.
- The reply also stated an action the agent did not take.

## Suggested Action

Add a Stop hook, for example `loop-continue.mjs`. It blocks the stop and tells the agent to go on with the next row when all of these hold:

- `plan/north-star.md` reads `status: active`.
- `plan/roadmap.md` holds a `planned` or `active` row.
- The last reply holds no `Blocked:` or `Question:` status, and no exception stop applies.

The hook must allow a stop that the human asked for, such as pause or park. It must also respect `stop_hook_active` so it cannot loop forever. Add one line to north-star Step 5: answer a mid-run message with a short status line, then go on in the same turn. That line needs a cut elsewhere, because the skill bodies sit near the 62,100-character cap.

## Why Deferred

The human asked for a backlog entry. Roadmap row 15 was in P0 when the human filed it.
