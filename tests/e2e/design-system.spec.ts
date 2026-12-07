import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const theme of ['light', 'dark'] as const) {
  for (const route of ['/', '/pl/', 'http://127.0.0.1:4322/fixtures/example/', 'http://127.0.0.1:4322/pl/fixtures/przyklad/', '/404.html']) {
    test(`axe ${theme} ${route}`, async ({ page }) => {
      await page.goto(route);
      await selectTheme(page, theme);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
  test(`always-visible navigation, states and reflow ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');
    await selectTheme(page, theme);
    const navigation = page.getByRole('navigation', { name: 'Main', exact: true });
    await expect(navigation).toBeVisible();
    await expect(navigation.locator('a')).toHaveCount(8);
    const work = navigation.getByRole('link', { name: 'Projects', exact: true });
    await work.focus();
    await expect(work).toHaveCSS('outline-width', '3px');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await work.press('Enter');
    await expect(page).toHaveURL('/projects/');
    await page.goto('http://127.0.0.1:4322/');
    await expect(page.getByRole('button', { name: 'Download PDF · unavailable' })).toBeDisabled();
    for (const state of ['empty', 'stale', 'unavailable', 'error']) await expect(page.locator(`[data-state="${state}"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const width of [1280, 320]) {
      await page.goto('/');
      await page.setViewportSize({ width, height: 800 });
      await expect(navigation).toBeVisible();
      await work.focus();
      await expect(work).toBeFocused();
    }
  });
}

test('keyboard skip, locale context, theme persistence and live system preference', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(24, 26, 29)');
  const theme = page.locator('.theme-control > summary');
  await theme.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-theme-value="light"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('[data-theme-value="light"]')).toHaveAttribute('aria-pressed', 'true');
  await selectTheme(page, 'system');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(247, 247, 245)');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(24, 26, 29)');
  await page.goto('/projects/pulselens/');
  await openLanguage(page);
  await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Polski', exact: true }).click();
  await expect(page).toHaveURL('/pl/projects/pulselens/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await expect(page.locator('[data-theme-value="system"]')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['theme']);
  expect(await context.cookies()).toEqual([]);
});

test('storage denied and invalid preference do not break controls', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('denied'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value: () => { throw new Error('denied'); } });
  });
  await page.goto('/');
  await selectTheme(page, 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('invalid stored preference falls back to system', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'invalid'));
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('[data-theme-value="system"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

for (const width of [320, 640, 960, 1280]) {
  test(`representative layouts do not overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/pl/', 'http://127.0.0.1:4322/fixtures/example/', 'http://127.0.0.1:4322/pl/fixtures/przyklad/', '/404.html']) {
      await page.goto(route);
      const overflow = await page.evaluate(() => ({
        width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        elements: [...document.querySelectorAll('main *')].filter(node => node.getBoundingClientRect().right > innerWidth).map(node => ({ tag: node.tagName, text: node.textContent?.slice(0, 80), width: node.getBoundingClientRect().width })),
      }));
      expect(overflow.scrollWidth, `${route} at ${width}px: ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(overflow.width);
      if (route.includes('/fixtures/')) {
        const code = page.getByRole('region', { name: route.includes('/pl/') ? 'Przykład kodu, przewijany poziomo' : 'Code example, horizontally scrollable' });
        await expect(code).toBeVisible();
        await code.focus();
        await expect(code).toBeFocused();
      }
    }
  });
}

test('forced colors and reduced motion preserve controls and visible focus', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.goto('/');
  const action = page.getByRole('link', { name: 'Explore my work' });
  await action.focus();
  await expect(action).toHaveCSS('outline-style', 'solid');
  await expect(action).toHaveCSS('outline-width', '3px');
  await expect(action).toHaveCSS('transition-duration', '0s');
  await action.press('Enter');
  await expect(page).toHaveURL('/#selected-work');
});

test('no-JS mobile fallback keeps core navigation and translated details available', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 }, colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/');
  await expect(page.locator('.theme-control > summary')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Navigation menu' })).toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Main', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'PulseLens', exact: true }).click();
  await openLanguage(page);
  await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Polski' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  expect(await page.locator('html').evaluate(node => getComputedStyle(node).backgroundColor)).toBe('rgb(24, 26, 29)');
  await context.close();
});

test('hover and active controls retain the tested foreground and fill', async ({ page }) => {
  await page.goto('/');
  for (const theme of ['light', 'dark']) {
    await selectTheme(page, theme);
    const action = page.getByRole('link', { name: 'Explore my work' });
    const before = await action.evaluate(node => ({ color: getComputedStyle(node).color, background: getComputedStyle(node).backgroundColor }));
    await action.hover();
    await page.mouse.down();
    expect(await action.evaluate(node => ({ color: getComputedStyle(node).color, background: getComputedStyle(node).backgroundColor }))).toEqual(before);
    await page.mouse.up();
  }
});


test('long Polish headings wrap with a wide fallback font', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/pl/');
  // Reproduce font-metric pressure independent of the host system UI font.
  await page.addStyleTag({ content: 'h1, h2, h3 { font-family: monospace; }' });
  await expect(page.getByRole('heading', { name: 'Wybrane projekty' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
