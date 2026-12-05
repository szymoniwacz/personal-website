import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('Polish type names localize options and result metadata while filters retain stable values', async ({ page }) => {
  await page.goto('/pl/search/');
  const kind = page.getByLabel('Rodzaj treści', { exact: true });
  await expect(kind.locator('option')).toHaveText(['Wszystkie', 'Biografia', 'Studium przypadku', 'CV', 'Doświadczenie', 'Przykład testowy', 'Projekt', 'Artykuł']);
  await kind.selectOption({ label: 'Projekt' });
  await expect(kind).toHaveValue('project');
  await expect(page.getByRole('status')).toHaveText('Wyniki: 9');
  for (const meta of await page.locator('[data-search-entry]:visible .meta').allTextContents()) expect(meta).toContain('Projekt ·');
  await kind.selectOption({ label: 'Studium przypadku' });
  await expect(page.getByRole('status')).toHaveText('Wyniki: 2');
  await expect(page.locator('[data-search-entry]:visible .meta')).toContainText(['Studium przypadku ·', 'Studium przypadku ·']);
  await expect(page.getByRole('link', { name: 'Spree: ewolucja danych i granice dostępu', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Wyczyść', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Wyniki: 31');
  await page.getByRole('link', { name: 'Przykładowy fork', exact: true }).click();
  await expect(page).toHaveURL('/pl/projects/example-fork/');
});

test('local search keyboard query, type, reset and no-result states do not send or store queries', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto('/search/');
  const initial = await page.locator('[data-search-entry]:visible').count();
  expect(initial).toBeGreaterThan(0);
  const query = page.getByLabel('Search content', { exact: true });
  await query.fill('passing tests'); await query.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Results: 1');
  await expect(page.getByRole('link', { name: 'Engineering beyond passing tests', exact: true })).toBeVisible();
  await page.getByLabel('Content type', { exact: true }).selectOption('project');
  await expect(page.getByText('No results. Try other words or reset filters.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Reset', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(query).toBeFocused(); await expect(query).toHaveValue('');
  await expect(page.getByRole('status')).toHaveText(`Results: ${initial}`);
  await query.fill('<img src=x onerror=alert(1)>'); await query.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Results: 0');
  await expect(page.locator('main img')).toHaveCount(0);
  expect(page.url()).toBe('http://127.0.0.1:4321/search/');
  expect(requests.every(url => new URL(url).hostname === '127.0.0.1' && !url.includes('?'))).toBe(true);
  expect(await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie]))).not.toContain('onerror');
});

test('locale search, portfolio filters and reviewed snapshots remain accessible at 320px in both themes', async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  for (const locale of ['en', 'pl']) {
    const prefix = locale === 'pl' ? '/pl' : '';
    await page.goto(`${prefix}/search/`);
    const query = page.getByLabel(locale === 'pl' ? 'Szukaj w treści' : 'Search content', { exact: true });
    await query.fill(locale === 'pl' ? 'prostota' : 'simplicity'); await query.press('Enter');
    expect(await page.locator('[data-search-entry]:visible').count()).toBeGreaterThan(0);
    for (const theme of ['light', 'dark']) {
      await page.getByLabel(locale === 'pl' ? 'Motyw' : 'Theme', { exact: true }).selectOption(theme);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    await page.goto(`${prefix}/projects/`);
    await page.getByLabel(locale === 'pl' ? 'Technologie' : 'Technology', { exact: true }).selectOption('Ruby');
    await expect(page.locator('[data-project-count]')).toHaveText(`${locale === 'pl' ? 'Projekty' : 'Projects'}: 6`);
    await page.getByRole('button', { name: locale === 'pl' ? 'Wyczyść filtry' : 'Reset filters', exact: true }).click();
    await expect(page.locator('[data-project-filters] select').first()).toHaveValue('');
    await expect(page.locator('a[href="https://github.com/szymoniwacz/pulselens"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/szymoniwacz/durly"]')).toHaveCount(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test('no-JS static index, conventional result routes, portfolio and language counterparts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4321' });
  const page = await context.newPage();
  await page.goto('/search/');
  await expect(page.getByRole('search')).toBeHidden();
  await expect(page.locator('[data-search-entry]')).toHaveCount(31);
  await page.getByRole('link', { name: 'Example fork', exact: true }).click();
  await expect(page).toHaveURL('/projects/example-fork/');
  await page.goto('/projects/');
  await expect(page.locator('[data-project-filters]')).toBeHidden();
  await expect(page.getByRole('link', { name: 'Example fork', exact: true })).toBeVisible();
  await page.goto('/search/');
  await page.getByRole('navigation', { name: 'Language', exact: true }).getByRole('link', { name: 'Polski', exact: true }).click();
  await expect(page).toHaveURL('/pl/search/');
  await expect(page.locator('[data-search-entry]')).toHaveCount(31);
  await expect(page.locator('main')).not.toContainText('SENTINEL');
  await context.close();
});
