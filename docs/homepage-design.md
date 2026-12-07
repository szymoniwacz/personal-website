# R03 — Implemented readability-first homepage

[Goal #55](https://github.com/szymoniwacz/personal-website/issues/55) implements
[merged R01](readability-first-design.md) using the [reviewed R02 pack](project-visual-assets.md)
and the issue's 2026-12-06 visual audit corrections. Local execution only;
human review/merge and R05 subjective visual acceptance remain required.

The homepage now has the specified split hero, native 2D focus graphic, prominent
PulseLens chart feature, asymmetric delivery/WebMCP sections, separate Spree strip,
selected month-precision career timeline, writing rows, About/principles and
contact band. The charcoal/light palette uses one blue accent and system fonts.
Body text is 18px desktop / 17px mobile with 1.65 line height; secondary HTML
text is at least 14px. The name and approved role each appear once in the hero.
Navigation wraps visibly with or without JavaScript; System/Light/Dark retains
the existing override, optional storage and live system preference behavior.

`Home.astro` reads only released core/identity/article projections. Existing
summaries, limitations, attribution and sources are retained. The career selects
EXP-01/02/04/06, explicitly distinguishes independent projects from employment,
and links complete history. No registry, PDF, contact destination, dependency,
preview/noindex setting, production configuration or external application changes.
Source/claim IDs remain bound to the existing detail/source pages. Missing images
leave summaries, caveats, captions and ordinary project links available.

## Exact visual publication boundary

The production [inventory](../src/content/home-visuals.json) selects four R02
WebMCP SVGs, two corrected chart crops, the full PulseLens capture and its MIT
notice under `public/visuals/`. It records exact paths, hashes, byte sizes,
intrinsic dimensions, routes, reviewed alternatives/captions, original source
asset and inherited provenance/rights. The R02 gallery, full Feedback Inbox
captures and original inventory remain unchanged as historical reviewed evidence.
The Feedback Inbox home feature uses original responsive HTML/CSS delivery nodes
from R01 and cleared PROJ-03 records: scope/acceptance, tests/persistence, human
review. It is explicitly a conceptual summary, without private workflow UI or
productivity claims. Hero/delivery/writing graphics are native text/shapes, not
AI artwork or reconstructed product interfaces.

The PulseLens crops are pixel-exact extracts of the existing lossless full
captures; no UI, count, label or chart geometry was modified:

| Variant | Reviewed source | Crop x/y/width/height |
|---|---|---|
| Desktop | `pulselens-960-detail.webp` | 20 / 754 / 660 / 365 |
| Mobile | `pulselens-390-detail.webp` | 12 / 1239 / 366 / 365 |

Both show daily activity, its legend and axis context rather than emphasizing
demo totals. Caption/alt explicitly identify synthetic local data, never
achievement metrics. The native mobile source clips the horizontally scrolling
chart; this exact partial view is disclosed. A full-size capture link supplies
all seven days and the exact daily table. Source UI remains English in both
locales. A screenshot's embedded UI does not enlarge with root text; localized
HTML descriptions, caveats, caption and full-size link remain available and
enlarge. Full-size source text/chart labels should be used for detailed reading.

`node scripts/prepare-home-visuals.mjs` deterministically reproduces these files
from R02. It uses Sharp already present in the existing lockfile; no new package
is introduced. No external application or network access is required. Crops were
compared as decoded RGBA pixels with their exact source rectangles. The R02
license/source revision and synthetic capture record remain authoritative;
new crop coordinates and hashes live in the production inventory.

The static output checker verifies every visual's complete exact bytes before
skipping binary/passive SVG content inspection, requires the full inventory,
and removes only exact approved responsive picture markup on EN/PL home before
the unchanged restrictive HTML validator. Altered paths, attributes, dimensions,
bytes, route placement or external srcsets fail. CSS resource exceptions remain
forbidden. No inline SVG or broad image/network exemption was added.

Image sizing uses explicit desktop/mobile dimensions, intrinsic aspect ratios,
local `picture` sources and no preload duplication. The conservative 300KiB image,
150KiB per-image and 500KiB total limits include every emitted variant, lazy image,
full-size capture and license; they are stricter than actual selected requests.
Existing CSS 40KiB and JS 50KiB gzip limits remain unchanged.

## Rendered evidence and acceptance boundary

The [R03 browser tests](../tests/e2e/homepage-design.spec.ts) cover both locales,
themes and 1440/768/390/320px widths, image loading/intrinsic dimensions, meaningful
mobile visuals, 200% root text, axe, local-only requests, no cookies/storage,
and failed-image/no-JS routes. Existing suites retain keyboard focus, forced
colors/reduced motion, theme preferences, exact CV/contact/PDF, tools and privacy.
Screenshot exports in `docs/design/r03/` are actual production renders at
1440×1000 and 390×1000, full page, for all eight locale/theme/width combinations.
They exclude the R01 review chrome/annotations and use authentic chart imagery
in its former fallback slot. R05 must still assess subjective visual quality.
Native screen-reader listening, physical devices, browser-UI zoom, empirical
hypotheses, field CWV and all [stage 14](stage14-acceptance.md) release gates remain
open. Root-text enlargement is bounded automated reflow evidence, not native
browser zoom acceptance. No merge or deployment is included.


## Validation record

Local strict checks/lint, all **335 unit tests**, released content/CV/PDF checks
and **71 output routes** pass. Final output is **4,292 B CSS / 11,176 B JS gzip**;
all eight visual files total **67,937 B raw**. The larger EN/PL home HTML plus all
emitted CSS/JS and every visual variant/full capture/license is **88,156 B**,
below the unchanged budget. No lazy-loading savings are assumed in that bound.

The full local installed-Chrome regression run passed 132 tests and exposed two
exact-link-name failures caused by decorative arrows. Hiding those arrows from
assistive technology fixes the names. All 46 affected homepage/identity/shared
navigation checks pass on the rebuilt result. The final homepage capture matrix
is rerun after correcting a wrapped decorative delivery number at enlarged
text. Independent integrated review and focused re-review are clean after the
stale desktop width cap correction; no material decision is pending. The PR
records exact-head remote CI and signature verification separately.

Shell syntax, adapter contracts, workflow doctor/leak, changed-document links
and whitespace checks pass. The local browser configuration/test copies use
4323 to preserve the owner's dev server and are removed before commit. No
external app tests/benchmarks, native assistive-technology listening, participant
research or production deployment ran. Recovery is a signed forward revert.
