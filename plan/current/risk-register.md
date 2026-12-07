---
title: "Risk Register - ack-session-id"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - ack-session-id

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000059-ack-session-id
**Version:** 0.12.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | Another host lacks `CLAUDE_CODE_SESSION_ID` | medium | low | The script falls back to the run time | open |
| R-002 | security | A crafted variable writes text other than an id into a tracked file | low | low | The script accepts letters, digits, and hyphens only, up to 80 characters | open |
| R-003 | technical | The test environment leaks the agent's own variable into the old time test | high | low | Each test sets the variable it needs | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The variable equals the hook's `session_id` | The banner still fires once | open |
