# Personal Website — TypeScript/Astro profile

Active project-owned profile under D-026. Complements the local reusable TypeScript
web guidance without publishing private instructions or its placeholder commands.

## Stack and boundaries

Astro static output, strict TypeScript, semantic HTML, custom CSS tokens and small
native DOM enhancements (ADR-001). English root/Polish core routes. Markdown and
structured JSON/YAML public-approved content; synthetic fixtures until cleared.
No database, visitor auth, server adapter, mandatory remote API, runtime LLM or
arbitrary execution for core. Node LTS/Astro/package versions are unselected:
G01 verifies supported versions against current official guidance and the local
macOS environment, pins them and records limitations. A supplied isolated npm
DNS failure is neither a project test result nor incompatibility.

## Commands and validation

Greenfield exception: setup/install, dev, build, unit/e2e, lint and typecheck
commands are explicitly deferred to G01, the first scaffold-producing goal.
No package manifest, lockfile, app directory or placeholder command is created
by bootstrap. G01 must establish, run and document real commands, locked dependency
installation, static build, strict checks and meaningful tests before handoff or
subsequent goals. Normal builds/tests are offline after installation and require
no live GitHub/LLM API. Existing adapter checks remain as recorded in root README.

Product verification intent: pure logic/content/locale tests; content/route/link
and publication-output checks; cross-browser e2e; automated accessibility checks
plus manual states/keyboard/screen reader/zoom/contrast/reduced motion; reproducible
lab budgets. G02–G08 add feature-specific checks and report unresolved gates;
no product checks have run yet. Node/package/browser versions, exact commands and
product CI details must come from the implemented G01 scaffold, not this profile.

## Ownership and release

Owner-reviewed signed PRs, append-only published history, existing adapter CI
unchanged during bootstrap. Local agent execution only; no cloud executor setup,
Project Execution issue, command comment, deployment job or production provider.
D-022 operations/cost/deployment and item-level publication/collection gates remain.
