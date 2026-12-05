import { navigatorRoute } from './navigator.ts';
import { playgroundRoute } from './playground.ts';
import { searchRoute } from './search.ts';
import { xml } from './xml.ts';
export { xml } from './xml.ts';
import type { Locale } from './content.ts';
import { routeFor } from './content.ts';
import { coreRoute, sectionRoute, sections } from './core.ts';
import { published } from './registry.ts';
import { core } from './core-registry.ts';
import { articles } from './writing-registry.ts';
import { articleRoute, writingRoute } from './writing.ts';
import type { Article } from './writing.ts';

// Reserved fixture origin only. This is not a production/site-domain setting.
export const releaseConfig = { origin: 'https://preview.invalid', indexable: false } as const;
export interface ReleasePage { path: string; locale: Locale; translationKey: string; updated?: string }
export const releasePages: ReleasePage[] = [
  ...(['en', 'pl'] as const).flatMap(locale => [
    { path: locale === 'en' ? '/' : '/pl/', locale, translationKey: 'home' },
    ...sections.map(section => ({ path: sectionRoute(locale, section), locale, translationKey: `section:${section}` })),
    { path: writingRoute(locale), locale, translationKey: 'writing' },
    { path: playgroundRoute(locale), locale, translationKey: 'playground' },
    { path: navigatorRoute(locale), locale, translationKey: 'navigator' },
    { path: searchRoute(locale), locale, translationKey: 'search' },
  ]),
  ...published.map(item => ({ path: routeFor(item), locale: item.locale, translationKey: `fixture:${item.translationKey}`, updated: item.updated })),
  ...core.items.map(item => ({ path: coreRoute(item), locale: item.locale, translationKey: `core:${item.kind}:${item.translationKey}`, updated: item.updated })),
  ...articles.map(item => ({ path: articleRoute(item), locale: item.locale, translationKey: `article:${item.translationKey}`, updated: item.updated })),
];
export function validatePages(pages: ReleasePage[]): void {
  const paths = new Set<string>(); const groups = new Set<string>();
  for (const page of pages) {
    if (!/^\/(?:[a-z][a-z0-9-]*\/)*$/.test(page.path) || (page.locale !== 'en' && page.locale !== 'pl') || (page.locale === 'pl') !== page.path.startsWith('/pl/')) throw new Error('Invalid localized release route');
    const group = `${page.translationKey}:${page.locale}`;
    if (!page.translationKey || paths.has(page.path) || groups.has(group)) throw new Error('Duplicate release route or translation');
    paths.add(page.path); groups.add(group);
  }
  for (const page of pages) if (!page.translationKey.startsWith('article:') && !pages.some(other => other.translationKey === page.translationKey && other.locale !== page.locale)) throw new Error('Missing core translation');
}
validatePages(releasePages);
export function absolute(path: string): string { return new URL(path, releaseConfig.origin).href; }
export function counterpart(page: ReleasePage, pages = releasePages): ReleasePage | undefined { return pages.find(other => other.translationKey === page.translationKey && other.locale !== page.locale); }
export function feedRoute(locale: Locale): string { return locale === 'pl' ? '/pl/rss.xml' : '/rss.xml'; }

export function rss(locale: Locale, entries: Article[] = articles): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${locale === 'en' ? 'Writing · Szymon Iwacz' : 'Artykuły · Szymon Iwacz'}</title><link>${absolute(writingRoute(locale))}</link><description>${locale === 'en' ? 'Original AI-assisted articles adopted by Szymon Iwacz; editorial preview. Website launch date is not set.' : 'Oryginalne teksty przygotowane przy wsparciu AI i przyjęte przez Szymona Iwacza; podgląd redakcyjny. Data publikacji na stronie nie została ustalona.'}</description><language>${locale}</language>${entries.filter(item => item.locale === locale && item.maturity === 'factual' && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed).map(item => `<item><title>${xml(item.title)}</title><link>${absolute(articleRoute(item))}</link><guid isPermaLink="true">${absolute(articleRoute(item))}</guid><description>${xml(item.summary)}</description>${item.published ? `<pubDate>${new Date(`${item.published}T00:00:00Z`).toUTCString()}</pubDate>` : ''}${item.topics.map(topic => `<category>${xml(topic)}</category>`).join('')}</item>`).join('')}</channel></rss>`;
}
export function sitemap(pages = releasePages): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages.map(page => {
    const other = counterpart(page, pages);
    return `<url><loc>${absolute(page.path)}</loc>${page.updated ? `<lastmod>${page.updated}</lastmod>` : ''}${other ? [page, other].map(alt => `<xhtml:link rel="alternate" hreflang="${alt.locale}" href="${absolute(alt.path)}"/>`).join('') : ''}</url>`;
  }).join('')}</urlset>`;
}
