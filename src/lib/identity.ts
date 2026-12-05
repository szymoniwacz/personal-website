import { coreRoute, sectionRoute, validateCore, validatePublicReview } from './core.ts';
import type { CoreCorpus, CoreItem, CoreSource, PublicReview } from './core.ts';
import type { Locale } from './content.ts';
import type { SearchDocument } from './search.ts';

export interface IdentityBlock { title: string; text: string; relatedKey: string | null }
export interface IdentityItem {
  id: string; translationKey: string; claimId: string; locale: Locale; title: string;
  blocks: IdentityBlock[]; relatedKeys: string[]; sourceIds: string[];
  status: 'draft' | 'published'; publishApproved: boolean; publicRightsConfirmed: true;
  updated: string; review: PublicReview;
}
export interface IdentityCorpus { items: IdentityItem[]; sources: CoreSource[] }
function exact(value: unknown, fields: string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected identity object');
  const record = value as Record<string, unknown>;
  if (Object.keys(record).length !== fields.length || fields.some(key => !(key in record))) throw new Error('Unexpected identity fields');
  return record;
}
function nonempty(value: unknown): asserts value is string {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Expected identity text');
}
function ids(value: unknown, empty = false): asserts value is string[] {
  if (!Array.isArray(value) || (!empty && !value.length) || value.some(id => typeof id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(id)) || new Set(value).size !== value.length) throw new Error('Invalid identity references');
}
export function resolveIdentityWork(key: string, locale: Locale, items: CoreItem[]): CoreItem {
  const item = items.find(item => item.translationKey === key && item.locale === locale && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed && item.maturity === 'factual');
  if (!item) throw new Error('Unresolved factual identity work');
  return item;
}
export function validateIdentity(input: unknown, core: CoreCorpus): IdentityCorpus {
  const raw = exact(input, ['items', 'sources']);
  if (!Array.isArray(raw.items) || !Array.isArray(raw.sources)) throw new Error('Expected identity arrays');
  const sources = validateCore({ items: [], sources: raw.sources }).sources;
  if (sources.some(source => source.maturity !== 'factual' || core.sources.some(other => other.id === source.id))) throw new Error('Invalid identity source');
  const seen = new Set<string>();
  for (const value of raw.items) {
    const item = exact(value, ['id', 'translationKey', 'claimId', 'locale', 'title', 'blocks', 'relatedKeys', 'sourceIds', 'status', 'publishApproved', 'publicRightsConfirmed', 'updated', 'review']);
    if (typeof item.claimId !== 'string' || !/^ID-0[1-6]$/.test(item.claimId) || !['en', 'pl'].includes(String(item.locale)) || item.translationKey !== item.claimId.toLowerCase() || item.id !== `${item.translationKey}-${item.locale}` || seen.has(String(item.id))) throw new Error('Invalid identity claim/locale');
    seen.add(String(item.id)); nonempty(item.title);
    if (typeof item.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.updated) || !Number.isFinite(Date.parse(item.updated)) || new Date(item.updated).toISOString().slice(0, 10) !== item.updated) throw new Error('Invalid identity date');
    validatePublicReview(item.review, item.updated);
    if (item.publicRightsConfirmed !== true || typeof item.publishApproved !== 'boolean' || !['draft', 'published'].includes(String(item.status)) || (item.status === 'published' && !item.publishApproved)) throw new Error('Identity publication approval required');
    ids(item.sourceIds); ids(item.relatedKeys, true);
    for (const key of item.relatedKeys) resolveIdentityWork(key, item.locale as Locale, core.items);
    if (!Array.isArray(item.blocks) || item.blocks.length !== ({ 'ID-01': 1, 'ID-02': 3, 'ID-03': 5, 'ID-04': 1, 'ID-05': 1, 'ID-06': 1 }[item.claimId])) throw new Error('Invalid identity blocks');
    for (const value of item.blocks) {
      const block = exact(value, ['title', 'text', 'relatedKey']);
      if (typeof block.title !== 'string') throw new Error('Invalid identity block title');
      nonempty(block.text);
      if (['ID-01', 'ID-03', 'ID-06'].includes(item.claimId)) nonempty(block.title);
      if (item.claimId === 'ID-03') nonempty(block.relatedKey);
      if (block.relatedKey !== null) { nonempty(block.relatedKey); resolveIdentityWork(block.relatedKey, item.locale as Locale, core.items); }
    }
    const sourceIds = item.sourceIds;
    const evidence = sources.filter(source => sourceIds.includes(source.id) && source.locale === item.locale);
    if (evidence.length !== item.sourceIds.length || !evidence.every(source => source.claimIds?.includes(String(item.claimId)))) throw new Error('Unresolved identity provenance');
  }
  const corpus = input as IdentityCorpus;
  for (const item of corpus.items) {
    const other = corpus.items.find(other => other.translationKey === item.translationKey && other.locale !== item.locale);
    if (item.status === 'published' && (!other || other.status !== 'published' || !other.publishApproved)) throw new Error('Missing published identity translation');
    if (other) {
      const provenance = (entry: IdentityItem) => sources.filter(source => entry.sourceIds.includes(source.id)).map(source => JSON.stringify([source.evidenceClass, source.url, source.claimIds])).sort();
      if (other.claimId !== item.claimId || other.updated !== item.updated || JSON.stringify(other.relatedKeys) !== JSON.stringify(item.relatedKeys) || JSON.stringify(other.blocks.map(block => block.relatedKey)) !== JSON.stringify(item.blocks.map(block => block.relatedKey)) || JSON.stringify(provenance(item)) !== JSON.stringify(provenance(other))) throw new Error('Identity translation provenance mismatch');
    }
  }
  return corpus;
}
export function releaseIdentity(input: unknown, core: CoreCorpus): IdentityCorpus {
  const corpus = validateIdentity(input, core);
  const items = corpus.items.filter(item => item.status === 'published' && item.publishApproved);
  return { items, sources: corpus.sources.filter(source => items.some(item => item.sourceIds.includes(source.id))) };
}
export function identityItem(corpus: IdentityCorpus, key: string, locale: Locale): IdentityItem | undefined {
  return corpus.items.find(item => item.translationKey === key && item.locale === locale && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed);
}
export function identitySearch(corpus: IdentityCorpus): SearchDocument[] {
  return (['en', 'pl'] as const).flatMap(locale => {
    const bio = identityItem(corpus, 'id-02', locale);
    if (!bio) return [];
    return [{ path: sectionRoute(locale, 'about'), locale, kind: 'about', title: bio.title, summary: bio.blocks[0]!.text, text: corpus.items.filter(item => item.locale === locale && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed).flatMap(item => [item.title, ...item.blocks.flatMap(block => [block.title, block.text])]).join(' '), tags: ['Ruby', 'Rails'] }];
  });
}
export function identityWorkRoute(key: string, locale: Locale, items: CoreItem[]): string { return coreRoute(resolveIdentityWork(key, locale, items)); }

export function identityPageTitle(corpus: IdentityCorpus, locale: Locale): string {
  const hero = identityItem(corpus, 'id-01', locale);
  return hero ? `Szymon Iwacz · ${hero.title}` : 'Szymon Iwacz';
}
