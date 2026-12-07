import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark'] as const) for (const width of [1440, 768, 390, 320]) {
  test(`R03 rendered hierarchy and assets ${locale} ${theme} ${width}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ colorScheme: theme });
    const external: string[] = [];
    page.on('request', request => { if (new URL(request.url()).origin !== new URL(testInfo.project.use.baseURL!).origin) external.push(request.url()); });
    await page.goto(locale === 'pl' ? '/pl/' : '/');
    await expect(page.locator('.hero h1')).toHaveText('Szymon Iwacz');
    if (width === 1440) expect(await page.locator('main.container').evaluate(node => node.getBoundingClientRect().width)).toBe(1168);
    await expect(page.locator('.hero-role')).toHaveCount(1);
    expect(await page.locator('.hero').evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBe(width >= 768 ? 18 : 17);
    expect(await page.locator('.home-visual figcaption').first().evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(14);
    if ([1440, 390, 320].includes(width)) {
      expect(await page.locator('.focus-list').evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length)).toBe(width === 320 ? 1 : 2);
    }
    await expect(page.locator('#main-navigation')).toBeVisible();
    await expect(page.locator('.focus-list > div')).toHaveCount(4);
    await expect(page.locator('.delivery-graphic li')).toHaveCount(3);
    await expect(page.locator('.home-history li')).toHaveCount(4);
    await expect(page.locator('.home-history li').first()).toContainText('2026-04');
    for (const img of await page.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      expect(await img.getAttribute('alt')).toBeTruthy();
      const dimensions = await img.evaluate(node => { const i = node as HTMLImageElement; return { width: i.naturalWidth, height: i.naturalHeight, expectedWidth: i.parentElement!.querySelector('source')!.getAttribute('width'), expectedHeight: i.parentElement!.querySelector('source')!.getAttribute('height'), desktopWidth: i.width ? i.getAttribute('width') : '', desktopHeight: i.getAttribute('height') }; });
      if (width <= 600) {
        expect(dimensions.width).toBe(Number(dimensions.expectedWidth));
        expect(dimensions.height).toBe(Number(dimensions.expectedHeight));
      } else {
        expect(dimensions.width).toBe(Number(dimensions.desktopWidth));
        expect(dimensions.height).toBe(Number(dimensions.desktopHeight));
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.evaluate(() => scrollTo(0, 0));
    if (process.env.R03_CAPTURE_DIR && testInfo.project.name === 'chromium' && [1440, 390].includes(width)) {
      await page.screenshot({ path: `${process.env.R03_CAPTURE_DIR}/${locale}-${width}-${theme}.png`, fullPage: true });
    }
    await page.addStyleTag({ content: ':root { font-size: 200% !important; }' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.R03_ENLARGED_CAPTURE_DIR && testInfo.project.name === 'chromium' && [1440, 390].includes(width)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${process.env.R03_ENLARGED_CAPTURE_DIR}/${locale}-${width}-${theme}-200.png`, fullPage: false });
    }
    for (const selector of ['.hero', '.home-project', '.home-history', '.home-about', '.contact-invitation']) {
      await expect(page.locator(selector).first()).toBeVisible();
    }
    expect(external).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  });
}

test('meaning and project paths survive blocked images and no JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 1000 } });
  await context.route('**/visuals/**', route => route.abort());
  const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    await page.goto(`${baseURL}${prefix}/`);
    await expect(page.locator('#main-navigation a')).toHaveCount(5);
    await expect(page.locator('.hero .actions a')).toHaveCount(2);
    await expect(page.locator('.flagship')).toContainText('ClickHouse');
    await expect(page.locator('.home-visual figcaption').first()).toContainText(prefix ? 'syntetyczne' : 'synthetic');
    await page.locator('.flagship h3 a').click();
    await expect(page).toHaveURL(`${baseURL}${prefix}/projects/pulselens/`);
  }
  await context.close();
});
