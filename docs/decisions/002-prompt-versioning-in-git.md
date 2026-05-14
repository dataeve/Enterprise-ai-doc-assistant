# ADR 002 — Version prompts as files in Git

**Date:** 2026-05-14  
**Status:** Accepted

## Context

Prompts change frequently as we tune output quality. We need to track what changed, who changed it, why, and be able to roll back when a change degrades output.

## Decision

Store all prompts as **Markdown files in `prompts/`**, versioned in Git alongside code.

## Reasons

- Reviewable via pull requests — same process as code changes.
- Rollback is a standard `git revert`.
- Diff view shows exactly what changed in a prompt.
- Works natively with Cursor/Windsurf project rules.

## Alternatives considered

| Option | Reason not chosen |
|--------|------------------|
| Database (prompt management tool) | Extra infrastructure; harder to diff |
| Hardcoded in Python | Not reviewable without reading source; no rollback without code deploy |
| LangSmith / PromptLayer | Useful for evaluation but adds external dependency |

## Consequences

- Prompt filenames should be descriptive (e.g. `task_dita_concept.md`, not `prompt1.md`).
- Breaking changes to prompt interface (placeholder renames) get a note in CHANGELOG.
- Each prompt file should include a header comment: purpose, placeholders, example output.
