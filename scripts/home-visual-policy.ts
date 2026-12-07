// Exact publication boundary for individually reviewed R03/R04 assets.
import { createHash } from 'node:crypto';
import inventory from '../src/content/home-visuals.json' with { type: 'json' };
export const homeVisuals = inventory.assets;
export function verifyHomeVisual(path: string, bytes: Uint8Array): void {
  const asset = homeVisuals.find(asset => asset.path === path);
  if (!asset || bytes.byteLength !== asset.bytes || createHash('sha256').update(bytes).digest('hex') !== asset.sha256) throw new Error('Unreviewed visual bytes/path');
  // The hash pins format, dimensions, metadata, passive SVG and provenance together.
  if (asset.kind !== 'license' && !/\.(?:webp|svg)$/.test(path)) throw new Error('Unreviewed visual format');
}
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function reviewedHomeMarkup(text: string, pagePath: string): string {
  const locale = pagePath.startsWith('/pl/') ? 'pl' : 'en';
  // Remove only complete, exact, reviewed picture blocks before the unchanged
  // restrictive HTML validator. Any altered URL, dimensions, attribute or route fails.
  {
    for (const group of ['pulselens', 'webmcp', 'feedback', 'storage', 'spree']) {
      const desktop = homeVisuals.find(a => a.group === group && a.variant === 'desktop' && !a.detail && (['pulselens', 'feedback'].includes(group) || a.locale === locale))!;
      const mobile = homeVisuals.find(a => a.group === group && a.variant === 'mobile' && !a.detail && (['pulselens', 'feedback'].includes(group) || a.locale === locale))!;
      if (!desktop || !mobile || !desktop.allowedRoutes.includes(pagePath) || !mobile.allowedRoutes.includes(pagePath)) continue;
      const picture = `<picture><source media="(max-width: 600px)" srcset="${mobile.path}" width="${mobile.width}" height="${mobile.height}"><img src="${desktop.path}" width="${desktop.width}" height="${desktop.height}" alt="${escape(desktop.alt![locale])}" loading="lazy" decoding="async"></picture>`;
      text = text.replaceAll(picture, '');
    }
  }
  // Asset anchors and resource tags on all routes must stay inside the exact list.
  for (const match of text.matchAll(/\b(?:src|href|srcset)="([^\"]*\/visuals\/[^\"]*)"/g)) {
    const asset = homeVisuals.find(a => a.path === match[1]);
    if (!asset || !asset.allowedRoutes.includes(pagePath)) throw new Error(`Unreviewed visual route/path: ${pagePath} → ${match[1]}`);
  }
  return text;
}
