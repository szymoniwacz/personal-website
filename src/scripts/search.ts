import { search } from '../lib/search';
import type { SearchDocument } from '../lib/search';
for (const root of document.querySelectorAll<HTMLElement>('[data-local-search]')) {
  const form = root.querySelector<HTMLFormElement>('form')!;
  const query = form.querySelector<HTMLInputElement>('input')!;
  const kind = form.querySelector<HTMLSelectElement>('select')!;
  const count = root.querySelector<HTMLElement>('[data-result-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-no-results]')!;
  const list = root.querySelector<HTMLOListElement>('[data-results]')!;
  const locale = root.dataset.locale === 'pl' ? 'pl' : 'en';
  const nodes = [...list.querySelectorAll<HTMLElement>('[data-search-entry]')];
  const documents: SearchDocument[] = nodes.map(node => ({ path: node.dataset.path!, locale, kind: node.dataset.kind!, title: node.querySelector('[data-title]')!.textContent!, summary: node.querySelector('[data-summary]')!.textContent!, text: node.dataset.text!, tags: JSON.parse(node.dataset.tags!) as string[] }));
  const update = () => {
    const results = search(documents, query.value, locale, kind.value);
    nodes.forEach(node => { node.hidden = !results.some(item => item.path === node.dataset.path); });
    for (const result of results) list.append(nodes.find(node => node.dataset.path === result.path)!);
    count.textContent = `${locale === 'pl' ? 'Wyniki' : 'Results'}: ${results.length}`;
    empty.hidden = results.length !== 0;
  };
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  kind.addEventListener('change', update);
  form.addEventListener('reset', () => { query.value = ''; kind.value = ''; update(); query.focus(); });
  // Reveal controls only after the static DOM index and handlers are ready.
  form.hidden = false;
}
