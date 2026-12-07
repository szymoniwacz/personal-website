// Native details retain navigation when enhancement is unavailable.
const disclosures = [...document.querySelectorAll<HTMLDetailsElement>('[data-header-disclosure]')];
const trigger = (item: HTMLDetailsElement) => item.querySelector<HTMLElement>('summary')!;
const setOpen = (item: HTMLDetailsElement, open: boolean) => {
  item.open = open;
  trigger(item).setAttribute('aria-expanded', String(open));
};
const closeAll = (except?: HTMLDetailsElement) => disclosures.forEach(item => {
  if (item !== except) setOpen(item, false);
});
for (const item of disclosures) {
  const summary = trigger(item);
  summary.setAttribute('aria-expanded', String(item.open));
  summary.addEventListener('click', event => {
    event.preventDefault();
    const open = !item.open;
    closeAll();
    setOpen(item, open);
    summary.focus({ preventScroll: true });
  });
  item.addEventListener('keydown', event => {
    const options = [...item.querySelectorAll<HTMLElement>('.header-panel a, .header-panel button')];
    if (event.key === 'Escape' && item.open) {
      event.preventDefault();
      setOpen(item, false);
      summary.focus();
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      closeAll(item);
      setOpen(item, true);
      const index = options.indexOf(document.activeElement as HTMLElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : event.key === 'ArrowDown' ? (index + 1) % options.length : (index < 0 ? options.length - 1 : (index - 1 + options.length) % options.length);
      options[next]?.focus();
    }
  });
  item.addEventListener('focusout', event => {
    if (!item.contains(event.relatedTarget as Node | null)) setOpen(item, false);
  });
  item.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    setOpen(item, false);
    summary.focus();
  }));
}
document.addEventListener('pointerdown', event => {
  for (const item of disclosures) if (!item.contains(event.target as Node)) setOpen(item, false);
});

const theme = document.querySelector<HTMLDetailsElement>('.theme-control');
if (theme) {
  const options = [...theme.querySelectorAll<HTMLButtonElement>('[data-theme-value]')];
  const apply = (value: string) => {
    if (value === 'light' || value === 'dark') document.documentElement.dataset.theme = value;
    else delete document.documentElement.dataset.theme;
    for (const option of options) option.setAttribute('aria-pressed', String(option.dataset.themeValue === value));
    theme.querySelector<HTMLElement>('[data-theme-label]')!.textContent = options.find(option => option.dataset.themeValue === value)!.querySelector('span:nth-child(2)')!.textContent;
    const summary = trigger(theme);
    summary.setAttribute('aria-label', `${summary.dataset.themeName}: ${theme.querySelector('[data-theme-label]')!.textContent}`);
    theme.querySelector<HTMLElement>('[data-theme-icon]')!.className = `control-icon icon-${value}`;
  };
  let value = 'system';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') value = saved;
  } catch { /* Storage is optional; the control still works for this page. */ }
  apply(value);
  theme.hidden = false;
  for (const option of options) option.addEventListener('click', () => {
    const value = option.dataset.themeValue!;
    apply(value);
    try { localStorage.setItem('theme', value); } catch { /* No persistent storage available. */ }
    setOpen(theme, false);
    trigger(theme).focus();
  });
}
