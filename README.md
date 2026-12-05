# Szymon Iwacz — Personal Website

A professional personal website helping recruiters, hiring managers and technical
leaders find Szymon's experience, attributable engineering work, CV and contact
routes, with deeper material for engineers and approved personal interests.
Ruby/backend specialization sits alongside architecture and AI-assisted engineering.
These are working design choices, not verified claims of hiring effectiveness.

## Status

Stages 6–12 have a reviewed planning baseline, merged in [PR #8](https://github.com/szymoniwacz/personal-website/pull/8).
Stage 13 is authorized for local preparation: this change completes readiness-safe
bootstrap and records G01–G08 as Agent Goal backlog issues. No website scaffold,
application dependencies, rendered prototype or product behavior exists yet.
Implementation is not started. See the [bootstrap and goal index](docs/planning/stage13-bootstrap.md).

Selected architecture: Astro static output, strict TypeScript, semantic HTML,
custom CSS and small native enhancements; English root and Polish secondary core.
Versions and compatibility will be established by G01. No core server, database,
visitor account, mandatory remote API or runtime LLM is required.

## Getting started

For authorized contributors, load the private workflow with
`./scripts/setup-ai-workflow.sh` only if `.ai/README.md` is absent, then run
`./scripts/ai-workflow-doctor.sh`. Stop if private access is unavailable.
The local [workflow entry](.ai/README.md) and [contributor walkthrough](.ai/docs/template-flow.md)
are materialized from the private submodule; they are not public repository files.
[Public setup guidance](docs/setup.md) describes the adapter setup.

Website setup, development, build, unit/e2e, lint and typecheck commands do not
exist yet. They are explicitly deferred to the first scaffold-producing goal G01,
which must record actual working commands and locked versions before handoff.
Do not install packages or create placeholder scripts during this bootstrap.

Existing repository checks run locally without private workflow access:

```bash
bash -n scripts/*.sh tests/test-adapter.sh
bash tests/test-adapter.sh
bash scripts/check-workflow-leak.sh
```

[Existing CI](.github/workflows/ci.yml) runs adapter checks on PRs and pushes.
These checks validate workflow integration, not a website or its accessibility;
the leak check is not a full secret scan.

## Project context

- [Vision](.ai/project/vision.md), [Product Context](.ai/project/product-context.md),
  [Scope](.ai/project/scope.md), [Roadmap](.ai/project/roadmap.md) and
  [Decisions](.ai/project/decisions.md) record approved direction and boundaries.
- [Requirements](.ai/docs/project-requirements.md) owns REQ-001–024, VAL checks,
  decision statuses and readiness. [Project stack profile](.ai/stack-profiles/personal-website.md)
  records stack constraints and command deferral.
- [Blueprint](docs/planning/preimplementation-blueprint.md),
  [validation addendum](docs/planning/research-validation-addendum.md),
  [ADR-001](.ai/architecture/adr-001-static-website.md) and
  [research index](docs/research/p3-research-index.md) retain source limitations.
- [Glossary](.ai/project/glossary.md) distinguishes roadmap stages, research
  phases, release priorities, evidence and publication approval.

All agent execution is local. No Project Execution issue, cloud executor setup,
authorization comment or automated delegation is requested. Existing PR CI remains
validation only. Work on reviewed branches with signed commits; human review and
merge are required. The bootstrap PR must be reviewed/merged before a separate
local instruction starts G01. Implementation and deployment do not start here.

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
