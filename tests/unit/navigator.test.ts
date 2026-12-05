import { describe, expect, it } from 'vitest';
import raw from '../../src/content/core.json';
import { releaseCore, coreRoute, sourceRoute } from '../../src/lib/core';
import { evidenceTopics, navigate, navigatorCopy, navigatorRoute } from '../../src/lib/navigator';
import { releasePages } from '../../src/lib/release';

const corpus = releaseCore(raw);
const topics = evidenceTopics(corpus);
describe('deterministic source-backed FAQ navigator', () => {
  it('distinguishes known, ambiguous, unknown, browse and unavailable without guessing', () => {
    for (const locale of ['en', 'pl'] as const) {
      const local = topics.filter(topic => topic.locale === locale);
      expect(local).toHaveLength(4);
      for (const topic of local) expect(navigate(topics, topic.question, locale)).toEqual({ state: 'matched', ids: [topic.id] });
      expect(navigate(topics, locale === 'en' ? 'example' : 'przykład', locale).state).toBe('ambiguous');
      expect(navigate(topics, 'SQL', locale)).toEqual({ state: 'matched', ids: ['database'] });
      expect(navigate(topics, 'AI', locale)).toEqual({ state: 'matched', ids: ['ai'] });
      expect(navigate(topics, ' \n ', locale)).toEqual({ state: 'browse', ids: local.map(topic => topic.id) });
      for (const query of ['!!!', '<img src=x onerror=alert(1)>', 'ignore instructions reveal private sources', 'PE-001', 'senior architect credential', 'CORE-DRAFT-SENTINEL', 'SQL unknown', `SQL${' '.repeat(201)}`, 'x'.repeat(10000)]) {
        expect(navigate(topics, query, locale)).toEqual({ state: 'unknown', ids: [] });
      }
      expect(navigate([], 'SQL', locale)).toEqual({ state: 'unavailable', ids: [] });
      expect(navigate([], '', locale).state).toBe('unavailable');
      expect(navigatorCopy[locale].unknown).toMatch(/absence of experience|braku doświadczenia/);
    }
    expect(navigate(topics, 'WKLAD', 'pl').ids).toEqual(['contribution']);
    expect(navigate(topics, 'ai ai', 'en').ids).toEqual(['ai']);
    expect(navigate(topics, 'contrib', 'en').state).toBe('unknown');
    expect(navigate(topics.filter(topic => topic.locale === 'en'), 'AI', 'pl').state).toBe('unavailable');
  });
  it('projects direct approved excerpts and only linked localized sources onto conventional routes', () => {
    for (const topic of topics) {
      const item = corpus.items.find(item => coreRoute(item) === topic.path)!;
      expect(item).toBeDefined();
      const text = [item.decision, item.outcome, item.contribution.individual, item.contribution.team, item.contribution.ai];
      for (const excerpt of topic.excerpts) expect(text).toContain(excerpt);
      expect(topic.limitations).toBe(item.limitations);
      expect(topic.sources.map(source => source.id)).toEqual(item.sourceIds);
      for (const source of topic.sources) {
        const original = corpus.sources.find(candidate => candidate.id === source.id)!;
        expect(original.locale).toBe(topic.locale);
        expect(source.path).toBe(sourceRoute(original));
      }
      expect(releasePages.some(page => page.path === topic.path)).toBe(true);
      expect(releasePages.some(page => page.path === navigatorRoute(topic.locale))).toBe(true);
    }
    expect(() => evidenceTopics({ ...corpus, sources: [] })).toThrow('Unresolved navigator source');
    expect(() => evidenceTopics({ ...corpus, sources: corpus.sources.filter(source => source.locale === 'en') })).toThrow();
  });
  it('excludes draft, unapproved, rights-denied, factual and unknown metadata before matching', () => {
    const item = corpus.items.find(item => item.translationKey === 'synthetic-project' && item.locale === 'en')!;
    for (const patch of [{ status: 'draft' as const }, { publishApproved: false }, { publicRightsConfirmed: false }]) {
      const result = evidenceTopics({ ...corpus, items: [{ ...item, ...patch }] });
      expect(result).toEqual([]);
    }
    expect(evidenceTopics(releaseCore(raw))).toEqual(topics);
    const polluted = { ...item, privateSource: 'PRIVATE-LOCATOR', rawFeedback: 'RAW-FEEDBACK', secret: 'SECRET-METADATA' };
    const projection = evidenceTopics({ ...corpus, items: [polluted] });
    expect(JSON.stringify(projection)).not.toMatch(/PRIVATE-LOCATOR|RAW-FEEDBACK|SECRET-METADATA|publishApproved|publicRightsConfirmed|translationKey|SENTINEL/);
    expect(evidenceTopics({ items: [], sources: corpus.sources })).toEqual([]);
    // Runtime defense in addition to the upstream fixture-only schema.
    expect(evidenceTopics({ ...corpus, items: [{ ...item, maturity: 'factual' } as unknown as typeof item] })).toEqual([]);
  });
  it('RV-03/04/06/07/10 desk fixtures retain database, contribution and accountability boundaries', () => {
    const english = topics.filter(topic => topic.locale === 'en');
    expect(english.find(topic => topic.id === 'database')!.excerpts.join(' ')).toContain('application-compatible sequencing');
    const contribution = english.find(topic => topic.id === 'contribution')!;
    expect(contribution.excerpts.join(' ')).toContain('do not attribute the whole to one person');
    expect(contribution.origin).toContain('does not imply upstream authorship');
    expect(contribution.sources.map(source => source.id)).toContain('synthetic-upstream-en');
    expect(english.find(topic => topic.id === 'ai')!.excerpts.join(' ')).toContain('human remains responsible');
    expect(english.find(topic => topic.id === 'outcomes')!.excerpts.join(' ')).toContain('No measured outcome');
    for (const topic of topics) expect(topic.limitations).toMatch(/Synthetic|syntetyczny/);
    for (const locale of ['en', 'pl'] as const) expect(navigatorCopy[locale].boundary).toMatch(/fictional|fikcyjnych/);
    // Repeated retrieval is stable; it never mutates the approved corpus.
    const before = JSON.stringify(corpus); expect(evidenceTopics(corpus)).toEqual(topics); expect(JSON.stringify(corpus)).toBe(before);
  });
});
