---
title: "Domain Glossary - token-meter"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - token-meter

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000043-token-meter
**Version:** 0.2.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Transcript | A Claude Code session file in JSONL, one entry per line | session file | ravintio-north-star |
| Response | One API reply, identified by its `message.id` | message | ravintio-north-star |
| Uncached tokens | The `input_tokens` field of a response's usage | input tokens | ravintio-north-star |
| Cache-read tokens | The `cache_read_input_tokens` field | cache hits | ravintio-north-star |
| Cache-write tokens | The `cache_creation_input_tokens` field | cache creation | ravintio-north-star |
| Total input | Uncached plus cache-read plus cache-write tokens | input tokens of a run | ravintio-north-star |
| Run window | The time from the build-log Pipeline start to the latest phase End | none | ravintio-north-star |
