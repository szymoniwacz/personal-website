import { published } from './registry.ts';
import { cvContact, cvs } from './cv-registry.ts';
import { cvContactSearch } from './cv-search.ts';
import { identitySearch } from './identity.ts';
import { core, identity } from './core-registry.ts';
import { articles } from './writing-registry.ts';
import { searchIndex } from './search.ts';
export const documents = searchIndex(published, core.items, articles, [...identitySearch(identity), ...cvContactSearch(cvContact, cvs)]);
