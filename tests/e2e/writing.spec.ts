import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { absolute, counterpart, releasePages } from '../../src/lib/release';

test('RV-09 corresponding language routes and explicit English-only state without JS', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4321' });
  const page = await context.newPage();
  const external: string[] = [];
  page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') external.push(request.url()); });
  await page.goto('/writing/');
  await expect(page.getByText('Owner articles unavailable', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Synthetic writing example', exact: true }).click();
  const polish = page.getByRole('navigation', { name: 'Language', exact: true }).getByRole('link', { name: 'Polski', exact: true });
  await polish.focus();
  await expect(polish).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/pl/writing/przykladowa-notatka/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await page.getByRole('link', { name: 'Wszystkie przykłady artykułów', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Przykłady tylko po angielsku' })).toBeVisible();
  const englishOnly = page.getByRole('link', { name: 'English-only synthetic example', exact: true });
  await expect(englishOnly).toHaveAttribute('hreflang', 'en');
  await englishOnly.click();
  await expect(page).toHaveURL('/writing/english-only-example/');
  await expect(page.getByRole('navigation', { name: 'Language', exact: true })).toContainText('Polish translation unavailable');
  await expect(page.getByRole('navigation', { name: 'Language', exact: true }).getByRole('link', { name: 'Polski', exact: true })).toHaveCount(0);
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  expect((await page.goto('/pl/writing/excluded-writing-draft/'))?.status()).toBe(404);
  expect((await page.goto('/pl/writing/english-only-example/'))?.status()).toBe(404);
  expect(external).toEqual([]);
  await context.close();
});

test('XML feeds and sitemap parse, match language and release routes, and escape text', async ({ page }) => {
  for (const [path, kind, expected] of [['/rss.xml', 'item', 2], ['/pl/rss.xml', 'item', 1], ['/sitemap.xml', 'url', releasePages.length]] as const) {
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

test('writing templates preserve fixture metadata, dates, axe, light/dark and 320px reflow', async ({ page }) => {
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
    await expect(page.locator('main time').first()).toHaveAttribute('datetime', '2026-01-02');
    for (const theme of ['light', 'dark']) {
      await page.getByLabel(entry.locale === 'en' ? 'Theme' : 'Motyw', { exact: true }).selectOption(theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      expect((await new AxeBuilder({ page }).analyze()).violations, entry.path).toEqual([]);
    }
  }
});
