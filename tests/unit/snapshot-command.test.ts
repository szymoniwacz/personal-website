import { afterAll, expect, it } from 'vitest';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

// Isolated miniature workspace exercises the real command without editing publication pins.
const root = mkdtempSync(join(tmpdir(), 'snapshot-command-'));
for (const path of ['scripts', 'src/lib', 'src/content']) mkdirSync(join(root, path), { recursive: true });
for (const path of ['scripts/prepare-github-snapshot.ts', 'src/lib/github-snapshots.ts']) copyFileSync(path, join(root, path));
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const pins = join(root, 'src/content/github-allowlist.json');
const captured = join(root, 'capture.json');
const run = () => spawnSync(process.execPath, ['--experimental-strip-types', join(root, 'scripts/prepare-github-snapshot.ts'), 'synthetic-owner/example', captured], { encoding: 'utf8' });
afterAll(() => rmSync(root, { recursive: true, force: true }));
it('prepares only public reviewed fields and preserves old capture time on replay', () => {
  writeFileSync(pins, JSON.stringify([{ name: 'synthetic-owner/example', id: 123 }]));
  writeFileSync(captured, JSON.stringify({ capturedAt: '2020-01-02T00:00:00Z', repository: { full_name: 'synthetic-owner/example', id: 123, private: false, visibility: 'public', fork: false, html_url: 'https://github.com/synthetic-owner/example', pushed_at: '2020-01-01T00:00:00Z', description: 'Synthetic only', language: 'Ruby', stargazers_count: 7, extra: 'DO-NOT-PRINT' } }));
  const result = run();
  expect(result.status).toBe(0); expect(result.stderr).toBe('');
  expect(JSON.parse(result.stdout).checkedAt).toBe('2020-01-02T00:00:00Z');
  expect(result.stdout).not.toContain('DO-NOT-PRINT');
});
it('handles malformed/unallowlisted pins, invalid capture and oversized files without raw errors', () => {
  for (const allowlist of ['{broken', '[{"name":"owner/..","id":1}]', '[]']) {
    writeFileSync(pins, allowlist);
    const result = run();
    expect(result.status).toBe(1); expect(result.stdout).toBe('');
    expect(result.stderr).toMatch(/^Snapshot candidate rejected\./);
    expect(result.stderr).not.toMatch(/SyntaxError|at file:|owner\/\.\./);
  }
  writeFileSync(pins, JSON.stringify([{ name: 'synthetic-owner/example', id: 123 }]));
  for (const capture of ['{RAW-PRIVATE-ERROR', 'x'.repeat(65537)]) {
    writeFileSync(captured, capture);
    const result = run();
    expect(result.status).toBe(1); expect(result.stdout).toBe('');
    expect(result.stderr).toMatch(/^Snapshot candidate rejected\./);
    expect(result.stderr).not.toMatch(/RAW-PRIVATE-ERROR|SyntaxError/);
  }
});
