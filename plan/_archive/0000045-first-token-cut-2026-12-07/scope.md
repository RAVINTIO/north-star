---
title: "Scope - first-token-cut"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - first-token-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000045-first-token-cut
**Version:** 0.4.0

## In Scope

- Moving trigger-only sections of the plan, implement, validate-and-accept, and ship bodies into reference files.
- A Pack Index row per reference file, the `.claude/` copies, and the guard test.

## Out of Scope

- Changing what any rule says.
- The orchestrator, north-star, and subagent skills.
- Measuring the cut with a small run. Roadmap row 4 owns it.

## Deferred

- The response count cut. It blocks nothing. A later row can take it after row 4 measures this cut.
