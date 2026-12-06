# R01 — Readability-first Product Portfolio / Signature 2D

Design specification for [Goal #53](https://github.com/szymoniwacz/personal-website/issues/53),
2026-12-06. The owner's delegated selection is one restrained product portfolio
with meaningful flat graphics. The issue's **Readability-first refinement**
supersedes its earlier graphite sizing/layout and the appearance of
[the previous redesign](recruiter-redesign.md). No further concept vote is needed.
Final subjective acceptance of the implemented site remains **R05**.

This is a design reference, not a production redesign. Astro components, styles,
content registries, PDFs, routes, release/noindex settings and dependencies are
unchanged. No visual reference image was attached to the issue or available in
the repository; the latest written refinement is the composition authority.
Images generated in prior discussion are not factual sources.

## Concrete visual deliverables

Open the self-contained [EN layout](design/r01/index.html) or
[PL layout](design/r01/pl.html) locally. Both use [the review stylesheet](design/r01/mockup.css),
follow the system theme, work without JavaScript and end with numbered layout
annotations. Route links describe existing site destinations; open those routes
in the running portfolio rather than treating this file preview as a second site.
Language links switch between the two local review pages.

| Export | Reference viewport | Layout |
|---|---|---|
| [Desktop, EN dark](design/r01/en-desktop-dark.png) | 1440 × 1000 | Full page with annotations |
| [Mobile, EN dark](design/r01/en-mobile-dark.png) | 390 × 1000 | Full page with annotations |
| [Desktop, PL light](design/r01/pl-desktop-light.png) | 1440 × 1000 | Same direction and translated corpus |
| [Mobile, PL light](design/r01/pl-mobile-light.png) | 390 × 1000 | Longer labels and Polish glyphs |

These are concrete browser-rendered mockups, not claims that the production site
has changed. The note at the top and annotation appendix are review chrome and
must not ship. All graphics are original HTML/CSS 2D compositions. There are no
third-party graphics, logos, invented dashboard metrics, simulated screenshots,
private project names, remote fonts or fabricated career claims.

## Layout and typography

Use `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. No font download
is justified. Sentence case, ordinary weight and restrained tracking make the
page read like a mature software product site. The name appears once in the
hero and the role once below it; the small header wordmark is navigation.

| Element | Desktop, 1440px | Tablet, 768px | Mobile, 390px / 320px |
|---|---|---|---|
| Container | 1200px outer maximum; 1168px usable after 16px insets, centered | 736px usable | 342px / 288px usable, 24px / 16px side margins |
| Grid | 12 columns, 24px gutter; components may use equal nested columns | Equal columns only where legible; header wraps | Single column, DOM copy before graphic |
| Name | Fluid 52–64px, 1.2 line height, weight 600 | 52px target | 40px / 36px, wrap without clipping |
| Role | 22px, 1.65 | 20–22px | 20px |
| Main text | 18px, 1.65; 55–70ch maximum where space allows | 18px, 1.65 | 17px, 1.65; natural narrower measure |
| Section / project heading | 34px / 26px; flagship 32px | 30–34px / 26px | 30px / 26px; flagship 28px |
| Navigation / small text | 16px / 14px minimum | Same | Same; no squeezed labels |
| Section gap | 72px (allowed 64–80px) | 64–72px | 48px (allowed 40–56px) |
| Inner gap / card inset | 24–32px; hero/About gap 48px | 24–32px | 24–32px; 16px at narrowest feature |
| Radius | 8px controls/diagrams, 12px feature | Same | Same |

Use an 8px spacing rhythm, with 4px only for small optical adjustments. The
review CSS is a concrete layout reference, not the future token implementation.
The hero's 64px name is a desktop target; at intermediate widths use a rem-based
fluid clamp that respects text enlargement. At 768px, collapse a component early
if its localized text or asset cannot meet its minimum reading width.
Production must preserve no-JS navigation and avoid fixed heights or hidden
text. Enlarged text may increase every section's height.

## Color and state specification

| Token / use | Dark | Light |
|---|---|---|
| Page | `#181A1D` | `#F7F7F5` |
| Surface | `#23262B` | `#FFFFFF` |
| Primary text | `#F3F4F5` | `#22262C` |
| Secondary text | `#C4C9D0` | `#505861` |
| Link, action and focus | `#A9C6E8` | `#315B95` |
| Action text | `#181A1D` | `#FFFFFF` |
| Decorative divider | `#3C424B` | `#D5D8DD` |
| Essential control/diagram edge | `#8994A3` | `#687383` |
| Diagram frame | `#292F37` | `#EDF1F6` |

One blue accent. No glow, gradients, glass, faux 3D, cosmic styling or ornamental
pills. Do not put text over imagery. Decorative dividers never identify controls.
Diagrams use labels and connectors, not color alone. Small project-specific
colors are optional in a future cleared asset frame; the selected mockup needs
none. No animation beyond 160ms color/background transitions; disable these for
reduced motion. No shadow is required.

Links are underlined at rest; hover thickens the underline. Primary buttons use
accent fill, secondary buttons a contrasting essential edge. Both use at least
48px height and 24px horizontal inset. Hover adds an underline without changing
the text/background contrast. Keyboard focus is a 3px accent outline with 4px
separation, never removed. All nav/footer links have at least 44px height.
Active page/language uses `aria-current`, a visible underline and text treatment;
never color alone. Do not disable navigation merely to match a screenshot.

The production theme selector retains **System / Light / Dark**, its existing
storage/failure fallback and live OS behavior. The review artifact follows OS
color scheme and shows a descriptive theme label; it does not implement a second
persistence system. EN/PL remain explicit text links; the selected language must
be programmatically identified in production. At small widths show utilities
beside the wordmark where space permits; allow a separate utilities row for
longer PL labels, then wrap the five navigation links. No
hamburger dependency or hidden no-JS destinations.

In forced colors, use `Canvas`, `CanvasText`, `LinkText`, `ButtonText` and
`Highlight`, explicit essential borders and system focus; retain text labels.
Unavailable content has plain explanatory text and a conventional related route,
not a dead button. Retain the current loading/empty/error states of secondary
tools; R01 adds no new asynchronous interface. A missing image must never remove
project copy, limitation text or its detail link.

## Section annotations and asset slots

1. **Header and hero.** Desktop header is one line, minimum 88px: wordmark,
   Work, Experience, About, Writing, Contact, then compact EN/PL and theme.
   Hero uses equal columns with a 48px gap, approximately 560px each at 1440px.
   Left: name, approved `ID-01` role, first positioning sentence, work and HTML
   CV actions. Right: four flat focus areas (Ruby/Rails, APIs/integrations, data,
   AI-assisted work), generous labels and a single quiet frame. This describes
   existing positioning, not a fictional architecture or technology collage.
   Mobile stacks the graphic below actions; four areas become one column at
   320px. Desktop graphic about 320px tall; mobile grows naturally.
2. **PulseLens.** Full-width prominent feature with equal copy/visual columns,
   32px insets and gap; around 536px visual width before its own padding. At
   390px the outer feature is 342px and the inner content 294px. The honest
   fallback in this mockup is an original diagram of Rails branching to
   PostgreSQL (application metadata) and ClickHouse (event storage). On mobile,
   both stores remain siblings connected from Rails, never a sequential chain.
   The diagram caption states that no capture was supplied. No dashboard image
   is fabricated. A future authentic capture must show a readable, cropped
   dashboard with synthetic data explicitly labeled, no secrets/personal data,
   rights/accuracy review and a reviewed alt/caption. Use an approximately 4:3
   capture slot, preserve intrinsic ratio, offer a full-size detail view and
   never downscale its UI text into illegibility. With a capture, move the
   parallel architecture below it or onto the detail page; never add a third
   column. Keep `PROJ-01` summary, synthetic-million-event/omitted-benchmark
   caveat and no-production/throughput/atomicity limits visible. No benchmark or
   external project test has been rerun by this design work.
3. **Secondary projects.** Adapter + Feedback Inbox uses 7/5 copy/visual;
   WebMCP uses 5/7 visual/copy. Each has one substantial calm composition: three
   delivery boundaries from cleared public records, then a completed-activity /
   checkpoint diagram. These are editorial explanations, not product captures
   or private workflow details. Diagrams need no screenshot clearance because
   they render only existing cleared facts. Stack copy first on mobile and keep
   visuals visible. Preserve `PROJ-03` and `OSS-01` limitations, attribution and
   detail/source paths. Do not imply private workflow publication, measured
   productivity, Google employment, sole authorship or side-effect guarantees.
   SafeLog AI is omitted from the selected homepage; if later used, retain
   `PROJ-02` prototype/uncertainty and privacy limitations without new claims.
4. **Spree.** Separate open two-column strip divided by quiet rules, not another
   simulated dashboard or client logo. Use `CASE-05` title/summary/outcome and
   link to the cleared case. Existing detailed ownership, deployment and
   unrerun-test limits stay on the case page. No new business result.
5. **Career.** Spacious chronological list: 230px dates, 32px gap, content
   remainder; 24px padding per row. Selected `EXP-01`, `EXP-02`, `EXP-04`,
   `EXP-06` reproduce registry titles, summaries and exact month precision.
   `2026-04 — ongoing` is explicitly **Independent engineering projects**, not
   employment or a held job title. Kaseya ends `2026-03`; no current employment
   is invented. Label this as selected, link complete history and retain the
   owner-reported/unverified notice. Mobile puts date above role; no horizontal
   mini-timeline. Expansion to all entries belongs on the existing route.
6. **Writing.** Three open rows with 56px original small 2D line compositions
   (40px on mobile), title and category labels, using `ART-01–03`. Graphics are
   decorative, hidden from assistive technology; text provides meaning. Keep
   actual editorial dates/provenance on detail pages, not invented publication
   timestamps. No carousel or dense article card grid.
7. **About and principles.** Equal open columns: first cleared `ID-02` paragraph
   and source/detail links, then four `ID-03` principles with quiet check marks
   and full labels. A link exposes the complete About text and fifth principle.
   Mobile stacks these. No portrait is required or approved by R01.
8. **Contact and footer.** Quiet 40px-inset contact band with existing invitation
   and one action to `/contact/` or `/pl/contact/`. Keep email, LinkedIn and
   GitHub only on the approved contact page under its exact destination policy.
   CV actions remain `/cv/` and `/pl/cv/`, not invented PDF links; the unchanged
   locale pages retain exact approved PDF bindings/version. Footer: all projects,
   CV, Search, Evidence Navigator, Playground, sources/scope. Preserve all
   existing EN/PL routes and no-JS alternatives. No availability claim, booking
   service, newsletter or participant collection.

## Factual and acceptance boundaries

The registries in `src/content/identity.json`, `professional.json`,
`portfolio.json` and `writing.json` remain the factual source of truth. These
mockups copy their selected released EN/PL records; new section labels and
explanatory diagrams do not create new career/project claims or source IDs.
Existing source/claim IDs, role/ownership distinctions and limitations carry
through to implementation. Withdrawn records must also be withdrawn from future
review artifacts; the static mockups are dated snapshots, not a live projection.

Preserve [factual integration](factual-integration.md),
[portfolio evidence](project-portfolio.md), exact
[CV/contact bindings](public-cv-contact.md), and
[stage 14 acceptance](stage14-acceptance.md). R01 neither closes native human
accessibility gates nor establishes audience preference, recruiting effectiveness,
field CWV, empirical HYP, deployment readiness or release authority. R05 must
inspect the implemented design in both languages/themes on actual reference
sizes; automated success cannot supply the owner's subjective visual acceptance.

## Verification and reproduction

Baseline dependency preflight: `READY` against main
`5c853e3c12249bf0c2039b46e926441c507490d6`. Predecessor #51 closed through
[merged PR #52](https://github.com/szymoniwacz/personal-website/pull/52), whose
merge SHA equals the examined main. Actual post-merge
[push CI 47696804560](https://github.com/szymoniwacz/personal-website/actions/runs/47696804560)
completed successfully for both adapter-contract and product-foundation,
including the configured browser-journey step. No existing Goal #53 branch/PR
or owner `Changes:` amendment existed at start.

The [capture helper](design/r01/capture.mjs) uses the existing Playwright and axe
dependencies. From the repository root, run `node docs/design/r01/capture.mjs`
with installed bundled Chromium; on this host set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'`.
It opens only the local review files, checks EN/PL × light/dark ×
1440/768/390/320px for axe AA violations and horizontal overflow, and exports the
four linked full-page images at device scale 1. It is an artifact exporter, not
an addition to production or required CI. No font/network fetch is needed.

Contrast evidence, rendered inspection and final local/remote validation results
are recorded below and in the PR handoff. Remaining implementation checks:
200% text enlargement, actual browser-UI 200%/400% zoom, keyboard/focus,
forced-colors semantics, reduced-motion and native assistive technology on the
integrated site. The reference style demonstrates states but cannot establish
production conformance. Rollback is removal through a signed forward revert PR;
no product runtime is changed.

### Measured contrast and local validation

WCAG relative-luminance ratios, rounded to two decimals. Each background lists
page / surface / diagram frame in that order. Default and hover share colors;
focus uses the accent outline on those same backgrounds. All normal text pairs
exceed 4.5:1; essential edges and focus exceed 3:1. Decorative dividers are
excluded from essential communication.

| Pair | Dark ratios | Light ratios |
|---|---|---|
| Primary text | 15.83 / 13.78 / 12.26 | 14.17 / 15.20 / 13.40 |
| Secondary / captions | 10.47 / 9.12 / 8.11 | 6.73 / 7.22 / 6.36 |
| Link / focus / graphic accent | 9.91 / 8.62 / 7.67 | 6.40 / 6.86 / 6.05 |
| Essential edge | 5.67 / 4.94 / 4.39 | 4.48 / 4.81 / 4.24 |
| Primary button text / accent fill | 9.91 | 6.86 |

The capture helper passes all 16 EN/PL × theme × width combinations with no axe
AA violations or horizontal overflow in installed Chrome. Full-page EN dark
and PL light exports were visually inspected for hierarchy, legibility, Polish
glyphs, wrapping, visible diagrams and annotated reading order. Visual inspection
corrected adjacent About links and the mobile diagram connector; review corrected
the Spree destination and aligned heading/feature dimensions with the reference.

`npm run validate` passes on Node 22.23.5 / npm 10.9.9: zero strict diagnostics,
lint, 332 unit tests, released-content/CV/PDF checks and all 71 static routes.
Product CSS/JS and preview safeguards remain unchanged. Production browser
regressions are additionally exercised by configured remote CI; its exact-head
results are recorded in the PR. The review-artifact checks do not claim a native
manual accessibility result. No participant or production performance test ran.

Independent integrated review and focused re-review found no remaining actionable
findings after the route/type corrections. Shell syntax, adapter contracts,
workflow doctor/leak checks, whitespace and changed-document relative references
pass. Both review pages' site paths and source anchors resolve against built
output, and no review artifact is emitted into `dist/`. No decision question
remains; R05 and the existing owner/manual/empirical gates are follow-ups.
