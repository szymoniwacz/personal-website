import { describe, expect, it } from 'vitest';
import portfolio from '../../src/content/portfolio.json';
import professional from '../../src/content/professional.json';
import { core } from '../../src/lib/core-registry';
import { coreRoute, periodLabel, releaseCore, validateCore } from '../../src/lib/core';
import { releasePages } from '../../src/lib/release';
import { documents } from '../../src/lib/search-registry';
import { search, searchIndex } from '../../src/lib/search';
import { filterProjects } from '../../src/lib/project-filters';
import { githubAllowlist, githubSnapshots } from '../../src/lib/github-registry';
import { snapshotState, validateSnapshots } from '../../src/lib/github-snapshots';
const input = () => structuredClone({ items: [...professional.items, ...portfolio.items], sources: [...professional.sources, ...portfolio.sources] });

describe('cleared factual project portfolio', () => {
  it('releases exactly the eight authorized pairs with public evidence, routes and truthful maturity', () => {
    expect(portfolio.items).toHaveLength(16);
    // PE-025 is owner-reported/private-mechanism evidence, not public README support.
    expect(portfolio.items.filter(item => item.translationKey === 'proj-03').map(item => item.claimIds)).toEqual([['PROJ-03', 'PE-024'], ['PROJ-03', 'PE-024']]);
    expect(portfolio.sources.some(source => source.claimIds.includes('PE-025'))).toBe(false);
    expect(core.items.filter(item => item.kind === 'project' && item.maturity === 'factual')).toHaveLength(16);
    for (const locale of ['en', 'pl'] as const) {
      const entries = portfolio.items.filter(item => item.locale === locale);
      expect(entries.map(item => item.translationKey)).toEqual(['proj-01', 'proj-02', 'proj-03', 'proj-04', 'proj-05', 'proj-06', 'oss-01', 'oss-02']);
      expect(entries.map(item => item.projectMaturity)).toEqual(['demo', 'prototype', 'demo', 'experiment', 'tooling', 'experiment', 'contribution', 'contribution']);
      for (const item of entries) {
        expect(releasePages.some(page => page.path === coreRoute(core.items.find(entry => entry.id === item.id)!))).toBe(true);
        expect(item.sourceIds.every(id => portfolio.sources.some(source => source.id === id && source.locale === locale && source.evidenceClass === 'public-artifact'))).toBe(true);
      }
    }
  });
  it('leaves own-project periods unknown and labels merged PR artifact months explicitly', () => {
    const entries = core.items.filter(item => item.kind === 'project' && item.maturity === 'factual' && item.locale === 'en');
    expect(entries.filter(item => item.scope === 'independent').every(item => item.start === null && item.end === null && periodLabel(item) === 'Project period unknown')).toBe(true);
    expect(entries.find(item => item.translationKey === 'oss-01')!.contribution.ownership).toBe('upstream');
    expect(entries.find(item => item.translationKey === 'oss-02')!.contribution.ownership).toBe('fork');
    expect(entries.filter(item => item.scope === 'public-contribution').map(periodLabel)).toEqual(['PR merge month: 2026-10', 'PR merge month: 2019-09']);
  });
  it('integrates actual projects into locale search and maturity/scope/stack filtering without leaking clearance metadata', () => {
    for (const locale of ['en', 'pl'] as const) {
      expect(search(documents, 'PulseLens', locale, 'project').map(item => item.path)).toEqual([`${locale === 'pl' ? '/pl' : ''}/projects/pulselens/`]);
      const entries = core.items.filter(item => item.locale === locale && item.kind === 'project').map(item => ({ ...item, maturity: item.projectMaturity ?? item.maturity }));
      expect(filterProjects(entries, '', 'independent', 'experiment').map(item => item.translationKey).sort()).toEqual(['proj-04', 'proj-06']);
      expect(filterProjects(entries, 'Swift', 'independent', 'prototype')).toEqual([]);
    }
    expect(JSON.stringify(searchIndex([], core.items.filter(item => item.kind === 'project'), []))).not.toMatch(/"(?:claimIds|ownerApproved|sourceIds|reviewed)":|https:\/\//);
  });
  it.each(['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'])('requires %s for every new item and source even in drafts', key => {
    for (const target of ['items', 'sources'] as const) {
      const corpus = input();
      const record = corpus[target].find(record => record.id === portfolio[target][0]!.id)!;
      Object.assign(record.review, { [key]: false });
      if (target === 'items') Object.assign(record, { status: 'draft', publishApproved: false });
      expect(() => validateCore(corpus)).toThrow('clearance');
    }
  });
  it.each([
    { projectMaturity: 'factual' }, { projectMaturity: 'production' }, { dateBasis: 'created-at' },
    { start: '2026-01' }, { end: '2026-01' }, { dateBasis: 'merge-month', start: '2026-01', end: '2026-01' },
    { privateNotes: 'SENTINEL' }, { claimIds: ['PROJ-99'] },
  ])('rejects invented dates, maturity and provenance %j', change => {
    const corpus = input(); Object.assign(corpus.items.find(item => item.id === 'proj-01-en')!, change);
    expect(() => validateCore(corpus)).toThrow();
  });
  it('rejects changed source identities, path variants, arbitrary repositories and contradictory translations', () => {
    const url = portfolio.sources[0]!.url!;
    for (const changed of [url + '?token=test', url + '#private', url.replace('github.com', 'github.com.evil.invalid'), 'https://github.com/szymoniwacz/uncleared', 'https://github.com/spree/spree/pull/10541', url.replace('/blob/', '/blob/../blob/')]) {
      const corpus = input(); corpus.sources.find(source => source.id === portfolio.sources[0]!.id)!.url = changed;
      expect(() => validateCore(corpus)).toThrow('URL');
    }
    const corpus = input(); Object.assign(corpus.items.find(item => item.id === 'proj-01-pl')!, { projectMaturity: 'experiment' });
    expect(() => validateCore(corpus)).toThrow('Translation');
  });
  it('excludes approved drafts and their unused sources from release, search and routes', () => {
    const corpus = input();
    corpus.items.filter(item => item.translationKey === 'proj-01').forEach(item => { item.status = 'draft'; item.publishApproved = false; });
    const released = releaseCore(corpus);
    expect(released.items.some(item => item.translationKey === 'proj-01')).toBe(false);
    expect(released.sources.some(source => source.id.startsWith('portfolio-pulselens'))).toBe(false);
    expect(searchIndex([], released.items, []).some(item => item.path.endsWith('/pulselens/'))).toBe(false);
  });
  it('retains reviewed capture provenance and stale/unavailable states with exact cache identities', () => {
    expect(validateSnapshots(githubSnapshots, githubAllowlist)).toHaveLength(8);
    expect(githubSnapshots.every(item => /^2026-12-05T13:0[78]:\d{2}Z$/.test(item.checkedAt))).toBe(true);
    expect(snapshotState(githubSnapshots[0], new Date('2027-02-01'))).toBe('stale');
    expect(snapshotState(undefined)).toBe('unavailable');
    const changed = structuredClone(githubSnapshots); changed[0]!.repositoryId++;
    expect(() => validateSnapshots(changed, githubAllowlist)).toThrow('allowlisted');
  });
});
