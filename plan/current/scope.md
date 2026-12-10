---
title: "Scope - phase-next"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - phase-next

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000083-phase-next
**Version:** 0.35.0

## In Scope

- The `next` command in `build-log-phase.mjs` and the phase-invocation rule (ADR-0069).

## Out of Scope

- Removing `open` and `close`. P0 opens from `run-start.mjs`, and P4 closes from `summary`.

## Deferred

Nothing deferred.
