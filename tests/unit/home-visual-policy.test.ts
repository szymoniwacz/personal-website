import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { homeVisuals, reviewedHomeMarkup, verifyHomeVisual } from '../../scripts/home-visual-policy';
import { assertPassiveHtml } from '../../scripts/static-output-policy';

it('pins every emitted visual to its exact reviewed path and bytes', () => {
  for (const asset of homeVisuals) {
    const bytes = readFileSync(new URL(`../../public${asset.path}`, import.meta.url));
    expect(() => verifyHomeVisual(asset.path, bytes)).not.toThrow();
    expect(() => verifyHomeVisual(asset.path, Buffer.concat([bytes, Buffer.from('probe')]))).toThrow();
    expect(() => verifyHomeVisual(asset.path.replace('/visuals/', '/other/'), bytes)).toThrow();
  }
});
it('does not open a general HTML, URL or route exemption', () => {
  for (const html of ['<img src="/visuals/pulselens-chart-desktop.webp" onload="probe">', '<picture><source srcset="https://unapproved.invalid/pixel"><img src="/visuals/pulselens-chart-desktop.webp"></picture>', '<img src="data:image/png;base64,probe">']) {
    expect(() => assertPassiveHtml(reviewedHomeMarkup(html, '/'))).toThrow();
  }
  expect(() => reviewedHomeMarkup('<a href="/visuals/pulselens-full.webp">Capture</a>', '/contact/')).toThrow();
  expect(() => reviewedHomeMarkup('<a href="/visuals/unreviewed.svg">Capture</a>', '/')).toThrow();
});

it('chart crops preserve exact reviewed source pixels and intrinsic dimensions', async () => {
  const { default: sharp } = await import('sharp');
  for (const asset of homeVisuals.filter(a => a.group === 'pulselens' && !a.detail)) {
    const crop = asset.crop!;
    const source = await sharp(new URL(`../../${asset.sourceAsset}`, import.meta.url).pathname).extract(crop).ensureAlpha().raw().toBuffer();
    const output = sharp(new URL(`../../public${asset.path}`, import.meta.url).pathname);
    expect(await output.metadata()).toMatchObject({ format: 'webp', width: asset.width, height: asset.height });
    expect(await output.ensureAlpha().raw().toBuffer()).toEqual(source);
  }
});

it('bounds supporting-page images to the reviewed route, locale and exact picture', () => {
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  for (const [group, path] of [['feedback', '/projects/ai-workflow-feedback/'], ['storage', '/projects/pulselens/'], ['spree', '/experience/spree-data-and-access/'], ['webmcp', '/projects/webmcp-tool-history/']]) {
    const desktop = homeVisuals.find(a => a.group === group && a.variant === 'desktop' && !a.detail && ['en', 'en-source-ui'].includes(a.locale!))!;
    const mobile = homeVisuals.find(a => a.group === group && a.variant === 'mobile' && !a.detail && ['en', 'en-source-ui'].includes(a.locale!))!;
    const picture = `<picture><source media="(max-width: 600px)" srcset="${mobile.path}" width="${mobile.width}" height="${mobile.height}"><img src="${desktop.path}" width="${desktop.width}" height="${desktop.height}" alt="${escape(desktop.alt!.en)}" loading="lazy" decoding="async"></picture>`;
    expect(() => assertPassiveHtml(reviewedHomeMarkup(picture, path!))).not.toThrow();
    for (const bad of [picture.replace('decoding="async"', 'onload="probe"'), picture.replace('srcset="', 'srcset="https://unapproved.invalid/'), picture.replace('width="', 'width="9')]) {
      expect(() => assertPassiveHtml(reviewedHomeMarkup(bad, path!))).toThrow();
    }
    expect(() => assertPassiveHtml(reviewedHomeMarkup(picture, '/contact/'))).toThrow();
    if (group !== 'feedback') expect(() => assertPassiveHtml(reviewedHomeMarkup(picture, `/pl${path}`))).toThrow();
  }
});

it('keeps the complete seven-day crop on mobile and limits Feedback captures to detail pages', () => {
  const chart = homeVisuals.filter(a => a.group === 'pulselens' && !a.detail);
  expect(chart).toHaveLength(2);
  expect(chart[0]!.sha256).toBe(chart[1]!.sha256);
  expect(chart[1]!.width).toBe(660);
  for (const asset of homeVisuals.filter(a => a.group === 'feedback')) {
    expect(asset.allowedRoutes).not.toContain('/projects/');
    expect(asset.allowedRoutes).not.toContain('/pl/projects/');
  }
});

it('accepts native passive disclosures and table semantics without active attribute exceptions', () => {
  expect(() => assertPassiveHtml('<details><summary>Values</summary><table><thead><tr><th scope="col">Day</th></tr></thead><tbody><tr><td>11-07</td></tr></tbody></table></details>')).not.toThrow();
  for (const html of ['<details ontoggle="probe">', '<summary onclick="probe">', '<td background="https://unapproved.invalid/pixel">']) {
    expect(() => assertPassiveHtml(html)).toThrow();
  }
});
