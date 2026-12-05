import { describe, expect, it } from 'vitest';
import { analytics, initialMigration, migrate, migrationStages, playgroundRoute, queryCases, retryAfter, retrySimulation, rubyCases, terminal, terminalCommands } from '../../src/lib/playground';
import { copy, lessonIds } from '../../src/lib/playground-content';

describe('deterministic educational playground', () => {
  it('only recognizes exact allowlisted terminal commands and never echoes hostile input', () => {
    for (const locale of ['en', 'pl'] as const) {
      expect(terminal(' HELP ', locale)).toBe(terminalCommands.join(' · '));
      expect(terminal('clear', locale)).toBe('');
      for (const input of ['', 'ls', 'help; pwd', '$(whoami)', '<img onerror=alert(1)>', 'x'.repeat(10000)]) {
        expect(terminal(input, locale)).toBe(terminal('unknown', locale));
        expect(terminal(input, locale)).not.toContain('onerror');
      }
      expect(terminal('skills', locale)).toMatch(/not an assessment|nie jest ocena/);
    }
  });
  it('retains explicit prepared Ruby edge cases and fixture-specific query assumptions', () => {
    expect(rubyCases.map(item => item.output)).toEqual(['[2, 4, 6]', '[]']);
    expect(queryCases.map(item => item.output)).toEqual(['4', '3', '2']);
    expect(queryCases[1].input).toContain('where(status: "paid")');
    expect(queryCases[2].input).toContain('.preload(:customer)');
  });
  it('aggregates only invented counts, including empty filters and stable repeated results', () => {
    expect(analytics()).toEqual({ count: 10, percent: 100 });
    expect(analytics('read')).toEqual({ count: 8, percent: 80 });
    expect(analytics('retry')).toEqual({ count: 2, percent: 20 });
    expect(analytics('missing')).toEqual({ count: 0, percent: 0 });
    expect(analytics('read')).toEqual(analytics('read'));
  });
  it('honors seconds, dates and malformed hints against a fixed virtual clock', () => {
    expect(retryAfter('0')).toBe(0); expect(retryAfter(' 12 ')).toBe(12);
    expect(retryAfter('Thu, 01 Jan 2026 00:00:04 GMT')).toBe(4);
    expect(retryAfter('Wed, 31 Dec 2025 23:59:59 GMT')).toBe(0);
    for (const hint of ['', '-1', '1.5', 'Infinity', 'tomorrow', '2026-01-01', 'Mon, 30 Feb 2026 00:00:00 GMT', '<script>']) expect(retryAfter(hint)).toBeUndefined();
  });
  it('bounds attempts and virtual budget; never shortens a long server hint', () => {
    expect(retrySimulation([429, 503, 200])).toEqual([
      { attempt: 1, status: 429, wait: 1, outcome: 'retry' },
      { attempt: 2, status: 503, wait: 2, outcome: 'retry' },
      { attempt: 3, status: 200, wait: 0, outcome: 'success' },
    ]);
    expect(retrySimulation([503, 503, 503, 200], '4').map(step => [step.wait, step.outcome])).toEqual([[4, 'retry'], [4, 'retry'], [0, 'stop']]);
    expect(retrySimulation([503, 200], '60')[0]?.wait).toBe(60);
    expect(retrySimulation([503, 503, 200], '60')).toHaveLength(2);
    for (const hint of ['61', '9'.repeat(64)]) expect(retrySimulation([429, 200], hint)).toEqual([{ attempt: 1, status: 429, wait: 0, outcome: 'stop' }]);
    expect(retrySimulation([400, 200])).toEqual([{ attempt: 1, status: 400, wait: 0, outcome: 'stop' }]);
    expect(retrySimulation([200, 503])).toHaveLength(1);
    expect(retrySimulation([])).toEqual([]);
    expect(retrySimulation([429])).toEqual([{ attempt: 1, status: 429, wait: 0, outcome: 'stop' }]);
    expect(retrySimulation([429, 503, 200], 'Thu, 01 Jan 2026 00:00:04 GMT').map(step => step.wait)).toEqual([4, 2, 0]);
  });
  it('enforces migration sequence, checkpoint recovery, terminal and reset invariants without mutation', () => {
    const start = initialMigration(); expect(migrate(start, 'fail')).toBe(start);
    const backfill = migrate(start, 'next'); const failed = migrate(backfill, 'fail');
    expect(start).toEqual({ stage: 0, failed: false }); expect(backfill).toEqual({ stage: 1, failed: false });
    expect(migrate(failed, 'next')).toBe(failed); expect(migrate(failed, 'recover')).toEqual(backfill);
    const visited = [start]; for (let i = 0; i < 4; i++) visited.push(migrate(visited.at(-1)!, 'next'));
    expect(visited.map(state => migrationStages[state.stage])).toEqual(['expand', 'backfill', 'switch', 'contract', 'done']);
    expect(migrate(visited.at(-1)!, 'next')).toEqual(visited.at(-1));
    for (const state of [...visited, failed]) expect(migrate(state, 'reset')).toEqual(start);
  });
  it('RV-04/05/10 desk-derived labels distinguish capability from safety, skill and real outcomes in both locales', () => {
    expect(lessonIds).toHaveLength(6);
    for (const locale of ['en', 'pl'] as const) {
      const t = copy[locale];
      expect(t.limitation).toMatch(/Synthetic|Syntetyczne/);
      expect(t.limitation).toMatch(/proof of skill|dowodem umiejętności/);
      expect(t.queries.text).toMatch(/three orders|trzy zamówienia/);
      expect(t.migration.text).toMatch(/destructive|destrukcyjny/);
      expect(t.retry.text).toContain('60');
      expect(playgroundRoute(locale)).toBe(locale === 'en' ? '/playground/' : '/pl/playground/');
    }
  });
});
