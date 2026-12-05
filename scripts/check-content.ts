import { githubAllowlist, githubSnapshots } from '../src/lib/github-registry.ts';
import fixtures from '../src/content/fixtures.json' with { type: 'json' };
import { releaseContent } from '../src/lib/content.ts';

console.log(`Content valid: ${releaseContent(fixtures).length} approved synthetic release entries`);

import { core as releasedCore } from '../src/lib/core-registry.ts';
console.log(`Content core valid: ${releasedCore.items.filter(item => item.maturity === 'synthetic').length} synthetic / ${releasedCore.items.filter(item => item.maturity === 'factual').length} factual release items`);

import writing from '../src/content/writing.json' with { type: 'json' };
import { releaseWriting } from '../src/lib/writing.ts';
console.log(`Writing valid: ${releaseWriting(writing).length} approved synthetic article examples`);

console.log(`GitHub snapshot cache valid: ${githubSnapshots.length}/${githubAllowlist.length} reviewed repositories`);

import { verifyCvArtifacts } from './verify-cv.ts';
await verifyCvArtifacts();
console.log('CV/contact: cleared projections and reviewed PDF hashes/text match');
