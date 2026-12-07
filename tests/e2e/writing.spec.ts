import { openLanguage, selectTheme } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { absolute, counterpart, releasePages } from '../../src/lib/release';

test('RV-09 factual articles, localized sources and counterparts work without JS', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage(); const external: string[] = [];
  page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') external.push(request.url()); });
  for (const locale of ['en', 'pl'] as const) {
    const prefix = locale === 'pl' ? '/pl' : '';
    await page.goto(`${prefix}/`);
    await page.getByRole('link', { name: locale === 'pl' ? 'Prostota w architekturze backendu' : 'Choosing simplicity in backend architecture', exact: true }).click();
    await expect(page.locator('main')).toContainText('Szymon Iwacz');
    await expect(page.locator('main')).toContainText(locale === 'pl' ? 'Data publikacji na stronie nie została ustalona' : 'Website publication date has not been set');
    await page.locator('#article-sources + ul').getByRole('link', { name: 'PulseLens', exact: true }).click();
    await expect(page).toHaveURL(`${prefix}/projects/pulselens/`);
  }
  await page.goto('/writing/');
  await expect(page.locator('.editorial-list li')).toHaveCount(3);
  await expect(page.locator('main')).not.toContainText('Synthetic');
  await page.getByRole('link', { name: 'Engineering beyond passing tests', exact: true }).click();
  await openLanguage(page);
  const polish = page.getByRole('navigation', { name: 'Language', exact: true }).getByRole('link', { name: 'Polski', exact: true });
  await polish.focus(); await expect(polish).toBeFocused(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/pl/writing/inzynieria-to-wiecej-niz-zielone-testy/');
  await page.locator('#article-sources + ul').getByRole('link', { name: 'Jak pracuję', exact: true }).click();
  await expect(page.locator('#principles-title')).toBeVisible();
  for (const path of ['/writing/example-note/', '/writing/english-only-example/', '/pl/writing/excluded-writing-draft/']) expect((await page.goto(path))?.status()).toBe(404);
  expect(external).toEqual([]); await context.close();
});

test('XML feeds and sitemap parse, match language and release routes, and escape text', async ({ page }) => {
  for (const [path, kind, expected] of [['/rss.xml', 'item', 3], ['/pl/rss.xml', 'item', 3], ['/sitemap.xml', 'url', releasePages.length]] as const) {
    const response = await page.request.get(path);
    expect(response.ok()).toBe(true);
    const source = await response.text();
    const result = await page.evaluate(({ source, kind }) => {
      const document = new DOMParser().parseFromString(source, 'application/xml');
      return { errors: document.querySelectorAll('parsererror').length, count: document.getElementsByTagName(kind).length, language: document.querySelector('language')?.textContent, links: [...document.getElementsByTagName('loc')].map(node => node.textContent) };
    }, { source, kind });
    expect(result.errors).toBe(0);
    expect(result.count).toBe(expected);
    if (kind === 'item') expect(result.language).toBe(path.startsWith('/pl/') ? 'pl' : 'en');
    else expect(result.links).toEqual(releasePages.map(item => absolute(item.path)));
    expect(source).not.toMatch(/DRAFT-SENTINEL|excluded-writing-draft/);
  }
});

test('writing templates preserve factual metadata, dates, axe, light/dark and 320px reflow', async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  for (const entry of releasePages.filter(item => item.translationKey === 'writing' || item.translationKey.startsWith('article:'))) {
    await page.goto(entry.path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', absolute(entry.path));
    const other = counterpart(entry);
    if (other) {
      await expect(page.locator(`link[hreflang="${other.locale}"]`)).toHaveAttribute('href', absolute(other.path));
      await expect(page.locator(`link[hreflang="${entry.locale}"]`)).toHaveAttribute('href', absolute(entry.path));
    }
    else await expect(page.locator('link[hreflang]')).toHaveCount(0);
    await expect(page.locator('html')).toHaveAttribute('lang', entry.locale);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main time').first()).toHaveAttribute('datetime', '2026-12-05');
    for (const theme of ['light', 'dark']) {
      await selectTheme(page, theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      expect((await new AxeBuilder({ page }).analyze()).violations, entry.path).toEqual([]);
    }
  }
});
