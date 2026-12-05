import fixtures from '../content/core.json' with { type: 'json' };
import professional from '../content/professional.json' with { type: 'json' };
import { releaseCore } from './core.ts';
// Separate input files preserve the synthetic regressions; one validation/release boundary.
export const core = releaseCore({ items: [...fixtures.items, ...professional.items], sources: [...fixtures.sources, ...professional.sources] });
