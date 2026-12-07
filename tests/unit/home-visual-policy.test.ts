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
