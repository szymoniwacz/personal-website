import fixtures from '../src/content/fixtures.json' with { type: 'json' };
import { releaseContent } from '../src/lib/content.ts';

console.log(`Content valid: ${releaseContent(fixtures).length} approved synthetic release entries`);
