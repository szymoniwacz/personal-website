import pins from '../content/github-allowlist.json' with { type: 'json' };
import cache from '../content/github-snapshots.json' with { type: 'json' };
import { validateAllowlist, validateSnapshots } from './github-snapshots.ts';
export const githubAllowlist = validateAllowlist(pins);
export const githubSnapshots = validateSnapshots(cache, githubAllowlist);
