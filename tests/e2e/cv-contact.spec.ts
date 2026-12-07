import { selectTheme, openLanguage } from './header-helpers';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { createHash } from 'node:crypto';
import input from '../../src/content/cv-contact.json' with { type: 'json' };
import artifacts from '../../src/content/cv-artifacts.json' with { type: 'json' };
import { core } from '../../src/lib/core-registry';
import { cvText, normalizeCvText, projectCv, pdfPath } from '../../src/lib/cv';
for (const locale of ['en', 'pl'] as const) {
  const prefix = locale === 'pl' ? '/pl' : '';
  test(`real CV HTML/download parity, contact and locale paths without JS ${locale}`, async ({ browser, request }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage(); const remote: string[] = [];
    page.on('request', request => { if (new URL(request.url()).hostname !== '127.0.0.1') remote.push(request.url()); });
    await page.goto(`${prefix}/`);
    await page.locator('.hero').getByRole('link', { name: locale === 'en' ? 'View CV' : 'Zobacz CV', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/cv/$`));
    const cv = projectCv(input, core, locale)!;
    expect(normalizeCvText(await page.locator('[data-public-cv]').innerText())).toBe(normalizeCvText(cvText(cv)));
    await expect(page.locator('[data-public-cv]')).not.toContainText(locale === 'en' ? 'Example CV' : 'Przykładowe CV');
    const artifact = artifacts.artifacts.find(item => item.path === pdfPath(locale))!;
    const response = await request.get(pdfPath(locale));
    expect(response.ok()).toBe(true); expect(response.headers()['content-type']).toContain('application/pdf');
    expect(createHash('sha256').update(await response.body()).digest('hex')).toBe(artifact.sha256);
    expect(normalizeCvText(artifact.text)).toBe(normalizeCvText(await page.locator('[data-public-cv]').innerText()));
    const downloadLink = page.locator(`a[download][href="${pdfPath(locale)}"]`);
    await expect(downloadLink).toHaveCount(1);
    const [download] = await Promise.all([page.waitForEvent('download'), downloadLink.click()]);
    expect(download.suggestedFilename()).toBe(`szymon-iwacz-cv-${locale}.pdf`);
    await page.goto(`${prefix}/contact/`);
    for (const contact of input.contacts) await expect(page.locator(`a[href="${contact.href}"]`)).toHaveAttribute('rel', 'noreferrer');
    await expect(page.locator('form,iframe,img')).toHaveCount(0);
    await openLanguage(page);
    await page.getByRole('link', { name: locale === 'en' ? 'Polski' : 'English', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${locale === 'en' ? '/pl' : ''}/contact/$`));
    expect(remote).toEqual([]); await context.close();
  });
  for (const theme of ['light', 'dark']) test(`CV/contact keyboard, axe and 320px reflow ${locale} ${theme}`, async ({ page }) => {
    test.setTimeout(60_000); await page.setViewportSize({ width: 320, height: 900 });
    for (const section of ['cv', 'contact']) {
      await page.goto(`${prefix}/${section}/`);
      await selectTheme(page, theme);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      const link = page.locator('main a').first(); await link.focus(); await expect(link).toBeFocused(); await expect(link).toHaveCSS('outline-width', '3px');
    }
  });
}
