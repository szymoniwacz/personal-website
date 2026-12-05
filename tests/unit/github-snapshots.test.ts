import { describe, expect, it } from 'vitest';
import { refreshSnapshot, snapshotCandidate, snapshotState, validateAllowlist, validateSnapshots } from '../../src/lib/github-snapshots';
import { githubAllowlist, githubSnapshots } from '../../src/lib/github-registry';

// Fictional transport fixture only, never enabled in the publication allowlist.
const pin = { name: 'synthetic-owner/example', id: 123 };
const now = new Date('2026-12-05T00:00:00Z');
const response = { full_name: pin.name, id: pin.id, private: false, visibility: 'public', fork: false, html_url: `https://github.com/${pin.name}`, pushed_at: '2026-10-01T00:00:00Z', description: '<script>fictional text</script>', language: 'Ruby', stargazers_count: 7, ignoredApiMetadata: 'DO-NOT-PUBLISH' };
const capture = (repository: unknown, capturedAt = now.toISOString().replace('.000Z', 'Z')) => ({ capturedAt, repository });
const snapshot = snapshotCandidate(capture(response), pin, now);
describe('reviewed public snapshots', () => {
  it('ships only the eight reviewed pins and never projects raw API fields', () => {
    expect(githubAllowlist).toHaveLength(8); expect(githubSnapshots).toHaveLength(8);
    expect(githubAllowlist.some(pin => pin.name === 'szymoniwacz/durly')).toBe(false);
    expect(githubSnapshots.map(item => [item.repository, item.repositoryId])).toEqual(githubAllowlist.map(pin => [pin.name, pin.id]));
    expect(JSON.stringify(snapshot)).not.toMatch(/DO-NOT-PUBLISH|private|visibility|ignoredApiMetadata/);
    expect(snapshotState(undefined, now)).toBe('unavailable');
    expect(snapshotState(snapshot, now)).toBe('cached');
    expect(snapshotState(snapshot, new Date('2027-01-05T00:00:00Z'))).toBe('stale');
  });
  it.each([{ private: true }, { visibility: 'private' }, { fork: true }, { id: 999 }, { full_name: 'other/repository' }, { html_url: 'https://evil.invalid/' }, { pushed_at: '2026-12-06T00:00:00Z' }, { pushed_at: '2026-02-30T00:00:00Z' }, { stargazers_count: -1 }, { language: 42 }, { description: 'x'.repeat(501) }])('rejects unsafe identity, public status or values %j', change => {
    expect(() => snapshotCandidate(capture({ ...response, ...change }), pin, now)).toThrow();
  });
  it('rejects malformed, unpinned, duplicate, private metadata and future cache', () => {
    for (const pins of [[pin, pin], [{ ...pin, name: '../secret' }], [{ ...pin, name: 'owner/.' }], [{ ...pin, name: 'owner/..' }], [{ ...pin, id: 0 }], [{ ...pin, token: 'secret' }], null]) expect(() => validateAllowlist(pins)).toThrow();
    for (const cache of [[snapshot, snapshot], [{ ...snapshot, token: 'secret' }], [{ ...snapshot, checkedAt: '2027-01-01T00:00:00Z' }], [{ ...snapshot, source: 'https://evil.invalid' }], null]) expect(() => validateSnapshots(cache, [pin], now)).toThrow();
    expect(() => validateSnapshots([snapshot], [], now)).toThrow();
  });
  it('replaying an old capture preserves its original freshness and rejects future or missing provenance', () => {
    const old = snapshotCandidate(capture(response, '2026-10-02T00:00:00Z'), pin, now);
    expect(old.checkedAt).toBe('2026-10-02T00:00:00Z');
    expect(snapshotState(old, now)).toBe('stale');
    expect(() => snapshotCandidate(capture(response, '2027-01-01T00:00:00Z'), pin, now)).toThrow();
    expect(() => snapshotCandidate(response, pin, now)).toThrow();
  });
  it('preflights the allowlist before any transport; rejects without discovery', async () => {
    let called = false;
    await expect(refreshSnapshot('unknown/repo', [pin], [], async () => { called = true; return response; }, now)).rejects.toThrow('not allowlisted');
    expect(called).toBe(false);
  });
  it('returns a review candidate without mutating cache; failures retain provenance and stale status', async () => {
    expect(await refreshSnapshot(pin.name, [pin], [], async () => capture(response), now)).toEqual({ state: 'candidate', snapshot });
    for (const transport of [async () => { throw new Error('429/503/network failure'); }, async () => capture({ ...response, private: true }), async () => null]) {
      expect(await refreshSnapshot(pin.name, [pin], [snapshot], transport, now)).toEqual({ state: 'cached', snapshot });
      expect(await refreshSnapshot(pin.name, [pin], [snapshot], transport, new Date('2027-01-05T00:00:00Z'))).toEqual({ state: 'stale', snapshot });
      expect(await refreshSnapshot(pin.name, [pin], [], transport, now)).toEqual({ state: 'unavailable' });
    }
    expect(snapshot.checkedAt).toBe('2026-12-05T00:00:00Z');
  });
  it('bounds a hung transport, aborts and does not retry', async () => {
    let calls = 0; let signal: AbortSignal | undefined;
    const result = await refreshSnapshot(pin.name, [pin], [], async (_pin, abort) => { calls++; signal = abort; return new Promise(() => {}); }, now, 5);
    expect(result).toEqual({ state: 'unavailable' }); expect(calls).toBe(1); expect(signal?.aborted).toBe(true);
    await expect(refreshSnapshot(pin.name, [pin], [], async () => capture(response), now, Infinity)).rejects.toThrow('timeout');
  });
});
