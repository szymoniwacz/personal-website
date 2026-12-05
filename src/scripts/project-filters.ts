import { filterProjects } from '../lib/project-filters';
for (const form of document.querySelectorAll<HTMLFormElement>('[data-project-filters]')) {
  const nodes = [...form.parentElement!.querySelectorAll<HTMLElement>('[data-project-list] > li')];
  const items = nodes.map(node => ({ stack: JSON.parse(node.dataset.stack!) as string[], scope: node.dataset.scope!, maturity: node.dataset.maturity! }));
  const select = (name: string) => form.elements.namedItem(name) as HTMLSelectElement;
  const update = () => {
    const matches = filterProjects(items, select('stack').value, select('scope').value, select('maturity').value);
    nodes.forEach((node, i) => { node.hidden = !matches.includes(items[i]!); });
    const count = form.querySelector<HTMLElement>('[data-project-count]')!;
    count.textContent = `${count.dataset.label}: ${matches.length}`;
    (form.querySelector('[data-project-empty]') as HTMLElement).hidden = matches.length !== 0;
  };
  form.addEventListener('submit', event => { event.preventDefault(); });
  form.addEventListener('change', update);
  form.addEventListener('reset', () => { for (const name of ['stack', 'scope', 'maturity']) select(name).value = ''; update(); });
  update(); form.hidden = false;
}
