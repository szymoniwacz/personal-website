import { describe, expect, it } from 'vitest';
import synthetic from '../../src/content/core.json';
import { coreRoute, releaseCore, validateCore } from '../../src/lib/core';
import { searchIndex } from '../../src/lib/search';

// Entirely invented test data. These records provide no evidence about the owner.
const clearance = () => ({ ownerApproved: true, accuracyChecked: true, rightsChecked: true, confidentialityChecked: true, translationChecked: true, reviewed: '2026-12-05' });
export function professionalFixture() {
  return {
    items: (['en', 'pl'] as const).map(locale => ({
      ...structuredClone(synthetic.items[0]!), id: `test-professional-${locale}`, slug: 'test-professional', locale,
      translationKey: 'test-professional', kind: 'experience', maturity: 'factual', scope: 'independent',
      title: 'Invented schema test only', summary: 'Invented schema test, not owner history.',
      start: '2024-03', end: null as string | null, claimIds: ['EXP-99'], review: clearance(),
      sourceIds: [`test-source-${locale}`], relatedIds: [] as string[],
    })),
    sources: (['en', 'pl'] as const).map(locale => ({
      id: `test-source-${locale}`, locale, title: 'Invented test provenance', statement: 'Owner-reported test fixture; no independent verification.',
      maturity: 'factual', evidenceClass: 'owner-reported', claimIds: ['EXP-99'], review: clearance(), url: null as string | null,
    })),
  };
}
describe('factual professional publication boundary', () => {
  it('preserves month precision and ongoing work with localized routes and search', () => {
    const result = releaseCore(professionalFixture());
    expect(result.items.map(item => [item.start, item.end])).toEqual([['2024-03', null], ['2024-03', null]]);
    expect(searchIndex([], result.items, []).map(item => item.path)).toEqual(['/experience/test-professional/', '/pl/experience/test-professional/']);
    expect(releaseCore(synthetic).items.every(item => item.maturity === 'synthetic')).toBe(true);
  });
  it.each(['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'])('requires %s for items and sources, even drafts', key => {
    for (const target of ['items', 'sources'] as const) {
      const corpus = professionalFixture();
      corpus.items[0]!.status = 'draft';
      Object.assign(corpus[target][0]!.review, { [key]: false });
      expect(() => validateCore(corpus)).toThrow('clearance');
    }
  });
  it.each([
    ['start', '2024-03-01'], ['start', '2024-00'], ['start', '2024-13'], ['start', '0000-01'],
    ['start', '2027-01'], ['end', '2024-02'], ['end', '2027-01'], ['end', 'present'],
    ['end', '2024-02-31'], ['role', ''], ['limitations', ''], ['review', {}], ['claimIds', []],
    ['claimIds', ['invented']], ['claimIds', ['EXP-98']], ['sourceIds', ['test-source-pl']],
    ['sourceIds', ['missing']], ['publishApproved', false], ['publicRightsConfirmed', false],
    ['kind', 'cv'], ['scope', 'commercial-example'], ['slug', '../private'], ['contribution', {}],
  ])('rejects invalid factual %s %j', (key, value) => {
    const corpus = professionalFixture(); Object.assign(corpus.items[0]!, { [key]: value });
    expect(() => releaseCore(corpus)).toThrow();
  });
  it('rejects stale clearance, private fields, synthetic sources and unpaired releases', () => {
    for (const target of ['items', 'sources'] as const) {
      const corpus = professionalFixture(); Object.assign(corpus[target][0]!, { privateNotes: 'test' });
      expect(() => validateCore(corpus)).toThrow('fields');
    }
    const corpus = professionalFixture(); corpus.items[0]!.review.reviewed = '2026-12-04';
    expect(() => releaseCore(corpus)).toThrow('changed');
    expect(() => releaseCore({ ...professionalFixture(), sources: synthetic.sources })).toThrow();
    expect(() => releaseCore({ ...professionalFixture(), items: professionalFixture().items.slice(0, 1) })).toThrow('translation');
  });
  it.each(['start', 'end', 'kind', 'scope', 'claimIds'])('rejects contradictory translation %s', key => {
    const corpus = professionalFixture();
    Object.assign(corpus.items[1]!, { [key]: ({ start: '2024-04', end: '2024-12', kind: 'case', scope: 'commercial', claimIds: ['PE-099'] })[key] });
    expect(() => releaseCore(corpus)).toThrow();
  });
  it('requires equivalent evidence classes and artifact identity in both languages', () => {
    const corpus = professionalFixture();
    corpus.sources[0]!.evidenceClass = 'public-artifact';
    corpus.sources[0]!.url = 'https://github.com/example/example/pull/1';
    expect(() => releaseCore(corpus)).toThrow('provenance');
    corpus.sources[1]!.evidenceClass = 'public-artifact';
    corpus.sources[1]!.url = 'https://github.com/example/example/pull/2';
    expect(() => releaseCore(corpus)).toThrow('provenance');
  });
  it('accepts completed month periods, excludes release drafts and rejects route collisions', () => {
    const corpus = professionalFixture();
    corpus.items.forEach(item => { item.end = '2024-12'; });
    expect(releaseCore(corpus).items).toHaveLength(2);
    corpus.items.forEach(item => { item.status = 'draft'; item.publishApproved = false; });
    expect(releaseCore(corpus)).toEqual({ items: [], sources: [] });
    const collision = professionalFixture();
    const duplicate = { ...collision.items[0]!, id: 'case-test', translationKey: 'case-test', kind: 'case' };
    expect(() => releaseCore({ ...collision, items: [...collision.items, duplicate] })).toThrow('Duplicate');
    expect(coreRoute({ ...releaseCore(professionalFixture()).items[0]!, kind: 'case' })).toBe('/experience/test-professional/');
  });
  it('allows only individually cleared narrow public-artifact links', () => {
    const corpus = professionalFixture();
    corpus.sources.forEach(source => { source.evidenceClass = 'public-artifact'; source.url = 'https://github.com/example/example/pull/1'; });
    expect(releaseCore(corpus).sources).toHaveLength(2);
    for (const url of ['https://example.com/private', 'http://github.com/example/example/pull/1', 'https://github.com/example/example', 'https://github.com/example/example/pull/1?token=test', 'file:///private/test', 'https://github.com/example/../pull/1', 'https://github.com/example/./pull/1']) {
      corpus.sources[0]!.url = url; expect(() => releaseCore(corpus)).toThrow();
    }
    const owner = professionalFixture(); owner.sources[0]!.url = 'https://github.com/example/example/pull/1';
    expect(() => releaseCore(owner)).toThrow('class/URL');
  });
});
