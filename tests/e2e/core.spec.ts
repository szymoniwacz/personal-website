import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import corpus from '../../src/content/core.json' with { type: 'json' };
import { coreRoute, releaseCore, sectionRoute, sections } from '../../src/lib/core';
const released = releaseCore(corpus);

test('RV-01/02/03/05/06/07/08/10 desk-derived paths work without JS', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const external: string[] = [];
  await page.route('**/*', route => {
    if (new URL(route.request().url()).hostname !== '127.0.0.1') { external.push(route.request().url()); return route.abort(); }
    return route.continue();
  });
  await page.goto('http://127.0.0.1:4321/');
  const nav = page.getByRole('navigation', { name: 'Main', exact: true });
  await nav.getByRole('link', { name: 'Experience', exact: true }).click();
  await page.getByRole('link', { name: 'Example role', exact: true }).click();
  await expect(page.getByText('Fictional backend developer role', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Example decision', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Decision and trade-offs', exact: true })).toBeVisible();
  await expect(page.getByText(/compare bounded retries/)).toBeVisible();
  await expect(page.getByText(/No measured outcome/)).toBeVisible();
  await page.getByRole('link', { name: 'Example fork', exact: true }).click();
  await expect(page.getByText('Fork · does not imply upstream authorship', { exact: true })).toBeVisible();
  for (const term of ['Individual', 'Team', 'AI']) await expect(page.locator('dt').filter({ hasText: new RegExp(`^${term}$`) })).toBeVisible();
  await expect(page.getByText(/human remains responsible/)).toBeVisible();
  await page.getByRole('link', { name: 'Upstream · synthetic source', exact: true }).click();
  await expect(page.locator('#source-synthetic-upstream-en')).toBeVisible();
  await expect(page.locator('#source-synthetic-upstream-en')).toContainText('not evidence');
  await nav.getByRole('link', { name: 'CV', exact: true }).click();
  await expect(page.locator('[data-public-cv]')).toBeVisible();
  expect(await page.locator('a[href$=".pdf"]').count()).toBe(1);
  await page.getByRole('link', { name: 'Example CV', exact: true }).click();
  await expect(page.getByText('Synthetic example · not Szymon’s history', { exact: true })).toBeVisible();
  await expect(page.getByText(/fixture-v1/)).toBeVisible();
  await nav.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Email', exact: true })).toHaveAttribute('href', 'mailto:szymon@iwacz.pl');
  expect(await page.locator('form, iframe').count()).toBe(0);
  await nav.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'About me', exact: true })).toBeVisible();
  await expect(page.getByText(/Owner-reported; original diploma not inspected/)).toBeVisible();
  expect(await page.locator('img').count()).toBe(0);
  expect(external).toEqual([]);
  await context.close();
});

for (const locale of ['en', 'pl'] as const) {
  for (const theme of ['light', 'dark']) {
    test(`core templates preserve ${locale}, ${theme}, links, axe and 320px reflow`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width: 320, height: 900 });
      for (const route of [...sections.map(section => sectionRoute(locale, section)), ...released.items.filter(item => item.locale === locale).map(coreRoute)]) {
        await page.goto(route);
        await page.getByLabel(locale === 'en' ? 'Theme' : 'Motyw', { exact: true }).selectOption(theme);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('main h1')).toHaveCount(1);
        const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id));
        expect(new Set(ids).size, `Duplicate DOM IDs in ${route}`).toBe(ids.length);
        await expect(page.locator('main')).not.toContainText('CORE-DRAFT-SENTINEL');
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
        expect((await new AxeBuilder({ page }).analyze()).violations, route).toEqual([]);
        const alternate = await page.locator(`link[rel="alternate"][hreflang="${locale === 'en' ? 'pl' : 'en'}"]`).getAttribute('href');
        expect(alternate).toBeTruthy();
        await page.goto(new URL(alternate!).pathname);
        await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'pl' : 'en');
      }
    });
  }
}

test('excluded content never receives a route', async ({ page }) => {
  const response = await page.goto('/experience/excluded-core-draft/');
  expect(response?.status()).toBe(404);
});

test('G09 canonical case routes and uncleared-material states work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const locale of ['en', 'pl'] as const) {
    const prefix = locale === 'pl' ? '/pl' : '';
    await page.goto(`${prefix}/experience/`);
    await expect(page.getByText(locale === 'pl' ? 'Nie zatwierdzono pozostałych studiów przypadku. Ich brak nie oznacza braku doświadczenia.' : 'Other case studies are not cleared for publication. Their absence makes no claim about experience.', { exact: true })).toBeVisible();
    const item = released.items.find(item => item.locale === locale && item.kind === 'case')!;
    await page.getByRole('link', { name: item.title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/experience/${item.slug}/$`));
    await page.locator('.breadcrumb a').click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/experience/$`));
    const response = await page.goto(`${prefix}/cases/${item.slug}/`);
    expect(response?.status()).toBe(404);
  }
  await context.close();
});
