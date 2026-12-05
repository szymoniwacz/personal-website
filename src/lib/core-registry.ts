import professional from '../content/professional.json' with { type: 'json' };
import portfolio from '../content/portfolio.json' with { type: 'json' };
import identityInput from '../content/identity.json' with { type: 'json' };
import { releaseIdentity } from './identity.ts';
import { releaseCore } from './core.ts';
// Public release includes only individually cleared factual records.
// Synthetic core regressions are exercised separately in tests.
const base = releaseCore({ items: [...professional.items, ...portfolio.items], sources: [...professional.sources, ...portfolio.sources] });

export const identity = releaseIdentity(identityInput, base);
export const core = { ...base, sources: [...base.sources, ...identity.sources] };
