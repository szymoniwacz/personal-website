# UI-01 / UI-02 — Header and combined settings

Goal [#63](https://github.com/szymoniwacz/personal-website/issues/63) implements
the final owner-approved compact switcher and unified navigation together on
R05 main `c2fb5e0`. Prerequisite PR #62 was merged into main and its actual
post-merge CI run [47854466725](https://github.com/szymoniwacz/personal-website/actions/runs/47854466725)
completed successfully before implementation.

## Behavior and scope

Experience, Projects and Profile are the primary header links. More contains
Writing, Playground, Evidence Navigator, Sources and Search in that order, with
natural Polish labels. Index/detail groups retain selected indication. Profile
retains the `/about/` route and adds a link to the approved email/LinkedIn contact
page; home and footer contact access remain. Existing project and open-source
work remains available through Projects.

Language and theme share one transparent, subtly bordered 8px control. Local
CSS shapes supply the globe, sun, moon, monitor, chevrons and checkmarks; no new
asset, dependency or output-policy exemption is needed. The EN/Dark reference
measures **142.5px** wide. Labels are approximately 12px versus the 16px primary
links, with 14px dropdown labels, 4px interior padding and 44px interaction rows.
Localized/enlarged labels can grow and wrap. The decorative divider is 14px tall.

Each settings panel aligns with both outer control edges, exactly four pixels
below it. More anchors to its own trigger and remains within the viewport.
Panels overlay content without moving the header or main. Native named details
provide language and More navigation without JavaScript and keep one disclosure
open at a time. Enhancement adds explicit expanded state, Escape/outside/focus
exit dismissal, arrow/Home/End navigation and focus return. Theme choices expose
pressed state; language and route links expose current state. Accessible names
include the visible current language/theme label.

Language links still come from the release manifest's actual counterpart;
unavailable translations remain explicit. Theme persistence remains the single
optional `theme` local-storage key. Denied/invalid storage and failed enhancement
retain system CSS fallback; the existing synchronous bootstrap preserves saved
initial theme. System selection follows live OS changes through existing CSS.
No-JS pages expose real navigation and hide the inactive theme chooser.

CV remains outside header navigation. Both CV routes, exact PDF files/bindings and
other entry points remain. **Site-wide CV removal is an unresolved separate scope
decision**, requiring separate owner authorization. Approved facts, sources,
claims, contact destinations, R05 page compositions, noindex/privacy boundaries,
security policy, dependencies and `mise.toml` are unchanged.

## Actual rendered evidence

[Capture index](design/ui01-02/README.md) contains 48 real static-preview browser
captures: EN/PL × light/dark × 1440/390/320px × closed/More/language/theme.
[Measurements](design/ui01-02/measurements.json) record the actual rectangles,
settings typography, viewport and browser version. Every settings panel has the
same outer x/width as the whole control and the 4px gap. All captures have no
horizontal document overflow. Representative desktop/mobile open and closed
images were visually inspected for hierarchy, readability, icons, selected
rows, overlap, alignment and Polish reflow. These are engineering observations,
not subjective owner acceptance or physical-device evidence.

Reproduce with the pinned Node/npm, `npm run build`, `npm run preview -- --port
4321`, then `node docs/design/ui01-02/capture.mjs`. Set `UI_PREVIEW_URL` to use a
separate loopback static preview and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an
installed Chromium. On this host Chrome 150.0.7871.125 was used. Port 4321 already
held the owner's Astro dev server; final evidence uses a separate **static
preview on 4331**. Temporary browser-test copies substitute only 4321 → 4331,
with an otherwise equivalent temporary Playwright config; they are not shipped.
Ordinary CI uses the unchanged canonical configuration and all three engines.

## Validation and review

Remote CI belongs to the PR handoff. The canonical
`npm run validate` passes strict Astro/TypeScript, ESLint, all 338 unit tests,
content and 71-route output checks. Existing exact PDF/contact, local-resource,
passive-markup, privacy and payload guards remain enabled. The full browser
suite retains prior corpus, search, playground and CV journeys using a shared
helper that operates the new theme buttons. New coverage checks both settings
panels' outer bounds, gap and layout stability; both locales/themes and 320/390px;
open-panel axe; keyboard/Home/End/Escape/outside dismissal; route/group states;
no-JS exclusivity and unavailable translation; enlarged text and forced colors/
reduced motion. Existing denied storage, saved initial theme and live OS tests
remain in force.

Independent review found border-box alignment, initial ArrowUp focus, native
no-JS exclusivity and several overly broad test-selector migrations. They were
corrected and independently re-reviewed with no remaining source findings.
The complete installed-Chrome run passed 158 cases and exposed ten stale test
expectations: eight new mobile outside-click checks targeted a heading covered
by More; two earlier recruiter checks still required footer-only tools. The
outside target now uses clear viewport margin, and recruiter journeys verify
both header discovery and retained footer paths. All **49 final affected checks**
pass on the rebuilt static preview, including all 16 new header cases, existing
design/theme tests, fallback and lab cases. The normal three-engine CI remains
the final complete browser gate; no check was disabled.

Final build sizes: **6,198 B CSS**, **11,764 B JS** gzip across all emitted assets;
home HTML plus every emitted runtime/visual asset is **150,090 B**, within the
existing 500 KiB bound. Raw visual/license files remain **126,841 B**. These are
reconstructed response-body budgets, not HTTP wire bytes or field CWV. Workflow
doctor, adapter contracts, shell syntax, leak boundary, local Markdown targets
and whitespace checks pass. Dependencies, CI and output-policy code are unchanged.

Axe also exposed accessible names omitting visible current labels; those now
include EN/PL and the localized selected theme. Initial reuse of the dev server
was rejected as evidence; the final suite targets a stable built preview.

No new native screen-reader/PDF listening, browser-UI zoom, physical-device,
participant, empirical or field-CWV acceptance is claimed. Existing stage 14,
R05 subjective owner review and D-022 operational gates remain separate. Human
merge is required; no merge or deployment is included. Rollback is a signed
forward revert on a review branch.

## UI-03 — Settings vertical spacing

Goal [#65](https://github.com/szymoniwacz/personal-website/issues/65) narrows the
settings triggers and dropdown rows to **28px** minimum height on viewports at
least 768px wide with a fine primary pointer and hover. Small screens and any
coarse pointer retain **44px**, including desktop-size touch emulation. Content
can grow with enlarged or wrapped text; no fixed height clips labels. The 14px
separator stays vertically centered at either size. Typography, horizontal
padding, intrinsic control width, borders, icons, full-width dropdown alignment
and 4px gap are retained. The change is scoped to `.header-settings`; primary
navigation and More keep their existing targets.

The desktop targets exceed the [WCAG 2.5.8 minimum 24 × 24 CSS pixel size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
Regression checks measure both target dimensions and non-overlap; existing axe,
keyboard, focus, no-JS routes, theme persistence/system fallback and reflow
checks remain enabled. This is bounded target-size evidence, not a general
WCAG conformance claim.

[UI-03 rendered comparison](design/ui03/README.md) contains representative actual
before/after screenshots and complete EN/PL × light/dark × desktop/touch
geometry records. Baseline is merged PR #64 at `aed4152`, verified as current
remote main. The PR handoff records its post-merge CI result, final validation,
review and normal remote CI. Existing manual/physical-device, subjective owner,
empirical and operational gates above remain open. No merge or deployment.

## UI-04 — Cohesive header typography and proportions

Goal [#67](https://github.com/szymoniwacz/personal-website/issues/67) applies
owner-approved variant 3: a 16px medium-weight header name without its decorative
period, 15px regular muted navigation, 16px link spacing and a subtle 20px
navigation/settings divider. Active links retain an underline and focus retains
the existing 3px outline. Desktop vertical padding is 8px around at least 44px
navigation targets: the actual header is 61px with a fine pointer and 63px with
coarse-pointer settings. Header content can grow and reflow; no fixed height is
introduced. The divider stays inside the navigation/settings group and is
removed on narrow layouts. More menus are bounded by the navigation region so
enlarged tablet text cannot push their left edge outside the viewport. Dropdown
text remains at its existing size.

UI-03 settings fonts, icons, labels, widths, borders, 28/44px targets, 14px inner
divider and full-width menus with a 4px gap are retained. The wrapper changes
layout only; disclosure and theme logic, destinations, CV/PDF artifacts, footer,
content and dependencies are unchanged.

[Actual before/after renders and dimensions](design/ui04/README.md) include
EN/PL, both themes, fine/coarse pointers and measured doubling of actual text
sizes. The prerequisite is current main `21600f5`, verified by passing both jobs
in [baseline CI](https://github.com/szymoniwacz/personal-website/actions/runs/47904142155)
after the GitHub Actions outage. The final PR records full validation, review
and normal cross-browser CI. Owner subjective visual acceptance and existing
native/manual/empirical/operational gates remain open. No merge or deployment.
