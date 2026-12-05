import fixtures from '../src/content/fixtures.json' with { type: 'json' };
import { releaseContent } from '../src/lib/content.ts';

console.log(`Content valid: ${releaseContent(fixtures).length} approved synthetic release entries`);

import core from '../src/content/core.json' with { type: 'json' };
import { releaseCore } from '../src/lib/core.ts';
console.log(`Content core valid: ${releaseCore(core).items.length} synthetic release items`);

import writing from '../src/content/writing.json' with { type: 'json' };
import { releaseWriting } from '../src/lib/writing.ts';
console.log(`Writing valid: ${releaseWriting(writing).length} approved synthetic article examples`);
