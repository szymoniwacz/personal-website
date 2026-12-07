# R04 — Supporting pages and visual storytelling

[Goal #56](https://github.com/szymoniwacz/personal-website/issues/56) applies the
[merged R01 direction](readability-first-design.md) and [reviewed R02 assets](project-visual-assets.md)
to the factual EN/PL supporting pages, continuing [R03](homepage-design.md).
Final rendered owner acceptance remains R05; this is a local preview with human
review/merge, no deployment or release authority.

Dependency preflight: READY on main `c0eb26e4946ba932124fe9748b61a4dc5f966105`.
R03 [PR #60](https://github.com/szymoniwacz/personal-website/pull/60) merged into
that target revision; actual [post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47796852808)
passed adapter-contract and product-foundation, including browser journeys,
before implementation. No prior Goal #56 branch/PR or owner `Changes:` amendment
existed. The unrelated `mise.toml` is preserved.
The coordination lock was acquired after initial local edits and the start
trace; a post-acquisition live reread found no concurrent execution or amendment.
Ownership then covers validation, review and publication through handoff.

## Page composition

- Project index: a larger PulseLens cover, asymmetric Feedback Inbox and WebMCP
  features, followed by compact project summaries. Consecutive text-only entries
  share columns; isolated entries span a row. Desktop filters use a compact
  toolbar so the primary visual enters the first viewport. Only entries with
  authentic reviewed graphics receive covers. Maturity, roles, dates, source
  routes and substantive limits remain available; filters keep their static list
  fallback and original behavior.
- Project/case detail: overview and primary visual, context, decision and outcome,
  then role metadata and a secondary evidence area. PulseLens uses the unchanged
  authentic synthetic-data chart crop with its full-size capture link; its
  separate architecture diagram keeps PostgreSQL and ClickHouse as sibling
  storage roles. Feedback Inbox uses the reviewed real local seed-data capture.
  WebMCP and Spree use the reviewed conceptual diagrams. Projects without cleared
  assets retain spacious prose rather than invented screenshots.
- Experience: all twelve exact released registry entries in a vertical timeline;
  date and role remain readable on mobile. Independent projects and professional
  development retain their actual labels. Spree sits in a separate case section,
  outside employment chronology; no new period or employment inference.
- About: biography beside all five linked principles; education and community
  form a second open pair. No portrait, hobbies or biography claim is added.
- Writing: compact editorial rows with decorative, assistive-technology-hidden
  line motifs. Article prose has a 68ch maximum reading measure, generous spacing
  and separate provenance/source area. All editorial dates, bylines, AI-assisted
  provenance and unset website-publication dates are unchanged.
- CV: the existing semantic projection beside a download panel. The projection,
  version `2026-12-05.2`, exact destinations and both existing PDF files are
  unchanged; no PDF generation ran. Contact uses invitation/destination columns
  with the same three approved links and no collection.
- Search, prepared FAQ and educational Playground use the same typography,
  surfaces and section spacing. Search controls, fallback lists, prepared-topic
  limits and explicitly synthetic static examples retain their behavior.

Layouts collapse before localized text or screenshots become crowded. Secondary
HTML text stays at least 14px at normal settings. Meaningful mobile images stay
visible; raster UI text has localized alt/captions and full-capture links for
close reading. Original SVG bytes retain their reviewed charcoal backgrounds in
both themes; HTML explanatory copy enlarges with text and supplies meaning when
images are unavailable. No dependency, animation or network service is added.

## Exact publication boundary

The historical [production inventory](../src/content/home-visuals.json) now serves
both home and supporting pages. [The preparation script](../scripts/prepare-home-visuals.mjs)
reproduces the complete selection offline from R02, including the unchanged R03
chart crops. R04 adds eleven byte-identical R02 files: three Feedback Inbox WebPs,
four storage SVGs and four Spree SVGs. No external app was recaptured or modified.
The existing MIT notice covers both captured public applications.

Every production path, hash, byte size, intrinsic dimension, source asset,
rights/review record, localized alternative and permitted route remains explicit.
R04 explicitly permits the selected covers on the project index, WebMCP/Spree
on their detail routes, Spree on the experience overview and the appropriate
license/full-capture links. Localized SVG variants are restricted to their
respective locales. Storage captions omit the R02 gallery's integration-only
instruction while retaining its substantive evidence caveat. The underlying
SVGs and historical R02 pack are unchanged.

The output validator strips only complete exact reviewed responsive pictures on
explicitly listed routes, then applies the unchanged restrictive HTML validator.
Altered markup, event attributes, external srcsets, dimensions, bytes, paths and
wrong routes/locales fail. No general image, SVG, CSS-resource or network
exception is introduced. All emitted images, mobile/desktop alternatives,
full-size captures and licenses count toward the conservative payload bound;
no lazy-loading discount is assumed.

## Validation and remaining acceptance

The [browser tests](../tests/e2e/supporting-pages.spec.ts) exercise EN/PL,
light/dark and 1440/768/390/320px: image loading, semantic headings, separate
chronology/case, axe, 200% root text, no overflow, reduced-motion preference,
local-only requests and absence of cookies/storage. Static detail, article,
CV/contact and tool journeys also run without JS and with blocked images.
Existing suites retain filter, keyboard/focus, forced-colors, source/claim,
withdrawal, theme, CV/PDF, tools and privacy regressions.

Actual rendered examples and reproduction are in [the R04 capture index](design/r04/README.md).
These demonstrate implementation rather than subjective owner acceptance.
Native screen-reader listening, physical devices, browser-UI zoom, empirical
hypotheses and field CWV are not established by automated checks. All existing
[stage 14](stage14-acceptance.md), DG-02, P2 and D-022 gates remain open.

Validation results and review evidence follow below.
Rollback is a signed forward revert; no database, production migration or
external application change is involved.

### Executed checks

Node 22.23.5 / npm 10.9.9: `npm run validate` passes with zero diagnostics,
ESLint, all **336 unit tests**, released-content/CV/PDF verification and **71
output routes**. Final output is **5,326 B CSS / 11,176 B JS gzip**. All nineteen
visual/license files total **125,435 B raw**; the larger home HTML plus every
emitted CSS/JS and visual variant/full capture/license is **146,688 B**, below
all unchanged budgets. Asset preparation reproduces byte-for-byte offline;
the unchanged R02 audit passes its hashes, dimensions, metadata and SVG passivity
checks for all 24 source assets. Neither PDF changed or was regenerated.

The full installed-Chrome regression run passed 150 tests; its sole failure was
the existing throttled lab test timing out with six workers active. The same
unaltered test passed alone in 9.6 seconds with all six samples. After the final
index refinements, all **33 affected browser tests** pass, including the complete
supporting-page matrix, factual spacing/alignment, project filters and static
source journeys. The last review correction makes the first-visual assertion
measure document position rather than a scrolled viewport coordinate; all four
desktop locale/theme cases pass in a separate final run. No timeout,
budget, contrast, overflow or evidence threshold was relaxed.

Independent review found a CSS specificity error in the WebMCP proportions and
the scroll-relative test measurement; both recommendations were applied. Focused
review confirmed intact labels, no-JS hiding, mobile cascade, asset/source parity
and unchanged factual/CV/contact projections. Self-review checks the final test
correction and durable handoff. No unresolved material decision remains.

Rendered inspection checked the primary chart, sibling storage branches,
vertical career rows, Polish glyphs, readable mobile biography, CV download
placement and index hierarchy. The compact filter toolbar and isolated-row
layout correct observed visual composition issues. Ten actual example captures
are committed; the full matrix remains reproducible with the linked test.
Workflow doctor/leak, all adapter contracts, shell syntax, Markdown file targets
and whitespace checks pass. Remote exact-head CI and commit verification are
recorded in the PR. No external-project tests, native assistive-technology
listening, browser-UI zoom, participant research or production deployment ran.
