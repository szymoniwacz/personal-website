// Actual built Astro output. Start the normal preview before running this file.
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const records = [];
await mkdir('docs/design/ui01-02/captures', { recursive: true });
for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark']) for (const width of [1440, 390, 320]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  await context.addInitScript(value => localStorage.setItem('theme', value), theme);
  const page = await context.newPage();
  await page.goto(`${process.env.UI_PREVIEW_URL || 'http://127.0.0.1:4321'}${locale === 'pl' ? '/pl' : ''}/`);
  await page.locator('.theme-control:not([hidden])').waitFor();
  for (const state of ['closed', 'more', 'language', 'theme']) {
    await page.keyboard.press('Escape');
    // Escape returns to the current disclosure; pointer activation opens the next.
    if (state !== 'closed') await page.locator(`.${state === 'more' ? 'more-disclosure' : state === 'language' ? 'language-disclosure' : 'theme-control'} > summary`).click();
    const measurements = await page.evaluate(() => {
      const rect = selector => { const r = document.querySelector(selector)?.getBoundingClientRect(); return r && { x:r.x,y:r.y,width:r.width,height:r.height }; };
      return { header:rect('.site-header'), settings:rect('.header-settings'), panel:rect('details[open] .header-panel'), main:rect('main'), overflow:document.documentElement.scrollWidth > innerWidth, settingsFont:getComputedStyle(document.querySelector('.header-settings summary')).fontSize };
    });
    const name = `${locale}-${width}-${theme}-${state}.jpg`;
    const bottom = Math.max(measurements.header.height, measurements.panel ? measurements.panel.y + measurements.panel.height : 0);
    await page.screenshot({path:`docs/design/ui01-02/captures/${name}`, type:'jpeg', quality:85, clip:{x:0,y:0,width,height:Math.min(900,Math.ceil(bottom+60))}});
    records.push({name,locale,theme,width,state,...measurements});
  }
  await context.close();
}
await writeFile('docs/design/ui01-02/measurements.json', JSON.stringify({browser:browser.version(),records},null,2)+'\n');
await browser.close();
