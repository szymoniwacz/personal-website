import type { Locale } from './content';
import type { CoreCorpus, PublicReview } from './core';
import { coreRoute, sectionRoute, validatePublicReview } from './core.ts';
import type { IdentityCorpus } from './identity';
import { validXmlText } from './xml.ts';

export interface Article {
  id: string; slug: string; locale: Locale; translationKey: string;
  status: 'draft' | 'published'; title: string; summary: string; topics: string[];
  published: string | null; updated: string; paragraphs: string[];
  maturity: 'synthetic' | 'factual'; publicRightsConfirmed: boolean; publishApproved: boolean;
  claimId?: string; sourceRefs?: string[]; relatedClaims?: string[];
  editorialDate?: string; byline?: string; provenance?: 'original-ai-assisted-owner-adopted'; review?: PublicReview;
}
const mappings: Record<string, { key: string; slugs: [string, string]; claims: string[]; refs: string[] }> = {
  'ART-01': { key: 'engineering-beyond-passing-tests', slugs: ['engineering-beyond-passing-tests', 'inzynieria-to-wiecej-niz-zielone-testy'], claims: ['PROJ-05', 'ID-03'], refs: ['PE-027'] },
  'ART-02': { key: 'engineering-with-ai', slugs: ['engineering-with-ai', 'inzynieria-z-ai'], claims: ['PROJ-03', 'OSS-01', 'ID-03'], refs: ['PE-024', 'PE-005'] },
  'ART-03': { key: 'choosing-simplicity-in-backend-architecture', slugs: ['choosing-simplicity-in-backend-architecture', 'prostota-w-architekturze-backendu'], claims: ['PROJ-01', 'ID-03'], refs: ['PE-021', 'PE-022'] },
};
export function writingRoute(locale: Locale): string { return locale === 'pl' ? '/pl/writing/' : '/writing/'; }
export function articleRoute(article: Pick<Article, 'locale' | 'slug'>): string { return `${writingRoute(article.locale)}${article.slug}/`; }
const fields = ['id', 'slug', 'locale', 'translationKey', 'status', 'title', 'summary', 'topics', 'published', 'updated', 'paragraphs', 'maturity', 'publicRightsConfirmed', 'publishApproved'];
const factualFields = ['claimId', 'sourceRefs', 'relatedClaims', 'editorialDate', 'byline', 'provenance', 'review'];
const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
function text(value: unknown): boolean { return typeof value === 'string' && value.trim().length > 0 && validXmlText(value) && !/<\/?[a-z][^>]*>|<!--/i.test(value); }
function date(value: unknown): boolean { return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value; }
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
/** Public Git is a publication boundary, including cleared drafts. Never import private originals. */
export function validateWriting(input: unknown): Article[] {
  if (!Array.isArray(input)) throw new Error('Writing must be an array');
  const ids = new Set<string>(); const routes = new Set<string>(); const groups = new Set<string>();
  for (const raw of input) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid article');
    const item = raw as Record<string, unknown>;
    const factual = item.maturity === 'factual';
    const expected = [...fields, ...(factual ? factualFields : [])];
    if (Object.keys(item).length !== expected.length || expected.some(key => !(key in item))) throw new Error('Unexpected or missing article fields');
    for (const key of ['id', 'slug', 'translationKey']) if (typeof item[key] !== 'string' || !identifier.test(item[key])) throw new Error(`Invalid ${key}`);
    if (item.locale !== 'en' && item.locale !== 'pl') throw new Error('Invalid article locale');
    if (item.status !== 'draft' && item.status !== 'published') throw new Error('Invalid article status');
    for (const key of ['title', 'summary']) if (!text(item[key])) throw new Error(`Invalid ${key}`);
    for (const key of ['topics', 'paragraphs']) if (!Array.isArray(item[key]) || !item[key].length || !item[key].every(text) || new Set(item[key]).size !== item[key].length) throw new Error(`Invalid ${key}`);
    if (!date(item.updated) || (item.published !== null && (!date(item.published) || String(item.published) > String(item.updated)))) throw new Error('Invalid article dates');
    if (!['synthetic', 'factual'].includes(String(item.maturity)) || item.publicRightsConfirmed !== true) throw new Error('Article rights required');
    if (typeof item.publishApproved !== 'boolean' || (item.status === 'published' && !item.publishApproved)) throw new Error('Invalid article approval');
    if (factual) {
      const mapping = mappings[String(item.claimId)];
      if (!mapping || item.id !== `${String(item.claimId).toLowerCase()}-${item.locale}` || item.translationKey !== mapping.key || item.slug !== mapping.slugs[item.locale === 'pl' ? 1 : 0] || !same(item.relatedClaims, mapping.claims) || !same(item.sourceRefs, mapping.refs)) throw new Error('Unapproved article identity/source mapping');
      if (item.byline !== 'Szymon Iwacz' || item.provenance !== 'original-ai-assisted-owner-adopted') throw new Error('Owner-adopted original provenance/byline required');
      if (!date(item.editorialDate) || String(item.editorialDate) > String(item.updated) || (item.published !== null && String(item.published) < String(item.editorialDate))) throw new Error('Invalid editorial date');
      validatePublicReview(item.review, String(item.updated));
    } else if (!date(item.published)) throw new Error('Synthetic publication date required');
    const article = raw as Article;
    const route = articleRoute(article); const group = `${article.translationKey}:${article.locale}`;
    if (ids.has(article.id) || routes.has(route) || groups.has(group)) throw new Error('Duplicate article identity, route or translation');
    ids.add(article.id); routes.add(route); groups.add(group);
  }
  const items = input as Article[];
  for (const item of items) {
    const other = translatedArticle(item, items);
    if (other && (other.maturity !== item.maturity || (item.maturity === 'factual' && !same([item.claimId, item.sourceRefs, item.relatedClaims, item.editorialDate, item.published, item.updated, item.byline, item.provenance], [other.claimId, other.sourceRefs, other.relatedClaims, other.editorialDate, other.published, other.updated, other.byline, other.provenance])))) throw new Error('Article translation provenance mismatch');
  }
  return items;
}
export function releaseWriting(input: unknown, mode: Article['maturity'] = 'factual'): Article[] {
  return validateWriting(input).filter(article => article.maturity === mode && article.status === 'published' && article.publishApproved).sort((a, b) => (b.published ?? b.editorialDate ?? '').localeCompare(a.published ?? a.editorialDate ?? '') || a.id.localeCompare(b.id));
}
export function translatedArticle(article: Article, articles: Article[]): Article | undefined {
  return articles.find(other => other.translationKey === article.translationKey && other.locale !== article.locale);
}
export interface ArticleSourceLink { claimId: string; title: string; href: string }
/** Resolve only existing cleared localized records; no arbitrary URLs or guessed slugs. */
export function articleSources(article: Article, core: CoreCorpus, identity: IdentityCorpus): ArticleSourceLink[] {
  const links = (article.relatedClaims ?? []).map(claimId => {
    const item = core.items.find(item => item.locale === article.locale && item.claimIds?.includes(claimId) && item.maturity === 'factual' && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed);
    if (item) {
      validatePublicReview(item.review, item.updated);
      if (!item.sourceIds.length || item.sourceIds.some(id => !core.sources.some(source => source.id === id && source.locale === article.locale && source.maturity === 'factual'))) throw new Error('Missing factual article source');
      for (const source of core.sources.filter(source => item.sourceIds.includes(source.id))) validatePublicReview(source.review);
      return { claimId, title: item.title, href: coreRoute(item) };
    }
    const personal = identity.items.find(item => item.claimId === claimId && item.locale === article.locale && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed);
    if (claimId !== 'ID-03' || !personal) throw new Error('Missing released article relationship');
    validatePublicReview(personal.review, personal.updated);
    if (!personal.sourceIds.length || personal.sourceIds.some(id => !identity.sources.some(source => source.id === id && source.locale === article.locale && source.maturity === 'factual'))) throw new Error('Missing identity article source');
    for (const source of identity.sources.filter(source => personal.sourceIds.includes(source.id))) validatePublicReview(source.review);
    return { claimId, title: personal.title, href: `${sectionRoute(article.locale, 'about')}#principles-title` };
  });
  for (const ref of article.sourceRefs ?? []) if (!core.items.some(item => item.locale === article.locale && item.claimIds?.includes(ref) && links.some(link => item.claimIds?.includes(link.claimId)))) throw new Error('Unresolved article evidence reference');
  return links;
}
export function releaseEditorial(input: unknown, core: CoreCorpus, identity: IdentityCorpus): Article[] {
  const items = validateWriting(input);
  if (items.some(item => item.maturity !== 'factual')) throw new Error('Factual editorial registry excludes fixtures');
  for (const item of items) articleSources(item, core, identity);
  return releaseWriting(items);
}
