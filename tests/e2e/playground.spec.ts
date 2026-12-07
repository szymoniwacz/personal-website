import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('optional controls load only on request; keyboard terminal, Ruby, analytics and reset stay local', async ({ page }) => {
  const requests: string[] = []; page.on('request', request => requests.push(request.url()));
  await page.goto('/playground/');
  // Guard the Firefox cross-world ARIA reflection regression behind the tooling pin.
  expect(await page.locator('#terminal').evaluate(element => element.ariaLabelledByElements?.map(label => label.id))).toEqual(['terminal-title']);
  await expect(page.getByRole('region', { name: 'Allowlisted terminal explorer', exact: true })).toBeVisible();
  const before = requests.filter(url => url.endsWith('.js'));
  expect(before.some(url => /\/playground\.[^/]+\.js$/.test(url))).toBe(false);
  await expect(page.locator('[data-demo-form]:visible')).toHaveCount(0);
  await page.getByRole('button', { name: 'Load local controls', exact: true }).focus();
  await page.keyboard.press('Enter');
  const command = page.getByLabel('Command', { exact: true }); await expect(command).toBeFocused();
  const terminal = page.locator('[data-demo-form="terminal"]');
  await command.fill('skills'); await command.press('Enter');
  await expect(terminal.getByRole('status')).toContainText('not an assessment of owner skill');
  await command.fill('<img src=x onerror=alert(1)>'); await command.press('Enter');
  await expect(terminal.getByRole('status')).toContainText('Unknown command');
  await expect(page.locator('main img')).toHaveCount(0);
  await command.fill('clear'); await command.press('Enter'); await expect(terminal.getByRole('status')).toBeEmpty();
  await terminal.getByRole('button', { name: 'Reset', exact: true }).focus(); await page.keyboard.press('Enter');
  await expect(command).toBeFocused(); await expect(command).toHaveValue('help');
  const ruby = page.locator('[data-demo-form="ruby"]');
  await page.getByLabel('Ruby example', { exact: true }).selectOption('1'); await ruby.getByRole('button', { name: 'Show prepared output', exact: true }).click();
  await expect(ruby.getByRole('status')).toContainText('=> []');
  await ruby.getByRole('button', { name: 'Reset', exact: true }).click(); await expect(ruby.getByRole('status')).toContainText('[2, 4, 6]');
  const analytics = page.locator('[data-demo-form="analytics"]');
  await page.getByLabel('Synthetic category', { exact: true }).selectOption('missing'); await analytics.getByRole('button', { name: 'Show synthetic count', exact: true }).click();
  await expect(analytics.getByRole('status')).toContainText('0 / 10 (0%)');
  await analytics.getByRole('button', { name: 'Reset', exact: true }).click(); await expect(analytics.getByRole('status')).toContainText('10 / 10 (100%)');
  expect(requests.filter(url => url.endsWith('.js')).length).toBeGreaterThan(before.length);
  expect(requests.filter(url => /\/playground\.[^/]+\.js$/.test(url))).toHaveLength(1);
  expect(requests.every(url => new URL(url).hostname === '127.0.0.1' && !url.includes('?'))).toBe(true);
  expect(await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie]))).not.toContain('onerror');
});

test('RV-04/05/10: prepared queries, retry bounds, migration failure/recovery and bilingual limitations', async ({ page }) => {
  await page.goto('/playground/'); await page.getByRole('button', { name: 'Load local controls', exact: true }).click();
  const queries = page.locator('[data-demo-form="queries"]');
  await page.getByLabel('Prepared query', { exact: true }).selectOption('2');
  await queries.getByRole('button', { name: 'Show synthetic query count', exact: true }).click();
  await expect(queries.getByRole('status')).toContainText('Synthetic query count: 2');
  const retry = page.locator('[data-demo-form="retry"]');
  await page.getByLabel('Retry-After (seconds or HTTP date)', { exact: true }).fill('61');
  await retry.getByRole('button', { name: 'Simulate virtual attempts', exact: true }).click();
  await expect(retry.getByRole('status')).toHaveText('Attempt 1: 429; virtual wait 0s; stop');
  await retry.getByRole('button', { name: 'Reset', exact: true }).click(); await expect(retry.getByRole('status')).toContainText('Attempt 3: 200');
  const migration = page.locator('[data-demo-form="migration"]');
  const next = migration.getByRole('button', { name: 'Advance conceptual stage', exact: true });
  await next.focus(); await page.keyboard.press('Enter');
  await expect(migration.getByRole('status')).toContainText('Backfill:');
  await migration.getByRole('button', { name: 'Inject backfill failure', exact: true }).click(); await expect(next).toBeDisabled();
  await expect(migration.getByRole('status')).toContainText('old reads remain');
  await migration.getByRole('button', { name: 'Recover at checkpoint', exact: true }).click(); await expect(next).toBeEnabled();
  for (let i = 0; i < 3; i++) await next.click();
  await expect(next).toBeDisabled(); await expect(migration.getByRole('status')).toContainText('No migration executed');
  await migration.getByRole('button', { name: 'Reset', exact: true }).click(); await expect(next).toBeFocused();
  await expect(migration.getByRole('status')).toContainText('Expand:');
  await expect(page.locator('[data-demo-limitations]')).toContainText('not measured owner outcomes');
  await openLanguage(page);
  await page.getByRole('navigation', { name: 'Language', exact: true }).getByRole('link', { name: 'Polski', exact: true }).click();
  await expect(page).toHaveURL('/pl/playground/');
  await expect(page.locator('[data-demo-limitations]')).toContainText('dowodem umiejętności');
});

// Keep each locale/theme/state scan independently diagnosable in a fresh page.
// The pinned Firefox reflection regression also requires the exact package tooling pin.
for (const prefix of ['', '/pl']) for (const theme of ['light', 'dark']) for (const enhanced of [false, true]) {
  test(`playground reflow and axe ${prefix || 'en'} ${theme} ${enhanced ? 'enhanced' : 'static'}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(`${prefix}/playground/`);
    await selectTheme(page, theme);
    if (enhanced) {
      await page.locator('[data-load-demos]').click();
      await expect(page.locator('[data-demo-form="terminal"]')).toBeVisible();
    } else await expect(page.locator('[data-demo-form]:visible')).toHaveCount(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

test('no-JS text equivalents include both database lessons and ordinary project routes', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4321' }); const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    await page.goto(`${prefix}/playground/`);
    await expect(page.locator('[data-load-demos]')).toBeHidden();
    await expect(page.locator('[data-demo-form]:visible')).toHaveCount(0);
    await expect(page.locator('#queries')).toContainText('preload');
    await expect(page.locator('#migration')).toContainText('checkpoint');
    await expect(page.locator('#retry')).toContainText('61');
    await expect(page.locator('[data-demo-limitations]')).toBeVisible();
    await page.locator('#demo-routes').getByRole('link', { name: prefix ? 'Projekty' : 'Projects', exact: true }).click();
    await expect(page).toHaveURL(`${prefix}/projects/`);
  }
  await context.close();
});

for (const locale of ['en', 'pl'] as const) test(`failed optional module preserves text and recovers after explicit reload ${locale}`, async ({ page }) => {
  await page.goto(`${locale === 'pl' ? '/pl' : ''}/playground/`);
  await selectTheme(page, 'dark');
  const load = page.locator('[data-load-demos]');
  await expect(load).toBeVisible();
  // Initial loader is ready; block only the subsequent optional module request.
  await page.route('**/*.js', route => route.abort());
  await load.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('[data-load-status]')).toContainText(locale === 'pl' ? 'Kontrolki niedostępne' : 'Controls unavailable');
  await expect(load).toHaveText(locale === 'pl' ? 'Odśwież stronę, aby spróbować ponownie' : 'Reload page to retry');
  await expect(load).toBeEnabled(); await expect(load).toBeFocused();
  await expect(page.locator('#migration')).toContainText('checkpoint');
  await expect(page.locator('[data-demo-form]:visible')).toHaveCount(0);
  await page.unroute('**/*.js');
  await Promise.all([page.waitForEvent('load'), load.press('Enter')]);
  await expect(load).toHaveText(locale === 'pl' ? 'Wczytaj lokalne kontrolki' : 'Load local controls');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await load.press('Enter');
  await expect(page.locator('[data-demo-form]:visible')).toHaveCount(6);
  await expect(page.locator('#demo-command')).toBeFocused();
  await expect(page.locator('[data-load-status]')).toHaveText(locale === 'pl' ? 'Lokalne kontrolki gotowe.' : 'Local controls ready.');
});
