---
title: "Scope - post-merge-traps"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - post-merge-traps

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000061-post-merge-traps
**Version:** 0.14.0

## In Scope

- North-star Step 5 text in both copies.
- The merge-guard message, rule `ob-hook-merge-guard`, and the two pinned assertions.
- ADR-0051 and its index row.

## Out of Scope

- The guard match logic.
- `post-squash.mjs`, which already names the head mismatch.

## Deferred

Nothing deferred.
