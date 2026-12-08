---
title: "Risk Register - bash-output"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - bash-output

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000064-bash-output
**Version:** 0.18.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | A detached HEAD confuses a later step | low | low | Step 5 item 6 checks out the next branch at once | open |
| R-002 | technical | gh still pulls `main` from a detached HEAD | low | medium | This run's own merge shows the output | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | gh pulls `main` only when the PR branch is the current branch | The merge output stays long | open |
