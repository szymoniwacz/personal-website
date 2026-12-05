# Personal Website — TypeScript/Astro profile

Active project-owned profile under D-026. Complements the local reusable TypeScript
web guidance without publishing private instructions or its placeholder commands.

## Stack and boundaries

Astro static output, strict TypeScript, semantic HTML, custom CSS tokens and small
native DOM enhancements (ADR-001). English root/Polish core routes. Markdown and
structured JSON/YAML public-approved content; synthetic fixtures until cleared.
No database, visitor auth, server adapter, mandatory remote API, runtime LLM or
arbitrary execution for core. Node 22.23.5/npm 10.9.9, Astro 7.4.14 and exact
checks/tooling are pinned with an npm lockfile. [Foundation evidence](../../docs/foundation.md)
records official selection sources, local macOS 12.7.6 compatibility observations,
unsupported local Playwright browsers and Ubuntu 24.04 CI baseline.

## Commands and validation

Greenfield command deferral is resolved by G01. Select `.nvmrc`, then
`npm ci --ignore-scripts`; `npm run dev` for local development; `npm run build`
for static output and content/link checks; `npm run preview` for loopback static
preview. `npm run typecheck`, `npm run lint` and `npm test` run strict and pure
content checks. `npm run validate` combines them. On a supported browser host,
`npx playwright install --with-deps` then `npm run test:e2e` runs fixture journeys.

Normal build/tests are offline after installation; Astro telemetry is disabled.
Existing adapter CI remains; ordinary product CI adds locked install, strict
checks, unit, build/content/link and Chromium/Firefox/WebKit smoke journeys with
no permission expansion, secret use, deployment or cloud executor. G02–G08 extend
checks for product features; [G08 integration](../../docs/integration-readiness.md)
records lab profiles and remaining manual accessibility/empirical gates. See foundation evidence for editing/recovery and limits.

## Ownership and release

Owner-reviewed signed PRs, append-only published history, existing adapter CI
unchanged during bootstrap. Local agent execution only; no cloud executor setup,
Project Execution issue, command comment, deployment job or production provider.
D-022 operations/cost/deployment and item-level publication/collection gates remain.
