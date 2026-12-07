---
title: "Risk Register - prose-at-write"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - prose-at-write

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000060-prose-at-write
**Version:** 0.13.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The line check refuses a line that the commit hook would pass | low | low | Both use `checkText` from `prose-rules.mjs` | open |
| R-002 | security | The hook reads a path outside the project | low | medium | The hook reads only a path inside `cwd` and in the prose scope | open |
| R-003 | operational | The hook fails and blocks a write | low | medium | It runs as advisory and exits 0 on any error | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | PostToolUse input holds `tool_input.file_path` | The hook prints nothing | open |
