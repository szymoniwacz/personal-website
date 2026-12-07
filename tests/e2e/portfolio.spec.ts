import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { core } from '../../src/lib/core-registry';
import { coreRoute } from '../../src/lib/core';

for (const locale of ['en', 'pl'] as const) {
  const prefix = locale === 'pl' ? '/pl' : '';
  test(`factual project/source/counterpart journeys remain static ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    const remote: string[] = [];
    page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') remote.push(request.url()); });
    await page.goto(`${prefix}/projects/`);
    await expect(page.locator('[data-project-filters]')).toBeHidden();
    await expect(page.locator('[data-project-list] > li')).toHaveCount(8);
    await expect(page.locator('a[href^="https://github.com/"]')).toHaveCount(8);
    await page.getByRole('link', { name: 'PulseLens', exact: true }).click();
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'Okres projektu nieustalony' : 'Project period unknown');
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'Demonstrator' : 'Demo');
    await expect(page.locator('time[datetime="null"]')).toHaveCount(0);
    await openLanguage(page);
    await page.getByRole('link', { name: locale === 'pl' ? 'English' : 'Polski', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${locale === 'pl' ? '' : '/pl'}/projects/pulselens/$`));
    await page.goto(`${prefix}/projects/webmcp-tool-history/`);
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'Miesiąc scalenia PR: 2026-10' : 'PR merge month: 2026-10');
    await page.locator('#sources a').first().click();
    await expect(page.locator('a[href="https://github.com/GoogleChromeLabs/webmcp-extension/pull/82"]')).toHaveAttribute('rel', 'noreferrer');
    await page.goto(`${prefix}/projects/spree-maxio-contributions/`);
    await expect(page.locator('main')).toContainText('Fork');
    await expect(page.locator(`a[href="${prefix}/experience/spree-data-and-access/"]`)).toHaveCount(1);
    await page.goto(`${prefix}/projects/durly/`);
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'Sterowanie ładowaniem jest odłożone' : 'Charging control is deferred');
    await page.goto(`${prefix}/search/`);
    await page.getByRole('link', { name: 'SafeLog AI', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/projects/safelog-ai/$`));
    expect(remote).toEqual([]);
    await context.close();
  });
  test(`project filters include factual maturity, empty/reset and local search ${locale}`, async ({ page }) => {
    const requests: string[] = [];
    page.on('request', request => requests.push(request.url()));
    await page.goto(`${prefix}/projects/`);
    await page.locator('#project-maturity').selectOption('experiment');
    await expect(page.locator('[data-project-list] > li:visible')).toHaveCount(2);
    await page.locator('#project-stack').selectOption('Swift');
    await expect(page.getByRole('link', { name: 'Durly', exact: true })).toBeVisible();
    await page.locator('#project-maturity').selectOption('prototype');
    await expect(page.locator('[data-project-empty]')).toBeVisible();
    await page.getByRole('button', { name: locale === 'pl' ? 'Wyczyść filtry' : 'Reset filters', exact: true }).click();
    await expect(page.locator('[data-project-list] > li:visible')).toHaveCount(8);
    await page.goto(`${prefix}/search/`);
    const query = page.getByLabel(locale === 'pl' ? 'Szukaj w treści' : 'Search content', { exact: true });
    await page.getByLabel(locale === 'pl' ? 'Rodzaj treści' : 'Content type', { exact: true }).selectOption('project');
    await query.fill('PulseLens'); await query.press('Enter');
    await expect(page.locator('[data-search-entry]:visible')).toHaveCount(1);
    expect(requests.every(url => new URL(url).hostname === '127.0.0.1')).toBe(true);
  });
  for (const theme of ['light', 'dark']) {
    test(`factual project output axe and 320px reflow ${locale} ${theme}`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize({ width: 320, height: 900 });
      for (const item of core.items.filter(item => item.locale === locale && item.kind === 'project' && item.maturity === 'factual')) {
        await page.goto(coreRoute(item));
        await selectTheme(page, theme);
        await expect(page.locator('main h1')).toHaveText(item.title);
        await expect(page.locator('main')).not.toContainText(locale === 'pl' ? 'Wyłącznie fikcja' : 'Fiction only');
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        expect((await new AxeBuilder({ page }).analyze()).violations, item.id).toEqual([]);
      }
    });
  }
}
