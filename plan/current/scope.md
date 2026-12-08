---
title: "Scope - remeasure-docs-unit"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - remeasure-docs-unit

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000062-remeasure-docs-unit
**Version:** 0.16.0

## In Scope

- Check 10 in `consistency-check.mjs` accepts a living docs unit that writes `none`.
- The plan skill rule `shp-plan-living-docs-unit` names the `none` form.
- The re-measure rules in `ravintio-north-star/docs/token-meter.md` give the default unit row.
- ADR-0053 and its index row.

## Out of Scope

- Removing check 10.
- A change to `docs-check.mjs`.

## Deferred

Nothing deferred.
