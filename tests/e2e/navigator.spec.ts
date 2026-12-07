import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('keyboard FAQ matching, ambiguity, unknown/reset and source navigation stay local', async ({ page }) => {
  const requests: string[] = []; page.on('request', request => requests.push(request.url()));
  await page.goto('/navigator/');
  const query = page.getByLabel('Find an evidence topic', { exact: true });
  await expect(query).toBeVisible(); await query.focus(); await page.keyboard.type('SQL'); await page.keyboard.press('Enter');
  const status = page.locator('[data-navigator-status]');
  await expect(status).toContainText('One prepared topic');
  await expect(page.locator('[data-topic]:visible')).toHaveCount(1);
  await expect(page.locator('[data-topic="database"]')).toContainText('synchronous ingestion');
  await query.fill('PulseLens'); await query.press('Enter'); await expect(status).toContainText('Several topics');
  await query.fill('<img src=x onerror=alert(1)>'); await query.press('Enter');
  await expect(status).toContainText('Unknown'); await expect(page.locator('[data-topic]:visible')).toHaveCount(0);
  await expect(page.locator('main img')).toHaveCount(0);
  await expect(page).toHaveURL('/navigator/');
  await page.getByRole('button', { name: 'Reset', exact: true }).focus(); await page.keyboard.press('Enter');
  await expect(query).toBeFocused(); await expect(query).toHaveValue('');
  await expect(page.locator('[data-topic]:visible')).toHaveCount(4); await expect(status).toContainText('Browse all');
  await query.fill('contribution'); await query.press('Enter');
  await expect(page.locator('[data-topic="contribution"]')).toContainText('does not imply upstream authorship');
  await page.locator('[data-topic="contribution"] li a').first().click();
  await expect(page).toHaveURL(/\/evidence\/#source-/);
  expect(requests.every(url => new URL(url).hostname === '127.0.0.1' && !url.includes('?'))).toBe(true);
  expect(await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie]))).not.toMatch(/SQL|contribution|onerror/);
});

for (const prefix of ['', '/pl']) for (const theme of ['light', 'dark']) {
  test(`navigator locale, keyboard and axe/reflow ${prefix || 'en'} ${theme}`, async ({ page }) => {
    const pl = !!prefix;
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(`${prefix}/navigator/`); await selectTheme(page, theme);
    const query = page.getByLabel(pl ? 'Znajdź temat dowodów' : 'Find an evidence topic', { exact: true });
    await query.fill('AI'); await query.press('Enter');
    await expect(page.locator('[data-topic="ai"]')).toContainText(pl ? 'nie został ustalony' : 'not established');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await query.fill('unknown-credential'); await query.press('Enter');
    await expect(page.locator('[data-navigator-status]')).toContainText(pl ? 'Nie wiadomo' : 'Unknown');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.getByRole('button', { name: pl ? 'Resetuj' : 'Reset', exact: true }).click();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await openLanguage(page);
    await page.getByRole('navigation', { name: pl ? 'Język' : 'Language', exact: true }).getByRole('link', { name: pl ? 'English' : 'Polski', exact: true }).click();
    await expect(page).toHaveURL(pl ? '/navigator/' : '/pl/navigator/');
  });
}

test('static FAQ excerpts, source routes and wider index work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4321' }); const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    await page.goto(`${prefix}/navigator/`);
    await expect(page.locator('[data-navigator] form')).toBeHidden();
    await expect(page.locator('[data-topic]:visible')).toHaveCount(4);
    await expect(page.locator('[data-topic="database"]')).toContainText(prefix ? 'metadane' : 'metadata');
    await page.locator('[data-topic="contribution"]').getByRole('link').first().click();
    await expect(page).toHaveURL(`${prefix}/projects/spree-maxio-contributions/`);
    await page.goto(`${prefix}/navigator/`);
    await page.locator('[aria-labelledby="navigator-routes"]').getByRole('link').first().click(); await expect(page).toHaveURL(`${prefix}/search/`);
  }
  await context.close();
});

test('blocked enhancement leaves all prepared source excerpts and ordinary links usable', async ({ page }) => {
  await page.route('**/*.js', route => route.abort());
  await page.goto('/navigator/');
  await expect(page.locator('[data-navigator] form')).toBeHidden();
  await expect(page.locator('[data-topic]:visible')).toHaveCount(4);
  await page.locator('[data-topic="database"] li a').first().click();
  await expect(page).toHaveURL(/\/evidence\/#source-portfolio-pulselens-en/);
});
