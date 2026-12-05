import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'pl'] as const) {
  const prefix = locale === 'pl' ? '/pl' : '';
  test(`factual home/About/source and counterpart journey without JavaScript ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    const remote: string[] = [];
    page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') remote.push(request.url()); });
    await page.goto(`${prefix}/`);
    await expect(page.locator('main h1')).toHaveText(locale === 'en' ? 'Engineering beyond code.' : 'Inżynieria to więcej niż kod.');
    await expect(page.locator('.hero')).toContainText('Senior Software Engineer');
    expect(await page.locator('[data-featured-work]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-featured-work')))).toEqual(['proj-01', 'proj-03', 'oss-01']);
    await expect(page.locator('.hero')).not.toContainText(locale === 'en' ? 'Foundation fixture' : 'Syntetyczny szkielet');
    await page.getByRole('link', { name: locale === 'en' ? 'More about me' : 'Więcej o mnie', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/about/$`));
    await expect(page.locator('main')).toContainText(locale === 'en' ? "I've worked with Ruby on Rails since 2009" : 'Pracuję z Ruby on Rails od 2009 roku');
    await expect(page.locator('main')).toContainText('2007–2011');
    await expect(page.locator('main img, main iframe, main form')).toHaveCount(0);
    await page.getByRole('link', { name: locale === 'en' ? 'Polski' : 'English', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${locale === 'en' ? '/pl' : ''}/about/$`));
    await page.goto(`${prefix}/about/`);
    await page.locator('#identity-sources a[href$="#source-identity-krakow2013-' + locale + '"]').click();
    await expect(page.locator('a[href="https://railsgirls.com/krakow2013.html"]')).toHaveAttribute('rel', 'noreferrer');
    await page.goto(`${prefix}/cv/`);
    await expect(page.locator('[data-public-cv]')).toContainText('2026-12-05.2');
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(1);
    expect(remote).toEqual([]);
    await context.close();
  });
  for (const theme of ['light', 'dark']) {
    test(`identity pages and evidence axe/keyboard/reflow ${locale} ${theme}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width: 320, height: 900 });
      for (const route of [`${prefix}/`, `${prefix}/about/`, `${prefix}/evidence/`]) {
        await page.goto(route);
        await page.getByLabel(locale === 'en' ? 'Theme' : 'Motyw', { exact: true }).selectOption(theme);
        await expect(page.locator('main h1')).toHaveCount(1);
        expect((await new AxeBuilder({ page }).analyze()).violations, route).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
      }
      await page.goto(`${prefix}/`);
      const action = page.getByRole('link', { name: locale === 'en' ? 'Explore my work' : 'Zobacz moje projekty', exact: true });
      await action.focus(); await expect(action).toBeFocused(); await expect(action).toHaveCSS('outline-width', '3px');
      await action.press('Enter'); await expect(page).toHaveURL(new RegExp(`${prefix}/#selected-work$`));
    });
  }
}
