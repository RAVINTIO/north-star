---
title: "Risk Register - consumer-pack-tests"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - consumer-pack-tests

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000090-consumer-pack-tests
**Version:** 0.29.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A later test reads a source-repo file without the skip | medium | medium | The consumer suite test fails on it in this repo's CI | open |
| R-003 | technical | An archive with no commit of its own path makes checks 10 and 13 skip | medium | low | A merged log already skips both checks | open |
| R-002 | operational | The consumer suite test doubles the suite time | high | low | CI took 21 seconds in 0000078, so the total stays under a minute | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Only the source repo has `id: "ravintio-north-star"` in `product.yml` | A consumer with that id runs the source-repo tests | open |
