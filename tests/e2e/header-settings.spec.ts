import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { selectTheme } from './header-helpers';

// Firefox's DOM rectangle serialization can differ by a few millionths of a CSS pixel.
const cssPixels = (value: number) => Number(value.toFixed(3));

for (const locale of ['en', 'pl']) for (const theme of ['light', 'dark'] as const) for (const width of [1440, 390, 320]) {
  test(`UI-01/02 header menus ${locale} ${theme} ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.goto(locale === 'pl' ? '/pl/' : '/');
    await selectTheme(page, theme);
    const settings = page.locator('.header-settings');
    const targetHeight = width >= 768 ? 28 : 44;
    const triggers = await settings.locator('summary').all();
    for (const trigger of triggers) {
      const bounds = (await trigger.boundingBox())!;
      expect(bounds.height).toBeCloseTo(targetHeight, 1);
      expect(bounds.width).toBeGreaterThanOrEqual(24);
    }
    const languageBounds = (await settings.locator('summary').nth(0).boundingBox())!;
    const themeBounds = (await settings.locator('summary').nth(1).boundingBox())!;
    expect(cssPixels(languageBounds.x + languageBounds.width - themeBounds.x)).toBeLessThanOrEqual(0);
    for (const link of await page.locator('#main-navigation > .nav-list > li > a, .more-disclosure summary').all()) {
      expect(cssPixels((await link.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
    }
    const before = await page.locator('main').boundingBox();
    for (const name of ['language', 'theme']) {
      const details = page.locator(`.${name === 'theme' ? 'theme-control' : 'language-disclosure'}`);
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      const control = await settings.boundingBox();
      const panel = await details.locator('.header-panel').boundingBox();
      expect(panel!.x).toBeCloseTo(control!.x, 1);
      expect(panel!.width).toBeCloseTo(control!.width, 1);
      expect(panel!.y - control!.y - control!.height).toBeCloseTo(4, 1);
      expect(await page.locator('main').boundingBox()).toEqual(before);
      let previousBottom = 0;
      for (const row of await details.locator('.header-panel a, .header-panel button').all()) {
        const bounds = (await row.boundingBox())!;
        expect(bounds.height).toBeCloseTo(targetHeight, 1);
        expect(bounds.width).toBeGreaterThanOrEqual(24);
        expect(cssPixels(bounds.y - previousBottom)).toBeGreaterThanOrEqual(0);
        previousBottom = bounds.y + bounds.height;
      }
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await page.keyboard.press('ArrowDown');
      await expect(details.locator('.header-panel a, .header-panel button').first()).toBeFocused();
      await page.keyboard.press('End');
      await expect(details.locator('.header-panel a, .header-panel button').last()).toBeFocused();
      await page.keyboard.press('Escape');
      await details.locator('summary').press('ArrowUp');
      await expect(details.locator('.header-panel a, .header-panel button').last()).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(details.locator('summary')).toBeFocused();
      await expect(details.locator('summary')).toHaveAttribute('aria-expanded', 'false');
    }
    await page.locator('.language-disclosure summary').click();
    await page.locator('.more-disclosure summary').click();
    await expect(page.locator('.language-disclosure')).not.toHaveAttribute('open');
    await page.keyboard.press('Escape');
    await expect(page.locator('.more-disclosure summary')).toBeFocused();
    await expect(page.locator('#more-links')).toBeHidden();
    await page.locator('.more-disclosure summary').click();
    const more = page.locator('#more-links');
    for (const row of await more.locator('a').all()) expect(cssPixels((await row.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
    const bounds = await more.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    const prefix = locale === 'pl' ? '/pl' : '';
    expect(await more.locator('a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))).toEqual(['writing', 'playground', 'navigator', 'evidence', 'search'].map(path => `${prefix}/${path}/`));
    await page.mouse.click(width - 2, 500);
    await expect(more).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.goto(`${prefix}/about/`);
    await expect(page.locator('#main-navigation a[aria-current]')).toHaveText(locale === 'pl' ? 'Profil' : 'Profile');
    await page.locator('main .actions a').click();
    await expect(page).toHaveURL(`${prefix}/contact/`);
    await expect(page.locator('a[href="mailto:szymon@iwacz.pl"]')).toBeVisible();
    await page.goto(`${prefix}/writing/`);
    await expect(page.locator('.more-disclosure summary')).toHaveAttribute('data-active', 'true');
    await page.locator('.more-disclosure summary').click();
    await expect(more.locator('[aria-current]')).toHaveText(locale === 'pl' ? 'Artykuły' : 'Writing');
  });
}

test.describe('UI-03 coarse-pointer targets', () => {
  test.use({ hasTouch: true });
  for (const width of [390, 1440]) for (const locale of ['en', 'pl']) {
    test(`settings retain touch targets ${locale} ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(locale === 'pl' ? '/pl/' : '/');
      expect(await page.evaluate(() => matchMedia('(any-pointer: coarse)').matches)).toBe(true);
      for (const theme of ['light', 'dark'] as const) {
        await selectTheme(page, theme);
        for (const selector of ['.language-disclosure', '.theme-control']) {
          const disclosure = page.locator(selector);
          const trigger = disclosure.locator('summary');
          expect(cssPixels((await trigger.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
          await trigger.tap();
          for (const row of await disclosure.locator('.header-panel a, .header-panel button').all()) {
            expect(cssPixels((await row.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
          }
          await page.keyboard.press('Escape');
        }
      }
    });
  }
});

for (const width of [320, 1440]) test(`native header fallback and unavailable translations retain honest routes ${width}`, async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 }, colorScheme: 'dark' });
  const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    await page.goto(`${baseURL}${prefix}/`);
    await expect(page.locator('.theme-control')).toBeHidden();
    await page.locator('.language-disclosure summary').click();
    await page.locator('.more-disclosure summary').press('Enter');
    await expect(page.locator('.language-disclosure')).not.toHaveAttribute('open');
    await page.locator('#more-links a').last().click();
    await expect(page).toHaveURL(`${prefix}/search/`);
    await page.locator('.language-disclosure summary').click();
    await page.locator('#language-links a').filter({ hasText: prefix ? 'English' : 'Polski' }).click();
    await expect(page).toHaveURL(`${prefix ? '' : '/pl'}/search/`);
  }
  await page.goto(`${baseURL}/404.html`);
  await page.locator('.language-disclosure summary').click();
  await expect(page.locator('#language-links .unavailable')).toBeVisible();
  await expect(page.locator('#language-links a[hreflang="pl"]')).toHaveCount(0);
  await context.close();
});

test('enlarged header, forced colors and reduced motion preserve targets and focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  for (const path of ['/', '/pl/']) {
    await page.goto(path);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    for (const selector of ['.more-disclosure', '.language-disclosure', '.theme-control']) {
      const trigger = page.locator(`${selector} summary`);
      await trigger.focus();
      await expect(trigger).toHaveCSS('outline-width', '3px');
      await expect(trigger).toHaveCSS('transition-duration', '0s');
      expect((await trigger.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await trigger.press('Enter');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
      await page.keyboard.press('Escape');
    }
  }
});

for (const prefix of ['', '/pl']) test(`every header destination resolves and indicates its page ${prefix || 'en'}`, async ({ page }) => {
  await page.goto(`${prefix}/`);
  for (const section of ['experience', 'projects', 'about', 'writing', 'playground', 'navigator', 'evidence', 'search']) {
    if (['writing', 'playground', 'navigator', 'evidence', 'search'].includes(section)) await page.locator('.more-disclosure summary').click();
    const link = page.locator(`#main-navigation a[href="${prefix}/${section}/"]`);
    await link.click();
    await expect(page).toHaveURL(`${prefix}/${section}/`);
    await expect(page.locator('main h1')).toBeVisible();
    if (section !== 'about') await expect(link).toHaveAttribute('aria-current', 'page');
  }
  await page.locator('.site-header .wordmark').click();
  await expect(page).toHaveURL(`${prefix}/`);
  await expect(page.locator('.site-header .wordmark')).toHaveAttribute('aria-current', 'page');
});
