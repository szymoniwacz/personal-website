// A drift check for this project's generated HTML/CSS, not a general sanitizer.
// Page modules and exact external links have separate checks in check-output.ts.
import type { Dirent } from 'node:fs';

export function assertOutputEntries(entries: readonly Pick<Dirent, 'isFile' | 'isDirectory'>[]): void {
  if (entries.some(entry => !entry.isFile() && !entry.isDirectory())) throw new Error('Unreviewed non-regular output entry');
}

const tagsAllowed = new Set('a article aside body button code dd div dl dt footer form h1 h2 h3 head header html input label li link main meta nav ol option output p pre script section select span strong time title ul'.split(' '));
const attributesAllowed = new Set('autocomplete charset class content datetime download for hidden href hreflang id lang maxlength name rel role spellcheck src tabindex title type value'.split(' '));

export function assertPassiveHtml(text: string): void {
  // Consume quoted values as a whole so markup-like public text in data attributes
  // is not mistaken for executable attributes (including values containing >).
  const tags = text.matchAll(/<([a-z][^\t\n\f\r />]*)(?:"[^"]*"|'[^']*'|[^'">])*>/gi);
  for (const tag of tags) {
    if (!tagsAllowed.has(tag[1]!)) throw new Error('Unreviewed HTML element');
    let remaining = tag[0].slice(tag[1]!.length + 1, -1);
    // Downstream href/src checks inspect lowercase, double-quoted attributes.
    // Consume every character using that same emitted syntax; never skip an
    // unexpected solidus, missing separator, alternate quote or spaced equals.
    while (!/^[\t\n\f\r ]*\/?[\t\n\f\r ]*$/.test(remaining)) {
      const attribute = /^[\t\n\f\r ]+([a-z][a-z0-9_-]*)(?:="([^"]*)")?/.exec(remaining);
      if (!attribute) throw new Error('Noncanonical HTML attribute syntax');
      const name = attribute[1]!;
      if (!attributesAllowed.has(name) && !/^(?:aria-[a-z-]+|data-[a-z0-9_-]+)$/.test(name)) throw new Error('Unreviewed HTML attribute');
      if (attribute[2] === undefined && !['hidden', 'download'].includes(name) && !name.startsWith('data-')) throw new Error('Noncanonical HTML attribute value');
      remaining = remaining.slice(attribute[0].length);
    }
  }
}

export function assertResourceFreeCss(text: string): void {
  // All current styling uses system fonts and CSS colors/shapes. There is no
  // approved CSS resource load. Local modules/stylesheets are checked separately.
  const css = text.replace(/\/\*[\s\S]*?\*\//g, '');
  // Current emitted CSS needs no escapes; reject them rather than allowing an
  // escaped spelling of a resource function/directive through this drift check.
  if (/\\|@import\b|(?:url|(?:-webkit-)?image-set)\s*\(/i.test(css)) throw new Error('Unreviewed CSS resource load or escape');
}
