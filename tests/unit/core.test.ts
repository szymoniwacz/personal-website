import { describe, expect, it } from 'vitest';
import input from '../../src/content/core.json';
import { chronology, coreRoute, releaseCore, sourceAnchor, sourceRoute, validateCore } from '../../src/lib/core';
const clone = () => structuredClone(input);
describe('content core publication boundary', () => {
  it('releases bilingual synthetic templates with resolvable sources and excludes drafts', () => {
    const result = releaseCore(input);
    expect(result.items).toHaveLength(10);
    expect(result.sources).toHaveLength(4);
    expect(new Set(result.items.map(coreRoute)).size).toBe(10);
    expect(result.items.every(item => item.maturity === 'synthetic' && item.publicRightsConfirmed && item.publishApproved)).toBe(true);
    expect(result.items.some(item => item.title.includes('SENTINEL'))).toBe(false);
  });
  it.each([
    ['maturity', 'commercial'], ['start', '2026-02-31'], ['end', '2023-01-01'], ['updated', '2024-01-01'],
    ['role', ''], ['sourceIds', []], ['sourceIds', ['missing-source']], ['sourceIds', ['synthetic-record-pl']],
    ['relatedIds', ['synthetic-draft-en']], ['relatedIds', ['synthetic-experience-en']], ['relatedIds', ['missing']],
    ['publishApproved', false], ['publicRightsConfirmed', false], ['kind', 'secret'], ['slug', '../private'],
    ['locale', 'de'], ['contribution', {}], ['stack', []], ['limitations', ''], ['outcome', ''],
  ])('rejects invalid %s: %j', (key, value) => {
    const corpus = clone(); Object.assign(corpus.items[0]!, { [key]: value });
    expect(() => releaseCore(corpus)).toThrow();
  });
  it('requires explicit individual/team/AI contribution and fork/upstream relationship', () => {
    const corpus = clone(); const project = corpus.items.find(item => item.kind === 'project')!;
    project.contribution.upstream = 'unresolved';
    expect(() => releaseCore(corpus)).toThrow('Upstream');
    project.contribution.upstream = 'synthetic-upstream-en'; project.contribution.individual = '';
    expect(() => releaseCore(corpus)).toThrow();
  });
  it('rejects unknown private fields throughout the schema', () => {
    for (const target of ['corpus', 'item', 'source', 'contribution']) {
      const corpus = clone();
      Object.assign(target === 'corpus' ? corpus : target === 'item' ? corpus.items[0]! : target === 'source' ? corpus.sources[0]! : corpus.items[0]!.contribution, { privateNotes: 'harmless test' });
      expect(() => releaseCore(corpus)).toThrow('fields');
    }
  });
  it('fails closed on unapproved drafts and duplicate or untranslated entries', () => {
    const corpus = clone(); corpus.items.at(-1)!.publicRightsConfirmed = false;
    expect(() => validateCore(corpus)).toThrow('drafts');
    expect(() => releaseCore({ ...input, items: [...input.items, input.items[0]] })).toThrow('Duplicate');
    expect(() => releaseCore({ ...input, items: input.items.filter(item => item.id !== 'synthetic-project-pl') })).toThrow();
    expect(() => releaseCore({ ...input, sources: [...input.sources, input.sources[0]] })).toThrow('Duplicate source');
  });
  it('namespaces source anchors away from shell controls and landmarks', () => {
    for (const id of ['main', 'theme', 'main-navigation']) {
      const corpus = clone();
      const previousId = corpus.sources[0]!.id;
      corpus.sources[0]!.id = id;
      for (const item of corpus.items) item.sourceIds = item.sourceIds.map(value => value === previousId ? id : value);
      const source = releaseCore(corpus).sources.find(source => source.id === id)!;
      expect(sourceAnchor(source)).toBe(`source-${id}`);
      expect(sourceRoute(source)).toBe(`/evidence/#source-${id}`);
    }
  });
  it('empty corpus remains an honest available schema state', () => {
    expect(releaseCore({ items: [], sources: [] })).toEqual({ items: [], sources: [] });
  });
  it('orders actual dates newest first without mutating content', () => {
    const corpus = releaseCore(input); const older = { ...corpus.items[0]!, id: 'older', start: '2020-01-01' };
    const list = [older, corpus.items[0]!];
    expect(chronology(list).map(item => item.id)).toEqual([corpus.items[0]!.id, 'older']);
    expect(list[0]!.id).toBe('older');
  });
});
