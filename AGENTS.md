# Agent Instructions

This is Szymon Iwacz's personal website product repository. The synthetic G01
foundation uses Astro static output and strict TypeScript;
commands and platform limits are in README.md and docs/foundation.md. Agent Goal
execution is local only, with ordinary validation CI. No Project Execution issue,
cloud executor or deployment is configured.

This repository uses a private reusable AI workflow through the `.ai-template` submodule.

If `.ai/README.md` is not available, run `./scripts/setup-ai-workflow.sh` first. If the private workflow cannot be loaded, stop rather than inventing replacement workflow rules.

After setup, `.ai/` is the source of truth for workflow, policies, skills, review rules, Git rules, and automation instructions.

Read `.ai/README.md` first. For end-to-end goals follow `.ai/skills/execute-goal.md`.

Project-specific context is tracked in `.ai/` as an overlay and must not be overwritten by reusable workflow updates.
