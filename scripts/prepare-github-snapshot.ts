import { open, readFile } from 'node:fs/promises';
import { snapshotCandidate, validateAllowlist } from '../src/lib/github-snapshots.ts';

// Offline-only candidate preparation; no authentication, discovery, network or cache overwrite.
try {
  const githubAllowlist = validateAllowlist(JSON.parse(await readFile(new URL('../src/content/github-allowlist.json', import.meta.url), 'utf8')));
  const [name, path, ...extra] = process.argv.slice(2);
  const pin = githubAllowlist.find(item => item.name === name);
  if (!pin || !path || extra.length) throw new Error('Usage: npm run snapshots:prepare -- <allowlisted owner/repo> <captured-public-response.json>');
  const file = await open(path, 'r');
  let text: string;
  try {
    if (!(await file.stat()).isFile()) throw new Error('Expected regular captured-response file');
    const buffer = Buffer.alloc(65537);
    const { bytesRead } = await file.read(buffer, 0, buffer.length, 0);
    if (bytesRead > 65536) throw new Error('Captured response exceeds 64 KiB');
    text = buffer.subarray(0, bytesRead).toString('utf8');
  } finally { await file.close(); }
  const now = new Date(Math.floor(Date.now() / 1000) * 1000);
  console.log(JSON.stringify(snapshotCandidate(JSON.parse(text), pin, now), null, 2));
} catch {
  console.error('Snapshot candidate rejected. Check the reviewed allowlist, captured public response (64 KiB maximum), identity and dates. Existing cache is unchanged.');
  process.exitCode = 1;
}
