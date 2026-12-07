# Szymon Iwacz — Personal Website

A professional personal website helping recruiters, hiring managers and technical
leaders find Szymon's experience, attributable engineering work, CV and contact
routes, with deeper material for engineers and approved personal interests.
Ruby/backend specialization sits alongside architecture and AI-assisted engineering.
These are working design choices, not verified claims of hiring effectiveness.

## Status

[UI-01 / UI-02 header refinement](docs/header-settings.md) adds compact combined
language/theme settings and Experience, Projects, Profile and More navigation,
with native no-JS discovery and actual rendered review captures. Existing CV
artifacts and contact destinations remain; site-wide CV removal is unresolved.

[R03 homepage implementation](docs/homepage-design.md) applies the merged R01
readability-first design, reviewed R02 assets and chart/delivery corrections;
[rendered EN/PL desktop/mobile evidence](docs/design/r03/README.md) retains the
separate R05 owner acceptance gate.

[Recruiter-first redesign](docs/recruiter-redesign.md) refines the EN/PL visual
hierarchy, makes selected work the main showcase and moves secondary tools to
the footer. Approved factual records, evidence limitations and preview/release
gates remain in place. Recruiting effectiveness is not empirically established.

G14 integrates the cleared factual portfolio and removes fictional career and
component routes from the public build. Experience, projects, writing, About,
CV/contact and a deterministic factual navigator are available in EN/PL;
educational Playground examples remain explicitly synthetic. See the
[factual integration report](docs/factual-integration.md) for current evidence
and remaining stage 14 gates. Earlier goal summaries below are historical.
This remains a local noindex preview: no deployment or stage 14 acceptance.

[V01 rendered UX and visual audit](docs/factual-preview-audit.md) records actual
EN/PL desktop/mobile observations in both themes, presentation fixes and bounded
desk task inspection. Participant and manual accessibility acceptance remain open.

[V02 content and localization audit](docs/content-localization-audit.md) reviews the
complete factual corpus, source attribution and EN/PL HTML/PDF parity. It refines
cleared wording and consolidates repeated cautions while preserving evidence limits.

[V03 accessibility validation](docs/accessibility-validation.md) records reproduced
enlarged-text overflow, regression coverage and reproducible human checks. Actual
screen-reader/PDF listening, browser-UI zoom/native contrast and physical devices
remain pending; no WCAG or PDF/UA certification is claimed.

[V04 technical verification](docs/technical-verification.md) records output-gate
repairs, working Playground reload recovery, offline determinism, dependency and
runtime privacy checks, and bounded payload/lab results. Production security,
field CWV, human accessibility and release acceptance remain separate gates.

[V06 stage 14 acceptance record](docs/stage14-acceptance.md) reconciles every
REQ/VAL/RV/HYP with actual evidence and limits, names remaining gate owners and
decisions, and prepares the D-022 stage 15 discussion. Human acceptance remains
pending; evaluator sessions and native accessibility checks are not run, field
CWV is unknown, and release requires separate explicit owner authority.


G11 adds the [factual homepage and About section](docs/personal-identity.md):
individually authorized EN/PL ID-01–06, explicit factual featured-work order,
owner-reported biography/principles/education and three reverified Rails Girls
coach listings. The layout is text-only. Labeled fixture demonstrations remain
separate; CV/contact, articles and final integration retain G12–G14 gates.

G10 adds the [factual project portfolio](docs/project-portfolio.md): individually
cleared EN/PL PROJ-01–06 and OSS-01–02, bounded public evidence and eight reviewed
identity-pinned GitHub snapshots. Unknown project periods and PR merge dates have
explicit meanings; factual maturity participates in filters and local search.
Durly's snapshot is withheld because About conflicts with read-only scope.
Synthetic examples remain labeled until G14; human review/merge and release gates remain.

G09 adds [factual professional-content support](docs/professional-content.md),
month-level chronology, explicit public clearance/provenance checks and canonical
case routes. D-036 adds the individually authorized EN/PL EXP-01–12 chronology
and CASE-05 Spree contribution case after bounded review and source refresh.
Chronology remains owner-reported; other cases, CV and contact retain truthful
unavailable states. Labeled synthetic fixtures remain until G14 integration.
The [roadmap](.ai/project/roadmap.md#g09g14-factual-content-follow-up-sequence)
records the additional G09–G14 sequence; later goals require separate starts.

G08 integrates the synthetic capabilities and records [stage 14 readiness and
release gates](docs/integration-readiness.md), including requirement/RV evidence,
Polish search type labels, initial saved-theme rendering, browser compatibility
and prelaunch lab measurements. Real content, manual accessibility and empirical
acceptance remain incomplete; no launch is authorized.

G07 adds an EN/PL deterministic local evidence navigator with source-backed
synthetic FAQ excerpts, explicit unknown/ambiguity states and static links.
[Navigator editing and evidence](docs/evidence-navigator.md) records corpus
review, behavior, validation and remaining gates.

G06 adds six bounded EN/PL educational playground examples with complete static
text and optional local controls loaded on request. [Playground editing and evidence](docs/playground.md)
records behavior, tests, asset measurements and remaining gates.

G05 adds local EN/PL search, portfolio filters and offline reviewed snapshot
preparation. [Search/snapshot editing and evidence](docs/search-snapshots.md) records
privacy, empty allowlist, cached/stale/unavailable states and remaining gates.

Stages 6–12 and bootstrap PR #17 are merged. G01 now supplies a synthetic
Astro/strict-TypeScript foundation for local validation and review. It contains
fictional EN/PL fixtures and a 404 shell, without approved career content or a
production release. G04 adds synthetic writing, explicit language states and fixture
metadata/RSS/sitemap; [writing/locales evidence](docs/writing-locales.md) records
editing and release gates. G03 adds static synthetic content templates, source/contribution/release checks and
explicit CV/contact/bio unavailable states; [content-core evidence](docs/content-core.md)
records editing and remaining publication gates. G02 adds selected editorial layouts, tokens, theme/menu
controls and token/axe/browser checks; [design-system evidence](docs/design-system.md)
records manual accessibility limits and asset budgets. See [foundation commands and evidence](docs/foundation.md)
and the [goal index](docs/planning/stage13-bootstrap.md).

Selected architecture: portable static HTML/CSS, native enhancements when needed,
no core server, database, visitor account or mandatory remote API. Node 22.23.5,
npm 10.9.9 and exact packages are pinned; local macOS 12/browser support limits
are recorded in the foundation evidence.

## Getting started

For authorized contributors, load the private workflow with
`./scripts/setup-ai-workflow.sh` only if `.ai/README.md` is absent, then run
`./scripts/ai-workflow-doctor.sh`. Stop if private access is unavailable.
The local [workflow entry](.ai/README.md) and [contributor walkthrough](.ai/docs/template-flow.md)
are materialized from the private submodule; they are not public repository files.
[Public setup guidance](docs/setup.md) describes the adapter setup.

Select Node from `.nvmrc` with npm 10.9.9, then:

```bash
npm ci --ignore-scripts
npm run dev
npm run validate
npm run preview
```

Dev/preview serve loopback port 4321; preview requires a build. `validate` runs
strict typecheck, lint, unit, content, build and static output/link checks.
On a supported OS, install browsers with `npx playwright install --with-deps`
and run `npm run test:e2e` after building. See [full setup, editing and recovery](docs/foundation.md).
Normal build/tests work offline after dependencies are installed.

Existing repository checks run locally without private workflow access:

```bash
bash -n scripts/*.sh tests/test-adapter.sh
bash tests/test-adapter.sh
bash scripts/check-workflow-leak.sh
```

[Existing CI](.github/workflows/ci.yml) runs adapter checks on PRs and pushes.
The adapter job remains intact; a separate Ubuntu 24.04 product job runs locked
installation, strict checks, tests, build/output checks, browser journeys and axe.
These checks do not establish full accessibility; the leak check is not a secret scan.

## Project context

- [Vision](.ai/project/vision.md), [Product Context](.ai/project/product-context.md),
  [Scope](.ai/project/scope.md), [Roadmap](.ai/project/roadmap.md) and
  [Decisions](.ai/project/decisions.md) record approved direction and boundaries.
- [Requirements](.ai/docs/project-requirements.md) owns REQ-001–024, VAL checks,
  decision statuses and readiness. [Project stack profile](.ai/stack-profiles/personal-website.md)
  records stack constraints and working commands.
- [Blueprint](docs/planning/preimplementation-blueprint.md),
  [validation addendum](docs/planning/research-validation-addendum.md),
  [ADR-001](.ai/architecture/adr-001-static-website.md) and
  [research index](docs/research/p3-research-index.md) retain source limitations.
- [Glossary](.ai/project/glossary.md) distinguishes roadmap stages, research
  phases, release priorities, evidence and publication approval.

All agent execution is local. No Project Execution issue, cloud executor setup,
authorization comment or automated delegation is requested. Existing PR CI remains
validation only. Work on reviewed branches with signed commits; human review and
merge are required. G01 was explicitly started locally after bootstrap merge.
G02 was explicitly started after G01 #19 merged; G03 after G02 #20 merged; G04
after G03 #21 merged. G05 was explicitly started after G04 #22 merged; G06 was
explicitly started after G05 #23 merged. G07 was explicitly started after G06
#24 merged; G08 was explicitly started after G07 #25 merged. No deployment or production release is included.

## Public CV and contact

Cleared EN/PL CV and contact pages now use one public source projection for
HTML and downloadable PDFs. [Publication, regeneration, font/tool licenses and
validation](docs/public-cv-contact.md) describe `npm run cv:generate`, offline
stale-artifact checks and remaining accessibility/release gates. The private
input and recruitment CV are excluded.

## Writing and translations

Three individually cleared original article pairs now support English/Polish
writing, local search and feeds. [Editorial provenance, source review, dates and
editing/recovery](docs/editorial-content.md) explain the publication boundary.
Website launch dates remain unset; synthetic writing stays in regression tests.

## Limitations and publication

P3 remains empirically partial; all eight hypotheses remain untested. No participant
collection or outreach is authorized. Every factual claim, CV, image and third-party
asset needs accuracy, attribution, confidentiality, approved wording and rights
review before public distribution, including public Git. Use synthetic fixtures
until content is cleared; draft status is not a confidentiality control.

Domain operation/DNS, hosting/provider, actual costs and deployment are deferred
until after building and before launch (D-022). No production configuration,
tracking, service account, purchase or deployment is included.

## Ownership and license

Szymon Iwacz owns and maintains this project. The existing [MIT License](LICENSE),
Copyright 2026 Szymon Iwacz, is retained for repository material already covered by
it. It does not grant rights to unpublished career sources, third-party work,
photographs, logos or private workflow content. Use repository issues for project
questions; personal contact values are not introduced by bootstrap.
