import type { Locale } from './content';
import { validXmlText } from './xml.ts';

export interface Article {
  id: string; slug: string; locale: Locale; translationKey: string;
  status: 'draft' | 'published'; title: string; summary: string; topics: string[];
  published: string; updated: string; paragraphs: string[];
  maturity: 'synthetic'; publicRightsConfirmed: boolean; publishApproved: boolean;
}
export function writingRoute(locale: Locale): string { return locale === 'pl' ? '/pl/writing/' : '/writing/'; }
export function articleRoute(article: Pick<Article, 'locale' | 'slug'>): string { return `${writingRoute(article.locale)}${article.slug}/`; }
const fields = ['id', 'slug', 'locale', 'translationKey', 'status', 'title', 'summary', 'topics', 'published', 'updated', 'paragraphs', 'maturity', 'publicRightsConfirmed', 'publishApproved'];
const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
function text(value: unknown): boolean { return typeof value === 'string' && value.trim().length > 0 && validXmlText(value); }
function date(value: unknown): boolean { return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value; }
/** Public-safe synthetic fixtures only. Flags do not clear factual writing or private drafts. */
export function validateWriting(input: unknown): Article[] {
  if (!Array.isArray(input)) throw new Error('Writing must be an array');
  const ids = new Set<string>(); const routes = new Set<string>(); const groups = new Set<string>();
  for (const raw of input) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid article');
    const item = raw as Record<string, unknown>;
    if (Object.keys(item).length !== fields.length || fields.some(key => !(key in item))) throw new Error('Unexpected or missing article fields');
    for (const key of ['id', 'slug', 'translationKey']) if (typeof item[key] !== 'string' || !identifier.test(item[key])) throw new Error(`Invalid ${key}`);
    if (item.locale !== 'en' && item.locale !== 'pl') throw new Error('Invalid article locale');
    if (item.status !== 'draft' && item.status !== 'published') throw new Error('Invalid article status');
    for (const key of ['title', 'summary']) if (!text(item[key])) throw new Error(`Invalid ${key}`);
    for (const key of ['topics', 'paragraphs']) if (!Array.isArray(item[key]) || !item[key].length || !item[key].every(text) || new Set(item[key]).size !== item[key].length) throw new Error(`Invalid ${key}`);
    if (!date(item.published) || !date(item.updated) || String(item.published) > String(item.updated)) throw new Error('Invalid article dates');
    if (item.maturity !== 'synthetic' || item.publicRightsConfirmed !== true) throw new Error('Only public-safe synthetic articles enabled');
    if (typeof item.publishApproved !== 'boolean' || (item.status === 'published' && !item.publishApproved)) throw new Error('Invalid article approval');
    const article = raw as Article;
    const route = articleRoute(article); const group = `${article.translationKey}:${article.locale}`;
    if (ids.has(article.id) || routes.has(route) || groups.has(group)) throw new Error('Duplicate article identity, route or translation');
    ids.add(article.id); routes.add(route); groups.add(group);
  }
  return input as Article[];
}
export function releaseWriting(input: unknown): Article[] {
  return validateWriting(input).filter(article => article.status === 'published' && article.publishApproved).sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id));
}
export function translatedArticle(article: Article, articles: Article[]): Article | undefined {
  return articles.find(other => other.translationKey === article.translationKey && other.locale !== article.locale);
}
