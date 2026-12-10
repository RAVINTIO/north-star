---
title: "Scope - error-cuts"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - error-cuts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000081-error-cuts
**Version:** 0.33.0

## In Scope

- The `confirm` command and the GREEN wait (ADR-0067).
- The shell line in the boot template.

## Out of Scope

- A change to the forced-add hook. It blocks a variable on purpose.
- This repo's own `CLAUDE.md`. Git ignores it, and setup writes it from the boot template.

## Deferred

Nothing deferred.
