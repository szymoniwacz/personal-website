import { readdir, readFile } from 'node:fs/promises';
import { resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import fixtures from '../src/content/fixtures.json' with { type: 'json' };
import { releaseContent, routeFor } from '../src/lib/content.ts';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const expected = new Set(['index.html', 'pl/index.html', '404.html', ...releaseContent(fixtures).map(entry => `${routeFor(entry).slice(1)}index.html`)]);
const files = await readdir(root, { recursive: true, withFileTypes: true });
const html = new Map<string, string>();
for (const file of files) {
  if (!file.isFile()) continue;
  const path = relative(root, join(file.parentPath, file.name));
  if (!expected.has(path) && !/^_astro\/[a-zA-Z0-9_.-]+\.css$/.test(path)) throw new Error(`Unexpected static output: ${path}`);
  const text = await readFile(resolve(root, path), 'utf8');
  if (/PUBLIC-SAFE-DRAFT-SENTINEL|excluded-draft|\.ai-template|\.ai\/|sourceMappingURL|https?:\/\/|<script\b|<iframe\b/i.test(text)) throw new Error(`Forbidden content in ${path}`);
  if (path.endsWith('.html')) {
    html.set(path, text);
    if (!text.includes('noindex, nofollow') || !/<html lang="(en|pl)"/.test(text)) throw new Error(`Missing fixture metadata: ${path}`);
  }
}
for (const path of expected) if (!html.has(path)) throw new Error(`Missing route: ${path}`);
// Bounded to this foundation's generated, quoted href/src/id attributes.
for (const [path, text] of html) {
  for (const match of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link = match[1]!;
    if (!link.startsWith('/') && !link.startsWith('#')) throw new Error(`Non-local link in ${path}: ${link}`);
    const [urlPath, anchor] = link.split('#');
    const target = urlPath ? (urlPath.endsWith('/') ? `${urlPath.slice(1)}index.html` : urlPath.slice(1)) : path;
    if (target.endsWith('.html')) {
      const targetHtml = html.get(target);
      if (!targetHtml) throw new Error(`Broken route ${link} in ${path}`);
      if (anchor && !targetHtml.includes(`id="${anchor}"`)) throw new Error(`Broken anchor ${link} in ${path}`);
    } else if (!files.some(file => file.isFile() && relative(root, join(file.parentPath, file.name)) === target)) throw new Error(`Missing asset ${link}`);
  }
}
console.log(`Static output valid: ${html.size} routes, local links/anchors/assets, no draft or remote runtime`);
