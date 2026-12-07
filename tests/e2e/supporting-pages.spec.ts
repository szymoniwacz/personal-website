import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { articles } from '../../src/lib/writing-registry';
import { articleRoute } from '../../src/lib/writing';

const paths = ['/projects/', '/projects/pulselens/', '/experience/', '/about/', '/writing/', '/cv/', '/contact/', '/navigator/', '/playground/'];
for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark'] as const) for (const width of [1440, 768, 390, 320]) {
  test(`R04 supporting pages ${locale} ${theme} ${width}`, async ({ page }, testInfo) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    const external: string[] = [];
    page.on('request', request => { if (new URL(request.url()).origin !== new URL(testInfo.project.use.baseURL!).origin) external.push(request.url()); });
    const prefix = locale === 'pl' ? '/pl' : '';
    const article = articles.find(item => item.locale === locale)!;
    for (const path of [...paths, articleRoute(article).replace(prefix, '')]) {
      await page.goto(`${prefix}${path}`);
      await expect(page.locator('main h1')).toHaveCount(1);
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        expect(await img.getAttribute('alt')).toBeTruthy();
      }
      if (path === '/projects/' && width === 1440) {
        expect(await page.locator('.index-flagship').evaluate(node => node.getBoundingClientRect().top + scrollY)).toBeLessThan(720);
        const layout = await page.locator('.index-contribution article').evaluate(node => {
          const copy = node.querySelector('div')!.getBoundingClientRect();
          const visual = node.querySelector('figure')!.getBoundingClientRect();
          return { copyWidth: copy.width, visualWidth: visual.width, copyX: copy.x, visualX: visual.x };
        });
        expect(layout.copyWidth).toBeGreaterThan(layout.visualWidth);
        expect(layout.copyX).toBeGreaterThan(layout.visualX);
      }
      if (path === '/experience/') {
        await expect(page.locator('.career-timeline > li')).toHaveCount(12);
        await expect(page.locator('.career-timeline > li').first()).toContainText('2026-04');
        await expect(page.locator('.career-timeline a[href$="/spree-data-and-access/"]')).toHaveCount(0);
        await expect(page.locator('.case-story')).toHaveCount(1);
      }
      if (path === '/projects/pulselens/') {
        await expect(page.locator('main img')).toHaveCount(2);
        await expect(page.locator('.architecture-story')).toContainText('PostgreSQL');
        await expect(page.locator('.architecture-story')).toContainText('ClickHouse');
        await expect(page.locator('#evidence-context')).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      if (process.env.R04_CAPTURE_DIR && testInfo.project.name === 'chromium' && [1440, 390].includes(width)) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `${process.env.R04_CAPTURE_DIR}/${locale}-${path.split('/').filter(Boolean).join('-')}-${width}-${theme}.png`, fullPage: true });
      }
      await page.addStyleTag({ content: ':root { font-size: 200% !important; }' });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.locator('#main-navigation')).toBeVisible();
    }
    expect(external).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  });
}

test('R04 detail, article, CV, contact and tools remain readable without JS or images', async ({ browser, baseURL }, testInfo) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 }, reducedMotion: 'reduce' });
  await context.route('**/visuals/**', route => route.abort());
  const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    for (const path of ['/projects/ai-workflow-feedback/', '/projects/webmcp-tool-history/', '/experience/spree-data-and-access/', '/cv/', '/contact/', '/search/', '/navigator/', '/playground/']) {
      await page.goto(`${baseURL}${prefix}${path}`);
      await expect(page.locator('main h1')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      if (path.startsWith('/projects/') || path.startsWith('/experience/')) await expect(page.locator('#evidence-context')).toBeVisible();
      if (path === '/cv/') await expect(page.locator('a[download]')).toHaveAttribute('href', `${prefix}/cv/szymon-iwacz-cv-${prefix ? 'pl' : 'en'}.pdf`);
      if (path === '/contact/') await expect(page.locator('.contact-destinations a')).toHaveCount(3);
      if (path === '/playground/') await expect(page.locator('[data-lesson]')).toHaveCount(6);
      if (process.env.R04_CAPTURE_DIR && testInfo.project.name === 'chromium' && ['/cv/', '/contact/', '/playground/'].includes(path)) {
        await page.screenshot({ path: `${process.env.R04_CAPTURE_DIR}/${prefix ? 'pl' : 'en'}-${path.slice(1, -1)}-320-nojs.png`, fullPage: true });
      }
    }
    await page.goto(`${baseURL}${prefix}/writing/`);
    await page.locator('.editorial-list h3 a').first().click();
    await expect(page.locator('.article-story')).toBeVisible();
    await expect(page.locator('#article-sources')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await context.close();
});
