import { selectTheme } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { releasePages } from '../../src/lib/release';

// Supplemental layout stress tests, not browser-UI zoom or conformance evidence.
const adjustments = {
  '200% text': 'html { font-size: 200%; }',
  'text spacing': '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }',
};
for (const locale of ['en', 'pl'] as const) for (const [name, css] of Object.entries(adjustments)) {
  test(`actual release reflow with ${name} ${locale}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 320, height: 900 });
    const routes = releasePages.filter(item => item.locale === locale).map(item => item.path);
    if (locale === 'en') routes.push('/404.html');
    for (const route of routes) {
      await page.goto(route);
      await page.addStyleTag({ content: css });
      for (const theme of ['light', 'dark']) {
        await selectTheme(page, theme);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route}, ${name}, ${theme}`).toBeLessThanOrEqual(320);
        // Catch internal prose overflow too; preformatted code has its own named scroll region.
        const overflowing = await page.locator('main p, main li').evaluateAll(nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.textContent));
        expect(overflowing, `${route}, ${name}, ${theme}`).toEqual([]);
      }
    }
  });
}

for (const locale of ['en', 'pl'] as const) {
  const home = locale === 'pl' ? '/pl/' : '/';
  test(`actual search and navigator keyboard status states ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    for (const section of ['search', 'navigator']) {
      await page.goto(`${home}${section}/`);
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await expect(page.locator('#main')).toBeFocused();
      await page.keyboard.press('Tab');
      const query = page.locator('main input[type="search"]');
      await expect(query).toBeFocused();
      await expect(query).toHaveCSS('outline-width', '3px');
      await query.fill('zzzz-no-matching-entry');
      await query.press('Enter');
      const status = page.locator('main [role="status"]');
      await expect(status).toContainText(': 0');
      await expect(status).toHaveAttribute('aria-atomic', 'true');
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      // Traverse native controls to reset with Tab, then activate with the keyboard.
      if (section === 'search') await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await expect(page.locator('main button[type="reset"]')).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(query).toBeFocused();
      await expect(query).toHaveValue('');
      await expect(status).not.toContainText(': 0');
    }
  });

  test(`enlarged factual lists wrap without JavaScript ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
    const page = await context.newPage();
    for (const section of ['search', 'projects', 'experience']) {
      await page.goto(`http://127.0.0.1:4321${home}${section}/`);
      // Style-tag load signaling requires page JS; set the style through the test harness.
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), section).toBeLessThanOrEqual(320);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main ol > li').first()).toBeVisible();
    }
    await context.close();
  });
}
