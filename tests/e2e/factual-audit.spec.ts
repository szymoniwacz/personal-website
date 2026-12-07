import { selectTheme } from './header-helpers';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark']) for (const width of [320, 1280]) {
  test(`factual record hierarchy, spacing and action targets ${locale} ${theme} ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const home = locale === 'pl' ? '/pl/' : '/';
    await page.goto(home);
    await selectTheme(page, theme);
    for (const action of await page.locator('.hero .actions a').all()) {
      const box = await action.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    await page.goto(`${home}experience/`);
    const notice = await page.locator('main .notice').boundingBox();
    const section = await page.locator('main section[aria-labelledby="case-title"]').boundingBox();
    expect(notice!.y - section!.y - section!.height).toBeGreaterThanOrEqual(31);
    await page.goto(`${home}projects/pulselens/`);
    const evidence = page.locator('#evidence-context');
    await expect(evidence.getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(evidence.getByRole('heading', { level: 3 })).toHaveCount(2);
    const label = await page.locator('.core-detail .detail-facts > dl dt').first().boundingBox();
    const value = await page.locator('.core-detail .detail-facts > dl dd').first().boundingBox();
    if (width >= 640) {
      expect(value!.x).toBeGreaterThan(label!.x + label!.width);
      expect(Math.abs(value!.y - label!.y)).toBeLessThan(1);
    } else expect(value!.y).toBeGreaterThanOrEqual(label!.y + label!.height);
    for (const route of ['projects/', 'writing/', 'evidence/', 'navigator/', 'cv/']) {
      await page.goto(`${home}${route}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const entries = page.locator('.editorial-list > li, [data-project-list] > li, .panel');
      if (await entries.count() > 1) {
        const first = await entries.nth(0).boundingBox();
        const second = await entries.nth(1).boundingBox();
        if (route === 'writing/' || route === 'projects/') {
          // Editorial rows now share a divider; padding separates their content.
          expect(second!.y - first!.y - first!.height).toBeGreaterThanOrEqual(0);
          expect(await entries.nth(1).evaluate(node => parseFloat(getComputedStyle(node).paddingTop))).toBeGreaterThanOrEqual(24);
        } else expect(second!.y - first!.y - first!.height).toBeGreaterThanOrEqual(23);
      }
    }
  });
}
