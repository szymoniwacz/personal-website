import type { Locale } from './content.ts';
import type { CoreCorpus, CoreItem } from './core.ts';
import { coreRoute, sourceRoute } from './core.ts';
import { normalize } from './search.ts';

export const navigatorRoute = (locale: Locale): string => locale === 'pl' ? '/pl/navigator/' : '/navigator/';
export const navigatorCopy = {
  en: {
    title: 'Evidence navigator',
    lead: 'Browse prepared FAQ topics or match their words locally. Excerpts come from cleared experience and project records.',
    boundary: 'Answers quote released records. Career history remains owner-reported; public artifacts support only their stated scope. Read the linked pages for attribution, maturity and limitations.',
    help: 'All words must match a question or its topic keywords. Try contribution, database, AI or outcomes. Matching selects prepared excerpts; it does not interpret questions. Queries stay in this tab and are not saved.',
    query: 'Find an evidence topic', submit: 'Find topic', reset: 'Reset',
    browse: 'Browse all prepared topics.', matched: 'One prepared topic matches. Read its sources and limitations.',
    ambiguous: 'Several topics match. Choose a source; no single answer is inferred.',
    unknown: 'Unknown: no approved FAQ topic matches. Try a topic word, reset, or use the conventional links. This does not establish absence of experience.',
    unavailable: 'No approved FAQ excerpts are available. Conventional routes remain below.',
    count: 'Topics', item: 'Full record', sources: 'Sources', limitation: 'Limitations',
    fallback: 'All FAQ excerpts and source links below work without JavaScript. If query controls are unavailable, browse them directly.',
    routes: 'Conventional routes', search: 'Search the wider public index', evidence: 'Source index', playground: 'Educational playground',
  },
  pl: {
    title: 'Nawigator dowodów',
    lead: 'Przeglądaj przygotowane tematy FAQ lub dopasuj ich słowa lokalnie. Fragmenty pochodzą z zatwierdzonych materiałów o doświadczeniu i projektach.',
    boundary: 'Odpowiedzi cytują opublikowane materiały. Historia kariery pozostaje relacją właściciela; publiczne artefakty potwierdzają tylko opisany zakres. Atrybucję, dojrzałość i ograniczenia znajdziesz na powiązanych stronach.',
    help: 'Każde słowo musi pasować do pytania lub słów kluczowych tematu. Spróbuj: wkład, SQL, AI lub wyniki. Dopasowanie wybiera przygotowane fragmenty, nie interpretuje pytań. Zapytania pozostają w tej karcie i nie są zapisywane.',
    query: 'Znajdź temat dowodów', submit: 'Znajdź temat', reset: 'Resetuj',
    browse: 'Przeglądaj wszystkie przygotowane tematy.', matched: 'Pasuje jeden przygotowany temat. Przeczytaj źródła i ograniczenia.',
    ambiguous: 'Pasuje kilka tematów. Wybierz źródło; nie wyciągamy jednej odpowiedzi.',
    unknown: 'Nie wiadomo: brak pasującego zatwierdzonego tematu FAQ. Zmień słowo, zresetuj lub użyj zwykłych odnośników. To nie oznacza braku doświadczenia.',
    unavailable: 'Brak zatwierdzonych fragmentów FAQ. Zwykłe odnośniki pozostają poniżej.',
    count: 'Tematy', item: 'Pełny materiał', sources: 'Źródła', limitation: 'Ograniczenia',
    fallback: 'Wszystkie fragmenty FAQ i źródła poniżej działają bez JavaScript. Jeśli kontrolki są niedostępne, przeglądaj treść bezpośrednio.',
    routes: 'Zwykłe odnośniki', search: 'Szukaj w szerszym indeksie publicznym', evidence: 'Indeks źródeł', playground: 'Playground edukacyjny',
  },
} as const;

// Prepared topic selectors reference existing approved items. Answers are direct
// public excerpts, never authored claims or serialized source objects.
const topics = [
  { id: 'contribution', key: 'oss-02', en: ['What contribution is recorded for the Maxio fork?', 'contribution individual team ownership upstream origin'], pl: ['Jaki wkład opisano w forku Maxio?', 'wkład indywidualny zespół pochodzenie upstream autorstwo'], fields: (item: CoreItem) => [item.summary, item.contribution.individual, item.contribution.team] },
  { id: 'database', key: 'proj-01', en: ['What database trade-offs does PulseLens describe?', 'database SQL PostgreSQL ClickHouse metadata events ingestion decision'], pl: ['Jakie kompromisy baz danych opisuje PulseLens?', 'baza SQL PostgreSQL ClickHouse metadane zdarzenia zapytania decyzja'], fields: (item: CoreItem) => [item.decision] },
  { id: 'ai', key: 'exp-01', en: ['How is AI use described in independent work?', 'AI assistance human review responsibility workflow'], pl: ['Jak opisano użycie AI w niezależnej pracy?', 'AI pomoc człowiek przegląd odpowiedzialność workflow'], fields: (item: CoreItem) => [item.contribution.ai] },
  { id: 'outcomes', key: 'proj-01', en: ['What outcomes does PulseLens establish?', 'outcomes results measured demonstration limitations'], pl: ['Jakie wyniki wykazuje PulseLens?', 'wyniki rezultat pomiar demonstracja ograniczenia'], fields: (item: CoreItem) => [item.outcome] },
] as const;
export interface EvidenceTopic {
  id: string; locale: Locale; question: string; keywords: string; excerpts: string[];
  path: string; title: string; limitations: string; origin: string;
  sources: { id: string; title: string; path: string }[];
}
export function evidenceTopics(corpus: CoreCorpus): EvidenceTopic[] {
  return (['en', 'pl'] as const).flatMap(locale => topics.flatMap(topic => {
    const item = corpus.items.find(item => item.locale === locale && item.translationKey === topic.key && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed && item.maturity === 'factual');
    if (!item) return [];
    const sources = item.sourceIds.map(id => corpus.sources.find(source => source.id === id && source.locale === locale && source.maturity === 'factual'));
    if (!sources.length || sources.some(source => !source)) throw new Error('Unresolved navigator source');
    return [{ id: topic.id, locale, question: topic[locale][0], keywords: topic[locale][1], excerpts: topic.fields(item), path: coreRoute(item), title: item.title, limitations: item.limitations,
      origin: item.contribution.ownership === 'fork' ? (locale === 'en' ? 'Fork; does not imply upstream authorship.' : 'Fork; nie oznacza autorstwa upstream.') : (locale === 'en' ? 'Released record; evidence is bounded by the linked sources.' : 'Opublikowany materiał; zakres dowodu określają powiązane źródła.'),
      sources: sources.map(source => ({ id: source!.id, title: source!.title, path: sourceRoute(source!) })),
    }];
  }));
}
export type NavigatorState = 'browse' | 'matched' | 'ambiguous' | 'unknown' | 'unavailable';
export function navigate(topics: Pick<EvidenceTopic, 'id' | 'locale' | 'question' | 'keywords'>[], query: string, locale: Locale): { state: NavigatorState; ids: string[] } {
  const available = topics.filter(topic => topic.locale === locale);
  if (!available.length) return { state: 'unavailable', ids: [] };
  // Oversized input fails closed rather than matching a truncated prefix.
  if (query.length > 200) return { state: 'unknown', ids: [] };
  if (!query.trim()) return { state: 'browse', ids: available.map(topic => topic.id) };
  const tokens = [...new Set(normalize(query).match(/[\p{L}\p{N}]+/gu) ?? [])];
  const matches = tokens.length ? available.filter(topic => {
    const words = new Set(normalize(`${topic.question} ${topic.keywords}`).match(/[\p{L}\p{N}]+/gu));
    return tokens.every(token => words.has(token));
  }) : [];
  return { state: matches.length === 0 ? 'unknown' : matches.length === 1 ? 'matched' : 'ambiguous', ids: matches.map(topic => topic.id) };
}
