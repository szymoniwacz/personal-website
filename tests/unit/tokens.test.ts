import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Read the actual shipped palette, rather than a second hard-coded token map.
const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = new Map([...css.matchAll(/--([\w-]+):\s*(#[\dA-F]{6})/gi)].map(match => [match[1]!, match[2]!]));
function luminance(hex: string) {
  const channels = hex.slice(1).match(/../g)!.map(value => {
    const channel = parseInt(value, 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return channels[0]! * .2126 + channels[1]! * .7152 + channels[2]! * .0722;
}
function contrast(a: string, b: string) {
  const values = [luminance(tokens.get(a)!), luminance(tokens.get(b)!)].sort((x, y) => y - x);
  return (values[0]! + .05) / (values[1]! + .05);
}
describe.each(['light', 'dark'])('%s palette (unrounded thresholds, not rendered conformance)', theme => {
  for (const surface of ['bg', 'surface']) {
    for (const text of ['ink', 'muted', 'accent']) {
      it(`${text} text on ${surface} >= 4.5:1`, () => expect(contrast(`${theme}-${text}`, `${theme}-${surface}`)).toBeGreaterThanOrEqual(4.5));
    }
    it(`essential control border on ${surface} >= 3:1`, () => expect(contrast(`${theme}-essential-border`, `${theme}-${surface}`)).toBeGreaterThanOrEqual(3));
    // Focus uses accent outside a bg-colored 3px gap, across bg and surface containers.
    it(`focus ring against adjacent ${surface} >= 3:1`, () => expect(contrast(`${theme}-accent`, `${theme}-${surface}`)).toBeGreaterThanOrEqual(3));
  }
  it('button foreground on accent >= 4.5:1', () => expect(contrast(`${theme}-on-accent`, `${theme}-accent`)).toBeGreaterThanOrEqual(4.5));
  it('decorative border is not an essential-control substitute', () => expect(contrast(`${theme}-decoration`, `${theme}-bg`)).toBeLessThan(3));
});
it('rejects white text on the dark accent', () => expect(contrast('light-on-accent', 'dark-accent')).toBeLessThan(4.5));
