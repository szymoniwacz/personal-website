import type { CvInput, CvProjection } from './cv.ts';
import { contactLabel, releasedContacts } from './cv.ts';
import type { SearchDocument } from './search.ts';
import type { Locale } from './content.ts';
import { sectionRoute } from './core.ts';

/** Search released display text only. Destinations stay on exact CV/contact pages. */
export function cvContactSearch(data: CvInput, projections: Record<Locale, CvProjection | null>): SearchDocument[] {
  return (['en', 'pl'] as const).flatMap(locale => {
    const result: SearchDocument[] = [];
    const cv = projections[locale];
    if (data.status === 'published' && data.publishApproved && cv) {
      result.push({ path: sectionRoute(locale, 'cv'), locale, kind: 'cv', title: cv.title,
        summary: data.items.find(item => item.claimId === 'CV-01' && item.locale === locale)!.texts[1]!,
        text: cv.sections.slice(0, -1).flatMap(section => [section.heading, ...section.entries.flatMap(entry => [entry.heading, ...entry.texts])]).join(' '), tags: [] });
    }
    const contacts = releasedContacts(data);
    if (contacts.length) result.push({ path: sectionRoute(locale, 'contact'), locale, kind: 'contact', title: locale === 'pl' ? 'Kontakt' : 'Contact',
      summary: contacts.map(contact => contactLabel(data.contacts.indexOf(contact), locale)).join(' · '), text: '', tags: [] });
    return result;
  });
}
