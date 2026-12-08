---
title: "Risk Register - remeasure-docs-unit"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - remeasure-docs-unit

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000062-remeasure-docs-unit
**Version:** 0.16.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A planner writes `none` to dodge a real doc update | low | medium | `docs-check.mjs ship` at P2 and P4 still fails a run that leaves a needed doc unchanged | open |
| R-002 | technical | The skill line passes the body size cap | medium | low | Cut an equal number of characters from the same rule | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | `docs-check.mjs ship` still catches a doc that a run must change | A run could skip a needed doc with `none` | open |
