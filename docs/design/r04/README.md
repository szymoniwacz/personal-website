# R04 rendered supporting-page examples

Actual built Astro pages in Chrome 150.0.7871.125, macOS, 2026-12-07. Reference
viewports are 1440×900 desktop and 390×900 mobile, device scale 1, full-page PNGs.
These are implementation evidence, not R05 owner visual acceptance. Compare
with [R01](../../readability-first-design.md) and see [implementation and limits](../../supporting-page-design.md).

| Page | Rendered example |
|---|---|
| Project index | [EN desktop dark](en-projects-1440-dark.png) |
| PulseLens detail | [PL mobile light](pl-projects-pulselens-390-light.png) |
| Experience | [EN desktop dark](en-experience-1440-dark.png) |
| About | [PL mobile light](pl-about-390-light.png) |
| Writing index | [EN desktop dark](en-writing-1440-dark.png) |
| Article | [PL mobile light](pl-writing-inzynieria-to-wiecej-niz-zielone-testy-390-light.png) |
| CV | [EN desktop dark](en-cv-1440-dark.png) |
| Contact | [PL mobile light](pl-contact-390-light.png) |
| Prepared FAQ | [EN desktop dark](en-navigator-1440-dark.png) |
| Educational Playground | [PL mobile light](pl-playground-390-light.png) |

Reproduce the full matrix into a temporary directory, then select representative
images above for the repository:

```sh
npm run build
npm run test:fixtures:build
R04_CAPTURE_DIR=/tmp/r04-captures npx playwright test supporting-pages --project chromium
```

If bundled Chromium is unavailable, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the
installed Chrome executable. Standard loopback preview ports are 4321/4322;
this run did not change CI or require a temporary configuration. The tests also
check 768/320px, enlarged root text and missing-image/no-JS routes. Extra PNGs
remain temporary. Native browser-UI zoom and assistive-technology listening
remain separate human checks. Source screenshot text is rasterized; localized
HTML alternatives and full-size links remain available for detailed reading.
