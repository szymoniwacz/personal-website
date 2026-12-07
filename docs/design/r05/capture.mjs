// Actual local Astro output; run before changes, then after the final build.
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
const phase = process.argv[2];
if (!['before', 'after'].includes(phase)) throw Error('Expected before or after');
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const records = [];
for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark']) for (const width of [1440, 768, 390]) {
 const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1 });
 const page = await context.newPage();
 const prefix = locale === 'pl' ? '/pl' : '';
 await page.goto(`http://127.0.0.1:4321${prefix}/writing/`);
 const article = await page.locator('.editorial-list h3 a').first().getAttribute('href');
 for (const path of ['/', '/projects/', '/projects/pulselens/', '/projects/ai-workflow-feedback/', '/experience/', '/about/', article.replace(prefix, ''), '/cv/', '/contact/', '/navigator/', '/playground/']) {
  await page.goto(`http://127.0.0.1:4321${prefix}${path}`);
  for (const img of await page.locator('main img').all()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(i => i.decode()); }
  await page.evaluate(() => scrollTo(0, 0));
  const name = `${locale}-${path.split('/').filter(Boolean).join('-') || 'home'}-${width}-${theme}.jpg`;
  await mkdir(`docs/design/r05/${phase}`, { recursive: true });
  await page.screenshot({path:`docs/design/r05/${phase}/${name}`, fullPage:true, type:'jpeg', quality:82});
  const measurements = await page.locator('main').evaluate(node => ({overflow:document.documentElement.scrollWidth > innerWidth, bodySize:getComputedStyle(node).fontSize,lineHeight:getComputedStyle(node).lineHeight, h1:node.querySelector('h1')?.textContent}));
  records.push({name,path:`${prefix}${path}`,locale,theme,width,height:width===390?844:900,...measurements});
 }
 await context.close();
}
await writeFile(`docs/design/r05/${phase}.json`,JSON.stringify({browser:browser.version(),records},null,2)+'\n');
await browser.close();
