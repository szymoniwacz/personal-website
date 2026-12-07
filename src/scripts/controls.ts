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
