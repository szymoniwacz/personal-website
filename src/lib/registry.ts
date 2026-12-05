import fixtures from '../content/fixtures.json' with { type: 'json' };
import { releaseContent } from './content.ts';

export const published = releaseContent(fixtures);
