import { describe, expect, it } from 'vitest';
import input from '../../src/content/writing.json';
import fixtures from '../fixtures/writing.json';
import { core, identity } from '../../src/lib/core-registry';
import { articleRoute, articleSources, releaseEditorial, releaseWriting, translatedArticle, validateWriting } from '../../src/lib/writing';
import { counterpart, rss, sitemap, validatePages } from '../../src/lib/release';
import { searchIndex } from '../../src/lib/search';
const clone = () => structuredClone(input);

describe('individually cleared original editorial', () => {
  it('releases exactly three adopted bilingual pairs, with editorial dates and registry-resolved sources', () => {
    const articles = releaseEditorial(input, core, identity);
    expect(articles).toHaveLength(6);
    for (const article of articles) {
      expect(article.byline).toBe('Szymon Iwacz'); expect(article.provenance).toBe('original-ai-assisted-owner-adopted');
      expect(article.editorialDate).toBe('2026-12-05'); expect(article.published).toBeNull();
      const other = translatedArticle(article, articles)!;
      expect(other.claimId).toBe(article.claimId); expect(other.locale).not.toBe(article.locale);
      for (const link of articleSources(article, core, identity)) {
        expect(link.href.startsWith(article.locale === 'pl' ? '/pl/' : '/')).toBe(true);
        expect(link.href).not.toContain('http');
      }
    }
    expect(articleSources(articles.find(a => a.id === 'art-02-pl')!, core, identity).map(s => s.href)).toEqual(['/pl/projects/ai-workflow-feedback/', '/pl/projects/webmcp-tool-history/', '/pl/about/#principles-title']);
    expect(releaseWriting(fixtures)).toEqual([]);
    expect(() => releaseEditorial(fixtures, core, identity)).toThrow('excludes fixtures');
    expect(rss('en')).not.toMatch(/Synthetic|Fixture|<pubDate>/);
    expect(rss('en', releaseWriting(fixtures, 'synthetic'))).not.toContain('<item>');
  });
  it.each(['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'])('requires %s even for cleared drafts', flag => {
    for (const status of ['published', 'draft']) {
      const data = clone(); Object.assign(data[0]!, { status, publishApproved: status === 'published' });
      Object.assign(data[0]!.review, { [flag]: false });
      expect(() => releaseEditorial(data, core, identity)).toThrow('clearance');
    }
  });
  it.each([
    { claimId: 'ART-04' }, { byline: 'Another author' }, { provenance: 'human-written' },
    { sourceRefs: ['PE-025'] }, { relatedClaims: ['PROJ-06'] }, { slug: 'guessed' },
    { editorialDate: '2026-02-30' }, { editorialDate: '2026-12-06' }, { published: '2026-01-01' },
    { published: '2026-02-30' }, { updated: '2026-12-06' }, { rawHtml: '<img src=x>' },
    { title: 'Bad\u0001XML' }, { summary: '\ud800' }, { paragraphs: ['Bad\ufffe'] }, { paragraphs: ['<b>Raw markup</b>'] },
    { publicRightsConfirmed: false }, { publishApproved: false },
  ])('rejects invalid publication/source/metadata %j', change => {
    const data = clone(); Object.assign(data[0]!, change);
    expect(() => releaseEditorial(data, core, identity)).toThrow();
  });
  it('rejects changed translation provenance and duplicate locale/identity', () => {
    const data = clone(); data[1]!.updated = '2026-12-04'; data[1]!.editorialDate = '2026-12-04';
    expect(() => validateWriting(data)).toThrow('translation');
    const duplicate = clone(); duplicate[1]!.locale = 'en'; expect(() => validateWriting(duplicate)).toThrow();
  });
  it('retains optional translation semantics and excludes a withdrawn translation from all projections', () => {
    const data = clone(); data[1]!.status = 'draft'; data[1]!.publishApproved = false;
    const articles = releaseEditorial(data, core, identity);
    const english = articles.find(item => item.id === 'art-01-en')!;
    expect(translatedArticle(english, articles)).toBeUndefined();
    const pages = articles.map(item => ({ path: articleRoute(item), locale: item.locale, translationKey: `article:${item.translationKey}`, updated: item.updated }));
    expect(() => validatePages(pages)).not.toThrow();
    expect(counterpart(pages.find(page => page.path === articleRoute(english))!, pages)).toBeUndefined();
    expect(sitemap(pages)).not.toContain('/inzynieria-to-wiecej-niz-zielone-testy/');
    expect(translatedArticle(english, releaseEditorial(data.filter(item => item.id !== 'art-01-pl'), core, identity))).toBeUndefined();
    expect(rss('pl', articles)).not.toContain('/inzynieria-to-wiecej-niz-zielone-testy/');
    expect(searchIndex([], [], articles).some(item => item.path === articleRoute(data[1]! as never))).toBe(false);
    expect(releaseEditorial([], core, identity)).toEqual([]);
  });
  it('requires released factual localized relationships and cleared evidence', () => {
    for (const change of [{ status: 'draft' }, { publishApproved: false }, { publicRightsConfirmed: false }, { maturity: 'synthetic' }, { locale: 'pl' }]) {
      const altered = structuredClone(core); Object.assign(altered.items.find(i => i.id === 'proj-05-en')!, change);
      expect(() => releaseEditorial(input, altered, identity)).toThrow();
    }
    const missing = structuredClone(core); missing.sources = missing.sources.filter(s => s.id !== 'portfolio-diffrat-en');
    expect(() => releaseEditorial(input, missing, identity)).toThrow('source');
    const altered = structuredClone(identity); altered.items.find(i => i.id === 'id-03-en')!.status = 'draft';
    expect(() => releaseEditorial(input, core, altered)).toThrow('relationship');
    const stale = structuredClone(core); Object.assign(stale.sources.find(s => s.id === 'portfolio-diffrat-en')!.review!, { rightsChecked: false });
    expect(() => releaseEditorial(input, stale, identity)).toThrow('clearance');
  });
  it('escapes XML text and uses an actual approved publication date only when supplied', () => {
    const articles = releaseEditorial(input, core, identity);
    const changed = { ...articles[0]!, published: '2026-12-05', title: 'A & B < C', summary: '<safe> & escaped', topics: ['A & B'] };
    expect(rss(changed.locale, [changed])).toContain('Sat, 05 Dec 2026 00:00:00 GMT');
    expect(rss(changed.locale, [changed])).toContain('A &amp; B &lt; C');
    expect(rss(changed.locale, [changed])).toContain('&lt;safe&gt; &amp; escaped');
  });
});
