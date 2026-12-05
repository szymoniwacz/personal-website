import { published } from './registry.ts';
import { identitySearch } from './identity.ts';
import { core, identity } from './core-registry.ts';
import { articles } from './writing-registry.ts';
import { searchIndex } from './search.ts';
export const documents = searchIndex(published, core.items, articles, identitySearch(identity));
