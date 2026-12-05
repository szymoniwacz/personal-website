import { coreRoute, periodLabel, sectionRoute, validatePublicReview } from './core.ts';
import type { CoreCorpus, CoreItem, PublicReview } from './core.ts';
import type { Locale } from './content.ts';

export const contactDestinations = ['mailto:szymon@iwacz.pl', 'https://www.linkedin.com/in/szymoniwacz/', 'https://github.com/szymoniwacz'] as const;
const sourceMappings: Record<string, string[]> = {
  'CV-01': ['SRC-044', 'EXP-01–12', 'ID-01/02', 'PROJ-01/03/05'],
  'CV-02': ['EXP-01–12', 'CASE-05', 'PROJ-01–06', 'OSS-01/02', 'SRC-044'],
  'CV-03': ['EXP-01–12'],
  'CV-04': ['PROJ-01', 'PROJ-03', 'PROJ-05', 'CASE-05', 'OSS-01', 'OSS-02'],
  'CV-05': ['ID-04/05', 'PE-033/034', 'SRC-104–106', 'SRC-044'],
};
export interface CvSlice { claimId: string; locale: Locale; texts: string[]; sourceRefs: string[]; review: PublicReview }
export interface Contact { claimId: string; href: string; status: 'draft' | 'published'; publishApproved: boolean; review: PublicReview }
export interface CvInput {
  version: string; updated: string; status: 'draft' | 'published'; publishApproved: boolean;
  items: CvSlice[]; contacts: Contact[]; introduction: Record<Locale, string>;
}
export interface CvEntry { heading: string; texts: string[]; href?: string }
export interface CvSection { heading: string; entries: CvEntry[] }
export interface CvProjection { locale: Locale; version: string; updated: string; title: string; sections: CvSection[] }
function exact(value: unknown, fields: string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected CV object');
  const result = value as Record<string, unknown>;
  if (Object.keys(result).length !== fields.length || fields.some(key => !(key in result))) throw new Error('Unexpected CV/contact fields');
  return result;
}
function nonempty(value: unknown): asserts value is string { if (typeof value !== 'string' || !value.trim()) throw new Error('Expected CV text'); }
export function validateCv(input: unknown): CvInput {
  const raw = exact(input, ['version', 'updated', 'status', 'publishApproved', 'items', 'contacts', 'introduction']);
  if (typeof raw.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.updated) || !Number.isFinite(Date.parse(raw.updated)) || new Date(raw.updated).toISOString().slice(0, 10) !== raw.updated || typeof raw.version !== 'string' || !new RegExp(`^${raw.updated}\\.[1-9]\\d*$`).test(raw.version)) throw new Error('Invalid CV version/date');
  if (!['draft', 'published'].includes(String(raw.status)) || typeof raw.publishApproved !== 'boolean' || (raw.status === 'published' && !raw.publishApproved)) throw new Error('CV publication approval required');
  if (!Array.isArray(raw.items) || raw.items.length !== 10 || !Array.isArray(raw.contacts) || raw.contacts.length !== 3) throw new Error('Invalid CV/contact coverage');
  const seen = new Set<string>();
  for (const value of raw.items) {
    const item = exact(value, ['claimId', 'locale', 'texts', 'sourceRefs', 'review']);
    const key = `${item.claimId}:${item.locale}`;
    if (!/^CV-0[1-5]$/.test(String(item.claimId)) || !['en', 'pl'].includes(String(item.locale)) || seen.has(key)) throw new Error('Invalid CV claim/locale');
    seen.add(key); validatePublicReview(item.review, raw.updated);
    const count = item.claimId === 'CV-01' ? 2 : ['CV-03', 'CV-04'].includes(String(item.claimId)) ? 0 : 1;
    if (!Array.isArray(item.texts) || item.texts.length !== count) throw new Error('Invalid CV slice');
    item.texts.forEach(nonempty);
    if (JSON.stringify(item.sourceRefs) !== JSON.stringify(sourceMappings[String(item.claimId)])) throw new Error('Invalid CV source mapping');
  }
  for (const [i, value] of raw.contacts.entries()) {
    const contact = exact(value, ['claimId', 'href', 'status', 'publishApproved', 'review']);
    if (contact.claimId !== `CONTACT-0${i + 1}` || contact.href !== contactDestinations[i]) throw new Error('Unapproved contact destination');
    validatePublicReview(contact.review, raw.updated);
    if (!['draft', 'published'].includes(String(contact.status)) || typeof contact.publishApproved !== 'boolean' || (contact.status === 'published' && !contact.publishApproved)) throw new Error('Contact publication approval required');
  }
  const intro = exact(raw.introduction, ['en', 'pl']); nonempty(intro.en); nonempty(intro.pl);
  return input as CvInput;
}
export function releasedContacts(input: CvInput): Contact[] { return input.contacts.filter(item => item.status === 'published' && item.publishApproved); }
export function contactLabel(index: number, locale: Locale): string { return [locale === 'pl' ? 'E-mail' : 'Email', 'LinkedIn', 'GitHub'][index]!; }
export function pdfPath(locale: Locale): string { return `${sectionRoute(locale, 'cv')}szymon-iwacz-cv-${locale}.pdf`; }
function record(core: CoreCorpus, claim: string, locale: Locale): CoreItem {
  const item = core.items.find(item => item.locale === locale && item.claimIds?.includes(claim) && item.maturity === 'factual' && item.status === 'published' && item.publishApproved && item.publicRightsConfirmed);
  if (!item) throw new Error(`Missing released CV source ${claim}:${locale}`);
  validatePublicReview(item.review, item.updated);
  return item;
}
export function projectCv(input: unknown, core: CoreCorpus, locale: Locale): CvProjection | null {
  const data = validateCv(input);
  if (data.status !== 'published' || !data.publishApproved) return null;
  const pl = locale === 'pl';
  const texts = (id: string) => data.items.find(item => item.claimId === id && item.locale === locale)!.texts;
  const experience = Array.from({ length: 12 }, (_, i) => record(core, `EXP-${String(i + 1).padStart(2, '0')}`, locale));
  const selected = ['PROJ-01', 'PROJ-03', 'PROJ-05', 'CASE-05', 'OSS-01', 'OSS-02'].map(claim => record(core, claim, locale));
  const sourceNote = pl ? 'Doświadczenie, wykształcenie i języki: relacja właściciela; bez niezależnej weryfikacji zatrudnienia, dyplomu lub certyfikatu językowego. Daty z dokładnością do miesiąca zachowują przerwy. Tytuł profilu określa kierunek zawodowy.' : 'Experience, education and languages: owner-reported; employment, diploma and language certification have not been independently verified. Month-precision dates preserve gaps. The profile title describes professional positioning.';
  return { locale, version: data.version, updated: data.updated, title: `Szymon Iwacz · CV · ${locale.toUpperCase()}`, sections: [
    { heading: 'Szymon Iwacz', entries: [{ heading: texts('CV-01')[0]!, texts: [texts('CV-01')[1]!, `${pl ? 'Wersja' : 'Version'}: ${data.version} · ${pl ? 'Przegląd' : 'Reviewed'}: ${data.updated}`] }] },
    { heading: pl ? 'Specjalizacja techniczna' : 'Technical focus', entries: [{ heading: '', texts: texts('CV-02') }] },
    { heading: pl ? 'Doświadczenie' : 'Experience', entries: [{ heading: '', texts: [sourceNote], href: sectionRoute(locale, 'experience') }, ...experience.map(item => ({ heading: item.title, texts: [periodLabel(item), item.summary] }))] },
    { heading: pl ? 'Wybrane projekty i wkłady publiczne' : 'Selected projects and public contributions', entries: [{ heading: '', texts: [pl ? 'Projekty niezależne i wkłady do publicznych repozytoriów; własność repozytorium lub zgłoszenie PR nie oznacza wyłącznego autorstwa. Nie ustalono okresów projektów niezależnych ani wdrożeń produkcyjnych.' : 'Independent projects and public repository contributions; repository ownership or PR submission does not establish sole authorship. Independent-project periods and production adoption are not established.'] }, ...selected.map(item => ({ heading: item.translationKey === 'oss-02' ? 'Maxio Active Merchant' : item.title, texts: [item.translationKey === 'oss-02' ? (pl ? 'Wkład do forka Maxio Active Merchant: wyszukiwanie informacji Braintree 3-D Secure na podstawie nonce metody płatności.' : 'Contribution to the Maxio Active Merchant fork: Braintree 3-D Secure information lookup by payment-method nonce.') : item.summary, item.limitations], href: coreRoute(item) }))] },
    { heading: pl ? 'Wykształcenie, społeczność i języki' : 'Education, community and languages', entries: [{ heading: '', texts: texts('CV-05'), href: sectionRoute(locale, 'about') }] },
    { heading: pl ? 'Kontakt' : 'Contact', entries: releasedContacts(data).map(contact => ({ heading: contactLabel(data.contacts.indexOf(contact), locale), texts: [], href: contact.href })) },
  ] };
}
const escapeHtml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// One semantic renderer for the page and print document. The print wrapper
// keeps local source paths as text without inventing a production origin.
function cvLinkText(locale: Locale, href: string): string { return href.startsWith('/') ? `${locale === 'pl' ? 'Źródło i szczegóły' : 'Source and details'}: ${href}` : href.replace('mailto:', ''); }
export function renderCv(cv: CvProjection): string {
  return `<article data-public-cv="${cv.locale}" lang="${cv.locale}">${cv.sections.map((section, i) => `<section${i === 2 ? ' class="cv-experience"' : i === 5 ? ' class="cv-contact"' : ''}><h${i === 0 ? 1 : 2}>${escapeHtml(section.heading)}</h${i === 0 ? 1 : 2}>${section.entries.map(entry => `<div class="cv-entry">${entry.heading ? `<h${i === 0 ? 2 : 3}>${escapeHtml(entry.heading)}</h${i === 0 ? 2 : 3}>` : ''}${entry.texts.map(text => `<p>${escapeHtml(text)}</p>`).join('')}${entry.href ? `<p><a href="${escapeHtml(entry.href)}" rel="noreferrer">${escapeHtml(cvLinkText(cv.locale, entry.href))}</a></p>` : ''}</div>`).join('')}</section>`).join('')}</article>`;
}
export function cvText(cv: CvProjection): string {
  return cv.sections.flatMap(section => [section.heading, ...section.entries.flatMap(entry => [entry.heading, ...entry.texts, ...(entry.href ? [cvLinkText(cv.locale, entry.href)] : [])])]).filter(Boolean).join(' ');
}
export const normalizeCvText = (text: string): string => text.normalize('NFC').replace(/\s+/gu, '');
