---
title: "Risk Register - body-trim"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - body-trim

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000057-body-trim
**Version:** 0.10.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A cut drops a rule along with its reason | medium | medium | AC-2 diffs the rule ids, and the suite runs | open |
| R-002 | technical | A test pins cut text | high | low | The trial run found four, and U1 edits them | open |
| R-003 | operational | The local copies drift from the pack | low | medium | The trim script writes both, and P3 diffs them | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A step that a script or hook does needs no prose | The agent skips a step the script leaves out | open |
