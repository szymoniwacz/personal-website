# G03 content core and publication gates

Goal [#11](https://github.com/szymoniwacz/personal-website/issues/11) implements
fixture templates, not an approved portfolio. Bootstrap #17 and G02 #20 are merged
into examined main `f6c3971`; G02 PR CI and main push CI passed. The owner explicitly
started this local goal on 2026-12-05. No merge or deployment is included.

## Routes and evidence

English uses `/`, Polish `/pl/`. Both have `/experience/`, `/projects/`, `/about/`,
`/contact/`, `/cv/` and `/evidence/`. Each localized release item gets a kind/slug
detail route; case templates now use canonical `/experience/example-decision/` (G09). The CV example is
`/cv/example/`; `/cv/` states that the owner's PDF and equivalent HTML are
unavailable, with no current CV version and an explicit REQ-007 release blocker.
`fixture-v1` and its review date identify the fictional example, never a real CV.

The home overview links to roles, selected fictional work, CV status and contact.
Experience/project -> case -> contribution -> source paths work in static HTML.
Every detail shows fictional period, role, maturity, technology scope, context,
decision/trade-offs, outcome, limitations, individual/team/AI contribution,
source relationships and related examples. A synthetic fork names its synthetic
upstream separately; a fork is not upstream authorship. Fictional commercial scope
is separate from educational examples. No held Staff/Architect title is asserted.
About has no approved biography, interests or image. Contact has no approved
email/LinkedIn/GitHub values, form or scheduling. All examples explicitly state
that they are not Szymon's history. Existing G01/G02 component fixtures remain.

## Editing and approval

1. Keep raw CVs, private sources, recruitment feedback, confidential employer
   records, personal contact values and unapproved assets outside this repository.
   Draft flags and `noindex` do not make a public Git commit private.
2. Edit original synthetic examples in `src/content/core.json`. `src/lib/core.ts`
   is the strict schema; `core-registry.ts` is the release boundary. Unknown fields,
   real maturity, missing rights, unapproved published entries, invalid dates,
   reversed chronology, missing localized sources/translations, unresolved or
   draft related items, and forks without a linked upstream source fail the build.
   Sources are released only when referenced by a released item. All text is
   escaped by Astro; no raw HTML or remote URLs are accepted by the output gate.
3. Keep EN/PL release pairs and stable IDs; relationships use item IDs and source
   IDs, not copied arbitrary URLs. Update dates truthfully. Drafts must still be
   safe for public Git and rights-cleared. Do not copy real claims into a synthetic
   record: automated checks cannot establish whether a sentence is true or private.
4. Factual publication requires a separate item-level review: exact PE/SRC link,
   accuracy/dates, individual/team/AI authorship, fork/upstream, scope/maturity,
   outcomes and metric basis, confidentiality, exact wording and asset rights.
   Preserve unknowns. Category approval under D-017 is not item clearance.
   Record owner approval and review date/version outside private source originals.
5. The current schema intentionally enables **synthetic content only**. Before
   introducing cleared factual items, extend it in a reviewed change with explicit
   claim/source/publication approval records and safe allowlisted public links,
   preserving rejection tests. A boolean alone must not enable real claims.
   Individually approve each email, LinkedIn and GitHub destination before adding
   any active link; there are currently no contact values in product data.
6. A real CV requires owner-reviewed current PDF plus accessible HTML equivalent,
   shared version/date, factual parity and separate downloadable-asset validation.
   Do not relabel the synthetic HTML example as the owner's CV. There is no PDF
   pipeline or approved PDF here. An approved photo requires rights review and
   EXIF/GPS/location removal plus inspection of the sanitized output before Git;
   assets remain rejected by the current output allowlist. No photo is included.
7. Select Node 22.23.5/npm 10.9.9, run `npm run validate`, preview with
   `npm run preview`, and run `npm run test:e2e` on a supported browser host.
   Follow [foundation setup and recovery](foundation.md). Inspect generated `dist/`
   for routes, links, draft exclusion and assets before a signed reviewed PR.
   Git history backs up public-safe source; recover with a signed forward
   correction/revert PR, never rewrite published history or restore private data.

## Remaining item-level evidence

[Professional evidence register](research/professional-evidence-register.md) remains
the source of truth. No PE-linked career claim is copied into product fixtures.
PE-027 / SRC-107 supplies bounded indexed DiffRat distribution/version support;
it establishes no adoption, sole authorship, predictor validity or rerun tests.
PE-034 / SRC-104–106 supports named Rails Girls organizer listings only, without
measured teaching outcomes or photo/logo rights. WebMuses remains owner-reported.
Credential, authorship, commercial outcome and rights unknowns remain open. No
credential, testimonial, personal story or achievement gains publication clearance.

## Requirement and desk-scenario coverage

| Requirement | Implemented capability | Unresolved acceptance |
|---|---|---|
| REQ-001/002/003/004 | Static overview, roles, project/case templates, source relationships, chronology and attribution | Real approved content, factual employment/evidence, actual source PR links |
| REQ-006/009 | About/contact unavailable states and reachable routes | Individually cleared bio/photos/direct destinations |
| REQ-007 | Explicit CV status and accessible synthetic HTML example | Current owner-reviewed PDF + equivalent HTML; release blocked |
| REQ-018/022 | Strict fixture schema, release filtering, escaped rendering, output allowlist | Item review before factual support; flags cannot prove truth/rights/privacy |
| REQ-019/024 | Semantic no-JS templates, keyboard links, editing/recovery instructions | Manual accessibility and real content review |

Browser checks exercise desk-derived RV-01 overview/CV/contact; RV-02 scope/case;
RV-03 database trade-offs; RV-05 bounded retry discussion; RV-06 fork/upstream;
RV-07 human accountability for AI drafting; RV-08 fictional commercial versus
educational scope; and RV-10 explicit absence of measured outcomes. RV-04 has
only a static schema-sequencing explanation here; prepared interactive database
examples remain G06. Locale correspondence also exercises bounded RV-09.
These are synthetic navigation checks, not participant task success or validation
of actual technical claims. VAL-007 evaluator collection remains unperformed;
VAL-008 publication review remains open for all real items. VAL-010 axe/reflow
cannot prove WCAG conformance; actual screen reader, browser-UI 200% zoom and
physical device checks remain human checks. G04–G08, HYP tests, DG gates and D-022
operations/launch decisions remain separate.

## Validation evidence

Results are recorded after running the checks; the PR is the final CI handoff.

Local Node 22.23.5/npm 10.9.9: strict Astro/TypeScript checks (zero diagnostics),
ESLint, all 76 unit cases, content validation, 27-route static build and output
checks pass. Adapter contract, shell syntax and workflow-leak checks pass.
Publication negatives cover dates/chronology, missing sources, individual/team/AI
fields, fork/upstream, draft relationships, rights/approval, private-field rejection,
missing translation and duplicate records. The emitted output excludes both draft
sentinels and disallows unexpected assets, remote URLs and scripts.

Observed local Chrome 150.0.7871.125 on macOS 12.7.6: 24 existing G01/G02 journeys
and six G03 journeys pass across the complete run and focused rerun. G03 checks
include the no-JS desk-derived path, draft 404, all 22 new routes with language
alternates, light/dark axe and 320px reflow. The original single scan exceeded its
30-second test timeout; it was split into four locale/theme groups with a bounded
90-second limit, each passing in about 18 seconds locally. Desktop project and
mobile Polish dark CV screenshots were visually inspected. These are operator
checks, not screen-reader or participant evidence. The pinned Playwright bundled
browsers remain unsupported on this local OS; Linux CI supplies cross-engine
validation. No local Firefox/WebKit success is claimed.

Gzip budget check: CSS 1,962 B, JS 508 B, home HTML plus all emitted assets
4,345 B; under existing provisional
40/50/500 KiB limits. These are compressed file sizes without HTTP overhead/cache,
not field CWV or measured server transfer. The PR records final head CI and review.


Independent integrated review identified a possible source-anchor collision with
shared shell IDs. Source anchors now use a shared `source-` namespace; a regression
covers reserved control/landmark names and browser checks assert unique DOM IDs.
The correction is revalidated before PR handoff. No material product decision is
pending; human review and the documented content/release gates remain required.


## G09 factual extension

[Professional-content support](professional-content.md) extends the core for
individually cleared factual chronology/cases and preserves the synthetic
regressions. D-036 adds individually cleared EXP-01–12 and CASE-05 in both
locales through the same registry. The historical G03 notes above describe the
earlier fixture-only boundary; current facts and remaining gates are recorded
in the professional-content report.
