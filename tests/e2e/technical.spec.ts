import { selectTheme } from './header-helpers';
import { expect, test } from '@playwright/test';
import { releasePages } from '../../src/lib/release';

for (const locale of ['en', 'pl'] as const) for (const mode of ['enabled', 'blocked', 'disabled'] as const) {
  test(`factual runtime stays local and private with scripts ${mode} ${locale}`, async ({ browser }) => {
    test.setTimeout(180_000);
    const context = await browser.newContext({ baseURL: 'http://127.0.0.1:4321', javaScriptEnabled: mode !== 'disabled' });
    const external: string[] = []; const requests: string[] = []; const errors: string[] = [];
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      requests.push(url.href);
      if (url.origin !== 'http://127.0.0.1:4321') { external.push(url.href); return route.abort(); }
      if (mode === 'blocked' && route.request().resourceType() === 'script') return route.abort();
      return route.continue();
    });
    // These APIs are not part of the approved static/native-enhancement design.
    // Record API names/storage keys only, never query values or private payloads.
    await context.addInitScript(() => {
      const calls: string[] = []; const writes: string[] = [];
      Object.assign(window, { technicalApiCalls: calls, technicalStorageKeys: writes });
      for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource']) {
        Object.defineProperty(window, name, { value: function () { calls.push(name); throw new Error('Unexpected runtime transport'); } });
      }
      Object.defineProperty(navigator, 'sendBeacon', { value: () => { calls.push('sendBeacon'); return false; } });
      Object.defineProperty(indexedDB, 'open', { value: () => { calls.push('indexedDB'); throw new Error('Unexpected runtime database'); } });
      if (navigator.serviceWorker) Object.defineProperty(navigator.serviceWorker, 'register', { value: () => { calls.push('serviceWorker'); throw new Error('Unexpected service worker'); } });
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) { writes.push(key); setItem.call(this, key, value); };
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const home = locale === 'pl' ? '/pl/' : '/';
    const routes = releasePages.filter(item => item.locale === locale).map(item => item.path);
    if (locale === 'en') routes.push('/404.html');
    const assertState = async (writes = mode === 'enabled' ? ['theme'] : []) => {
      const state = await page.evaluate(() => ({
        calls: Reflect.get(window, 'technicalApiCalls') as string[] | undefined,
        writes: Reflect.get(window, 'technicalStorageKeys') as string[] | undefined,
        local: Object.keys(localStorage), session: Object.keys(sessionStorage),
      }));
      expect(state.calls ?? []).toEqual([]);
      expect(state.writes ?? []).toEqual(writes);
      expect(state.local).toEqual(mode === 'enabled' ? ['theme'] : []);
      expect(state.session).toEqual([]);
      expect(await context.cookies()).toEqual([]);
    };
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('main h1')).toHaveCount(1);
      // Each navigation gets a fresh instrumentation log. Only the explicit theme
      // action may persist anything; repeat it so every route is checked.
      if (mode === 'enabled') await selectTheme(page, 'dark');
      else {
        await expect(page.locator('.theme-control')).toBeHidden();
        await expect(page.locator('#main-navigation')).toBeVisible();
        for (const form of await page.locator('main form').all()) await expect(form).toBeHidden();
      }
      await assertState();
    }
    expect(requests.some(url => new URL(url).pathname.endsWith('.pdf'))).toBe(false);
    expect(requests.some(url => /\/playground\.[^/]+\.js$/.test(new URL(url).pathname))).toBe(false);
    if (mode === 'enabled') {
      const canary = '<img src=x onerror=alert(1)> V04-CANARY';
      for (const section of ['search', 'navigator']) {
        await page.goto(`${home}${section}/`);
        const query = page.locator('main input[type="search"]');
        await query.fill(canary); await query.press('Enter');
        await expect(page.locator('main [role="status"]')).toContainText(': 0');
        await expect(page.locator('main img')).toHaveCount(0);
        await page.locator('main button[type="reset"]').click();
        await expect(query).toHaveValue('');
        // No theme change on these fresh pages, hence no storage write this time.
        await assertState([]);
      }
      await page.goto(`${home}playground/`);
      expect(requests.some(url => /\/playground\.[^/]+\.js$/.test(new URL(url).pathname))).toBe(false);
      await page.locator('[data-load-demos]').click();
      await expect(page.locator('[data-demo-form]:visible')).toHaveCount(6);
      await page.locator('#demo-command').fill(canary);
      await page.locator('#demo-command').press('Enter');
      await expect(page.locator('main img')).toHaveCount(0);
      await selectTheme(page, 'light');
      await assertState();
      expect(requests.some(url => /\/playground\.[^/]+\.js$/.test(new URL(url).pathname))).toBe(true);
    }
    expect(external).toEqual([]);
    expect(requests.every(url => !new URL(url).search)).toBe(true);
    expect(errors).toEqual([]);
    await context.close();
  });
}
