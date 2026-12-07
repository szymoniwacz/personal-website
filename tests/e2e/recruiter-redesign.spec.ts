import { expect, test } from '@playwright/test';

for (const locale of ['en', 'pl'] as const) {
  const prefix = locale === 'pl' ? '/pl' : '';
  test(`recruiter paths and secondary tools remain available without JS ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${prefix}/`);
    const navigation = page.getByRole('navigation', { name: locale === 'en' ? 'Main' : 'Główna', exact: true });
    await expect(navigation.getByRole('link')).toHaveCount(3);
    await expect(navigation.locator('a')).toHaveCount(8);
    for (const route of ['search', 'navigator', 'playground']) {
      await navigation.locator('.more-disclosure summary').click();
      await navigation.locator(`a[href="${prefix}/${route}/"]`).click();
      await expect(page).toHaveURL(`${prefix}/${route}/`);
      await page.goto(`${prefix}/`);
      const secondary = page.locator(`footer a[href="${prefix}/${route}/"]`);
      await secondary.click();
      await expect(page).toHaveURL(`${prefix}/${route}/`);
      await page.goto(`${prefix}/`);
    }
    await expect(page.locator('.hero .actions a')).toHaveCount(2);
    await expect(page.locator('.hero')).toContainText('Senior Software Engineer');
    await expect(page.locator('#selected-work')).toContainText(locale === 'en' ? 'synthetic million-event experiment; numerical benchmark results are omitted' : 'eksperyment na milionie syntetycznych zdarzeń; pominięto liczbowe wyniki benchmarku');
    await page.locator(`.hero a[href="${prefix}/cv/"]`).click();
    await expect(page.locator('[data-public-cv]')).toBeVisible();
    await page.goto(`${prefix}/`);
    await page.locator(`.contact-invitation a[href="${prefix}/contact/"]`).click();
    await expect(page.locator('.contact-destinations a')).toHaveCount(3);
    await context.close();
  });
}
