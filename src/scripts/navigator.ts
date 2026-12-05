import type { Locale } from '../lib/content';
import { navigate, navigatorCopy } from '../lib/navigator';
for (const root of document.querySelectorAll<HTMLElement>('[data-navigator]')) {
  const locale: Locale = root.dataset.locale === 'pl' ? 'pl' : 'en';
  const t = navigatorCopy[locale];
  const form = root.querySelector<HTMLFormElement>('form')!;
  const query = form.querySelector<HTMLInputElement>('input')!;
  const status = root.querySelector<HTMLElement>('[data-navigator-status]')!;
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-topic]')];
  const topics = nodes.map(node => ({ id: node.dataset.topic!, locale, question: node.querySelector('[data-question]')!.textContent!, keywords: node.dataset.keywords! }));
  const update = () => {
    const result = navigate(topics, query.value, locale);
    nodes.forEach(node => { node.hidden = !result.ids.includes(node.dataset.topic!); });
    status.textContent = `${t[result.state]} ${t.count}: ${result.ids.length}`;
  };
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('reset', event => { event.preventDefault(); query.value = ''; update(); query.focus(); });
  form.hidden = false;
}
