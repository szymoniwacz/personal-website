export {};
const root = document.querySelector<HTMLElement>('[data-playground]');
const button = root?.querySelector<HTMLButtonElement>('[data-load-demos]');
const loadStatus = root?.querySelector<HTMLElement>('[data-load-status]');
if (root && button && loadStatus) {
  const pl = root.dataset.locale === 'pl';
  button.hidden = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    loadStatus.textContent = pl ? 'Wczytywanie lokalnych kontrolek…' : 'Loading local controls…';
    try {
      const { enhance } = await import('./playground');
      enhance(root);
      loadStatus.textContent = pl ? 'Lokalne kontrolki gotowe.' : 'Local controls ready.';
      button.hidden = true;
      root.querySelector<HTMLInputElement>('[name="choice"]')?.focus();
    } catch {
      loadStatus.textContent = pl ? 'Kontrolki niedostępne. Opisy i przygotowane wyniki pozostają poniżej. Spróbuj wczytać ponownie.' : 'Controls unavailable. All explanations and prepared results remain below. Try loading again.';
      button.disabled = false;
    }
  });
}
