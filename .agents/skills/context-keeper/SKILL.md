---
name: context-keeper
description: >
  Post-task learning system. Captures error patterns, solution patterns,
  and convention updates after each resolved task.
  Always asks user before updating any config.
---

# Context Keeper — Post-Task Learning

After completing ANY task, analyze what happened and capture learnings.

## What to Capture

### Error Patterns
- Error signature (generalized, not instance-specific)
- Root cause and solution
- Prevention strategy

### Solution Patterns  
- Pattern name and context
- Implementation approach
- Real examples from the task

### Convention Updates
- What the convention is
- Why it was adopted

## Where Updates Go

| Learning Type | Target |
|---|---|
| Error patterns | `.agents/skills/<relevant>/SKILL.md` troubleshooting section |
| Solution patterns | `.agents/skills/<relevant>/SKILL.md` patterns section |
| Convention updates | `AGENTS.md` or `GEMINI.md` |
| Workflow improvements | `.agents/workflows/<workflow>.md` |
| All learnings | `docs/forge-knowledge.md` (searchable log) |

## Rules

1. **NEVER update configs without user approval**
2. Keep updates concise — don't bloat files
3. Generalize patterns — extract the reusable insight
4. Deduplicate — check if pattern already exists
5. Log to docs/forge-knowledge.md always
