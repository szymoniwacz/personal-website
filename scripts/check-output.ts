import { homeVisuals, verifyHomeVisual, reviewedHomeMarkup } from './home-visual-policy.ts';
import { contactAllowed, reviewedContactMarkup } from '../src/lib/contact-output-policy.ts';
import { pdfPath } from '../src/lib/cv.ts';
import { cvContact } from '../src/lib/cv-registry.ts';
import { verifyCvArtifacts } from './verify-cv.ts';
import { gzipSync } from 'node:zlib';
import { readdir, readFile } from 'node:fs/promises';
import { resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releasePages, absolute, counterpart, feedRoute, rss, sitemap } from '../src/lib/release.ts';
import { core } from '../src/lib/core-registry.ts';
import syntheticCore from '../src/content/core.json' with { type: 'json' };
import syntheticEntries from '../src/content/fixtures.json' with { type: 'json' };
import { releaseCore, coreRoute, sourceRoute } from '../src/lib/core.ts';
import { releaseContent, routeFor } from '../src/lib/content.ts';
import { approvedSourceUrl, sectionRoute } from '../src/lib/core.ts';
import { githubSnapshots } from '../src/lib/github-registry.ts';
import { assertOutputEntries, assertPassiveHtml, assertResourceFreeCss } from './static-output-policy.ts';

await verifyCvArtifacts('dist');
const retiredReferences = [...releaseCore(syntheticCore).items.map(coreRoute), ...releaseContent(syntheticEntries).map(routeFor), ...releaseCore(syntheticCore).sources.map(sourceRoute)];
const pdfPaths = new Set((['en', 'pl'] as const).map(locale => pdfPath(locale).slice(1)));
const xmlOutputs: Record<string, string> = { 'rss.xml': rss('en'), 'pl/rss.xml': rss('pl'), 'sitemap.xml': sitemap() };
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const expected = new Set(['404.html', ...releasePages.map(page => `${page.path.slice(1)}index.html`)]);
const files = await readdir(root, { recursive: true, withFileTypes: true });
assertOutputEntries(files);
// One reviewed classic head asset is synchronous to prevent a stored-theme flash.
// Vite's ?url copies it verbatim. Keep all other classic/inline scripts forbidden.
const themeSource = await readFile(new URL('../src/scripts/theme-init.js', import.meta.url), 'utf8');
const themeFiles = files.filter(file => file.isFile() && /^theme-init\.[a-zA-Z0-9_-]+\.js$/.test(file.name));
if (themeFiles.length !== 1) throw new Error('Expected one theme bootstrap asset');
const themePath = relative(root, join(themeFiles[0]!.parentPath, themeFiles[0]!.name));
if (!/^_astro\//.test(themePath) || await readFile(resolve(root, themePath), 'utf8') !== themeSource) throw new Error('Unexpected theme bootstrap content');
const themeTag = `<script src="/${themePath}"></script>`;
const html = new Map<string, string>();
let cssBytes = 0;
let jsBytes = 0;
for (const file of files) {
  if (!file.isFile()) continue;
  const path = relative(root, join(file.parentPath, file.name));
  if (path.startsWith('visuals/')) { verifyHomeVisual(`/${path}`, await readFile(resolve(root, path))); continue; }
  if (pdfPaths.has(path)) continue; // Exact reviewed bytes/projection verified above.
  if (!expected.has(path) && !(path in xmlOutputs) && !/^_astro\/[a-zA-Z0-9_.-]+\.(?:css|js)$/.test(path)) throw new Error(`Unexpected static output: ${path}`);
  const text = await readFile(resolve(root, path), 'utf8');
  if (path.endsWith('.html')) assertPassiveHtml(reviewedHomeMarkup(text, path === 'index.html' ? '/' : `/${path.replace(/index\.html$/, '')}`));
  if (path.endsWith('.css')) assertResourceFreeCss(text);
  if (retiredReferences.some(reference => text.includes(reference)) || /Example role|Example decision|Example fork|Example CV|Example bio|Synthetic engineering example|Przykładowy fork|Przykładowa rola|Syntetyczny przykład inżynierski/.test(text)) throw new Error(`Retired fictional evidence in ${path}`);
  if (path in xmlOutputs) {
    if (text !== xmlOutputs[path] || /WRITING-DRAFT-SENTINEL|excluded-writing-draft/.test(text)) throw new Error(`Incorrect XML output: ${path}`);
    continue;
  }
  const page = releasePages.find(page => `${page.path.slice(1)}index.html` === path);
  let safeText = text;
  // Only reviewed, identity-pinned snapshot source links may be external anchors.
  for (const snapshot of githubSnapshots) safeText = safeText.replaceAll(`<a href="${snapshot.source}" rel="noreferrer">`, '<a>');
  for (const source of core.sources) {
    const url = approvedSourceUrl(source);
    if (url && page?.path === sectionRoute(source.locale, 'evidence')) safeText = safeText.replaceAll(`<a href="${url}" rel="noreferrer">`, '<a>');
  }
  if (page) {
    safeText = reviewedContactMarkup(safeText, page.path, cvContact);
    const other = counterpart(page);
    const metadata = [`<link rel="canonical" href="${absolute(page.path)}">`, ...(other ? [page, other].map(alt => `<link rel="alternate" hreflang="${alt.locale}" href="${absolute(alt.path)}">`) : [])];
    for (const tag of metadata) {
      if (safeText.split(tag).length !== 2) throw new Error(`Missing or duplicate metadata: ${path}`);
      safeText = safeText.replace(tag, '');
    }
    if (!text.includes(`<html lang="${page.locale}"`) || !text.includes(`href="${feedRoute(page.locale)}"`)) throw new Error(`Incorrect locale/feed: ${path}`);
  }
  if (path.endsWith('.html')) {
    if (safeText.split(themeTag).length !== 2 || !safeText.slice(0, safeText.indexOf('</head>')).includes(themeTag)) throw new Error(`Missing synchronous head theme bootstrap: ${path}`);
    safeText = safeText.replace(themeTag, '');
  }
  // Only built local modules plus the exact source-verified theme tag above.
  const inspected = safeText.replace(/<script type="module" src="\/_astro\/[a-zA-Z0-9_.-]+\.js"><\/script>/g, '');
  if (/Synthetic writing example|Syntetyczny przykład artykułu|English-only synthetic example|WRITING-DRAFT-SENTINEL|excluded-writing-draft|PUBLIC-SAFE-DRAFT-SENTINEL|CORE-DRAFT-SENTINEL|excluded-core-draft|excluded-draft|\.ai-template|\.ai\/|sourceMappingURL|https?:\/\/|<script\b|<iframe\b/i.test(inspected)) throw new Error(`Forbidden content in ${path}`);
  if (path.endsWith('.css')) cssBytes += gzipSync(text).byteLength;
  if (path.endsWith('.js')) jsBytes += gzipSync(text).byteLength;
  if (path.endsWith('.html')) {
    html.set(path, text);
    if (!text.includes('noindex, nofollow') || !/<html lang="(en|pl)"/.test(text)) throw new Error(`Missing fixture metadata: ${path}`);
  }
}
for (const path of Object.keys(xmlOutputs)) if (!files.some(file => file.isFile() && relative(root, join(file.parentPath, file.name)) === path)) throw new Error(`Missing XML output ${path}`);
for (const path of expected) if (!html.has(path)) throw new Error(`Missing route: ${path}`);
// Bounded to this foundation's generated, quoted href/src/id attributes.
for (const [path, text] of html) {
  for (const match of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link = match[1]!;
    if (githubSnapshots.some(snapshot => snapshot.source === link) && text.includes(`<a href="${link}" rel="noreferrer">`)) continue;
    if (core.sources.some(source => approvedSourceUrl(source) === link && `${sectionRoute(source.locale, 'evidence').slice(1)}index.html` === path) && text.includes(`<a href="${link}" rel="noreferrer">`)) continue;
    const pagePath = releasePages.find(page => `${page.path.slice(1)}index.html` === path)?.path;
    if (pagePath && contactAllowed(link, pagePath, cvContact) && text.includes(`<a href="${link}" rel="noreferrer">`)) continue;
    if (link.endsWith('.pdf') && (!pagePath || !(['en', 'pl'] as const).some(locale => pagePath === sectionRoute(locale, 'cv') && link === pdfPath(locale)))) throw new Error('PDF link on wrong page or locale');
    if (link.startsWith('https://preview.invalid/')) {
      const page = releasePages.find(page => `${page.path.slice(1)}index.html` === path);
      if (!page || ![absolute(page.path), ...(counterpart(page) ? [absolute(counterpart(page)!.path)] : [])].includes(link)) throw new Error(`Unexpected absolute URL in ${path}`);
      // Only metadata tags were removed before the stricter forbidden-content check.
      continue;
    }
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

// Verify complete reviewed output, even assets referenced only in srcset/full-size links.
for (const asset of homeVisuals) {
  verifyHomeVisual(asset.path, await readFile(resolve(root, asset.path.slice(1))));
}
// Conservatively include every emitted CSS/JS and visual asset, including variants,
// lazy images, the full-size capture and source license; no lazy-loading exemption.
const imageBytes = homeVisuals.reduce((sum, asset) => sum + asset.bytes, 0);
if (imageBytes > 300 * 1024 || homeVisuals.some(a => a.bytes > 150 * 1024)) throw new Error('Home image budget exceeded');
const homeBytes = Math.max(...['index.html', 'pl/index.html'].map(path => gzipSync(html.get(path)!).byteLength)) + cssBytes + jsBytes + imageBytes;
if (cssBytes > 40 * 1024 || jsBytes > 50 * 1024 || homeBytes > 500 * 1024) throw new Error('Provisional initial asset budget exceeded');
console.log(`Gzip bytes (all emitted assets): CSS=${cssBytes}, JS=${jsBytes}; home HTML + all assets=${homeBytes}; raw visuals=${imageBytes}. Excludes HTTP headers/cache; not CWV or field evidence.`);

// Supplement the unchanged conservative all-emitted budget with direct page assets
// and the optional dynamic module. Browser request tests verify the loading boundary.
const optionalFiles = files.filter(file => file.isFile() && /^playground\.[a-zA-Z0-9_-]+\.js$/.test(file.name));
if (optionalFiles.length !== 1) throw new Error('Expected one optional playground module');
const optionalPath = relative(root, join(optionalFiles[0]!.parentPath, optionalFiles[0]!.name));
const optionalBytes = gzipSync(await readFile(resolve(root, optionalPath))).byteLength;
for (const path of ['index.html', 'playground/index.html']) {
  const text = html.get(path)!;
  if (text.includes(`/${optionalPath}`)) throw new Error('Optional demo eagerly referenced by HTML');
  const assets = [...new Set([...text.matchAll(/(?:src|href)="(\/_astro\/[^"?#]+\.(?:js|css))"/g)].map(match => match[1]!.slice(1)))];
  let directJs = 0; let directCss = 0;
  for (const asset of assets) {
    const bytes = gzipSync(await readFile(resolve(root, asset))).byteLength;
    if (asset.endsWith('.js')) directJs += bytes; else directCss += bytes;
  }
  console.log(`Direct HTML assets ${path}: gzip JS=${directJs}, CSS=${directCss}, HTML+direct assets=${gzipSync(text).byteLength + directJs + directCss}`);
}
console.log(`Optional playground activation module: gzip JS=${optionalBytes}; separately loaded on request. Direct-asset report excludes transitive imports; all-emitted budget above remains the conservative bound.`);
