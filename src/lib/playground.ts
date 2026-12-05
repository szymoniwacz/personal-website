import type { Locale } from './content.ts';

export const playgroundRoute = (locale: Locale): string => locale === 'pl' ? '/pl/playground/' : '/playground/';
export const terminalCommands = ['help', 'projects', 'skills', 'about', 'clear'] as const;
export function terminal(input: string, locale: Locale): string {
  const command = input.slice(0, 80).trim().toLowerCase();
  const pl = locale === 'pl';
  switch (command) {
    case 'help': return terminalCommands.join(' · ');
    case 'projects': return pl ? 'Fikcyjne projekty: użyj odnośnika Projekty poniżej.' : 'Fictional projects: use the Projects link below.';
    case 'skills': return pl ? 'Tematy edukacyjne: Ruby, zapytania, migracje, ponawianie. To nie jest ocena umiejętności właściciela.' : 'Educational topics: Ruby, queries, migrations, retries. This is not an assessment of owner skill.';
    case 'about': return pl ? 'Syntetyczny przykład nawigacji. Użyj odnośnika O stronie poniżej.' : 'Synthetic navigation example. Use the About link below.';
    case 'clear': return '';
    default: return pl ? 'Nieznane polecenie. Dostępne: help, projects, skills, about, clear.' : 'Unknown command. Allowed: help, projects, skills, about, clear.';
  }
}

// Prepared Ruby text only: never evaluated, transpiled or sent elsewhere.
export const rubyCases = [
  { input: '[1, 2, 3].map { |n| n * 2 }', output: '[2, 4, 6]' },
  { input: '[].map { |n| n * 2 }', output: '[]' },
] as const;
export const queryCases = [
  { input: 'orders = Order.all\norders.each { |order| order.customer.name }', output: '4', key: 'unscoped' },
  { input: 'orders = Order.where(status: "paid")\norders.each { |order| order.customer.name }', output: '3', key: 'scoped' },
  { input: 'orders = Order.where(status: "paid").preload(:customer)\norders.each { |order| order.customer.name }', output: '2', key: 'preloaded' },
] as const;
export const syntheticEvents = [
  { category: 'read', count: 6 }, { category: 'retry', count: 2 }, { category: 'read', count: 2 },
] as const;
export function analytics(category = ''): { count: number; percent: number } {
  const total = syntheticEvents.reduce((sum, event) => sum + event.count, 0);
  const count = syntheticEvents.filter(event => !category || event.category === category).reduce((sum, event) => sum + event.count, 0);
  return { count, percent: total ? count / total * 100 : 0 };
}

export const retryClock = Date.parse('2026-01-01T00:00:00Z');
/** Missing/malformed hint falls back to backoff. Long valid waits are never shortened. */
export function retryAfter(value: string, now = retryClock): number | undefined {
  const hint = value.trim();
  if (/^\d+$/.test(hint)) return Number(hint);
  if (!/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/.test(hint)) return undefined;
  const parsed = Date.parse(hint);
  return Number.isFinite(parsed) && new Date(parsed).toUTCString() === hint ? Math.max(0, Math.ceil((parsed - now) / 1000)) : undefined;
}
export interface RetryAttempt { attempt: number; status: number; wait: number; outcome: 'success' | 'retry' | 'stop' }
/** At most 3 attempts and 60 virtual seconds. No clock timers, requests or random jitter. */
export function retrySimulation(statuses: readonly number[], hint = ''): RetryAttempt[] {
  const trace: RetryAttempt[] = []; let elapsed = 0;
  for (const [index, status] of statuses.slice(0, 3).entries()) {
    const success = status >= 200 && status < 300;
    const wait = Math.max(2 ** index, retryAfter(hint, retryClock + elapsed * 1000) ?? 0);
    const retry = !success && (status === 429 || status === 503) && index < 2 && index + 1 < statuses.length && elapsed + wait <= 60;
    trace.push({ attempt: index + 1, status, wait: retry ? wait : 0, outcome: success ? 'success' : retry ? 'retry' : 'stop' });
    if (!retry) break;
    elapsed += wait;
  }
  return trace;
}

export const migrationStages = ['expand', 'backfill', 'switch', 'contract', 'done'] as const;
export interface Migration { stage: number; failed: boolean }
export const initialMigration = (): Migration => ({ stage: 0, failed: false });
export function migrate(state: Migration, action: 'next' | 'fail' | 'recover' | 'reset'): Migration {
  if (action === 'reset') return initialMigration();
  if (action === 'fail') return state.stage === 1 ? { ...state, failed: true } : state;
  if (action === 'recover') return state.failed ? { ...state, failed: false } : state;
  return state.failed || state.stage >= 4 ? state : { stage: state.stage + 1, failed: false };
}
