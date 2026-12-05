import { describe, expect, it } from 'vitest';
import professional from '../../src/content/professional.json';
import { core } from '../../src/lib/core-registry';
import { chronology, coreRoute, releaseCore } from '../../src/lib/core';
import { releasePages } from '../../src/lib/release';
import { search, searchIndex } from '../../src/lib/search';
const released = releaseCore(professional);

describe('publication-cleared G09 corpus', () => {
  it('releases exactly EXP-01–12 and CASE-05 in both locales while preserving synthetic regressions', () => {
    expect(released.items).toHaveLength(26);
    expect(released.sources).toHaveLength(8);
    expect(core.items.filter(item => item.maturity === 'synthetic')).toHaveLength(10);
    for (const locale of ['en', 'pl'] as const) {
      const entries = released.items.filter(item => item.locale === locale);
      expect(entries.map(item => item.translationKey).sort()).toEqual(['case-05', ...Array.from({ length: 12 }, (_, i) => `exp-${String(i + 1).padStart(2, '0')}`)]);
      for (const entry of entries) {
        expect(entry.maturity).toBe('factual');
        expect(releasePages.some(page => page.path === coreRoute(entry))).toBe(true);
        expect(entry.sourceIds.every(id => released.sources.some(source => source.id === id && source.locale === locale))).toBe(true);
      }
    }
  });
  it('keeps ongoing independent work, gaps and actual chronology months without fabricated days', () => {
    const entries = chronology(released.items.filter(item => item.locale === 'en' && item.kind === 'experience'));
    expect(entries.map(item => [item.start, item.end])).toEqual([
      ['2026-04', null], ['2024-09', '2026-03'], ['2024-03', '2024-08'], ['2022-06', '2024-02'],
      ['2020-09', '2022-05'], ['2018-10', '2020-05'], ['2016-04', '2018-10'], ['2014-11', '2016-04'],
      ['2014-05', '2014-09'], ['2013-08', '2014-04'], ['2012-10', '2013-04'], ['2009-06', '2012-06'],
    ]);
    expect(entries[0]!.scope).toBe('independent');
    expect(entries[2]!.title).toBe('Professional development');
    expect(entries.every(item => /Owner-reported/.test(item.limitations))).toBe(true);
  });
  it('bounds public evidence to three reviewed PR identities and keeps chronology owner-reported', () => {
    expect([...new Set(released.sources.flatMap(source => source.url ? [source.url] : []))].sort()).toEqual([
      'https://github.com/spree/spree/pull/11000', 'https://github.com/spree/spree/pull/11155', 'https://github.com/spree/spree/pull/11182',
    ]);
    for (const source of released.sources) {
      expect(source.evidenceClass).toBe(source.url ? 'public-artifact' : 'owner-reported');
      expect(source.review!.reviewed).toBe('2026-12-05');
    }
    const item = released.items.find(item => item.id === 'case-05-en')!;
    expect(item.scope).toBe('public-contribution');
    expect(item.claimIds).toEqual(['CASE-05', 'PE-001', 'PE-002', 'PE-003']);
    expect(item.contribution.individual).toMatch(/does not establish sole code authorship/);
    expect(item.limitations).toMatch(/PR submission and merge months, not continuous work/);
    expect(item.limitations).toMatch(/Spree tests were not rerun/);
  });
  it('projects factual text to search without serializing public-review/source records', () => {
    const index = searchIndex([], released.items, []);
    for (const locale of ['en', 'pl'] as const) {
      expect(search(index, 'Kaseya', locale).map(item => item.path)).toEqual([`${locale === 'pl' ? '/pl' : ''}/experience/kaseya-it-glue/`]);
      expect(search(index, 'Spree', locale, 'case')).toHaveLength(1);
    }
    expect(JSON.stringify(index)).not.toMatch(/ownerApproved|accuracyChecked|confidentialityChecked|sourceIds|claimIds|reviewed|https:\/\//);
  });
  it('fails closed if a cleared item/source loses approval or its paired claim/period changes', () => {
    for (const target of ['items', 'sources'] as const) {
      const input = structuredClone(professional);
      input[target][0]!.review.ownerApproved = false;
      expect(() => releaseCore(input)).toThrow('clearance');
    }
    const input = structuredClone(professional);
    input.items.find(item => item.id === 'exp-01-pl')!.start = '2026-05';
    expect(() => releaseCore(input)).toThrow('Translation');
  });
});
