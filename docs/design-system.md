# G02 design system evidence

Goal [#10](https://github.com/szymoniwacz/personal-website/issues/10) implements the
selected editorial system using fictional fixtures. The local owner instruction
on 2026-12-05 authorizes this goal through a reviewed PR; human merge and no
deployment. Preflight examined main `4b4a75d81ed3e7cbea7c54ffb0f9a2cf7b2b544b`:
bootstrap [#17](https://github.com/szymoniwacz/personal-website/pull/17) and G01
[#19](https://github.com/szymoniwacz/personal-website/pull/19) are merged to main;
G01 adapter/product CI passed and its actual scaffold is present. No prior G02
branch/PR or owner `Changes:` amendments were found.

## Implementation and use

`src/styles/tokens.css` owns the blueprint palette, typography and spacing.
`base.css` supplies the 1200px container, 760px reading column, <=72ch prose,
640/960/1200px layout changes, 44px control targets, 8/12px corners, and
150ms border/underline transitions only when reduced motion is not requested.
The shared shell, localized home and notice component cover header/footer,
skip link, project card, tags, breadcrumb, timeline, code and notices. No external
font, image, icon library, overlay or decorative animation is used.

Available fixture links work; future Experience/Writing/Playground/About/Contact,
CV and Search destinations are labeled unavailable, without dead anchors. The
error/empty/stale states are visibly labeled synthetic examples, not current
service failures or real evidence. The disabled PDF example includes its reason.
Real content, search and interactive demos belong to later goals.

The native labeled theme select offers system/light/dark. Only the `theme`
localStorage key is written, on explicit selection; denied storage leaves
page-local switching operational, invalid values fall back to system. System
mode responds to preference changes through CSS, with no JS media override.
No-JS pages follow system theme and expose all navigation, with enhancement
controls hidden. G08 now applies valid saved light/dark preferences through a tiny synchronous
local head asset before body parsing, then the module synchronizes the select.
System/invalid/denied storage follows CSS; failure of the bootstrap leaves readable
system styling and the module can still restore the preference. Output checks
verify the exact bootstrap source and one exact head tag per HTML page; all other
classic and inline scripts remain forbidden. Astro's asset inline limit stays zero.
See [initial rendering evidence](integration-readiness.md#initial-theme-rendering).
This bounds generated output; it is not a general sanitizer or secret scanner.

Mobile navigation is a nonmodal disclosure: Enter/Space toggles it, Tab enters
normal document order, Escape closes and returns focus. It does not trap focus.
Resizing reveals the focus destination before moving focus out of hidden UI.
Language links preserve paired fixture context; the untranslated 404 labels the
Polish destination as the home page. EN/PL home and detail share layout structure.

## Validation and limits

Use the existing commands in [foundation instructions](foundation.md):
`npm run validate`, `npm run test:e2e`, adapter/syntax/leak checks. Tests extend the
existing CI entry automatically; CI permissions/jobs and deployment remain unchanged.
The exact development dependency `@axe-core/playwright` 4.14.1 (MPL-2.0) brings
axe-core 4.14.1, requires Node >=22.12, and reported zero npm audit vulnerabilities
on install. It runs only in tests, not in the distributed site. Usage follows
[Playwright's axe integration](https://playwright.dev/docs/accessibility-testing);
automation supplements manual assessment.

Local platform: macOS 12.7.6 x86_64, Node 22.23.5/npm 10.9.9, Astro 7.4.14,
Playwright 1.65.2. Bundled Playwright browsers remain unsupported on this host.
The optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE` environment variable selects an
installed Chromium executable for local observation only; CI omits it and uses
its installed Chromium/Firefox/WebKit. Local system Chrome is 150.0.7871.125;
this is observed compatibility, not a supported Playwright/macOS claim.

- Unit checks read actual CSS palette values, calculate sRGB relative luminance,
  compare unrounded thresholds for text/buttons (4.5:1) and essential borders/focus
  (3:1), and reject white on dark accent. Decorative borders are explicitly
  unsuitable for essential controls. Light buttons use white, dark buttons dark
  ink. Focus has a 3px background-colored gap and 3px ink outline; tests cover
  both adjacent page/surface colors. No text overlays are present.
- Browser checks run axe on five routes in light/dark and the open mobile menu;
  exercise skip link, visible focus, menu/Escape/resizing, native theme selection,
  system changes, persistence/denial/invalid data, locale pairing, no-JS mobile,
  disabled/empty/stale/error/unavailable, hover/active, reduced motion and forced
  colors. Reflow checks cover all five routes at 320/640/960/1280 CSS px.
- Output/link checks preserve release approval/draft/private-path boundaries and
  enforce provisional gzip budgets: CSS <=40 KiB, JS <=50 KiB, home <=500 KiB.
  Measurement includes compressed home HTML plus **all** emitted CSS/JS, even
  assets unused by home; excludes HTTP headers, cache and protocol overhead.
  No optional assets, fonts or images are loaded. This is a conservative static
  payload calculation, not measured network transfer, Lighthouse, CWV or field p75.

Manual screen-reader output and actual browser-UI 200% zoom are not available
through this session's tools and remain human checks before product acceptance.
Accessibility-tree inspection is not a screen-reader test; viewport reflow is not
browser zoom. Physical mobile devices and native OS high-contrast settings also
remain untested. Browser forced-colors/reduced-motion emulation has narrower scope.
Automated math, axe and screenshots do not prove WCAG conformance or accessibility
of the eventual portfolio. VAL-009/010/012 have bounded fixture evidence only.
RV-01–RV-10 remain desk scenarios; HYP/DG, publication and D-022 operational gates
remain open. G03–G08 need their own local authorization and merged prerequisites.

## Local results recorded 2026-12-05

Strict checks: zero errors/warnings; ESLint passed; 49 unit cases passed (24
content, 25 token). Static build generated five routes, with content/link/output
checks passing. Adapter contract, shell syntax and workflow-leak checks passed.
All 23 local Chrome journeys passed across the complete run and the targeted
native-select keyboard rerun. Native typeahead (`l`, Enter for Light) works on
this host; headless macOS arrow-popup selection did not change selection, so the
portable test uses typeahead. The resize test found a real hidden-destination
focus bug; revealing the destination first fixed both light/dark tests.

Operator-directed screenshot inspection covered 1280px light home, 320px dark
home with open menu, Polish detail and forced-colors emulation. Headings, cards,
underlined links, disabled reasons and notices remained readable without clipped
content; keyboard-driven open-menu focus was inspected separately. The
accessibility tree exposed named landmarks, headings, language links and native
select options. These observations supplement automated checks and retain the
manual screen-reader/zoom gaps above. Screenshots are temporary local artifacts,
not published personal assets.

Independent integrated review identified the code block’s generic semantics as
missing its intended accessible name. Adding `role="region"` and checking the
localized name/focusability resolved it; all eight affected detail axe/reflow
journeys passed after the fix. No other review findings remain.

Latest conservative gzip measurement: CSS **1,962 bytes**, JS **508 bytes**, home
HTML plus all emitted assets **4,203 bytes**. Negative output probes rejected
inline scripts, remote modules, missing local modules and an oversized JS asset;
temporary mutations were restored. Exact Linux cross-browser outcomes are
recorded on the PR after CI; local Chrome alone does not establish those results.


Initial Linux CI ran 69 journeys: 66 passed; the 320px layout case failed in all
three engines despite passing on macOS. Font-dependent long-word wrapping in the
Polish panel heading was a gap. Headings/panels now allow word wrapping, single
column grid tracks use `minmax(0, 1fr)`, and hero children can shrink. No global
overflow clipping is used. A wide-monospace heading regression reproduces the
pressure without depending on installed font metrics; reflow assertions now name
the route and overflowing elements for diagnosis. The final suite has 24 journeys
per engine (72 in CI). All seven affected local mobile/reflow/font checks passed
after the correction, with strict checks and lint passing. Final Linux outcomes
belong to the PR handoff.
