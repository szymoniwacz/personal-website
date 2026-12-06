// Review-only exporter. Uses the repository's existing Playwright dependency.
// Run from the repository root; browser path can be supplied on macOS.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  } : {}),
});
try {
  for (const locale of ['en', 'pl']) for (const theme of ['dark', 'light']) {
    for (const width of [1440, 768, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme: theme });
      const file = new URL(locale === 'en' ? './index.html' : './pl.html', import.meta.url);
      await page.goto(file.href);
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const issues = await page.evaluate(async () => {
        const axe = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } });
        const overflowing = [...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1);
        return { violations: axe.violations.map(v => v.id), overflow: overflowing.map(el => el.tagName + '.' + el.className) };
      });
      if (issues.violations.length || issues.overflow.length) throw new Error(JSON.stringify({ locale, theme, width, ...issues }));
      if ((locale === 'en' && theme === 'dark') || (locale === 'pl' && theme === 'light')) {
        if (width === 1440 || width === 390) {
          const name = `${locale}-${width === 1440 ? 'desktop' : 'mobile'}-${theme}.png`;
          await page.screenshot({ path: fileURLToPath(new URL(name, import.meta.url)), fullPage: true });
        }
      }
      console.log(`${locale} ${theme} ${width}: axe and reflow pass`);
      await page.close();
    }
  }
} finally { await browser.close(); }
