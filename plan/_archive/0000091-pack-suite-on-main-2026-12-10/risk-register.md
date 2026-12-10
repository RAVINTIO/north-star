---
title: "Risk Register - pack-suite-on-main"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - pack-suite-on-main

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000091-pack-suite-on-main
**Version:** 0.30.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | A red push run on `main` goes unseen, because no PR waits on it | medium | low | The red mark shows on the commit | open |
| R-002 | operational | `ci-wait.mjs` counts the push run as a run on the PR head | low | medium | The push run uses the squash commit, not the PR head SHA | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The workflow's `push` trigger covers `main` and `master` | The job never runs on a push | open |
