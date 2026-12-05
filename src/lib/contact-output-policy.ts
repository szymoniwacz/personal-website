import { sectionRoute } from './core.ts';
import { contactLabel, releasedContacts } from './cv.ts';
import type { CvInput } from './cv.ts';

export function contactAllowed(href: string, pagePath: string, input: CvInput): boolean {
  return (['en', 'pl'] as const).some(locale => [sectionRoute(locale, 'contact'), sectionRoute(locale, 'cv')].includes(pagePath) && releasedContacts(input).some(contact => contact.href === href));
}
// Remove only exact reviewed anchors / visible destination paragraphs from the
// stricter remote-content scan, on the two intended localized page kinds.
export function reviewedContactMarkup(text: string, pagePath: string, input: CvInput): string {
  for (const locale of ['en', 'pl'] as const) {
    if (![sectionRoute(locale, 'contact'), sectionRoute(locale, 'cv')].includes(pagePath)) continue;
    for (const contact of releasedContacts(input)) {
      const value = contact.href.replace('mailto:', '');
      for (const label of [value, contactLabel(input.contacts.indexOf(contact), locale)]) text = text.replaceAll(`<a href="${contact.href}" rel="noreferrer">${label}</a>`, '<a>Approved contact</a>');
      if (pagePath === sectionRoute(locale, 'contact')) text = text.replaceAll(`<p>${value}</p>`, '<p>Approved destination</p>');
    }
  }
  return text;
}
