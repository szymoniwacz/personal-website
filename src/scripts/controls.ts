const preferenceKey = 'theme';
const theme = document.querySelector<HTMLSelectElement>('#theme');
if (theme) {
  const apply = (value: string) => {
    if (value === 'light' || value === 'dark') document.documentElement.dataset.theme = value;
    else delete document.documentElement.dataset.theme;
  };
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === 'light' || saved === 'dark' || saved === 'system') theme.value = saved;
  } catch { /* Storage is optional; the control still works for this page. */ }
  apply(theme.value);
  document.querySelector<HTMLElement>('.theme-control')!.hidden = false;
  theme.addEventListener('change', () => {
    apply(theme.value);
    try { localStorage.setItem(preferenceKey, theme.value); } catch { /* No persistent storage available. */ }
  });
}
const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle');
const navigation = document.querySelector<HTMLElement>('#main-navigation');
if (toggle && navigation) {
  const mobile = matchMedia('(max-width: 639px)');
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = mobile.matches && !open;
  };
  const sync = () => {
    // Reveal the destination before transferring focus across a viewport change.
    if (mobile.matches) toggle.hidden = false;
    else navigation.hidden = false;
    if (mobile.matches && navigation.contains(document.activeElement)) toggle.focus();
    if (!mobile.matches && document.activeElement === toggle) navigation.querySelector<HTMLAnchorElement>('a')?.focus();
    toggle.hidden = !mobile.matches;
    setOpen(false);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  navigation.addEventListener('click', event => {
    if (mobile.matches && (event.target as HTMLElement).closest('a')) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', sync);
  sync();
}
