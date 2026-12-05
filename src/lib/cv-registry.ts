import input from '../content/cv-contact.json' with { type: 'json' };
import { core } from './core-registry.ts';
import { projectCv, validateCv } from './cv.ts';
export const cvContact = validateCv(input);
export const cvs = { en: projectCv(input, core, 'en'), pl: projectCv(input, core, 'pl') };
