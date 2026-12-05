import { publicSourceUrls } from './public-source-policy.ts';
import type { Locale } from './content';

export type Kind = 'experience' | 'project' | 'case' | 'about' | 'cv';
export interface CoreItem {
  id: string; slug: string; locale: Locale; translationKey: string;
  kind: Kind; status: 'draft' | 'published'; title: string; summary: string;
  maturity: 'synthetic' | 'factual'; scope: 'commercial-example' | 'independent-example' | 'educational-example' | 'commercial' | 'independent' | 'public-contribution';
  review?: PublicReview; claimIds?: string[];
  projectMaturity?: 'demo' | 'prototype' | 'tooling' | 'experiment' | 'contribution';
  dateBasis?: 'unknown' | 'merge-month';
  role: string; stack: string[]; start: string | null; end: string | null; updated: string;
  context: string; decision: string; outcome: string; limitations: string;
  contribution: { individual: string; team: string; ai: string; ownership: 'original' | 'fork' | 'upstream'; upstream: string | null };
  sourceIds: string[]; relatedIds: string[];
  publicRightsConfirmed: boolean; publishApproved: boolean;
}
export interface PublicReview {
  ownerApproved: true; accuracyChecked: true; rightsChecked: true;
  confidentialityChecked: true; translationChecked: true; reviewed: string;
}
export interface CoreSource {
  id: string; locale: Locale; title: string; statement: string; maturity: 'synthetic' | 'factual';
  evidenceClass?: 'owner-reported' | 'public-artifact'; claimIds?: string[];
  review?: PublicReview; url?: string | null;
}
export interface CoreCorpus { items: CoreItem[]; sources: CoreSource[] }
export const sections = ['experience', 'projects', 'about', 'contact', 'cv', 'evidence'] as const;
export type Section = typeof sections[number];
export const labels: Record<Locale, Record<Section, string>> = {
  en: { experience: 'Experience', projects: 'Projects', about: 'About', contact: 'Contact', cv: 'CV', evidence: 'Evidence' },
  pl: { experience: 'Doświadczenie', projects: 'Projekty', about: 'O mnie', contact: 'Kontakt', cv: 'CV', evidence: 'Źródła' },
};
export function scopeLabel(scope: CoreItem['scope'], locale: Locale): string {
  const labels = { en: { 'commercial-example': 'Fictional commercial context', 'independent-example': 'Fictional independent work', 'educational-example': 'Educational example', commercial: 'Commercial', independent: 'Independent', 'public-contribution': 'Public contribution' }, pl: { 'commercial-example': 'Fikcyjny kontekst komercyjny', 'independent-example': 'Fikcyjna praca niezależna', 'educational-example': 'Przykład edukacyjny', commercial: 'Komercyjny', independent: 'Niezależny', 'public-contribution': 'Wkład publiczny' } };
  return labels[locale][scope];
}
export function sectionRoute(locale: Locale, section: Section): string { return `${locale === 'pl' ? '/pl' : ''}/${section}/`; }
export function coreRoute(item: CoreItem): string {
  const section = item.kind === 'project' ? 'projects' : item.kind === 'case' ? 'experience' : item.kind;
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
function month(value: unknown): asserts value is string {
  text(value);
  if (!/^[1-9]\d{3}-(?:0[1-9]|1[0-2])$/.test(value)) throw new Error('Expected month precision');
}
function claims(value: unknown): void {
  list(value);
  if (!value.every(value => /^(?:EXP|CASE|PE|SRC|PROJ|OSS|ID)-\d{2,3}$/.test(value))) throw new Error('Invalid claim/source IDs');
}
export function validatePublicReview(value: unknown, updated?: string): void {
  const record = object(value, ['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked', 'reviewed']);
  if (['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'].some(key => record[key] !== true)) throw new Error('Individual public clearance required, including drafts');
  date(record.reviewed);
  if (updated && record.reviewed < updated) throw new Error('Content changed after clearance');
}
export function approvedSourceUrl(source: CoreSource): string | null {
  return source.maturity === 'factual' ? source.url ?? null : null;
}
/** Public Git is a publication boundary, including drafts. Review records must
 * reflect actual item-level owner clearance; flags cannot sanitize private input. */
export function validateCore(input: unknown): CoreCorpus {
  const corpus = object(input, ['items', 'sources']);
  if (!Array.isArray(corpus.items) || !Array.isArray(corpus.sources)) throw new Error('Expected arrays');
  const sourceIds = new Set<string>();
  for (const raw of corpus.sources) {
    const factual = (raw as CoreSource)?.maturity === 'factual';
    const source = object(raw, ['id', 'locale', 'title', 'statement', 'maturity', ...(factual ? ['evidenceClass', 'claimIds', 'review', 'url'] : [])]);
    id(source.id); text(source.title); text(source.statement);
    if (!oneOf(source.locale, ['en', 'pl']) || !oneOf(source.maturity, ['synthetic', 'factual'])) throw new Error('Invalid localized source');
    if (factual) {
      validatePublicReview(source.review); claims(source.claimIds);
      if (!oneOf(source.evidenceClass, ['owner-reported', 'public-artifact'])) throw new Error('Explicit evidence class required');
      // Narrow reviewed public evidence only; private locators and arbitrary domains are excluded.
      if (source.url !== null && (typeof source.url !== 'string' || !publicSourceUrls.includes(source.url))) throw new Error('Invalid public source URL');
      if ((source.evidenceClass === 'public-artifact') !== (source.url !== null)) throw new Error('Source class/URL mismatch');
    }
    if (sourceIds.has(source.id)) throw new Error('Duplicate source');
    sourceIds.add(source.id);
  }
  const ids = new Set<string>(); const routes = new Set<string>(); const translations = new Set<string>();
  for (const raw of corpus.items) {
    const factual = (raw as CoreItem)?.maturity === 'factual';
    const item = object(raw, ['id', 'slug', 'locale', 'translationKey', 'kind', 'status', 'title', 'summary', 'maturity', 'scope', 'role', 'stack', 'start', 'end', 'updated', 'context', 'decision', 'outcome', 'limitations', 'contribution', 'sourceIds', 'relatedIds', 'publicRightsConfirmed', 'publishApproved', ...(factual ? ['review', 'claimIds', ...((raw as CoreItem).kind === 'project' ? ['projectMaturity', 'dateBasis'] : [])] : [])]);
    for (const key of ['id', 'slug', 'translationKey']) id(item[key]);
    for (const key of ['title', 'summary', 'role', 'context', 'decision', 'outcome', 'limitations']) text(item[key]);
    date(item.updated);
    if (factual) {
      if (item.kind === 'project') {
        if (!oneOf(item.projectMaturity, ['demo', 'prototype', 'tooling', 'experiment', 'contribution']) || !oneOf(item.dateBasis, ['unknown', 'merge-month'])) throw new Error('Explicit project maturity/date basis required');
        if (item.dateBasis === 'unknown' && (item.start !== null || item.end !== null)) throw new Error('Unknown project period must be null');
        if (item.dateBasis === 'merge-month' && (item.start === null || item.start !== item.end || item.scope !== 'public-contribution' || item.projectMaturity !== 'contribution')) throw new Error('Merge month is a contribution artifact date');
      }
      if (!(item.kind === 'project' && item.dateBasis === 'unknown')) month(item.start);
      if (item.end !== null) month(item.end);
      if (item.start !== null && (String(item.start) > String(item.updated).slice(0, 7) || (item.end !== null && (String(item.start) > String(item.end) || String(item.end) > String(item.updated).slice(0, 7))))) throw new Error('Invalid chronology');
      validatePublicReview(item.review, String(item.updated)); claims(item.claimIds);
      if (!oneOf(item.kind, ['experience', 'case', 'project'])) throw new Error('Factual scope is chronology/cases/projects only');
    } else {
      date(item.start); date(item.end);
      if (item.start > item.end || item.end > String(item.updated)) throw new Error('Invalid chronology');
    }
    if (!oneOf(item.locale, ['en', 'pl']) || !oneOf(item.kind, ['experience', 'project', 'case', 'about', 'cv'])) throw new Error('Invalid kind or locale');
    if (!oneOf(item.scope, factual ? ['commercial', 'independent', 'public-contribution'] : ['commercial-example', 'independent-example', 'educational-example'])) throw new Error('Invalid scope');
    if (!oneOf(item.maturity, ['synthetic', 'factual'])) throw new Error('Invalid evidence maturity');
    if (item.publicRightsConfirmed !== true) throw new Error('Rights required even for drafts');
    if (typeof item.publishApproved !== 'boolean' || !oneOf(item.status, ['draft', 'published']) || (item.status === 'published' && !item.publishApproved)) throw new Error('Invalid release approval');
    list(item.stack); list(item.sourceIds); item.sourceIds.forEach(id);
    if (!Array.isArray(item.relatedIds)) throw new Error('Invalid relationships');
    item.relatedIds.forEach(id);
    const contribution = object(item.contribution, ['individual', 'team', 'ai', 'ownership', 'upstream']);
    for (const key of ['individual', 'team', 'ai']) text(contribution[key]);
    if (!oneOf(contribution.ownership, ['original', 'fork', ...(factual && item.kind === 'project' ? ['upstream'] : [])])) throw new Error('Invalid ownership');
    if (contribution.ownership === 'fork' || contribution.ownership === 'upstream') { id(contribution.upstream); if (!item.sourceIds.includes(contribution.upstream)) throw new Error('Upstream source required'); }
    else if (contribution.upstream !== null) throw new Error('Original work cannot imply an upstream');
    const entry = raw as CoreItem;
    const route = coreRoute(entry); const translation = `${entry.translationKey}:${entry.locale}`;
    if (ids.has(entry.id) || routes.has(route) || translations.has(translation)) throw new Error('Duplicate item identity, route or translation');
    ids.add(entry.id); routes.add(route); translations.add(translation);
  }
  const result = corpus as unknown as CoreCorpus;
  for (const item of result.items) {
    for (const sourceId of item.sourceIds) if (!result.sources.some(source => source.id === sourceId && source.locale === item.locale && source.maturity === item.maturity)) throw new Error('Unresolved localized source');
    if (item.maturity === 'factual' && !item.claimIds!.every(claim => result.sources.some(source => item.sourceIds.includes(source.id) && source.claimIds?.includes(claim)))) throw new Error('Unresolved claim provenance');
    const counterpart = result.items.find(other => other.locale !== item.locale && other.translationKey === item.translationKey);
    if (item.maturity === 'factual' && counterpart && (counterpart.maturity !== item.maturity || counterpart.kind !== item.kind || counterpart.scope !== item.scope || counterpart.projectMaturity !== item.projectMaturity || counterpart.dateBasis !== item.dateBasis || counterpart.contribution.ownership !== item.contribution.ownership || counterpart.start !== item.start || counterpart.end !== item.end || JSON.stringify(counterpart.claimIds) !== JSON.stringify(item.claimIds))) throw new Error('Translation factual mismatch');
    if (item.maturity === 'factual' && counterpart) {
      const provenance = (entry: CoreItem) => entry.claimIds!.map(claim => [claim, ...result.sources.filter(source => entry.sourceIds.includes(source.id) && source.claimIds?.includes(claim)).map(source => `${source.evidenceClass}:${source.url ?? ''}`).sort()]).sort();
      if (JSON.stringify(provenance(item)) !== JSON.stringify(provenance(counterpart))) throw new Error('Translation provenance mismatch');
    }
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
export function chronology(items: CoreItem[]): CoreItem[] { return [...items].sort((a, b) => (b.start ?? '').localeCompare(a.start ?? '') || a.id.localeCompare(b.id)); }

export function maturityLabel(item: CoreItem, locale = item.locale): string {
  const values = { synthetic: ['Synthetic', 'Syntetyczny'], factual: ['Factual', 'Faktyczny'], demo: ['Demo', 'Demonstrator'], prototype: ['Prototype', 'Prototyp'], tooling: ['Tooling', 'Narzędzia'], experiment: ['Experiment', 'Eksperyment'], contribution: ['Merged contribution', 'Scalony wkład'] };
  return values[item.projectMaturity ?? item.maturity][locale === 'pl' ? 1 : 0]!;
}
export function periodLabel(item: CoreItem): string {
  const pl = item.locale === 'pl';
  if (item.dateBasis === 'unknown') return pl ? 'Okres projektu nieustalony' : 'Project period unknown';
  if (item.dateBasis === 'merge-month') return `${pl ? 'Miesiąc scalenia PR' : 'PR merge month'}: ${item.start}`;
  return `${item.start} – ${item.end ?? (pl ? 'obecnie' : 'present')}`;
}
