import fixtures from '../content/core.json' with { type: 'json' };
import professional from '../content/professional.json' with { type: 'json' };
import portfolio from '../content/portfolio.json' with { type: 'json' };
import identityInput from '../content/identity.json' with { type: 'json' };
import { releaseIdentity } from './identity.ts';
import { releaseCore } from './core.ts';
// Separate input files preserve the synthetic regressions; one validation/release boundary.
const base = releaseCore({ items: [...fixtures.items, ...professional.items, ...portfolio.items], sources: [...fixtures.sources, ...professional.sources, ...portfolio.sources] });

export const identity = releaseIdentity(identityInput, base);
export const core = { ...base, sources: [...base.sources, ...identity.sources] };
