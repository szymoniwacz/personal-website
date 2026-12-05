# G09 professional-content support

Goal [#27](https://github.com/szymoniwacz/personal-website/issues/27), local owner
instruction, 2026-12-05, D-035. This extends factual chronology/case support. It
does not establish publication clearance or factual career acceptance.

## Dependency and scope

Preflight READY on main `a922c98f9cda7534cd04deb4c450f178db647b8a`: #16 is closed,
PR #26 actually merged to main, its code and ancestry are present, PR runs
47514310969/47514326227 and post-merge run 47514870005 passed. No existing #27
execution branch/PR or conflicting open PR was found. No eligible owner `Changes:`
comment was present before implementation. GitHub is the selected provider.

The [roadmap](../.ai/project/roadmap.md#g09g14-factual-content-follow-up-sequence)
adds G09–G14 / #27–32 after the synthetic G01–G08 foundation, preserving historical
acceptance and all REQ/VAL/HYP/source/claim IDs. Only G09 is executing; each later
goal needs its own local start, merged/verified predecessor and clearance.

## Publication disposition

The supplied local review input explicitly disclaims item-level publication
approval. Preparation/editorial delegation and existing evidence IDs cannot
supply that approval. No clearance was established for any candidate chronology
or case wording. All candidate copy is omitted from Git and generated output;
the input file is neither copied nor committed. No public PR re-verification of
the candidate case is claimed because no candidate case is being published.
No anonymization or inferred employment verification, metrics, seniority,
confidential details, sole authorship or migration availability claim is added.

The checked-in core remains synthetic. Experience retains its bilingual
unavailable notice, which makes no claim about the owner's actual experience.
CASE/EXP/PE/SRC references already in the evidence register retain their meaning;
no private-source locator or candidate wording is added here. CV, contacts,
identity assets and editorial publication remain later goals.

## Editing cleared professional material

`src/lib/core.ts` extends the existing registry; no parallel factual registry or
network adapter is introduced. Existing synthetic records retain their strict
shape, day dates, explicit fictional labels and negative tests. Factual support
is limited to `experience` and `case`; public contributions can be bounded cases,
not implied employment. G10 owns factual project/snapshot integration.

Only after the owner clears the exact public-safe EN/PL wording and sources:

1. Add paired entries to `src/content/core.json` with `maturity: factual`, a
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
professional content acceptance. No candidate becomes evidence through a test
fixture. Human wording/accuracy/rights/confidentiality and translation review
remain required before factual publication. REQ-007, manual accessibility,
DG-02 participant readiness, HYP-001–008 and field CWV remain unresolved.
D-022 domain/provider/cost/release operations remain deferred. No participant
collection, automatic delegation, merge, auto-merge or deployment is authorized.

## Local validation and review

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
