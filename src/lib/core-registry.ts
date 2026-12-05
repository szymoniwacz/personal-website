import fixtures from '../content/core.json' with { type: 'json' };
import professional from '../content/professional.json' with { type: 'json' };
import portfolio from '../content/portfolio.json' with { type: 'json' };
import { releaseCore } from './core.ts';
// Separate input files preserve the synthetic regressions; one validation/release boundary.
export const core = releaseCore({ items: [...fixtures.items, ...professional.items, ...portfolio.items], sources: [...fixtures.sources, ...professional.sources, ...portfolio.sources] });
