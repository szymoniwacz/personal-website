import type { Locale, Entry } from './content.ts';
import { routeFor } from './content.ts';
import type { CoreItem } from './core.ts';
import { coreRoute } from './core.ts';
import type { Article } from './writing.ts';
import { articleRoute } from './writing.ts';

export interface SearchDocument {
  path: string; locale: Locale; kind: string; title: string; summary: string; text: string; tags: string[];
}
export function searchKindLabel(kind: string, locale: Locale): string {
  const labels: Record<string, [string, string]> = {
    fixture: ['Test example', 'Przykład testowy'], experience: ['Experience', 'Doświadczenie'],
    project: ['Project', 'Projekt'], case: ['Case study', 'Studium przypadku'],
    about: ['Biography', 'Biografia'], cv: ['CV', 'CV'], contact: ['Contact', 'Kontakt'], writing: ['Writing', 'Artykuł'],
  };
  return labels[kind]?.[locale === 'pl' ? 1 : 0] ?? (locale === 'pl' ? 'Inna treść' : 'Other content');
}
export function searchRoute(locale: Locale): string { return locale === 'pl' ? '/pl/search/' : '/search/'; }
/** Explicit public-text projection. Never serialize source objects or internal metadata. */
export function searchIndex(fixtures: Entry[], core: CoreItem[], writing: Article[], identity: SearchDocument[] = []): SearchDocument[] {
  const released = (item: Entry | CoreItem | Article) => item.status === 'published' && item.publishApproved && item.publicRightsConfirmed;
  return [
    ...identity,
    ...fixtures.filter(released).map(item => ({ path: routeFor(item), locale: item.locale, kind: 'fixture', title: item.title, summary: item.summary, text: '', tags: [...item.tags] })),
    ...core.filter(released).map(item => ({ path: coreRoute(item), locale: item.locale, kind: item.kind, title: item.title, summary: item.summary, text: [item.role, item.context, item.decision, item.outcome, item.limitations, item.contribution.individual, item.contribution.team, item.contribution.ai].join(' '), tags: [...item.stack, item.scope, ...(item.projectMaturity ? [item.projectMaturity] : [])] })),
    ...writing.filter(released).map(item => ({ path: articleRoute(item), locale: item.locale, kind: 'writing', title: item.title, summary: item.summary, text: item.paragraphs.join(' '), tags: [...item.topics] })),
  ].sort((a, b) => compare(a.path, b.path));
}
function compare(a: string, b: string): number { return a < b ? -1 : a > b ? 1 : 0; }
export function normalize(value: string): string {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/Ł/g, 'l').toLowerCase();
}
export function search(documents: SearchDocument[], query: string, locale: Locale, kind = '', tag = ''): SearchDocument[] {
  const tokens = [...new Set(normalize(query.slice(0, 200)).match(/[\p{L}\p{N}]+/gu) ?? [])];
  return documents.filter(item => item.locale === locale && (!kind || item.kind === kind) && (!tag || item.tags.includes(tag)))
    .map(item => {
      const title = normalize(item.title); const summary = normalize(item.summary);
      const haystack = normalize([item.title, item.summary, item.text, ...item.tags].join(' '));
      return { item, matches: tokens.every(token => haystack.includes(token)), score: tokens.reduce((score, token) => score + (title.includes(token) ? 3 : summary.includes(token) ? 2 : 1), 0) };
    }).filter(result => result.matches).sort((a, b) => b.score - a.score || compare(a.item.path, b.item.path)).map(result => result.item);
}
