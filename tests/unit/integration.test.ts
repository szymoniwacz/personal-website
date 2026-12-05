import { describe, expect, it } from 'vitest';
import syntheticCore from '../../src/content/core.json';
import syntheticEntries from '../../src/content/fixtures.json';
import { core } from '../../src/lib/core-registry';
import { coreRoute, releaseCore, sourceRoute } from '../../src/lib/core';
import { releaseContent, routeFor } from '../../src/lib/content';
import { releasePages, sitemap, rss } from '../../src/lib/release';
import { documents } from '../../src/lib/search-registry';
import { publicTopics } from '../../src/lib/navigator-registry';
import { githubSnapshots } from '../../src/lib/github-registry';
import { cvs } from '../../src/lib/cv-registry';
import input from '../../src/content/cv-contact.json';
import { cvContactSearch } from '../../src/lib/cv-search';
import { search } from '../../src/lib/search';
import { contactDestinations, projectCv, validateCv } from '../../src/lib/cv';
import { cvText } from '../../src/lib/cv';

describe('G14 factual release integration', () => {
  it('keeps fictional career, sources and component fixtures outside all release projections', () => {
    const output = JSON.stringify([releasePages, documents, publicTopics, sitemap(), rss('en'), rss('pl')]);
    const retired = [...releaseCore(syntheticCore).items.map(coreRoute), ...releaseContent(syntheticEntries).map(routeFor), ...releaseCore(syntheticCore).sources.map(sourceRoute)];
    for (const path of retired) expect(output).not.toContain(path);
    expect(core.items.every(item => item.maturity === 'factual')).toBe(true);
    expect(core.sources.every(item => item.maturity === 'factual')).toBe(true);
    expect(documents.filter(item => item.locale === 'en')).toHaveLength(27);
    expect(publicTopics).toHaveLength(8);
    expect(githubSnapshots.some(item => item.repository.endsWith('/durly'))).toBe(false);
    // Educational synthetic explanations keep their distinct, bilingual route.
    for (const path of ['/playground/', '/pl/playground/']) expect(releasePages.some(page => page.path === path)).toBe(true);
  });
  it('finds released CV/contact without leaking destinations and withdraws drafted records', () => {
    for (const locale of ['en', 'pl'] as const) {
      expect(search(documents, 'CV', locale).some(item => item.path === `${locale === 'pl' ? '/pl' : ''}/cv/`)).toBe(true);
      expect(search(documents, locale === 'pl' ? 'kontakt' : 'contact', locale).some(item => item.kind === 'contact')).toBe(true);
    }
    for (const href of contactDestinations) expect(JSON.stringify(documents)).not.toContain(href.replace('mailto:', ''));
    const raw = structuredClone(input); raw.status = 'draft'; raw.publishApproved = false;
    raw.contacts.forEach(item => { item.status = 'draft'; item.publishApproved = false; });
    const data = validateCv(raw);
    expect(cvContactSearch(data, { en: projectCv(data, core, 'en'), pl: projectCv(data, core, 'pl') })).toEqual([]);
  });
  it('retains the expressly authorized, owner-reported commercial PostgreSQL correction in both CVs', () => {
    expect(cvText(cvs.en!)).toContain('Commercial PostgreSQL experience is owner-reported.');
    expect(cvText(cvs.pl!)).toContain('Komercyjne doświadczenie z PostgreSQL jest relacją właściciela.');
    for (const locale of ['en', 'pl'] as const) expect(cvText(cvs[locale]!)).not.toMatch(/(?:Independent projects|Projekty niezależne): PostgreSQL/);
  });
});
