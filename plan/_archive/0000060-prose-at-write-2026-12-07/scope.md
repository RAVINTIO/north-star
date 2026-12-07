---
title: "Scope - prose-at-write"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - prose-at-write

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000060-prose-at-write
**Version:** 0.13.0

## In Scope

- The prose check in `build-log-phase.mjs line`.
- The advisory hook `prose-on-write.mjs`, its setup wiring, and the local settings entry.
- Tests for both, ADR-0050, and the overview line.

## Out of Scope

- Text that a Bash heredoc writes.
- The commit subject length.

## Deferred

Nothing deferred.
