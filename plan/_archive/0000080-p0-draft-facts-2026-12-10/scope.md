---
title: "Scope - p0-draft-facts"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - p0-draft-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Version:** 0.32.0

## In Scope

- `scripts/run-facts.mjs` and the archive order in `run-start.mjs`.
- The facts and the prose check in `p0-draft.mjs`, and the title in `ship-draft.mjs` (ADR-0066).

## Out of Scope

- Facts a script can't read, such as comparison runs and constraining ADRs.

## Deferred

Nothing deferred.
