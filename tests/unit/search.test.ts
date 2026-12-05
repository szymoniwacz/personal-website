import { describe, expect, it } from 'vitest';
import fixtures from '../../src/content/fixtures.json';
import core from '../../src/content/core.json';
import writing from '../../src/content/writing.json';
import { releaseContent } from '../../src/lib/content';
import { releaseCore } from '../../src/lib/core';
import { releaseWriting } from '../../src/lib/writing';
import { search, searchIndex, normalize } from '../../src/lib/search';
import { filterProjects } from '../../src/lib/project-filters';
import { releasePages } from '../../src/lib/release';
import { documents as releasedDocuments } from '../../src/lib/search-registry';

const documents = searchIndex(releaseContent(fixtures), releaseCore(core).items, releaseWriting(writing));
describe('local public index', () => {
  it('projects only public text; drafts and source/approval/contribution metadata never cross the boundary', () => {
    const raw = JSON.stringify(documents);
    expect(raw).not.toMatch(/SENTINEL|excluded-[^"\\]*draft|"(?:sourceIds|evidenceRefs|publicRightsConfirmed|publishApproved|translationKey|ownership|upstream)":|source-synthetic/);
    for (const item of releasedDocuments) {
      expect(Object.keys(item).sort()).toEqual(['path', 'locale', 'kind', 'title', 'summary', 'text', 'tags'].sort());
      expect(releasePages.some(page => page.path === item.path)).toBe(true);
    }
    const released = releaseWriting(writing);
    const polluted = { ...released[0]!, privateSource: 'PRIVATE-LOCATOR', rawFeedback: 'RAW-FEEDBACK', metadata: 'SECRET-METADATA' };
    expect(JSON.stringify(searchIndex([], [], [polluted]))).not.toMatch(/PRIVATE-LOCATOR|RAW-FEEDBACK|SECRET-METADATA/);
    expect(searchIndex([], [], [{ ...polluted, status: 'draft' }])).toEqual([]);
    expect(searchIndex([], [], [{ ...polluted, publishApproved: false }])).toEqual([]);
    expect(searchIndex([], [], [{ ...polluted, publicRightsConfirmed: false }])).toEqual([]);
  });
  it('matches all query tokens, ranks titles first and breaks ties by conventional route', () => {
    const base = { locale: 'en' as const, kind: 'writing', tags: ['Ruby'], text: '', summary: '' };
    const items = [{ ...base, path: '/b/', title: 'Ruby caching' }, { ...base, path: '/a/', title: 'Ruby caching' }, { ...base, path: '/c/', title: 'Cache', summary: 'Ruby caching' }];
    expect(search(items.reverse(), 'RUBY caching', 'en').map(item => item.path)).toEqual(['/a/', '/b/', '/c/']);
    expect(search(items, 'ruby absent', 'en')).toEqual([]);
    expect(search(items, 'ruby', 'pl')).toEqual([]);
    expect(search(items, '', 'en', 'project')).toEqual([]);
    expect(search(items, '', 'en', '', 'Ruby')).toHaveLength(3);
    expect(search(items, '', 'en', '', 'Go')).toEqual([]);
    expect(search([], 'ruby', 'en')).toEqual([]);
    expect(normalize('ZAŻÓŁĆ')).toBe('zazolc');
    expect(search([{ ...base, path: '/a/', title: 'Zażółć' }], 'zazolc', 'en')).toHaveLength(1);
  });
  it('empty/reset is complete and deterministic per locale; hostile text is never interpreted as markup', () => {
    for (const locale of ['en', 'pl'] as const) {
      expect(search(documents, '  ', locale)).toEqual(documents.filter(item => item.locale === locale));
      expect(search(documents, 'q'.repeat(10000), locale)).toEqual([]);
      expect(search(documents, '<script>alert(1)</script>', locale)).toEqual([]);
    }
  });
  it('portfolio filtering intersects exact stack/context/maturity without changing order or input', () => {
    const items = [{ stack: ['Ruby'], scope: 'independent-example', maturity: 'synthetic' }, { stack: ['Go'], scope: 'educational-example', maturity: 'synthetic' }];
    expect(filterProjects(items)).toEqual(items);
    expect(filterProjects(items, 'Ruby')).toEqual([items[0]]);
    expect(filterProjects(items, 'Ruby', 'educational-example')).toEqual([]);
    expect(filterProjects(items, '', '', 'production')).toEqual([]);
    expect(filterProjects([], 'Ruby')).toEqual([]);
    expect(items).toHaveLength(2);
  });
});
