---
title: "Domain Glossary - p1-manifest-phase"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - p1-manifest-phase

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000068-p1-manifest-phase
**Version:** 0.15.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Check 10 | The `build-log-check.mjs` check that a phase Start is not later than the first commit of its artifacts | start-time check | ravintio-north-star |
| Component manifest | `src/{component-id}/component.yml`, which P1 writes | manifest | ravintio-north-star |
