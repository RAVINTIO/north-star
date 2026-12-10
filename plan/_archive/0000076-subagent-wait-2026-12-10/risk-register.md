---
title: "Risk Register - subagent-wait"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - subagent-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000076-subagent-wait
**Version:** 0.26.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | A stopped subagent leaves no notification, so the loop stops early | low | medium | The human restarts the loop with one message | open |
| R-002 | technical | Claude Code changes the launch text, so the hook finds no launch | medium | low | The hook then blocks as in 0000071, and a test pins the text | open |
| R-003 | technical | A long transcript slows the hook | low | low | One pass over the lines, with a timed test | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A finished subagent always adds a `<task-notification>` that names its tool-use id | The hook lets stops through for the rest of the session | open |
