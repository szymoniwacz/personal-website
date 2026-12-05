# Agent Instructions

This is Szymon Iwacz's personal website product repository. The website is not
implemented yet; the selected stack and preparation status live in project context.
Current execution is local only: bootstrap and Agent Goal issue preparation, no
Project Execution issue, cloud executor or product implementation in this task.

This repository uses a private reusable AI workflow through the `.ai-template` submodule.

If `.ai/README.md` is not available, run `./scripts/setup-ai-workflow.sh` first. If the private workflow cannot be loaded, stop rather than inventing replacement workflow rules.

After setup, `.ai/` is the source of truth for workflow, policies, skills, review rules, Git rules, and automation instructions.

Read `.ai/README.md` first. For end-to-end goals follow `.ai/skills/execute-goal.md`.

Project-specific context is tracked in `.ai/` as an overlay and must not be overwritten by reusable workflow updates.
