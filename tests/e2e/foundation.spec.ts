import { expect, test } from '@playwright/test';

test('synthetic route, translation and error shell', async ({ page }) => {
  const external: string[] = [];
  await page.route('**/*', route => {
    if (new URL(route.request().url()).hostname !== '127.0.0.1') {
      external.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Engineering beyond code.');
  await page.getByRole('link', { name: 'Synthetic engineering example', exact: true }).click();
  await expect(page).toHaveURL(/\/fixtures\/example\/$/);
  await page.locator('main').getByRole('link', { name: 'Polski' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Syntetyczny przykład inżynierski');
  const response = await page.goto('/missing-fixture/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await page.getByRole('link', { name: 'Return to the fixture home' }).click();
  await expect(page).toHaveURL('/');
  expect(external).toEqual([]);
});
