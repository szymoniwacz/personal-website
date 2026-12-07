import { expect, test } from '@playwright/test';

for (const prefix of ['', '/pl']) test(`R05 refinements retain complete evidence and native repository navigation ${prefix || 'en'}`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${prefix}/`);
  await expect(page.locator('.focus-symbol')).toHaveCount(4);
  for (const symbol of await page.locator('.focus-symbol').all()) {
    expect(await symbol.locator('span').first().evaluate(node => node.getBoundingClientRect().width)).toBeGreaterThan(20);
  }
  const chart = page.locator('.dashboard-visual img').first();
  await chart.scrollIntoViewIfNeeded();
  await expect.poll(() => chart.evaluate(i => (i as HTMLImageElement).naturalWidth)).toBe(660);
  await page.locator('.chart-values summary').first().click();
  await expect(page.locator('.chart-values tbody tr')).toHaveCount(7);
  await expect(page.locator('.chart-values tbody tr').last()).toContainText('11-07');
  await expect(page.locator('.chart-values tbody tr').first()).toContainText('683');
  await page.goto(`${prefix}/projects/`);
  await expect(page.locator('.delivery-graphic')).toHaveCount(1);
  await expect(page.locator('img[src*="feedback"]')).toHaveCount(0);
  const summary = page.locator('.repository-list summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.repository-list details').first()).toHaveAttribute('open', '');
  await expect(page.locator('.repository-list details').first().getByRole('link')).toBeVisible();
  await page.goto(`${prefix}/projects/ai-workflow-feedback/`);
  await expect(page.locator('img[src*="feedback"]')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: prefix ? 'Powiązane materiały' : 'Related work', exact: true })).toHaveCount(0);
});

test('native evidence disclosures work without JavaScript at enlarged 320px', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  for (const prefix of ['', '/pl']) {
    await page.goto(`${baseURL}${prefix}/projects/`);
    // Style-tag load signaling requires page JS; mirror the existing no-JS harness.
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const summary = page.locator('.repository-list summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.repository-list details').first().getByRole('link')).toBeVisible();
    await page.locator('.chart-values summary').click();
    await expect(page.locator('.chart-values tbody tr')).toHaveCount(7);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
  await context.close();
});
