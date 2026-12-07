---
title: "Domain Glossary - remeasure-run-3"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - remeasure-run-3

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000054-remeasure-run-3
**Version:** 0.9.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Baseline | The meter table of one small run, kept in `plan/token-baseline.md` | token baseline | plan |
| Re-measure | A later small run, metered and compared with the baseline | re-measure run | plan |
| Small run | A pipeline run whose only product change is one line of text | baseline run | plan |
| Total input | Uncached plus cache-read plus cache-write tokens | input tokens of a run | ravintio-north-star |
