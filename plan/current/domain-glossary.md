---
title: "Domain Glossary - ack-session-id"
summary: "Definitions of domain terms used within this feature."
status: "active"
version: "0.1.0"
---
# Domain Glossary - ack-session-id

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that introduces a new domain term)
**Feature:** 0000059-ack-session-id
**Version:** 0.12.0

## Terms

| Term | Definition | Aliases | Used In |
|------|-----------|---------|---------|
| Ack | The file `plan/.orchestrator-ack`, which silences the strict-mode banner when it holds the session id | orchestrator ack | ravintio-north-star |
| Session id | The id Claude Code gives a session, sent to hooks as `session_id` and to Bash as `CLAUDE_CODE_SESSION_ID` | none | ravintio-north-star |
| Strict-mode banner | The hook text that asks the agent to write the ack before it acts | presence banner | ravintio-north-star |
