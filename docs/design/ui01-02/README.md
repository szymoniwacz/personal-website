# UI-01 / UI-02 actual header captures

Built Astro static preview, Chrome 150.0.7871.125. Final captures use the
isolated loopback preview on port 4331. No mockups or browser edits.
See [implementation, validation and limits](../../header-settings.md),
[raw measurements](measurements.json) and [capture script](capture.mjs).

Each row contains the closed header and its three separate open disclosures.
Overlay geometry, not document flow, changes between states. All captured
settings panels match their entire combined control's outer x/width and 4px gap;
no capture has horizontal overflow. EN/Dark at 1440 measures 142.5px wide.

| Locale | Width | Theme | Closed | More | Language | Theme menu |
|---|---:|---|---|---|---|---|
| en | 1440 | light | [closed](captures/en-1440-light-closed.jpg) | [more](captures/en-1440-light-more.jpg) | [language](captures/en-1440-light-language.jpg) | [theme](captures/en-1440-light-theme.jpg) |
| en | 390 | light | [closed](captures/en-390-light-closed.jpg) | [more](captures/en-390-light-more.jpg) | [language](captures/en-390-light-language.jpg) | [theme](captures/en-390-light-theme.jpg) |
| en | 320 | light | [closed](captures/en-320-light-closed.jpg) | [more](captures/en-320-light-more.jpg) | [language](captures/en-320-light-language.jpg) | [theme](captures/en-320-light-theme.jpg) |
| en | 1440 | dark | [closed](captures/en-1440-dark-closed.jpg) | [more](captures/en-1440-dark-more.jpg) | [language](captures/en-1440-dark-language.jpg) | [theme](captures/en-1440-dark-theme.jpg) |
| en | 390 | dark | [closed](captures/en-390-dark-closed.jpg) | [more](captures/en-390-dark-more.jpg) | [language](captures/en-390-dark-language.jpg) | [theme](captures/en-390-dark-theme.jpg) |
| en | 320 | dark | [closed](captures/en-320-dark-closed.jpg) | [more](captures/en-320-dark-more.jpg) | [language](captures/en-320-dark-language.jpg) | [theme](captures/en-320-dark-theme.jpg) |
| pl | 1440 | light | [closed](captures/pl-1440-light-closed.jpg) | [more](captures/pl-1440-light-more.jpg) | [language](captures/pl-1440-light-language.jpg) | [theme](captures/pl-1440-light-theme.jpg) |
| pl | 390 | light | [closed](captures/pl-390-light-closed.jpg) | [more](captures/pl-390-light-more.jpg) | [language](captures/pl-390-light-language.jpg) | [theme](captures/pl-390-light-theme.jpg) |
| pl | 320 | light | [closed](captures/pl-320-light-closed.jpg) | [more](captures/pl-320-light-more.jpg) | [language](captures/pl-320-light-language.jpg) | [theme](captures/pl-320-light-theme.jpg) |
| pl | 1440 | dark | [closed](captures/pl-1440-dark-closed.jpg) | [more](captures/pl-1440-dark-more.jpg) | [language](captures/pl-1440-dark-language.jpg) | [theme](captures/pl-1440-dark-theme.jpg) |
| pl | 390 | dark | [closed](captures/pl-390-dark-closed.jpg) | [more](captures/pl-390-dark-more.jpg) | [language](captures/pl-390-dark-language.jpg) | [theme](captures/pl-390-dark-theme.jpg) |
| pl | 320 | dark | [closed](captures/pl-320-dark-closed.jpg) | [more](captures/pl-320-dark-more.jpg) | [language](captures/pl-320-dark-language.jpg) | [theme](captures/pl-320-dark-theme.jpg) |

Primary links remain visually dominant; settings use muted tokens, small CSS
icons and an unfilled resting surface. At 320px Polish navigation wraps More
onto a second navigation line. Both settings panels still match the whole
control; More stays inside the viewport. The open panel may cover main content
while preserving its position. Enlarged text/forced colors/reduced motion and
no-JS behavior are covered by browser tests, not inferred from these images.
Subjective owner acceptance and native/manual/empirical gates remain open.
