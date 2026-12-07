import { selectTheme } from './header-helpers';
import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';

for (const saved of ['light', 'dark', 'system', 'invalid', 'denied']) {
  test(`initial theme before body parsing with delayed page enhancements: ${saved}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: saved === 'light' ? 'dark' : 'light' });
    await page.addInitScript(value => {
      if (value === 'denied') Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('denied'); } });
      else localStorage.setItem('theme', value);
      const observer = new MutationObserver(() => {
        if (document.body) {
          document.documentElement.dataset.themeAtBody = document.documentElement.dataset.theme ?? 'system';
          observer.disconnect();
        }
      });
      observer.observe(document, { childList: true, subtree: true });
    }, saved);
    // Keep only the parser-blocking bootstrap; page modules cannot repair a flash.
    await page.route('**/*.js', route => /\/theme-init\.[\w-]+\.js$/.test(new URL(route.request().url()).pathname) ? route.continue() : route.abort());
    await page.goto('/pl/');
    const expected = saved === 'light' || saved === 'dark' ? saved : 'system';
    await expect(page.locator('html')).toHaveAttribute('data-theme-at-body', expected);
    await expect(page.locator('html')).toHaveCSS('background-color', saved === 'dark' ? 'rgb(24, 26, 29)' : 'rgb(247, 247, 245)');
    await expect(page.locator('.theme-control')).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('failed theme bootstrap retains system CSS and the module restores the saved selection', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  await page.route('**/theme-init.*.js', route => route.abort());
  await page.goto('/');
  await expect(page.locator('[data-theme-value="dark"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(24, 26, 29)');
  await selectTheme(page, 'system');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

test('Polish search keyboard focus and reflow survive forced colors and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.goto('/pl/search/');
  const query = page.getByLabel('Szukaj w treści', { exact: true });
  await query.focus(); await page.keyboard.type('prostota'); await page.keyboard.press('Enter');
  await expect(query).toBeFocused();
  await expect(query).toHaveCSS('outline-width', '3px');
  await expect(query).toHaveCSS('transition-duration', '0s');
  await expect(page.getByRole('status')).toHaveText('Wyniki: 1');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Rodzaj treści', { exact: true })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('repeatable prelaunch lab home payload and navigation samples', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'CDP throttling profile is Chromium-only; other engine journeys remain enabled.');
  test.setTimeout(120_000);
  for (const mobile of [false, true]) for (let sample = 1; sample <= 3; sample++) {
    const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    // Routing disables HTTP cache. Reject external requests; no production traffic.
    const external: string[] = [];
    await page.route('**/*', route => {
      if (new URL(route.request().url()).hostname !== '127.0.0.1') { external.push(route.request().url()); return route.abort(); }
      return route.continue();
    });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: mobile ? 150 : 0, downloadThroughput: mobile ? 1_600_000 / 8 : -1, uploadThroughput: mobile ? 750_000 / 8 : -1 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: mobile ? 4 : 1 });
    const pending: Promise<{ path: string; type: string; raw: number; gzip: number }>[] = [];
    page.on('response', response => pending.push((async () => {
      expect(response.ok(), response.url()).toBe(true);
      const body = await response.body();
      return { path: new URL(response.url()).pathname, type: response.request().resourceType(), raw: body.byteLength, gzip: gzipSync(body).byteLength };
    })()));
    await page.goto('http://127.0.0.1:4321/');
    await expect(page.locator('.theme-control > summary')).toBeVisible();
    await page.waitForLoadState('networkidle');
    const resources = await Promise.all(pending);
    expect(external).toEqual([]);
    expect(resources.some(resource => /\/playground\./.test(resource.path))).toBe(false);
    const total = (type?: string) => resources.filter(resource => !type || resource.type === type).reduce((sum, resource) => sum + resource.gzip, 0);
    expect(total('script')).toBeLessThanOrEqual(50 * 1024);
    expect(total('stylesheet')).toBeLessThanOrEqual(40 * 1024);
    expect(total()).toBeLessThanOrEqual(500 * 1024);
    const timing = await page.evaluate(() => ({
      loadMs: (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming).loadEventEnd,
      paints: performance.getEntriesByType('paint').map(entry => ({ name: entry.name, ms: entry.startTime })),
    }));
    console.log(JSON.stringify({ lab: mobile ? '390px CPU4 150ms 1.6Mbps/750Kbps' : '1280px CPU1 unthrottled loopback', sample, browser: browser.version(), resources, gzipTotal: total(), ...timing }));
    await context.close();
  }
});
