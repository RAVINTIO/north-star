---
title: "Domain Glossary - prose-at-write"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - prose-at-write

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000060-prose-at-write
**Version:** 0.13.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Prose breach | A sentence or phrase that breaks a rule in `prose-rules.mjs` | breach | ravintio-north-star |
| Prose baseline | The per-file rule counts in `plan/state/prose-baseline.json`. A missing file counts as 0 | baseline | ravintio-north-star |
| Write-time check | A check that runs when the agent writes text, before any commit | none | ravintio-north-star |
