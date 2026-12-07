---
title: "Scope - body-trim"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - body-trim

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000057-body-trim
**Version:** 0.10.0

## In Scope

- The 11 skill bodies under `ravintio-north-star/skills/`.
- `ravintio-north-star/templates/standard-boot.md`, and the local `CLAUDE.md` copy.
- The four tests that pin cut text, and one new cap test.
- The local `.claude/skills` copies.
- ADR-0046 and its row in `docs/decisions-index.md`.

## Out of Scope

- Reference files, standards, and other templates. They load only on a trigger.
- Backlogs 0000055 and 0000056.

## Deferred

Nothing deferred.
