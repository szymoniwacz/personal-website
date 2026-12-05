export type Locale = 'en' | 'pl';
export interface Entry {
  id: string;
  slug: string;
  locale: Locale;
  translationKey: string;
  status: 'draft' | 'published';
  title: string;
  summary: string;
  tags: string[];
  updated: string;
  evidenceRefs: string[];
  attribution: string;
  maturity: 'synthetic';
  publicRightsConfirmed: boolean;
  publishApproved: boolean;
}

const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const keys: (keyof Entry)[] = ['id', 'slug', 'locale', 'translationKey', 'status', 'title', 'summary', 'tags', 'updated', 'evidenceRefs', 'attribution', 'maturity', 'publicRightsConfirmed', 'publishApproved'];

export function routeFor(entry: Pick<Entry, 'locale' | 'slug'>): string {
  return `${entry.locale === 'pl' ? '/pl' : ''}/fixtures/${entry.slug}/`;
}

/** Only non-confidential, rights-cleared records may enter this public repository.
 * These checks enforce release inclusion; flags cannot sanitize private input.
 */
export function validateContent(input: unknown): Entry[] {
  if (!Array.isArray(input)) throw new Error('Content must be an array');
  const ids = new Set<string>();
  const routes = new Set<string>();
  const translations = new Map<string, Set<Locale>>();
  const entries = input.map((value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid entry');
    const record = value as Record<string, unknown>;
    if (Object.keys(record).length !== keys.length || keys.some(key => !(key in record))) throw new Error('Unexpected or missing content fields');
    for (const key of ['id', 'slug', 'translationKey'] as const) {
      if (typeof record[key] !== 'string' || !identifier.test(record[key])) throw new Error(`Invalid ${key}`);
    }
    if (record.locale !== 'en' && record.locale !== 'pl') throw new Error('Invalid locale');
    if (record.status !== 'published' && record.status !== 'draft') throw new Error('Invalid status');
    for (const key of ['title', 'summary', 'attribution'] as const) {
      if (typeof record[key] !== 'string' || !record[key].trim()) throw new Error(`Missing ${key}`);
    }
    for (const key of ['tags', 'evidenceRefs'] as const) {
      if (!Array.isArray(record[key]) || !record[key].every(item => typeof item === 'string' && identifier.test(item))) throw new Error(`Invalid ${key}`);
    }
    if (typeof record.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(record.updated) || !Number.isFinite(Date.parse(record.updated)) || new Date(record.updated).toISOString().slice(0, 10) !== record.updated) throw new Error('Invalid updated date');
    if (record.maturity !== 'synthetic') throw new Error('G01 accepts synthetic fixtures only');
    if (record.publicRightsConfirmed !== true) throw new Error('Public repository requires confirmed rights, including drafts');
    if (typeof record.publishApproved !== 'boolean') throw new Error('Invalid publish approval');
    if (record.status === 'published' && !record.publishApproved) throw new Error('Published entry requires approval');
    const entry = record as unknown as Entry;
    const route = routeFor(entry);
    if (ids.has(entry.id)) throw new Error('Duplicate id');
    if (routes.has(route)) throw new Error('Duplicate route');
    ids.add(entry.id);
    routes.add(route);
    const group = translations.get(entry.translationKey) ?? new Set<Locale>();
    if (group.has(entry.locale)) throw new Error('Duplicate translation locale');
    group.add(entry.locale);
    translations.set(entry.translationKey, group);
    return entry;
  });
  // Foundation fixtures deliberately require complete bilingual release groups.
  for (const entry of entries) {
    if (entry.status !== 'published') continue;
    for (const locale of ['en', 'pl'] as const) {
      if (!entries.some(other => other.translationKey === entry.translationKey && other.locale === locale && other.status === 'published')) throw new Error('Missing published translation');
    }
  }
  return entries;
}

export function releaseContent(input: unknown): Entry[] {
  return validateContent(input).filter(entry => entry.status === 'published' && entry.publishApproved);
}
