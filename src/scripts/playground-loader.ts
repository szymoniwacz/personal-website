export {};
const root = document.querySelector<HTMLElement>('[data-playground]');
const button = root?.querySelector<HTMLButtonElement>('[data-load-demos]');
const loadStatus = root?.querySelector<HTMLElement>('[data-load-status]');
if (root && button && loadStatus) {
  const pl = root.dataset.locale === 'pl';
  let failed = false;
  button.hidden = false;
  button.addEventListener('click', async () => {
    // A failed import can remain in the document's module map. A fresh document
    // retries the same reviewed local asset without cache-busting URLs.
    if (failed) { location.reload(); return; }
    button.disabled = true;
    loadStatus.textContent = pl ? 'Wczytywanie lokalnych kontrolek…' : 'Loading local controls…';
    try {
      const { enhance } = await import('./playground');
      enhance(root);
      loadStatus.textContent = pl ? 'Lokalne kontrolki gotowe.' : 'Local controls ready.';
      button.hidden = true;
      root.querySelector<HTMLInputElement>('[name="choice"]')?.focus();
    } catch {
      failed = true;
      loadStatus.textContent = pl ? 'Kontrolki niedostępne. Opisy i przygotowane wyniki pozostają poniżej. Odśwież stronę, aby spróbować ponownie.' : 'Controls unavailable. All explanations and prepared results remain below. Reload the page to try again.';
      button.textContent = pl ? 'Odśwież stronę, aby spróbować ponownie' : 'Reload page to retry';
      button.disabled = false;
      button.focus();
    }
  });
}
