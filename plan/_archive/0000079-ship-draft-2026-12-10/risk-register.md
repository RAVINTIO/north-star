---
title: "Risk Register - ship-draft"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - ship-draft

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000079-ship-draft
**Version:** 0.31.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A draft keeps a stale fact from the like run | medium | low | A `Review:` line for each line that names another id | open |
| R-002 | security | A credential in a record reaches the PR body | low | high | The PR mode scans and refuses, and never prints the value | open |
| R-003 | technical | The skill text grows past the body cap | medium | medium | The script replaces hand steps, and the cap test runs | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A like run's changelog sits at `plan/changelog/{old-id}-*.md` | The draft mode writes no changelog and says so | open |
