---
title: "Risk Register - post-merge-traps"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - post-merge-traps

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000061-post-merge-traps
**Version:** 0.14.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A pinned test outside the scan breaks on the new message | low | low | The full suite runs in P2 | open |
| R-002 | security | A message change loosens the guard | low | high | The match logic and its tests stay unchanged | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The PR create call returns `head.sha` | Step 5 names a field the agent cannot read | open |
