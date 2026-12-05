# G13 factual editorial content

Goal [#31](https://github.com/szymoniwacz/personal-website/issues/31), D-040,
was explicitly started locally with individual ART-01–03 publication authority
on 2026-12-05, subject to accuracy, confidentiality and rights checks. The owner
adopts these original AI-assisted drafts for publication under the Szymon Iwacz
byline, with drafting provenance and owner editorial responsibility disclosed in
both languages. This does not claim independent human verification, entirely
human composition, historical publication, or external test execution. The raw
review handoff remains outside Git.

## Dependency and publication disposition

Preflight **READY** on main `c28946d`: G08 PR #26 remains merged as `a922c98`,
G12 issue #30 closed through merged PR #36, and actual prerequisite content,
PDF/contact paths and Git ancestry exist. Prerequisite PR runs
[47514326227](https://github.com/szymoniwacz/personal-website/actions/runs/47514326227)
and [47531018364](https://github.com/szymoniwacz/personal-website/actions/runs/47531018364)
and G12 post-merge run
[47545247217](https://github.com/szymoniwacz/personal-website/actions/runs/47545247217)
pass. No existing G13 execution or conflicting open PR was found; no owner
`Changes:` amendment was present before implementation.

| Article | Approved localized scope | Accuracy and rights boundary |
|---|---|---|
| ART-01 | Engineering beyond passing tests / Inżynieria to więcej niż zielone testy | PROJ-05, PE-027 and ID-03. Deterministic DiffRat signals and bounded Repo Drift Detector / Code Veil Analyzer heuristics support review attention, not validated predictions. The Rails example is hypothetical in both languages. |
| ART-02 | Engineering with AI / Inżynieria z AI | PROJ-03, PE-024, OSS-01, PE-005 and ID-03. Public adapter separation, Feedback Inbox restart test and merged WebMCP checkpoint/history contribution. No private workflow internals, measured productivity or universal interruption guarantee. |
| ART-03 | Choosing simplicity in backend architecture / Prostota w architekturze backendu | PROJ-01, PE-021–022 and ID-03. PostgreSQL metadata/key digests, ClickHouse events/analytics, Rails, synchronous ingestion and fixed typed predicates. The documented million-event experiment is synthetic; no production-throughput, latency, adoption or service-level claim. |

Both language versions were compared paragraph by paragraph for meaning, scope
and limitations. ID-03 remains owner-adopted engineering preferences, not an
independently verified behavioral or employment claim. Public source inspection
supports only the bounded artifact descriptions. Repository ownership and PR
submission do not establish sole implementation authorship. No new career facts,
commercial details, confidential material, copied code, external prose passages,
images, logos or private locators are included. Descriptive names and source links
carry attribution, not endorsement. The original owner-adopted prose is covered
by the repository's existing MIT license; third-party source rights remain separate.

## Rechecked public evidence

The existing immutable pins in [portfolio evidence](project-portfolio.md#refreshed-public-identities-and-immutable-evidence)
were read again for this slice, without fetching or publishing private originals:

- DiffRat README `35d67c2`, Repo Drift Detector README `6333049`, Code Veil
  Analyzer README `dbd42d9`: deterministic review signals and heuristic limits.
- Public adapter README `176d9bf`; Feedback Inbox restart test `012dbd2`:
  the test uses a new Rails runner process to reload persisted feedback.
- [WebMCP #82](https://github.com/GoogleChromeLabs/webmcp-extension/pull/82):
  still merged at `c620d5530bd0d90deb8ad296c6f5b2405c01b1c2`; bounded patch
  inspection covers persisted completed activity and declined-checkpoint stop.
- PulseLens README, analytics service and query-benchmark document at `7a8740c`:
  fixed typed predicates, synchronous storage and explicit measurement limits.

External project tests, benchmarks, services and provider calls were not rerun.
Existing exact public-source policies are unchanged. Article links resolve to
localized released project records and the About principles anchor; those pages
retain their evidence/source links. No arbitrary external URL allowance is added.

## Dates, release and translation semantics

`src/content/writing.json` contains six individually cleared entries, three
translation pairs with stable ART IDs and source/claim mappings. `editorialDate`
and `updated` are the actual editorial date **2026-12-05**. `published: null`
means that the website publication date is unknown. The release status
`published` means eligible for the public repository and editorial preview;
it is not evidence that a production website launched. Dates are displayed with
explicit editorial/preview labels. RSS omits optional `pubDate` while unset;
sitemap uses the actual editorial update as `lastmod`. At separately authorized
launch, reconcile the actual website publication date, update/clear both language
records, regenerate, validate and review. Never invent a historical date.

The factual registry rejects fixtures and unresolved/unapproved relationships.
One registry drives article/detail/index routes, the homepage writing teaser,
local search, language counterparts, RSS and sitemap. Fictional writing routes
and text are absent from factual output. Synthetic corpus regressions live in
`tests/fixtures/writing.json`; they are not imported by the application.
Other site fixtures and labeled educational examples remain for G14.

Translations remain optional for articles. A missing or cleared-draft counterpart
is excluded from the release; no fallback or translation is invented. English-only
entries remain explicitly listed as such on the Polish index, with no misleading
Polish detail route or alternate link. Existing translations must agree on claim,
source relationships, byline/provenance and dates. Core locale parity remains
mandatory. Current ART-01–03 each have an approved EN/PL pair.

## Editing, withdrawal and recovery

1. Review the exact public-safe wording and both translations outside public Git.
   Draft flags and noindex do not protect private material. Obtain item-specific
   owner approval before importing any new article, claim, source or rights change.
2. Edit only cleared structured text. No raw HTML, external assets or arbitrary
   URLs are supported. ART mappings are exact; a new mapping needs separate review.
   Keep provenance, byline, actual editorial/update dates and individual clearance
   records accurate, including drafts. Do not copy the private input into Git.
3. Resolve source work through the released factual core/identity registry.
   Withdrawing a required source fails the editorial build: withdraw or correct
   dependent articles in the same reviewed change. For article withdrawal, set
   status `draft` and `publishApproved: false` (or remove the cleared entry), then
   rebuild; all generated routes/feed/search/home references disappear together.
4. Use pinned Node 22.23.5/npm 10.9.9: `npm run validate`, `npm run preview`,
   `npm run test:e2e`. Check both indexes, six details, source anchors, no-JS,
   missing translations, canonical/hreflang, RSS/sitemap and publication dates.
   Builds remain offline after dependencies are installed.
5. Independently review and use signed forward correction/revert commits through
   a PR, with human merge. Never rewrite published history; removing content from
   the current site does not remove it from public Git history. Restore a cleared
   prior version with a reviewed forward revert and rerun the same checks.

## Validation and remaining gates

Pinned Node 22.23.5/npm 10.9.9: `npm run validate` passes strict checks with
zero diagnostics, ESLint, **275 unit cases**, content validation and static
build/output checks (**83 HTML routes**). The added optional-counterpart
manifest assertions also pass in the focused **57-case** editorial/writing/search
suite. Source/approval/byline/provenance/date/XML/raw-markup negatives pass,
including cleared drafts and withdrawn localized sources.

A repeat build with sandbox network restrictions is byte-identical across all
**98 emitted files**. Four temporary actual-output probes reject a fictional
writing leak, an unreviewed external source link, missing alternate metadata and
invalid RSS output. Every mutation is restored; positive output checks and all
original output hashes pass afterward. Existing PDF validation remains green.

All **91 local installed-Chrome scenarios** have passing evidence: the full run
passed 90 and found one stale Polish fixture-query assertion; changing its query
to the factual article's `prostota` preserved all original focus/forced-color/
reduced-motion checks and the focused rerun passed. The writing journeys cover
no-JS home/article/source/counterpart paths, retired fixture 404s, feeds/sitemap,
canonical/hreflang/noindex, all six article templates, axe, themes and 320px reflow.
Chrome **150.0.7871.125** on macOS 12.7.6 is observed local compatibility, not
supported bundled-browser or local Firefox/WebKit evidence. Cross-engine Ubuntu
CI remains part of the PR handoff; no success is claimed before that result.

Independent read-only review found no actionable issues, including the two
subsequent test-only refinements. It independently compared all six titles,
summaries and paragraph sequences with the authorized input, verified exact
preservation of the prior synthetic corpus, inspected bounded public evidence,
and reran focused unit/content/output/XML checks. This is independent agent
review, not independent human approval.

Shell syntax, adapter contracts, workflow doctor/leak, whitespace,
changed-document relative links and a bounded private-locator/credential-pattern
scan pass. The raw handoff is absent. Home plus direct assets is **6,146 B gzip**;
home plus all emitted CSS/JS is **17,025 B** (CSS 2,273; JS 11,438). Compression
and prelaunch lab observations are not actual wire transfer or field CWV.

This slice adds
bounded REQ-005/008/017/018/019/021/024 and VAL-008/009/010/011 evidence, without
rewriting historical acceptance. No audience evidence, editorial maintenance
capacity, HYP result, full WCAG/PDF conformance, screen-reader listening, physical
device or browser-UI zoom/native-contrast result is established. G14 requires its
own local start after G13 merge/verification. DG-02, P2 services and D-022 domain,
hosting, indexing, cost and deployment gates remain open. No auto-merge or merge.
