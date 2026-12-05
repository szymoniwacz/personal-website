import content from '../content/core.json' with { type: 'json' };
import { releaseCore } from './core.ts';
export const core = releaseCore(content);
