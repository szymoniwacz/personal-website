import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { cvs } from '../src/lib/cv-registry.ts';
import { cvText, normalizeCvText, pdfPath } from '../src/lib/cv.ts';
import { printDocument } from './cv-print.ts';
import { cvInputHash } from './verify-cv.ts';
const temp = await mkdtemp(join(tmpdir(), 'public-cv-'));
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {});
try {
  const artifacts = [];
  for (const locale of ['en', 'pl'] as const) {
    const cv = cvs[locale]; if (!cv) throw new Error('Cannot generate withdrawn CV');
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.route('**/*', route => { throw new Error(`Unexpected print network request ${route.request().url()}`); });
    await page.setContent(await printDocument(cv));
    await page.evaluate(() => document.fonts.ready);
    if (normalizeCvText(await page.locator('article').innerText()) !== normalizeCvText(cvText(cv))) throw new Error('Print HTML mismatch');
    const raw = join(temp, `${locale}.pdf`);
    await page.pdf({ path: raw, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    const path = `public${pdfPath(locale)}`;
    await mkdir(path.slice(0, path.lastIndexOf('/')), { recursive: true });
    const audit = JSON.parse(execFileSync('python3', ['scripts/cv-audit.py', raw, path, locale, cv.title], { encoding: 'utf8' }));
    if (normalizeCvText(audit.text) !== normalizeCvText(cvText(cv))) throw new Error(`Extracted PDF text mismatch ${locale}`);
    artifacts.push({ path: pdfPath(locale), ...audit });
    await page.close();
  }
  await writeFile('src/content/cv-artifacts.json', JSON.stringify({ inputHash: await cvInputHash(), chromium: browser.version(), playwright: '1.64.1', artifacts }, null, 2) + '\n');
} finally { await browser.close(); await rm(temp, { recursive: true, force: true }); }
