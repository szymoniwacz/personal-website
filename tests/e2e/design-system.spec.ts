import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const theme of ['light', 'dark'] as const) {
  for (const route of ['/', '/pl/', 'http://127.0.0.1:4322/fixtures/example/', 'http://127.0.0.1:4322/pl/fixtures/przyklad/', '/404.html']) {
    test(`axe ${theme} ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.locator('#theme').selectOption(theme);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
  test(`mobile menu, states and reflow ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');
    await page.locator('#theme').selectOption(theme);
    const menu = page.getByRole('button', { name: 'Navigation menu' });
    await expect(page.getByRole('navigation', { name: 'Main', exact: true })).toBeHidden();
    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Selected work', exact: true })).toBeFocused();
    await expect(page.getByRole('link', { name: 'Selected work', exact: true })).toHaveCSS('outline-width', '3px');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await page.getByRole('link', { name: 'Selected work', exact: true }).click();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await page.goto('http://127.0.0.1:4322/');
    await expect(page.getByRole('button', { name: 'Download PDF · unavailable' })).toBeDisabled();
    for (const state of ['empty', 'stale', 'unavailable', 'error']) await expect(page.locator(`[data-state="${state}"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    // An open mobile nav also remains reachable when resizing to desktop and back.
    await page.goto('/');
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(menu).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Main', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Selected work', exact: true }).focus();
    await page.setViewportSize({ width: 320, height: 800 });
    await expect(menu).toBeFocused();
  });
}

test('keyboard skip, locale context, theme persistence and live system preference', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(11, 18, 32)');
  const theme = page.getByLabel('Theme', { exact: true });
  await theme.focus();
  // Native-select typeahead is keyboard operable across host popup implementations.
  await page.keyboard.press('l');
  await page.keyboard.press('Enter');
  await expect(theme).toHaveValue('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(theme).toHaveValue('light');
  await theme.selectOption('system');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(248, 250, 252)');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(11, 18, 32)');
  await page.goto('/projects/pulselens/');
  await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Polski', exact: true }).click();
  await expect(page).toHaveURL('/pl/projects/pulselens/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await expect(page.getByLabel('Motyw')).toHaveValue('system');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['theme']);
  expect(await context.cookies()).toEqual([]);
});

test('storage denied and invalid preference do not break controls', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('denied'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value: () => { throw new Error('denied'); } });
  });
  await page.goto('/');
  await page.getByLabel('Theme', { exact: true }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('invalid stored preference falls back to system', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'invalid'));
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.getByLabel('Theme', { exact: true })).toHaveValue('system');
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
  await expect(page.getByLabel('Theme', { exact: true })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Navigation menu' })).toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Main', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'PulseLens', exact: true }).click();
  await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Polski' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  expect(await page.locator('html').evaluate(node => getComputedStyle(node).backgroundColor)).toBe('rgb(11, 18, 32)');
  await context.close();
});

test('hover and active controls retain the tested foreground and fill', async ({ page }) => {
  await page.goto('/');
  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Theme', { exact: true }).selectOption(theme);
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
