import { openLanguage } from './header-helpers';
import { expect, test } from '@playwright/test';
import rawCore from '../../src/content/core.json' with { type: 'json' };
import rawEntries from '../../src/content/fixtures.json' with { type: 'json' };
import { releaseCore, coreRoute } from '../../src/lib/core';
import { releaseContent, routeFor } from '../../src/lib/content';

test('factual route, translation, retired fixtures and error shell', async ({ page }) => {
  const external: string[] = [];
  await page.route('**/*', route => {
    if (new URL(route.request().url()).hostname !== '127.0.0.1') {
      external.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Szymon Iwacz');
  await page.getByRole('link', { name: 'PulseLens', exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/pulselens\/$/);
  await openLanguage(page);
  await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Polski' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PulseLens');
  for (const route of [...releaseCore(rawCore).items.map(coreRoute), ...releaseContent(rawEntries).map(routeFor)]) expect((await page.goto(route))?.status()).toBe(404);
  const response = await page.goto('/missing-fixture/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await page.getByRole('link', { name: 'Return home' }).click();
  await expect(page).toHaveURL('/');
  expect(external).toEqual([]);
});
