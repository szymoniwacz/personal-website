import fixtures from '../src/content/fixtures.json' with { type: 'json' };
import { releaseContent } from '../src/lib/content.ts';

console.log(`Content valid: ${releaseContent(fixtures).length} approved synthetic release entries`);

import core from '../src/content/core.json' with { type: 'json' };
import { releaseCore } from '../src/lib/core.ts';
console.log(`Content core valid: ${releaseCore(core).items.length} synthetic release items`);
