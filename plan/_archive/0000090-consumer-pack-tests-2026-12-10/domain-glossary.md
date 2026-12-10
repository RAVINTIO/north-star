---
title: "Domain Glossary - consumer-pack-tests"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - consumer-pack-tests

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000090-consumer-pack-tests
**Version:** 0.29.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Source repo | The repo that develops the pack, marked by `id: "ravintio-north-star"` in `product.yml` | pack repo | ravintio-north-star |
| Consumer repo | A repo that imports the pack and runs setup | none | ravintio-north-star |
| Source-repo test | A pack test that reads a file outside the pack folder, such as `docs/` or `product.yml` | none | ravintio-north-star |
