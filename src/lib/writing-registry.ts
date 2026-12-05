import input from '../content/writing.json' with { type: 'json' };
import { releaseWriting } from './writing.ts';
export const articles = releaseWriting(input);
