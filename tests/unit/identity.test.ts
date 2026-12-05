import { describe, expect, it } from 'vitest';
import input from '../../src/content/identity.json';
import { core, identity } from '../../src/lib/core-registry';
import type { IdentityCorpus } from '../../src/lib/identity';
import { identityPageTitle, identityItem, identitySearch, releaseIdentity, resolveIdentityWork, validateIdentity } from '../../src/lib/identity';
import { documents } from '../../src/lib/search-registry';
import { search } from '../../src/lib/search';
import { releasePages } from '../../src/lib/release';
const base = { items: core.items, sources: core.sources.filter(source => !source.id.startsWith('identity-')) };
const clone = () => structuredClone(input);

describe('individually cleared bilingual identity', () => {
  it('releases exactly ID-01–06 in both languages and keeps featured order factual', () => {
    expect(identity.items).toHaveLength(12);
    expect(identity.sources).toHaveLength(12);
    for (const locale of ['en', 'pl'] as const) {
      expect(identity.items.filter(item => item.locale === locale).map(item => item.claimId)).toEqual(['ID-01', 'ID-02', 'ID-03', 'ID-04', 'ID-05', 'ID-06']);
      const nav = identityItem(identity, 'id-06', locale)!;
      expect(nav.relatedKeys).toEqual(['proj-01', 'proj-03', 'oss-01', 'case-05']);
      expect(nav.relatedKeys.every(key => resolveIdentityWork(key, locale, core.items).maturity === 'factual')).toBe(true);
      expect(releasePages.some(page => page.path === (locale === 'en' ? '/about/' : '/pl/about/'))).toBe(true);
    }
  });
  it('keeps education and philosophy owner-reported and events limited to exact organizer listings', () => {
    const sources = identity.sources.filter(source => source.locale === 'en');
    expect(sources.filter(source => source.evidenceClass === 'public-artifact').map(source => source.url)).toEqual(['https://railsgirls.com/krakow2013.html', 'https://railsgirls.com/krakow2014.html', 'https://railsgirls.com/cieszyn.html']);
    expect(sources.find(source => source.id === 'identity-education-en')!.evidenceClass).toBe('owner-reported');
    expect(sources.find(source => source.id === 'identity-preferences-en')!.url).toBeNull();
    expect(JSON.stringify(identity)).not.toMatch(/\.jpg|\.png|assetPath|Downloads|file:\/|mailto:|diploma\.pdf/);
  });
  it.each(['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'])('requires %s on every item and source even in drafts', key => {
    for (const collection of ['items', 'sources'] as const) {
      for (let i = 0; i < input[collection].length; i++) {
        const raw = clone(); Object.assign(raw[collection][i]!.review, { [key]: false });
        if (collection === 'items') Object.assign(raw.items[i]!, { status: 'draft', publishApproved: false });
        expect(() => validateIdentity(raw, base)).toThrow('clearance');
      }
    }
  });
  it.each([{ portrait: '/photo.jpg' }, { privateNotes: 'PRIVATE' }, { start: '2009-01-01' }, { claimId: 'ID-07' }, { publicRightsConfirmed: false }, { publishApproved: false }, { updated: '2026-02-30' }, { review: {} }, { sourceIds: ['missing'] }, { relatedKeys: ['synthetic-about'] }])('rejects assets, invented chronology, unknown fields and unresolved provenance %j', change => {
    const raw = clone(); Object.assign(raw.items[0]!, change);
    expect(() => validateIdentity(raw, base)).toThrow();
  });
  it('rejects duplicate IDs, stale clearance, unpaired releases and changed translation relations', () => {
    expect(() => validateIdentity({ ...input, items: [...input.items, input.items[0]] }, base)).toThrow();
    const stale = clone(); stale.items[0]!.review.reviewed = '2026-12-04';
    expect(() => validateIdentity(stale, base)).toThrow('changed');
    const unpaired = clone(); unpaired.items.splice(0, 1);
    expect(() => validateIdentity(unpaired, base)).toThrow('translation');
    const relations = clone(); relations.items.find(item => item.id === 'id-06-pl')!.relatedKeys.reverse();
    expect(() => validateIdentity(relations, base)).toThrow('translation');
  });
  it('rejects source class/URL mismatch, path variants and contradictory translated evidence', () => {
    for (const url of ['https://railsgirls.com/', 'https://railsgirls.com/krakow2013.html?x=1', 'https://railsgirls.com/krakow2013.html#team', 'https://railsgirls.com/../krakow2013.html', 'https://evil.invalid/krakow2013.html']) {
      const raw = clone(); raw.sources.find(source => source.id === 'identity-krakow2013-en')!.url = url;
      expect(() => validateIdentity(raw, base)).toThrow('URL');
    }
    const changed = clone(); const source = changed.sources.find(source => source.id === 'identity-krakow2013-pl')!;
    source.evidenceClass = 'owner-reported'; source.url = null;
    expect(() => validateIdentity(changed, base)).toThrow('provenance');
  });
  it('excludes approved drafts and their unused sources from content and search', () => {
    const raw = clone(); raw.items.filter(item => item.claimId === 'ID-04').forEach(item => { item.status = 'draft'; item.publishApproved = false; });
    const released = releaseIdentity(raw, base);
    expect(released.items.some(item => item.claimId === 'ID-04')).toBe(false);
    expect(released.sources.some(source => source.id.includes('education'))).toBe(false);
    expect(JSON.stringify(identitySearch(released))).not.toContain('2007');
    expect(JSON.stringify(identitySearch(raw as unknown as IdentityCorpus))).not.toContain('2007');
  });
  it('withdraws ID-01 positioning from page titles and search when drafted', () => {
    const raw = clone(); raw.items.filter(item => item.claimId === 'ID-01').forEach(item => { item.status = 'draft'; item.publishApproved = false; });
    const released = releaseIdentity(raw, base);
    for (const locale of ['en', 'pl'] as const) {
      expect(identityPageTitle(identity, locale)).toBe('Szymon Iwacz · Senior Software Engineer');
      expect(identityPageTitle(released, locale)).toBe('Szymon Iwacz');
      expect(identityItem(released, 'id-01', locale)).toBeUndefined();
    }
    expect(JSON.stringify(identitySearch(released))).not.toContain('Senior Software Engineer');
  });
  it.each(['ID-01', 'ID-03', 'ID-06'])('rejects empty displayed headings for %s', claimId => {
    const raw = clone(); raw.items.find(item => item.claimId === claimId)!.blocks[0]!.title = '';
    expect(() => validateIdentity(raw, base)).toThrow('text');
  });
  it('projects factual About prose into locale search without approval/source metadata', () => {
    for (const locale of ['en', 'pl'] as const) {
      expect(search(documents, 'Jagiell', locale, 'about')).toHaveLength(1);
      expect(search(documents, 'Rails Girls', locale, 'about').map(item => item.path)).toEqual([locale === 'en' ? '/about/' : '/pl/about/']);
    }
    expect(JSON.stringify(identitySearch(identity))).not.toMatch(/sourceIds|claimId|ownerApproved|reviewed|https:\/\//);
  });
});
