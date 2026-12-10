---
title: "Risk Register - light-context"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - light-context

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000088-light-context
**Version:** 0.40.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The light-run section drifts from the phase skills when a later run changes them | medium | medium | `light-run.test.mjs` pins the commands the section names | open |
| R-002 | operational | A light run misses a rule that only a phase body holds | low | medium | Checks and hooks still run, and a failure loads the phase skill | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A light run on the happy path needs no phase body rule beyond the section | The run misses a step, and a check or hook catches it | open |
