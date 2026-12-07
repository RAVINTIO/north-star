---
title: "Scope - ack-session-id"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - ack-session-id

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000059-ack-session-id
**Version:** 0.12.0

## In Scope

- The ack write in `ravintio-north-star/scripts/run-start.mjs`.
- Tests for each ack source in `ravintio-north-star/tests/run-scripts.test.mjs`.
- Rule `p0-start-strict-ack` in the orchestrator reference.
- ADR-0049 and its index row.

## Out of Scope

- The presence hook.
- The hand-written ack after a session change.

## Deferred

Nothing deferred.
