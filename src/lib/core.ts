import type { Locale } from './content';

export type Kind = 'experience' | 'project' | 'case' | 'about' | 'cv';
export interface CoreItem {
  id: string; slug: string; locale: Locale; translationKey: string;
  kind: Kind; status: 'draft' | 'published'; title: string; summary: string;
  maturity: 'synthetic'; scope: 'commercial-example' | 'independent-example' | 'educational-example';
  role: string; stack: string[]; start: string; end: string; updated: string;
  context: string; decision: string; outcome: string; limitations: string;
  contribution: { individual: string; team: string; ai: string; ownership: 'original' | 'fork'; upstream: string | null };
  sourceIds: string[]; relatedIds: string[];
  publicRightsConfirmed: boolean; publishApproved: boolean;
}
export interface CoreSource { id: string; locale: Locale; title: string; statement: string; maturity: 'synthetic' }
export interface CoreCorpus { items: CoreItem[]; sources: CoreSource[] }
export const sections = ['experience', 'projects', 'about', 'contact', 'cv', 'evidence'] as const;
export type Section = typeof sections[number];
export const labels: Record<Locale, Record<Section, string>> = {
  en: { experience: 'Experience', projects: 'Projects', about: 'About', contact: 'Contact', cv: 'CV', evidence: 'Evidence' },
  pl: { experience: 'Doświadczenie', projects: 'Projekty', about: 'O mnie', contact: 'Kontakt', cv: 'CV', evidence: 'Źródła' },
};
export function scopeLabel(scope: CoreItem['scope'], locale: Locale): string {
  const labels = { en: { 'commercial-example': 'Fictional commercial context', 'independent-example': 'Fictional independent work', 'educational-example': 'Educational example' }, pl: { 'commercial-example': 'Fikcyjny kontekst komercyjny', 'independent-example': 'Fikcyjna praca niezależna', 'educational-example': 'Przykład edukacyjny' } };
  return labels[locale][scope];
}
export function sectionRoute(locale: Locale, section: Section): string { return `${locale === 'pl' ? '/pl' : ''}/${section}/`; }
export function coreRoute(item: CoreItem): string {
  const section = item.kind === 'project' ? 'projects' : item.kind === 'case' ? 'cases' : item.kind;
  return `${item.locale === 'pl' ? '/pl' : ''}/${section}/${item.slug}/`;
}
export function sourceAnchor(source: Pick<CoreSource, 'id'>): string { return `source-${source.id}`; }
export function sourceRoute(source: CoreSource): string { return `${sectionRoute(source.locale, 'evidence')}#${sourceAnchor(source)}`; }
function oneOf(value: unknown, choices: string[]): boolean { return typeof value === 'string' && choices.includes(value); }
const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
function object(value: unknown, fields: string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected object');
  const record = value as Record<string, unknown>;
  if (Object.keys(record).length !== fields.length || fields.some(key => !(key in record))) throw new Error('Unexpected or missing fields');
  return record;
}
function text(value: unknown): asserts value is string { if (typeof value !== 'string' || !value.trim()) throw new Error('Expected nonempty text'); }
function id(value: unknown): asserts value is string { text(value); if (!identifier.test(value)) throw new Error('Invalid identifier'); }
function list(value: unknown): asserts value is string[] { if (!Array.isArray(value) || !value.length) throw new Error('Expected nonempty list'); value.forEach(text); if (new Set(value).size !== value.length) throw new Error('Duplicate list item'); }
function date(value: unknown): asserts value is string {
  text(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) throw new Error('Invalid date');
}
/** Fixture-only by design. Approval flags are not a substitute for human clearance.
 * Do not put private originals or even unapproved factual drafts in this corpus. */
export function validateCore(input: unknown): CoreCorpus {
  const corpus = object(input, ['items', 'sources']);
  if (!Array.isArray(corpus.items) || !Array.isArray(corpus.sources)) throw new Error('Expected arrays');
  const sourceIds = new Set<string>();
  for (const raw of corpus.sources) {
    const source = object(raw, ['id', 'locale', 'title', 'statement', 'maturity']);
    id(source.id); text(source.title); text(source.statement);
    if (!oneOf(source.locale, ['en', 'pl']) || source.maturity !== 'synthetic') throw new Error('Synthetic localized sources only');
    if (sourceIds.has(source.id)) throw new Error('Duplicate source');
    sourceIds.add(source.id);
  }
  const ids = new Set<string>(); const routes = new Set<string>(); const translations = new Set<string>();
  for (const raw of corpus.items) {
    const item = object(raw, ['id', 'slug', 'locale', 'translationKey', 'kind', 'status', 'title', 'summary', 'maturity', 'scope', 'role', 'stack', 'start', 'end', 'updated', 'context', 'decision', 'outcome', 'limitations', 'contribution', 'sourceIds', 'relatedIds', 'publicRightsConfirmed', 'publishApproved']);
    for (const key of ['id', 'slug', 'translationKey']) id(item[key]);
    for (const key of ['title', 'summary', 'role', 'context', 'decision', 'outcome', 'limitations']) text(item[key]);
    for (const key of ['start', 'end', 'updated']) date(item[key]);
    if (String(item.start) > String(item.end) || String(item.end) > String(item.updated)) throw new Error('Invalid chronology');
    if (!oneOf(item.locale, ['en', 'pl']) || !oneOf(item.kind, ['experience', 'project', 'case', 'about', 'cv'])) throw new Error('Invalid kind or locale');
    if (!oneOf(item.scope, ['commercial-example', 'independent-example', 'educational-example'])) throw new Error('Invalid scope');
    if (item.maturity !== 'synthetic') throw new Error('Only synthetic content is enabled');
    if (item.publicRightsConfirmed !== true) throw new Error('Rights required even for drafts');
    if (typeof item.publishApproved !== 'boolean' || !oneOf(item.status, ['draft', 'published']) || (item.status === 'published' && !item.publishApproved)) throw new Error('Invalid release approval');
    list(item.stack); list(item.sourceIds); item.sourceIds.forEach(id);
    if (!Array.isArray(item.relatedIds)) throw new Error('Invalid relationships');
    item.relatedIds.forEach(id);
    const contribution = object(item.contribution, ['individual', 'team', 'ai', 'ownership', 'upstream']);
    for (const key of ['individual', 'team', 'ai']) text(contribution[key]);
    if (!oneOf(contribution.ownership, ['original', 'fork'])) throw new Error('Invalid ownership');
    if (contribution.ownership === 'fork') { id(contribution.upstream); if (!item.sourceIds.includes(contribution.upstream)) throw new Error('Upstream source required'); }
    else if (contribution.upstream !== null) throw new Error('Original work cannot imply an upstream');
    const entry = raw as CoreItem;
    const route = coreRoute(entry); const translation = `${entry.translationKey}:${entry.locale}`;
    if (ids.has(entry.id) || routes.has(route) || translations.has(translation)) throw new Error('Duplicate item identity, route or translation');
    ids.add(entry.id); routes.add(route); translations.add(translation);
  }
  const result = corpus as unknown as CoreCorpus;
  for (const item of result.items) {
    for (const sourceId of item.sourceIds) if (!result.sources.some(source => source.id === sourceId && source.locale === item.locale)) throw new Error('Unresolved localized source');
    for (const relatedId of item.relatedIds) if (relatedId === item.id || !result.items.some(other => other.id === relatedId && other.locale === item.locale && (item.status !== 'published' || other.status === 'published'))) throw new Error('Unresolved release relationship');
    if (item.status === 'published' && !result.items.some(other => other.locale !== item.locale && other.translationKey === item.translationKey && other.kind === item.kind && other.status === 'published')) throw new Error('Missing published translation');
  }
  return result;
}
export function releaseCore(input: unknown): CoreCorpus {
  const corpus = validateCore(input);
  const items = corpus.items.filter(item => item.status === 'published' && item.publishApproved);
  return { items, sources: corpus.sources.filter(source => items.some(item => item.sourceIds.includes(source.id))) };
}
export function chronology(items: CoreItem[]): CoreItem[] { return [...items].sort((a, b) => b.start.localeCompare(a.start) || a.id.localeCompare(b.id)); }
