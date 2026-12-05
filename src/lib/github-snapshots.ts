export interface AllowedRepository { name: string; id: number }
export interface Snapshot {
  repository: string; repositoryId: number; source: string; checkedAt: string;
  pushedAt: string; description: string; language: string | null; stars: number;
}
const namePattern = /^[a-zA-Z0-9][a-zA-Z0-9-]*\/[a-zA-Z0-9_.-]+$/;
function record(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid snapshot object');
  return input as Record<string, unknown>;
}
function exact(value: Record<string, unknown>, fields: string[]): void {
  if (Object.keys(value).length !== fields.length || fields.some(key => !(key in value))) throw new Error('Unexpected snapshot fields');
}
function integer(value: unknown): value is number { return Number.isSafeInteger(value) && Number(value) >= 0; }
function timestamp(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value.replace('Z', '.000Z');
}
export function validateAllowlist(input: unknown): AllowedRepository[] {
  if (!Array.isArray(input) || input.length > 20) throw new Error('Invalid repository allowlist');
  const names = new Set<string>(); const ids = new Set<number>();
  for (const raw of input) {
    const item = record(raw); exact(item, ['name', 'id']);
    if (typeof item.name !== 'string' || (!namePattern.test(item.name) || ['.', '..'].includes(item.name.split('/')[1]!)) || !integer(item.id) || item.id === 0 || names.has(item.name.toLowerCase()) || ids.has(item.id)) throw new Error('Invalid or duplicate repository pin');
    names.add(item.name.toLowerCase()); ids.add(item.id);
  }
  return input as AllowedRepository[];
}
export function sourceUrl(name: string): string { return `https://github.com/${name}`; }
export function validateSnapshots(input: unknown, allowlist: AllowedRepository[], now = new Date()): Snapshot[] {
  validateAllowlist(allowlist);
  if (!Number.isFinite(now.getTime()) || !Array.isArray(input) || input.length > allowlist.length) throw new Error('Invalid snapshot cache');
  const seen = new Set<string>();
  for (const raw of input) {
    const item = record(raw); exact(item, ['repository', 'repositoryId', 'source', 'checkedAt', 'pushedAt', 'description', 'language', 'stars']);
    const pin = allowlist.find(pin => pin.name === item.repository && pin.id === item.repositoryId);
    if (!pin || item.source !== sourceUrl(pin.name) || seen.has(pin.name)) throw new Error('Snapshot not allowlisted');
    if (!timestamp(item.checkedAt) || !timestamp(item.pushedAt) || Date.parse(item.checkedAt) > now.getTime() || item.pushedAt > item.checkedAt) throw new Error('Invalid snapshot provenance dates');
    if (typeof item.description !== 'string' || item.description.length > 500 || (item.language !== null && (typeof item.language !== 'string' || item.language.length > 60)) || !integer(item.stars)) throw new Error('Invalid public snapshot values');
    seen.add(pin.name);
  }
  return input as Snapshot[];
}
export function snapshotState(snapshot: Snapshot | undefined, now = new Date()): 'unavailable' | 'stale' | 'cached' {
  if (!snapshot) return 'unavailable';
  return now.getTime() - Date.parse(snapshot.checkedAt) > 30 * 86400_000 ? 'stale' : 'cached';
}
/** Only explicitly named public fields from an already captured response can become a candidate. */
export function snapshotCandidate(response: unknown, pin: AllowedRepository, now: Date): Snapshot {
  validateAllowlist([pin]);
  const capture = record(response); exact(capture, ['capturedAt', 'repository']);
  if (!timestamp(capture.capturedAt) || Date.parse(capture.capturedAt) > now.getTime()) throw new Error('Invalid capture timestamp');
  const repo = record(capture.repository);
  if (repo.full_name !== pin.name || repo.id !== pin.id || repo.private !== false || repo.visibility !== 'public' || repo.fork !== false || repo.html_url !== sourceUrl(pin.name)) throw new Error('Public repository identity check failed');
  const candidate = { repository: pin.name, repositoryId: pin.id, source: sourceUrl(pin.name), checkedAt: capture.capturedAt, pushedAt: repo.pushed_at, description: repo.description ?? '', language: repo.language, stars: repo.stargazers_count };
  return validateSnapshots([candidate], [pin], now)[0]!;
}
export type RefreshResult = { state: 'candidate' | 'cached' | 'stale' | 'unavailable'; snapshot?: Snapshot };
/** Transport injection is for cached/synthetic tests. There is deliberately no live network adapter. */
export async function refreshSnapshot(name: string, allowlist: AllowedRepository[], cache: Snapshot[], transport: (pin: AllowedRepository, signal: AbortSignal) => Promise<unknown>, now = new Date(), timeoutMs = 2000): Promise<RefreshResult> {
  validateAllowlist(allowlist); validateSnapshots(cache, allowlist, now);
  const pin = allowlist.find(item => item.name === name);
  if (!pin) throw new Error('Repository is not allowlisted');
  if (!Number.isFinite(timeoutMs) || timeoutMs < 1 || timeoutMs > 5000) throw new Error('Invalid refresh timeout');
  const controller = new AbortController(); let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const deadline = new Promise<never>((_, reject) => { timer = setTimeout(() => { controller.abort(); reject(new Error('Refresh deadline')); }, timeoutMs); });
    const response = await Promise.race([Promise.resolve().then(() => transport(pin, controller.signal)), deadline]);
    return { state: 'candidate', snapshot: snapshotCandidate(response, pin, now) };
  } catch {
    const snapshot = cache.find(item => item.repository === name);
    return { state: snapshotState(snapshot, now), ...(snapshot ? { snapshot } : {}) };
  } finally { clearTimeout(timer); }
}
