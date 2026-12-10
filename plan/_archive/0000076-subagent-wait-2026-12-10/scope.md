---
title: "Scope - subagent-wait"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - subagent-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000076-subagent-wait
**Version:** 0.26.0

## In Scope

- The pending subagent pass in `loop-continue.mjs`, its local copy, and its tests.
- The hook standard line, the overview line, and ADR-0061.

## Out of Scope

- A background Bash command. A long-lived server would let every stop through.

## Deferred

Nothing deferred.
