---
title: "Risk Register - first-token-cut"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - first-token-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000045-first-token-cut
**Version:** 0.4.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | An agent misses a moved rule when its trigger holds | low | medium | Each Pack Index row names the trigger | open |
| R-002 | technical | A test reads moved text from the body | medium | low | The full suite shows it, and the text stays | open |
| R-003 | technical | The move drops or doubles a rule | low | high | The guard test checks one home per rule id | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A light local run never meets the moved triggers | The run reads one more file | open |
