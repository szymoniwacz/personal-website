# G09 professional-content support

Goal [#27](https://github.com/szymoniwacz/personal-website/issues/27), local owner
instructions, 2026-12-05, D-035/D-036. This adds factual chronology/case support
and the individually authorized EXP-01–12 / CASE-05 bilingual publication slice.
It does not establish independent employment verification or release readiness.

## Dependency and scope

Initial D-035 preflight READY on main `a922c98f9cda7534cd04deb4c450f178db647b8a`: #16 is closed,
PR #26 actually merged to main, its code and ancestry are present, PR runs
47514310969/47514326227 and post-merge run 47514870005 passed. No existing #27
execution branch/PR or conflicting open PR was found. No eligible owner `Changes:`
comment was present before implementation. GitHub is the selected provider. D-036 resume reverified the same main tip,
merged prerequisite, green main CI and open PR #33 head `6f23c9e`; it reuses that
execution without duplicate traces. No eligible owner amendment was present.

The [roadmap](../.ai/project/roadmap.md#g09g14-factual-content-follow-up-sequence)
adds G09–G14 / #27–32 after the synthetic G01–G08 foundation, preserving historical
acceptance and all REQ/VAL/HYP/source/claim IDs. Only G09 is executing; each later
goal needs its own local start, merged/verified predecessor and clearance.

## Publication disposition

D-035 initially omitted all candidates because the local input was a preparation
record. The owner subsequently authorized publication of EXP-01–12 and CASE-05,
subject to checks, and explicitly resumed the existing PR. D-036 records that
item-level authority. The source file itself is still not an approval record and
is not copied or committed. No raw CV, private source locators, contact values,
confidential code, client names, assets or source patches are published.

Accuracy was checked against the exact authorized slice and the SRC-044
chronology/evidence summaries in the existing professional evidence register. Chronology is owner-reported, not independently
verified employment. Months, gaps and open-ended independent work are retained;
professional development and independent work are descriptions, not held titles.
Summaries contain general technologies/responsibilities, without employer
implementation details or client/contract data. Rights/confidentiality review is
bounded to that public-safe text: owner-authorized prose/facts and original
summaries with links to public code, without copying third-party code or assets.
No broader legal clearance or confidential-source audit is claimed.

| Individually cleared items | Accuracy/provenance and scope | Rights/confidentiality disposition |
|---|---|---|
| EXP-01 | Owner-reported independent projects, 2026-04–present; not employment | General backend/analytics/tooling and AI-workflow experimentation only |
| EXP-02 | Owner-reported Kaseya/IT Glue role, 2024-09–2026-03 | General Rails/API/SQL/diagnosis responsibilities; no employer feature internals |
| EXP-03 | Owner-reported professional development, 2024-03–2024-08 | Backend architecture/system-design focus; no credential or employment claim |
| EXP-04 | Owner-reported Spark Tech Lead role, 2022-06–2024-02 | General planning/backend/review/mentoring; no confidential project details |
| EXP-05 | Owner-reported Spark Senior role, 2020-09–2022-05, SRC-044 / PE-016 | General APIs/payments/React and selected Spree work; public case is separately bounded |
| EXP-06 | Owner-reported Chargify role, 2018-10–2020-05 | General billing/payments/gateway/compatibility work only |
| EXP-07 | Owner-reported InPost role, 2016-04–2018-10 | General parcel/logistics/integration/Kafka work only |
| EXP-08 | Owner-reported AFS role, 2014-11–2016-04 | General eCommerce backend continuation only |
| EXP-09 | Owner-reported AgreeYa role, 2014-05–2014-09 | General enterprise Rails development/maintenance only |
| EXP-10 | Owner-reported FAL role, 2013-08–2014-04 | Bounded contribution to initial eCommerce backend; no sole ownership |
| EXP-11 | Owner-reported X8 role, 2012-10–2013-04 | General web applications/Nanoc company site work only |
| EXP-12 | Owner-reported Black Label role, 2009-06–2012-06 | General client websites/Rails work; no client names |
| CASE-05 | PR submitter identity, merge status and patches reverified; no sole authorship | Original bilingual summary and three exact public links; no copied code/assets or inferred commercial relationship |

The EN/PL versions were compared for dates, employer/title identity, source
scope, limitations and contribution semantics. Unknown individual/team/AI splits
remain explicit. EXP-01 acknowledges owner-reported AI experimentation without
inventing an AI contribution share. No achieved Staff/Architect title, continuous
employment, impact metric, full architecture ownership or zero-downtime outcome
is inferred. CASE-01–03 and the commercial portion of CASE-04 stay excluded;
Maxio and other contributions remain G10 candidates. CV/contact/About assets and
original articles are not cleared by this authorization.

### Public-source refresh, 2026-12-05

GitHub live metadata and returned changed-file patches were inspected; all three
PRs identify `szymoniwacz` (owner account ID 1818951) as submitter and are merged
to Spree `master`. This attributes submission, not sole code authorship. No Spree
test execution, production impact or comprehensive security audit is claimed.

| Source / claim | Live PR / merged date | Pinned head / merge SHA | Observed patch boundary |
|---|---|---|---|
| SRC-047 / PE-001 | [Spree #11182](https://github.com/spree/spree/pull/11182), 2021-07-27 | `935d2b24372c13454ea14267d857918596d88855` / `aec117a6f1127409f91f774e6dba1921eba01599` | Two core/API migrations change integer reference columns to bigint, including OAuth references; no zero-downtime claim |
| SRC-048 / PE-002 | [Spree #11155](https://github.com/spree/spree/pull/11155), 2021-07-16 | `d1319ffd5311737298f6672a3c7c8a08c6082acf` / `418e4f3b41b36d1949a987993ee47f47377acbc4` | Store association and store_id backfill; order/checkout/reimbursement store/currency handling and test changes; no full tenant-isolation claim |
| SRC-049 / PE-003 | [Spree #11000](https://github.com/spree/spree/pull/11000), 2021-04-29 | `4d477bd489a2f63a6af469d9d8fe24a5dce9ba15` / `8b9943c5e4b8f877b3748c8838c72e0e612e4e0d` | Current-user Storefront credit-card collection scope and administrator regression test; no comprehensive access-risk guarantee |

CASE-05's 2021-04–2021-07 period is explicitly the PR submission/merge month
window, not a continuous work or employment duration. Claims retain CASE-05 and
PE-001/002/003; PE-016 remains the separate owner-reported EXP-05 relationship.

## Editing cleared professional material

`src/lib/core.ts` validates both the unchanged synthetic `core.json` and the
cleared `professional.json` input. `core-registry.ts` combines them through one
validation/release boundary; no parallel registry or network adapter is
introduced. Existing synthetic records retain their strict
shape, day dates, explicit fictional labels and negative tests. Factual support
is limited to `experience` and `case`; public contributions can be bounded cases,
not implied employment. G10 owns factual project/snapshot integration.

Only after the owner clears the exact public-safe EN/PL wording and sources:

1. Add paired factual entries to `src/content/professional.json` with `maturity: factual`, a
   stable translation key and distinct localized IDs. Use `commercial`,
   `independent` or `public-contribution` scope. Keep `role`, individual/team/AI
   contribution, context, decision, outcome and limitations explicit; record
   unknowns honestly rather than inferring them.
2. Use `YYYY-MM` start/end strings and `null` for ongoing work. Never fabricate
   days. End must follow start and not exceed the actual `updated` month. Gaps
   are retained; sorting does not create continuity. Update/review dates are
   actual `YYYY-MM-DD` dates, separate from career date precision.
3. Preserve existing claim IDs in nonempty `claimIds`. Link localized sources
   of the same maturity. Every claim needs a referenced source carrying it.
   Sources explicitly distinguish `owner-reported` (no independent verification,
   `url: null`) from `public-artifact` (bounded code evidence, a single exact
   HTTPS GitHub pull URL). Public availability does not prove a claim or clear it.
4. Each factual entry AND source requires a strict `review` record:
   `ownerApproved`, `accuracyChecked`, `rightsChecked`, `confidentialityChecked`,
   `translationChecked`, all true, and actual `reviewed` date. Entry clearance
   must not predate `updated`. These record completed human checks; do not set
   them merely to pass validation. Public Git is a publication boundary even
   for drafts. Keep unapproved material outside Git entirely.
5. Keep `publicRightsConfirmed: true`. `publishApproved` and `status` separately
   control site inclusion; only published approved pairs release. Changing any
   wording/provenance requires actual review and updated clearance before Git.
   Approval booleans cannot verify truth, rights or confidential source content.
6. Run `npm run validate` and the browser suite. Inspect actual detail/overview,
   source labels, month dates, ongoing text, language links, search and sitemap.
   Factual dates/kind/scope/claims must agree across locales; translations still
   require human semantic review. Draft sources do not leak into release.

Cases now use blueprint `/experience/[slug]/` and `/pl/experience/[slug]/`, with
experience breadcrumbs/listing and route collision validation shared with
chronology. `/cases/` fixture URLs no longer emit pages; nothing was deployed,
so no production redirect is introduced. Search, sitemap and language metadata
consume the same route function. Static navigation needs no JavaScript.

External source anchors are allowed only for exact reviewed URLs from released
factual sources, only on that locale's evidence page, with `rel="noreferrer"`.
No host-wide exception, source fetch, remote runtime or general link allowance
is added; snapshots keep their existing separate checks. Source statements and
owner-reported/public-artifact labels retain evidence limitations.

## Evidence and remaining gates

REQ-001/002/008/018/019/021/022/024 and VAL-008/009/010/011/013 retain their canonical
acceptance wording. Schema/output/route tests establish capability, not actual
professional content acceptance beyond the individually reviewed slice. No
candidate becomes evidence through a test fixture. Further wording or source
changes still require accuracy/rights/confidentiality and translation review
before publication. REQ-007, manual accessibility,
DG-02 participant readiness, HYP-001–008 and field CWV remain unresolved.
D-022 domain/provider/cost/release operations remain deferred. No participant
collection, automatic delegation, merge, auto-merge or deployment is authorized.

## Initial support-only validation (D-035 historical snapshot)

Pinned Node 22.23.5 / npm 10.9.9: strict Astro/TypeScript checks (zero diagnostics),
ESLint, all 173 unit/command tests, content validation and the 38-route build/output
check passed. A repeat build produced identical hashes across all 51 emitted
files. Final core corpus is unchanged: ten released synthetic items, zero
factual items. Home remains 4,840 bytes gzip for HTML plus direct assets;
conservative home plus every emitted asset is 15,719 bytes, CSS 2,224 and JS
11,438 bytes. These are local compression/budget checks, not wire or field CWV.

A temporary entirely invented bilingual factual case/source corpus was built
locally, never committed, then restored in a `finally` block. Its 40-route output
passed the real output validator; HTML assertions confirmed month-only `time`,
null-end present/obecnie, localized source classes, claim IDs, canonical routes
and exact approved external anchors. Three altered-output probes rejected a
changed PR URL, a broad repository URL and an otherwise approved source anchor
on the wrong page. The positive check passed again; the final synthetic-only
38-route build passed after restoration. These fixtures establish no owner facts.

All 65 installed-Chrome journeys passed on local macOS, including the added
no-JavaScript canonical case/unavailable-state regression. After final review
fixes, the affected core browser checks were rerun. Supported Chromium/Firefox/
WebKit results belong to PR CI; local installed Chrome is not bundled-engine or
supported-platform evidence. Manual screen-reader listening, physical devices
and actual browser-UI zoom were not repeated or claimed.

Shell syntax, adapter contracts, workflow doctor/leak, whitespace and changed-doc
relative-link checks passed. Independent read-only integrated review found three
issues: factual-source availability wording, dot-segment URL normalization and
bilingual provenance mismatch. All were fixed, regressions added and focused
independent re-review found no remaining actionable issues. The reviewer did not
supply factual clearance. Final PR CI and human review/merge remain the handoff
boundary; no product/release gate is closed merely by fixture success.


## Publication follow-up validation (D-036)

The D-035 counts above describe the earlier support-only commit. The current
registry contains 26 bilingual factual entries plus the ten unchanged released
synthetic fixtures; generated HTML has 64 routes (63 manifest pages plus 404).
Full validation and independent review evidence for the signed follow-up is
recorded in PR #33. The public input file remains excluded; only the individually
cleared slice and bounded review records enter Git. CV/contact/assets, remaining
cases, manual accessibility, empirical and release gates stay open.

Pinned Node 22.23.5 / npm 10.9.9 strict checks (zero diagnostics), ESLint, all
178 unit/command tests and the 64-route content/build/output/link checks passed.
Repeat builds were byte-identical across all 77 emitted files.
All 71 local installed-Chrome journeys passed, including six new factual
no-JS/locale/source and light/dark/axe/320px journeys. The first browser pass
exposed four obsolete fixture expectations: two empty-state instances and two
search-count assertions. The empty state was retained as an explicit fictional
component example; counts now include the 13 factual entries per locale and an
explicit CASE-05 result. Original fixture regressions remain enabled.

All 26 factual pages passed direct title/month/null-end/source HTML assertions.
Three temporary altered-output probes rejected an unapproved PR identity, a
broad repository URL and an approved source anchor on the wrong page; original
bytes were restored before the positive final build. Home HTML plus direct assets
is 5,037 bytes gzip; conservative home plus every emitted asset is 15,916 bytes,
CSS 2,224 and JS 11,438 bytes. These are local compression/lab checks, not actual
wire transfer, field CWV or empirical task success.

Independent read-only review compared all authorized chronology summaries/dates
and both CASE-05 paragraphs, independently reverified the three public PRs and
patch evidence, and found no actionable content/code issue. Focused reviews of
the explicit empty fixture and corpus-count adjustments also passed. Workflow
doctor/leak, shell syntax, document links, whitespace and a bounded changed-text
credential/private-locator scan passed. Local Chrome does not establish bundled
Firefox/WebKit or supported-platform evidence; final PR CI supplies that evidence.
Manual screen-reader listening, physical devices and browser-UI zoom remain open.
