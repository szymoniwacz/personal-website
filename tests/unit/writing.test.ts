import factual from '../../src/content/writing.json';
import { describe, expect, it } from 'vitest';
import input from '../fixtures/writing.json';
import { articleRoute, releaseWriting, translatedArticle, validateWriting } from '../../src/lib/writing';
import { absolute, counterpart, releaseConfig, releasePages, rss, sitemap, validatePages, xml } from '../../src/lib/release';

describe('public-safe writing schema and release', () => {
  it('releases synthetic examples with distinct localized slugs and truthful missing translation', () => {
    const articles = releaseWriting(input, 'synthetic');
    expect(articles).toHaveLength(3);
    const english = articles.find(item => item.locale === 'en' && item.translationKey === 'example-note')!;
    const polish = translatedArticle(english, articles)!;
    expect(articleRoute(polish)).toBe('/pl/writing/przykladowa-notatka/');
    expect(translatedArticle(polish, articles)).toBe(english);
    expect(translatedArticle(articles.find(item => item.slug === 'english-only-example')!, articles)).toBeUndefined();
    // The counterpart exists only as a public-safe draft; it must not become a fallback.
    expect(articles.some(item => item.id === 'writing-draft')).toBe(false);
    expect(releaseWriting([])).toEqual([]);
  });
  it.each([
    ['locale', 'de'], ['slug', '../escape'], ['slug', 'rss.xml'], ['slug', ''],
    ['translationKey', 'Bad Group'], ['status', 'released'], ['title', ' '],
    ['summary', ''], ['title', 'bad\u0001title'], ['summary', '\ud800'], ['topics', ['bad\ufffe']], ['topics', []], ['topics', ['x', 'x']], ['paragraphs', ['']],
    ['published', '2026-02-30'], ['updated', '2025-01-01'], ['updated', 'invalid'],
    ['maturity', 'real'], ['publicRightsConfirmed', false], ['publishApproved', false],
  ])('rejects invalid %s = %j', (key, value) => {
    const items = structuredClone(input);
    Object.assign(items[0]!, { [key]: value });
    expect(() => validateWriting(items)).toThrow();
  });
  it('rejects unknown/private fields, missing fields, duplicates and malformed corpora', () => {
    expect(() => validateWriting([{ ...input[0], privateSource: 'private' }])).toThrow();
    expect(() => validateWriting([{ id: 'incomplete' }])).toThrow();
    for (const value of [null, {}, [null], [[]]]) expect(() => validateWriting(value)).toThrow();
    expect(() => validateWriting([input[0], input[0]])).toThrow();
    expect(() => validateWriting([input[0], { ...input[0], id: 'other', slug: 'other' }])).toThrow();
    expect(() => validateWriting([input[0], { ...input[0], id: 'other', translationKey: 'other' }])).toThrow();
  });
});

describe('one approved release route and metadata manifest', () => {
  it('keeps core parity and reciprocal groups without redirect/fallback', () => {
    expect(releaseConfig).toEqual({ origin: 'https://preview.invalid', indexable: false });
    expect(releasePages).toHaveLength(70);
    for (const page of releasePages) {
      const other = counterpart(page);
      if (other) expect(counterpart(other)).toBe(page);
      else throw new Error('Current factual articles all have counterparts');
      expect(absolute(page.path)).toBe(`https://preview.invalid${page.path}`);
    }
    expect(releasePages.some(page => /draft/.test(page.path))).toBe(false);
  });
  it('rejects duplicate routes/groups, invalid locale paths and missing core translation', () => {
    expect(() => validatePages([...releasePages, releasePages[0]!])).toThrow();
    for (const path of ['/pl/', '/writing/../x/', 'https://example.com/']) expect(() => validatePages([{ path, locale: 'en', translationKey: 'home' }])).toThrow();
    expect(() => validatePages([releasePages[0]!])).toThrow();
    expect(() => validatePages([{ path: '/', locale: 'de', translationKey: 'home' } as never])).toThrow();
  });
  it('generates deterministic language feeds and sitemap without drafts', () => {
    for (const locale of ['en', 'pl'] as const) {
      const feed = rss(locale);
      expect(feed).toContain(`<language>${locale}</language>`);
      expect(feed.match(/<item>/g)).toHaveLength(3);
      expect(feed).not.toContain('<pubDate>');
      expect(feed).not.toMatch(/WRITING-DRAFT-SENTINEL|excluded-writing-draft/);
      expect(rss(locale, [])).not.toContain('<item>');
    }
    expect(sitemap().match(/<loc>/g)).toHaveLength(releasePages.length);
    expect(sitemap()).not.toMatch(/draft|404/);
    expect(xml('<&>"\'')).toBe('&lt;&amp;&gt;&quot;&apos;');
    expect(() => xml('bad\u0001title')).toThrow('Invalid XML character');
    expect(xml('Zażółć 😀\n')).toBe('Zażółć 😀\n');
    const changed = { ...releaseWriting(factual)[0]!, title: 'A & B < C', summary: '<safe> & escaped', topics: ['A & B'] };
    expect(rss(changed.locale, [changed])).toContain('A &amp; B &lt; C');
    expect(rss(changed.locale, [changed])).toContain('&lt;safe&gt; &amp; escaped');
    expect(rss(changed.locale, [{ ...changed, status: 'draft' }])).not.toContain('<item>');
    expect(rss(changed.locale, [{ ...changed, publishApproved: false }])).not.toContain('<item>');
  });
});
