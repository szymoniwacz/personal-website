// Run only with the pinned, isolated demos described in docs/project-visual-assets.md.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const out = new URL('./assets/', import.meta.url);
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}),
});
const records = [];
try {
  for (const project of ['pulselens','feedback']) for (const width of [960,600,390]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, deviceScaleFactor: 1, locale: 'en-GB', timezoneId: 'UTC' });
    const rejected = [];
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.hostname !== '127.0.0.1' || !['3054','3055'].includes(url.port)) {
        rejected.push(url.origin); return route.abort();
      }
      return route.continue();
    });
    const url = project === 'pulselens'
      ? 'http://127.0.0.1:3054/?application_id=00000000-0054-4000-8000-000000000001&from=2026-11-01&to=2026-11-08'
      : 'http://127.0.0.1:3055/feedbacks';
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (response.status() !== 200 || rejected.length) throw new Error(JSON.stringify({ project, status: response.status(), rejected }));
    await page.evaluate(() => document.fonts.ready);
    if (project === 'pulselens') {
      if (await page.locator('#total-events').innerText() !== '2000') throw new Error('Unexpected dataset');
      if (await page.locator('#daily-values tbody tr').count() !== 7) throw new Error('Unexpected range');
    } else if (await page.locator('.feedback-inbox > li').count() !== 3) throw new Error('Expected three seed items');
    // Full detail is an unaltered page capture. Home crops omit identifiers and
    // filters; they never replace values, inject CSS, or reconstruct product UI.
    const full = await page.screenshot({ fullPage: true });
    const detailName = `${project}-${width}-detail.webp`;
    if (width !== 600) await sharp(full).webp({ lossless: true }).toFile(fileURLToPath(new URL(detailName,out)));
    let clip;
    if (project === 'pulselens') {
      const bounds = await page.locator('.metrics').boundingBox();
      const end = width !== 960 ? bounds.y + bounds.height : (await page.locator('.chart-panel details').boundingBox()).y;
      clip = { x: bounds.x, y: bounds.y, width: bounds.width, height: end-bounds.y };
    } else {
      const main = await page.locator('main').boundingBox();
      // Actual first item plus category form; the full-size view has all items.
      const first = await page.locator('.feedback-inbox > li').first().boundingBox();
      clip = { x: 0, y: main.y, width, height: first.y+first.height-main.y };
    }
    clip = Object.fromEntries(Object.entries(clip).map(([k,v]) => [k,Math.floor(v)]));
    const shot = await sharp(full).extract({ left: clip.x, top: clip.y, width: clip.width, height: clip.height }).png().toBuffer();
    const name = `${project}-${width}.webp`;
    if (width !== 960) await sharp(shot).webp({ lossless: true }).toFile(fileURLToPath(new URL(name,out)));
    records.push({ project, viewport: { width, height: 1000 }, crop: clip, main: width === 960 ? null : name, detail: width === 600 ? null : detailName,
      totalEvents: project === 'pulselens' ? await page.locator('#total-events').innerText() : null,
      uniqueUsers: project === 'pulselens' ? await page.locator('#unique-users').innerText() : null,
      capturedAt: new Date().toISOString(), browser: browser.version(), externalRequests: rejected.length });
    await page.close();
  }
  await writeFile(new URL('./capture-record.json',import.meta.url),JSON.stringify(records,null,2)+'\n');
} finally { await browser.close(); }
