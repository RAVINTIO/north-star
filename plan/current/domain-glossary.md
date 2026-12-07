---
title: "Domain Glossary - post-merge-traps"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - post-merge-traps

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000061-post-merge-traps
**Version:** 0.14.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| PR head SHA | The last commit on the PR branch, which CI checks and `post-squash.mjs` expects | head commit | ravintio-north-star |
| Squash commit | The single commit that the squash merge adds to `main` | merge commit | ravintio-north-star |
