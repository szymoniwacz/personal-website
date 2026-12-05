import input from '../content/writing.json' with { type: 'json' };
import { core, identity } from './core-registry.ts';
import { releaseEditorial } from './writing.ts';
export const articles = releaseEditorial(input, core, identity);
