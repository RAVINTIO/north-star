---
title: "Risk Register - subagent-live-check"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - subagent-live-check

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000085-subagent-live-check
**Version:** 0.37.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The hook blocks the wait and costs one response | low | low | The run fixes the hook in this row | open |
| R-002 | security | Transcript text reaches the repo in the fixture | low | medium | The fixture keeps line shapes and drops text | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The host writes the launch result and the notification to the transcript | The hook blocks | open |
