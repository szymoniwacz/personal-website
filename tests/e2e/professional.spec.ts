import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import input from '../../src/content/professional.json' with { type: 'json' };
import { coreRoute, releaseCore } from '../../src/lib/core';
const professional = releaseCore(input);

for (const locale of ['en', 'pl'] as const) {
  test(`cleared chronology, case, source and language journeys without JavaScript ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    const prefix = locale === 'pl' ? '/pl' : '';
    const otherPrefix = locale === 'pl' ? '' : '/pl';
    const requests: string[] = [];
    page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') requests.push(request.url()); });
    await page.goto(`${prefix}/`);
    await expect(page.getByRole('link', { name: professional.items.find(item => item.id === `case-05-${locale}`)!.title, exact: true })).toBeVisible();
    await page.goto(`${prefix}/experience/`);
    const chronology = professional.items.filter(item => item.locale === locale);
    for (const item of chronology) await expect(page.getByRole('link', { name: item.title, exact: true })).toHaveAttribute('href', coreRoute(item));
    await expect(page.getByText(locale === 'pl' ? 'Pozostałe studia przypadku · niedostępne' : 'Other case studies · unavailable', { exact: true })).toBeVisible();
    await page.goto(`${prefix}/experience/independent-engineering/`);
    await expect(page.locator('time[datetime="2026-04"]')).toBeVisible();
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'obecnie' : 'present');
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'bez niezależnej weryfikacji' : 'without independent employment verification');
    expect(await page.locator('time[datetime="null"], time[datetime="2026-04-01"]').count()).toBe(0);
    await openLanguage(page);
    await page.getByRole('link', { name: locale === 'pl' ? 'English' : 'Polski', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${otherPrefix}/experience/independent-engineering/$`));
    await page.goto(`${prefix}/experience/spree-data-and-access/`);
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'wyłącznego autorstwa kodu' : 'sole code authorship');
    await expect(page.locator('#sources li')).toHaveCount(3);
    await page.locator('#sources a').first().click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/evidence/#source-src-047-${locale}$`));
    await expect(page.locator(`a[href="https://github.com/spree/spree/pull/11182"]`)).toHaveAttribute('rel', 'noreferrer');
    await page.goto(`${prefix}/cv/`);
    await expect(page.locator('[data-public-cv]')).toContainText('2026-12-05.2');
    await expect(page.locator('a[download]')).toHaveCount(1);
    await page.goto(`${prefix}/contact/`);
    await expect(page.locator('a[href="mailto:szymon@iwacz.pl"]')).toBeVisible();
    expect(requests).toEqual([]);
    await context.close();
  });
  for (const theme of ['light', 'dark']) {
    test(`factual detail axe, month dates and 320px reflow ${locale} ${theme}`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize({ width: 320, height: 900 });
      for (const item of professional.items.filter(item => item.locale === locale)) {
        await page.goto(coreRoute(item));
        await selectTheme(page, theme);
        await expect(page.locator('main h1')).toHaveText(item.title);
        await expect(page.locator('main')).not.toContainText(locale === 'pl' ? 'Wyłącznie fikcja' : 'Fiction only');
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        expect((await new AxeBuilder({ page }).analyze()).violations, item.id).toEqual([]);
        await expect(page.locator('link[rel="alternate"][hreflang="' + (locale === 'pl' ? 'en' : 'pl') + '"]')).toHaveCount(1);
      }
    });
  }
}
