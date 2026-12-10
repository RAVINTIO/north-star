---
title: "Risk Register - p0-draft-facts"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - p0-draft-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000080-p0-draft-facts
**Version:** 0.32.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A fact swap hits a line that names an old run on purpose | low | low | The script swaps only named lines | open |
| R-002 | technical | Two archives share a start time | low | low | The folder name breaks the tie | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Every archived build log holds a `Pipeline start` line | That archive sorts by name | open |
