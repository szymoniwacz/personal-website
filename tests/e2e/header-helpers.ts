import { expect, type Page } from '@playwright/test';

export async function selectTheme(page: Page, value: string) {
  await page.locator('.theme-control > summary').click();
  await page.locator(`[data-theme-value="${value}"]`).click();
  await expect(page.locator(`[data-theme-value="${value}"]`)).toHaveAttribute('aria-pressed', 'true');
}
export async function openLanguage(page: Page) {
  await page.locator('.language-disclosure > summary').click();
}
