# R03 rendered homepage screenshots

Actual built Astro homepage, Chrome 150.0.7871.125, macOS, 2026-12-07,
1000px initial viewport height and device scale 1. Full-page PNGs include all
local lazy images. These are implementation evidence, not R05 owner acceptance.
See [implementation, provenance and limits](../../homepage-design.md) and compare
with [R01](../../readability-first-design.md).

| Locale | Theme | Desktop 1440px | Mobile 390px |
|---|---|---|---|
| EN | Dark | [Desktop](en-1440-dark.png) | [Mobile](en-390-dark.png) |
| EN | Light | [Desktop](en-1440-light.png) | [Mobile](en-390-light.png) |
| PL | Dark | [Desktop](pl-1440-dark.png) | [Mobile](pl-390-dark.png) |
| PL | Light | [Desktop](pl-1440-light.png) | [Mobile](pl-390-light.png) |

Reproduce from repository root with the existing installed/bundled Chromium:

```sh
npm run build
npm run test:fixtures:build
R03_CAPTURE_DIR=docs/design/r03 npx playwright test homepage-design --project chromium
```

On hosts using installed Chrome, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to that
browser executable. Standard configuration uses 4321/4322; the execution used
uncommitted temporary test/config copies on 4323/4322 to preserve the owner's dev
server. The copies change only the production loopback port and are removed
before handoff. No browser origin, request exception or CI setting is changed.
The same test matrix checks 320/768px and 200% root text without exporting those
extra layouts. Root text does not enlarge rasterized UI; full capture/values and
localized HTML alternatives provide the documented screenshot-reading fallback.
