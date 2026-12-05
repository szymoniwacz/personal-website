import { analytics, initialMigration, migrate, queryCases, retrySimulation, rubyCases, terminal } from '../lib/playground';
import { copy, lessonIds } from '../lib/playground-content';

export function enhance(root: HTMLElement): void {
  if (root.dataset.enhanced) return;
  const locale = root.dataset.locale === 'pl' ? 'pl' : 'en'; const t = copy[locale];
  const pl = locale === 'pl';
  for (const id of lessonIds) {
    const form = root.querySelector<HTMLFormElement>(`[data-demo-form="${id}"]`)!;
    const output = form.querySelector<HTMLOutputElement>('[data-demo-output]')!;
    let migration = initialMigration();
    const choice = () => (form.elements.namedItem('choice') as HTMLInputElement | HTMLSelectElement | null)?.value ?? '';
    const render = () => {
      if (id === 'terminal') output.textContent = terminal(choice(), locale);
      if (id === 'ruby') { const item = rubyCases[Number(choice())] ?? rubyCases[0]; output.textContent = `${item.input}\n=> ${item.output}`; }
      if (id === 'queries') { const item = queryCases[Number(choice())] ?? queryCases[0]; output.textContent = `${item.input}\n${pl ? 'Syntetyczna liczba zapytań' : 'Synthetic query count'}: ${item.output}`; }
      if (id === 'analytics') { const result = analytics(choice()); output.textContent = `${pl ? 'Syntetyczne zdarzenia' : 'Synthetic events'}: ${result.count} / 10 (${result.percent}%)`; }
      if (id === 'retry') {
        const sequences: Record<string, number[]> = { transient: [429, 503, 200], exhausted: [503, 503, 503], permanent: [400], success: [200] };
        const hint = (form.elements.namedItem('hint') as HTMLInputElement).value.slice(0, 64);
        output.textContent = retrySimulation(sequences[choice()] ?? [400], hint).map(step => `${pl ? 'Próba' : 'Attempt'} ${step.attempt}: ${step.status}; ${pl ? 'wirtualne oczekiwanie' : 'virtual wait'} ${step.wait}s; ${step.outcome === 'retry' ? (pl ? 'ponów' : 'retry') : step.outcome === 'success' ? (pl ? 'sukces' : 'success') : 'stop'}`).join('\n');
      }
      if (id === 'migration') {
        output.textContent = migration.failed ? t.failed : t.migrationStates[migration.stage]!;
        form.querySelector<HTMLButtonElement>('[data-next]')!.disabled = migration.failed || migration.stage === 4;
        form.querySelector<HTMLButtonElement>('[data-fail]')!.disabled = migration.stage !== 1 || migration.failed;
        form.querySelector<HTMLButtonElement>('[data-recover]')!.disabled = !migration.failed;
      }
    };
    form.addEventListener('submit', event => {
      event.preventDefault(); if (id === 'migration') migration = migrate(migration, 'next'); render();
      if (id === 'migration' && migration.stage === 4) form.querySelector<HTMLButtonElement>('[type="reset"]')?.focus();
    });
    form.querySelector('[data-fail]')?.addEventListener('click', () => { migration = migrate(migration, 'fail'); render(); form.querySelector<HTMLButtonElement>('[data-recover]')?.focus(); });
    form.querySelector('[data-recover]')?.addEventListener('click', () => { migration = migrate(migration, 'recover'); render(); form.querySelector<HTMLButtonElement>('[data-next]')?.focus(); });
    form.addEventListener('reset', event => {
      event.preventDefault();
      for (const control of Array.from(form.elements)) {
        if (control instanceof HTMLInputElement) control.value = control.defaultValue;
        if (control instanceof HTMLSelectElement) control.selectedIndex = 0;
      }
      migration = initialMigration(); render();
      (form.querySelector('[name="choice"]') ?? form.querySelector('[data-next]'))?.scrollIntoView({ block: 'nearest' });
      (form.querySelector<HTMLElement>('[name="choice"]') ?? form.querySelector<HTMLElement>('[data-next]'))?.focus();
    });
    render(); form.hidden = false;
  }
  root.dataset.enhanced = 'true';
}
