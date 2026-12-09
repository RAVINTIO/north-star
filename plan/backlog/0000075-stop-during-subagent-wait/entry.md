---
title: "Backlog Entry: 0000075 - The loop hook blocks a subagent wait"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "token-cuts"
---
# Backlog Entry: 0000075 - The loop hook blocks a subagent wait

**Source feature:** 0000071-loop-continue

**Source phase:** P2

**Deferral source:** deliberate scope decision

**Date filed:** 2026-12-09

---

## Problem

The agent ends a turn to wait for a background subagent. The `loop-continue` hook blocks that stop, because a roadmap row is open. The agent then stops again, and `stop_hook_active` lets it through. Each wait costs one extra response, about 90,000 input tokens. In the 0000071 run it fired twice.

## Suggested Action

Let the stop through when the reply's first line holds `Resuming:` and the transcript shows a background agent with no result yet. Another option is a short-lived marker file that the agent writes before it waits.

## Why Deferred

The hook works as the requirement states. The wait cost needs its own design and test.
