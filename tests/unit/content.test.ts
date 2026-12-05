import { describe, expect, it } from 'vitest';
import fixtures from '../../src/content/fixtures.json';
import { releaseContent, routeFor, validateContent } from '../../src/lib/content';

const clone = () => structuredClone(fixtures);
describe('public content and release boundary', () => {
  it('includes only approved entries and gives deterministic locale routes', () => {
    const release = releaseContent(fixtures);
    expect(release.map(routeFor)).toEqual(['/fixtures/example/', '/pl/fixtures/przyklad/']);
    expect(release.every(entry => entry.publishApproved && entry.publicRightsConfirmed)).toBe(true);
    expect(validateContent(fixtures)).toHaveLength(3);
  });

  it.each([
    ['slug', '../private'], ['slug', '/'], ['slug', 'UPPER'], ['slug', 'x?query'],
    ['id', ''], ['translationKey', 'invalid/key'], ['locale', 'de'],
    ['status', 'approved'], ['updated', '2026-02-31'], ['updated', 'yesterday'],
    ['title', ' '], ['summary', ''], ['attribution', ''], ['tags', ['bad/tag']],
    ['evidenceRefs', [5]], ['maturity', 'real'], ['publicRightsConfirmed', false],
    ['publishApproved', false], ['publishApproved', 'yes'],
  ])('rejects invalid %s = %j', (key, value) => {
    const entries = clone();
    Object.assign(entries[0]!, { [key]: value });
    expect(() => releaseContent(entries)).toThrow();
  });

  it('rejects unknown fields and incomplete schemas', () => {
    expect(() => releaseContent([{ ...fixtures[0], privateNotes: 'harmless test' }])).toThrow();
    expect(() => releaseContent([{}])).toThrow();
    expect(() => releaseContent(null)).toThrow();
    expect(() => releaseContent([null])).toThrow();
  });

  it('rejects duplicate identity, route and translation locale', () => {
    expect(() => releaseContent([...clone(), fixtures[0]])).toThrow('Duplicate id');
    expect(() => releaseContent([...clone(), { ...fixtures[0], id: 'different' }])).toThrow('Duplicate route');
    expect(() => releaseContent([...clone(), { ...fixtures[0], id: 'different', slug: 'different' }])).toThrow('Duplicate translation locale');
  });

  it('rejects missing or unpublished translations', () => {
    expect(() => releaseContent([fixtures[0]])).toThrow('Missing published translation');
    const entries = clone();
    entries[1]!.translationKey = 'wrong-group';
    expect(() => releaseContent(entries)).toThrow('Missing published translation');
    entries[1]!.translationKey = entries[0]!.translationKey;
    entries[1]!.status = 'draft';
    expect(() => releaseContent(entries)).toThrow('Missing published translation');
  });

  it('requires public rights even for excluded drafts; approval alone cannot include a draft', () => {
    const entries = clone();
    entries[2]!.publishApproved = true;
    expect(releaseContent(entries)).toHaveLength(2);
    entries[2]!.publicRightsConfirmed = false;
    expect(() => releaseContent(entries)).toThrow('including drafts');
  });
});
