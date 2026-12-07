---
title: "Scope - token-meter"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - token-meter

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000043-token-meter
**Version:** 0.2.0

## In Scope

- `ravintio-north-star/scripts/token-meter.mjs`, which reports input tokens per build-log phase.
- `ravintio-north-star/tests/token-meter.test.mjs` with fixture transcripts.
- `ravintio-north-star/docs/token-meter.md`, and the script name in the component manifest.

## Out of Scope

- Comparing a run with the baseline. Roadmap rows 2 and 3 own it.
- Output tokens and cost in currency.
- Any change to the skills or standards that would cut tokens.

## Deferred

Nothing deferred.
