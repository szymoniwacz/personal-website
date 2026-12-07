# UI-03 — Actual before/after settings renders

These are unmodified browser screenshots of built static output. Before uses
PR #64 / main `aed4152`; after applies Goal #65's scoped spacing correction.
Both use the same installed Chrome, viewport, font resources, stored theme and
900px viewport height. Desktop is a fine-pointer 1440px context; touch is a
390px coarse-pointer context. The crop includes the full header and open panel.

| View | Before | After |
|---|---|---|
| EN desktop dark theme menu | [Before](before/en-desktop-dark-theme.png) | [After](after/en-desktop-dark-theme.png) |
| EN desktop light language menu | [Before](before/en-desktop-light-language.png) | [After](after/en-desktop-light-language.png) |
| PL desktop light language menu | [Before](before/pl-desktop-light-language.png) | [After](after/pl-desktop-light-language.png) |
| PL touch dark theme menu | [Before](before/pl-touch-dark-theme.png) | [After](after/pl-touch-dark-theme.png) |

[Before measurements](before/measurements.json) and
[after measurements](after/measurements.json) each cover 16 states: both locales,
both themes, desktop/touch, and both settings panels. All rectangles are actual
CSS pixels. Desktop triggers and every row change from 44px to 28px; touch
remains 44px. The full panel matches the combined control's outer x/width with a
4px gap. Header/main rectangles and settings widths are unchanged, with no
horizontal overflow. The desktop shared border is 30px high after compaction
(28px content plus its two 1px borders); touch remains 46px.

Reproduce from the matching revision: `npm run build`, start a static preview,
then run `node docs/design/ui03/capture.mjs before` or `after`. Set
`UI_PREVIEW_URL` to the preview origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for an
installed browser. Baseline captures were first collected under `/tmp` before
source changes; the committed script preserves the same capture procedure and
stores four representative frames plus all measurements. This host uses static
preview port 4331 to preserve the owner's dev server on 4321.

Visual inspection covers vertical centering, retained typography and icons,
short separator, shared border, row highlight, alignment and Polish readability.
Touch remains visually unchanged. Emulation, CSS enlargement and automated axe
checks do not establish native browser-UI zoom, physical-device, screen-reader
or owner subjective acceptance. See [behavior and validation](../../header-settings.md).
