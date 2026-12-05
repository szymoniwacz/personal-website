import { published } from './registry.ts';
import { core } from './core-registry.ts';
import { articles } from './writing-registry.ts';
import { searchIndex } from './search.ts';
export const documents = searchIndex(published, core.items, articles);
