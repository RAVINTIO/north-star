---
title: "Risk Register - loop-continue"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - loop-continue

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000071-loop-continue
**Version:** 0.22.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | The hook blocks a stop forever | low | high | It lets every stop with `stop_hook_active` through | open |
| R-002 | operational | The hook blocks a stop the human wanted | low | low | A pause file, a park file, or the second stop passes | open |
| R-003 | technical | The Step 3 line pushes the bodies over the cap | medium | low | Cut the same length elsewhere in the north-star body | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Claude Code sets `stop_hook_active` on the stop after a block | The agent needs a `Question:` line to stop | open |
