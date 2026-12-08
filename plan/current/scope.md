---
title: "Scope - meter-loop-end"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - meter-loop-end

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000065-meter-loop-end
**Version:** 0.19.0

## In Scope

- The `--until` flag in `token-meter.mjs`.
- The `post-merge` row.
- Tests, the meter doc, and ADR-0056.

## Out of Scope

- Reading the next run's start by itself.

## Deferred

Nothing deferred.
