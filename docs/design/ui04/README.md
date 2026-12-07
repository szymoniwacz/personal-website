# UI-04 — Actual header before/after renders

Goal [#67](https://github.com/szymoniwacz/personal-website/issues/67) implements
owner-selected variant 3. These are unmodified browser screenshots of static
output, not mockups. Baseline is merged PR #66 / main `21600f5`. Its delayed
[ordinary CI](https://github.com/szymoniwacz/personal-website/actions/runs/47904142155)
passed both jobs with head SHA `21600f5205044ed6782754b10815bf053ec5a66a` after the
Actions outage. No additional verification commit or workflow change was needed
on resume.

Both stages use the same installed Chrome, fonts, stored themes, device scale
1 and viewport sizes. Desktop means 1440px with a fine pointer; touch means
390px with a coarse pointer. Desktop-touch also measures 1440px with a coarse
pointer. Each crop includes the header and the full open panel when present.

| Actual view | Before | After |
|---|---|---|
| EN desktop light, closed | [Before](before/en-desktop-light-closed.png) | [After](after/en-desktop-light-closed.png) |
| PL desktop dark, closed | [Before](before/pl-desktop-dark-closed.png) | [After](after/pl-desktop-dark-closed.png) |
| EN desktop dark, theme | [Before](before/en-desktop-dark-theme.png) | [After](after/en-desktop-dark-theme.png) |
| PL desktop light, language | [Before](before/pl-desktop-light-language.png) | [After](after/pl-desktop-light-language.png) |
| PL touch dark, More | [Before](before/pl-touch-dark-more.png) | [After](after/pl-touch-dark-more.png) |

[Before geometry](before/measurements.json) and
[after geometry](after/measurements.json) each contain 48 states: EN/PL ×
light/dark × fine desktop/mobile touch/desktop touch × closed/language/theme/More.
Rectangles are actual CSS pixels.

| Geometry at default text size | Before | After |
|---|---:|---:|
| Desktop fine-pointer header | 89px | 61px |
| Desktop coarse-pointer header | 89px | 63px |
| 390px touch header | 167.047px | 167px |
| Main navigation targets | ≥44px | ≥44px |
| Settings triggers and menu rows, fine desktop | 28px | 28px |
| Settings triggers and menu rows, touch | 44px | 44px |
| Settings shared border height, fine/touch | 30/46px | 30/46px |
| EN light settings width | 144.578px | 144.578px |
| EN dark settings width | 142.5px | 142.5px |
| PL light settings width | 147.094px | 147.094px |
| PL dark settings width | 156.578px | 156.578px |

All settings widths, trigger dimensions and menu-row dimensions match the
baseline. Panels still match both outer control edges, with a 4px gap. The inner
14px divider is unchanged. The new navigation/settings divider is 20px high,
1px wide and uses `--decoration`; it is removed below 768px. A shared flex group
keeps navigation and settings together when they move below the name; inside
that group, navigation can reflow independently without stranding a divider.
At default desktop size the name, navigation and settings share a vertical
center. Navigation is 15px/400 with muted text; the name is 16px/500 without the
period. Dropdown typography and the footer wordmark are retained.

## Actual doubled text

[Enlargement measurements](after/text-enlargement.json) cover another 48 states:
EN/PL × light/dark × 1440/768/320px × all four disclosure states. The script
reads the initial computed root size and doubles it: 18→36px on desktop/tablet,
17→34px on mobile. Navigation also doubles, rather than merely setting the root
to 200% of the browser's default 16px. No measured state has horizontal overflow
or clipped visible header text. Every open menu is also measured against both
viewport edges. At enlarged tablet sizes, More is capped to the available
navigation width; a viewport-only width cap previously allowed its right-aligned
panel to extend off the left edge. Menu font sizes and default alignment remain
unchanged.

Representative [EN desktop](after/en-1440-light-text-200-closed.png),
[PL tablet More menu](after/pl-768-dark-text-200-more.png) and
[PL narrow theme menu](after/pl-320-dark-text-200-theme.png) show actual enlarged
renders. Header height grows naturally: about 69.8px at 1440px, 127.3/176.8px at
768px (EN/PL), and 227.9/277.4px at 320px. There are no fixed header heights.

## Reproduction and limits

From the matching source revision, build and start a static preview. Run
`node docs/design/ui04/capture.mjs before` or `after`; the script may be copied
from this change when reproducing the baseline. Set `UI_PREVIEW_URL` to the
preview origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for an installed browser.
This host uses port 4331 to preserve the owner's dev server on 4321. Baseline
captures were taken before implementation and retained under `/tmp` until copied
here; no baseline source was reconstructed or screenshot edited.

Visual inspection covers both closed desktop languages/themes, both settings
panels, mobile More and doubled-text frames. Automated regression checks retain
axe, keyboard/focus, touch, no-JS routes and theme behavior, adding header
proportions and genuine 2× text with forced colors/reduced motion. This evidence
does not establish native browser-UI zoom, physical-device, screen-reader or
subjective owner acceptance. Those existing gates remain separate. See
[header behavior and validation](../../header-settings.md).
