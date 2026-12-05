# G04 writing and locale evidence

Goal [#12](https://github.com/szymoniwacz/personal-website/issues/12) adds safe
writing capabilities, not approved owner articles or a public release. The owner
explicitly started local execution on 2026-12-05. Bootstrap #17 and G03 #21 are
merged into examined main `a881577`; G03 PR CI and post-merge main CI passed.
Human review/merge remains required; no deployment or later goal is authorized.

## Routes and release boundary

English remains at `/`, Polish at `/pl/`. `/writing/` and `/pl/writing/` state
that real owner articles are unavailable and label every example as fictional.
A translated article pair uses `/writing/example-note/` and
`/pl/writing/przykladowa-notatka/`; the different slugs demonstrate that language
switching follows a translation group rather than replacing a path prefix.
Topics, summary, publication and update dates are visible in index/detail views.
An English-only example is explicitly listed on the Polish index in English;
its detail offers no Polish language link and states that translation is missing.
Its draft Polish counterpart never receives a route, feed item or alternate.
There is no automatic language redirect, copied translation or home-page fallback.

`src/lib/release.ts` composes approved synthetic releases from the existing
fixture/core registries and the writing registry into one route manifest. It
rejects duplicate paths/groups, wrong locale prefixes and missing core pairs.
Core, CV example and writing-index pairs remain reciprocal. Article translations
are optional and include only released counterparts. The 404 is excluded from
canonical/alternate/sitemap output and reports an unavailable translation.

Every release page emits a canonical URL and, for translated groups, both self
and reciprocal language alternates. `/rss.xml` and `/pl/rss.xml` contain only their language's released
article examples, with stable absolute permalinks, UTC publication dates and
escaped titles/summaries/topics. `/sitemap.xml` includes release pages, dates
where known and reciprocal language groups; it excludes 404 and drafts. Empty
feeds remain valid channels. These are fixture feeds, not owner publications.

All absolute metadata uses the reserved **https://preview.invalid** fixture
origin in `releaseConfig`. Every HTML page retains `noindex, nofollow`; the
configuration cannot enable production indexing. Absolute URLs appear only in
validated metadata/XML; navigation, assets and controls stay local. The output
check verifies exact metadata and generated XML, resolves routes/anchors/assets
and rejects unexpected output and remote runtime content. No real domain,
Astro production site, provider, DNS or Search Console is configured. Production
metadata/indexing requires a later approved release change under D-022.

## Editing, translation and review

1. Keep raw/private sources, unapproved factual drafts, real career writing,
   contact values and assets outside public Git. Neither draft nor noindex
   makes a repository private. Retain the [content-core gates](content-core.md).
2. Edit public-safe original examples in `src/content/writing.json`. The strict
   schema in `src/lib/writing.ts` accepts synthetic entries only and rejects
   unknown fields, malformed locale/ID/slug/group, duplicate identities/routes/
   language members, missing text/topics/paragraphs, impossible or reversed dates,
   missing rights, XML-invalid characters and published entries without approval. Use stable IDs and
   translation keys; slugs may differ by language. All text is escaped by Astro;
   paragraphs are plain text, with no raw HTML or remote embed support.
3. Set publication/update dates deliberately (ISO calendar dates). Dates here
   identify fictional examples only. Drafts must still be safe for public Git
   and rights-cleared. Synthetic approval flags establish release inclusion only;
   they do not prove accuracy, confidentiality, rights or editorial quality.
4. Review each translation's meaning, dates, links, terminology and context with
   the owner before changing it to published/approved. Translation groups link
   reviewed counterparts, never auto-copy or machine-publish text. Missing
   article translations remain explicit; core release pairs are mandatory.
5. Factual writing requires a separately reviewed schema extension carrying
   item-level source, exact wording, authorship, accuracy, confidentiality and
   rights records. Do not relabel a real claim as synthetic or add it by setting
   flags. No factual article, CV language variant or final copy is cleared here.
6. Select pinned Node/npm, run `npm run validate`, `npm run preview` and
   `npm run test:e2e` on a supported browser host. Inspect both language indexes,
   article dates, counterpart controls, missing states, XML and no-JS routes.
   [Foundation setup/recovery](foundation.md) records commands and platform limits.
   Recover public-safe edits using a signed forward correction/revert PR; public
   Git history is the backup, and published history must not be rewritten.

## Acceptance and remaining gates

REQ-005/008/017/018/021/024 have synthetic template, routing, release metadata,
feed and editing capability coverage. Real articles, reviewed core translations,
CV variants and an approved production origin are absent; REQ-007 still blocks
release. Fixture translation checks do not establish language value, editorial
capacity or full bilingual content acceptance. VAL-008 item-level factual/rights
review and VAL-009 real-content/production metadata acceptance remain open.

RV-09 is exercised as a desk-derived no-JS/keyboard language route journey,
including different localized slugs, a draft translation and explicit English-only
navigation. Prior RV/core routes remain regression checks. These are capability
checks, not observed participant success; no HYP/DG closes. VAL-010 axe/reflow
supplements manual keyboard, screen reader, browser-UI 200% zoom, physical-device
and real-content review. Existing accessibility limits remain in
[design-system evidence](design-system.md). G05–G08, research/collection authority,
item publication and D-022 operation/cost/launch decisions remain separate.

## Validation

Pinned Node 22.23.5/npm 10.9.9: strict Astro/TypeScript checks (zero diagnostics),
ESLint, 101 unit cases, content validation, 32 HTML routes and three XML outputs
pass. The output check covers all release-page lang/canonical/alternate/feed
metadata, local routes/anchors/assets, draft exclusion and existing gzip budgets.
CSS 1,962 B, JS 508 B, home HTML plus all emitted assets 4,412 B compressed;
these are file budgets, not field performance measurements.

Browser, adapter and independent review results are recorded in the PR handoff.
Local macOS 12 does not support the pinned bundled Firefox/WebKit browsers;
configured Ubuntu CI supplies all three engines. No local cross-engine success,
full WCAG conformance, empirical result or publication approval is implied.

The initial system-Chromium run passed all 33 journeys (prior G01–G03 plus three
G04 journeys). Desktop English-only article and 320px dark Polish index were
visually inspected. Independent integrated review found two issues: missing self
hreflang members and XML-forbidden characters in writing text. Both are fixed,
with schema/serializer regressions and metadata assertions; focused independent
re-review reports no unresolved findings. All nine affected core/writing journeys passed after the corrected rebuild. The
PR records final remote CI results. Adapter contract, shell syntax and workflow-leak
checks passed. Manual screen reader, browser-UI zoom, physical devices, real copy
and participant acceptance remain unperformed.


## G13 factual extension

The earlier sections record G04 synthetic capability at that time. D-040 / Goal
#31 now adds factual editorial support and individually cleared ART-01–03.
[Current publication, provenance, source, date and editing/recovery evidence](editorial-content.md)
supersedes the former synthetic-only editing restriction for this slice. Writing
fixtures now live in tests outside factual output; no other historical acceptance
or release gate is rewritten.
