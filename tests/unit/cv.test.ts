import { describe, expect, it } from 'vitest';
import input from '../../src/content/cv-contact.json';
import { core } from '../../src/lib/core-registry';
import { cvText, contactDestinations, normalizeCvText, pdfPath, projectCv, releasedContacts, renderCv, validateCv } from '../../src/lib/cv';
import { verifyCvArtifacts } from '../../scripts/verify-cv';
const clone = () => structuredClone(input);

describe('cleared CV projection and direct contact publication boundary', () => {
  it('projects exact canonical month dates, titles and summaries with truthful attribution in both languages', () => {
    for (const locale of ['en', 'pl'] as const) {
      const cv = projectCv(input, core, locale)!;
      expect(cv.version).toBe('2026-12-05.1');
      const experience = cv.sections[2]!.entries.slice(1);
      expect(experience).toHaveLength(12);
      for (let n = 1; n <= 12; n++) {
        const item = core.items.find(item => item.locale === locale && item.translationKey === `exp-${String(n).padStart(2, '0')}`)!;
        expect(experience[n - 1]!.heading).toBe(item.title);
        expect(experience[n - 1]!.texts[1]).toBe(item.summary);
        expect(experience[n - 1]!.texts[0]).toContain(item.start);
        expect(experience[n - 1]!.texts[0]).toContain(item.end ?? (locale === 'en' ? 'present' : 'obecnie'));
      }
      expect(cv.sections[3]!.entries).toHaveLength(7);
      expect(cvText(cv)).not.toMatch(/Synthetic|Syntetyczn|WebMuses|10xDevs|Go\/Rust|Google Data Analytics|2009-06-01/);
      expect(cv.sections[3]!.entries.at(-1)!.heading).toBe('Maxio Active Merchant');
      expect(cv.sections[3]!.entries.at(-1)!.texts.join(' ')).not.toContain('Spree');
      for (const href of contactDestinations) expect(renderCv(cv)).toContain(`href="${href}" rel="noreferrer"`);
      expect(pdfPath(locale)).toBe(`${locale === 'pl' ? '/pl' : ''}/cv/szymon-iwacz-cv-${locale}.pdf`);
      expect(normalizeCvText(cvText(cv))).toContain('2007–2011');
    }
  });
  it.each(['ownerApproved', 'accuracyChecked', 'rightsChecked', 'confidentialityChecked', 'translationChecked'])('requires individual %s on every CV slice and contact including drafts', flag => {
    for (const collection of ['items', 'contacts'] as const) for (let i = 0; i < input[collection].length; i++) {
      const raw = clone(); Object.assign(raw[collection][i]!.review, { [flag]: false });
      if (collection === 'contacts') Object.assign(raw.contacts[i]!, { status: 'draft', publishApproved: false });
      expect(() => validateCv(raw)).toThrow('clearance');
    }
  });
  it.each(['mailto:other@iwacz.pl', 'mailto:szymon@iwacz.pl?subject=x', 'MAILTO:szymon@iwacz.pl', 'https://linkedin.com/in/szymoniwacz/', 'https://www.linkedin.com/in/szymoniwacz/?x=1', 'https://github.com/szymoniwacz/', 'https://github.com/szymoniwacz#x', '//github.com/szymoniwacz'])('rejects alternate or malformed direct destination %s', href => {
    const raw = clone(); raw.contacts[0]!.href = href; expect(() => validateCv(raw)).toThrow('destination');
  });
  it.each([{ phone: '+123456789' }, { address: 'unapproved' }, { photo: '/private.jpg' }, { status: 'withdrawn' }, { publishApproved: false }, { version: '2026-12-04.1' }, { updated: '2026-02-30' }])('rejects unauthorized fields or invalid state/version %j', change => {
    expect(() => validateCv({ ...clone(), ...change })).toThrow();
  });
  it('withdraws drafted CV and individual contacts without exposing approved copy', () => {
    const raw = clone(); raw.status = 'draft'; raw.publishApproved = false;
    expect(projectCv(raw, core, 'en')).toBeNull();
    raw.contacts[1]!.status = 'draft'; raw.contacts[1]!.publishApproved = false;
    expect(releasedContacts(validateCv(raw)).map(c => c.href)).not.toContain(contactDestinations[1]);
  });
  it('rejects unpaired locale, stale clearance, unauthorized slice fields and unresolved canonical records', () => {
    const missing = clone(); missing.items[0]!.locale = 'pl'; expect(() => validateCv(missing)).toThrow('locale');
    const mapping = clone(); mapping.items[0]!.sourceRefs = ['SRC-999']; expect(() => validateCv(mapping)).toThrow('mapping');
    const stale = clone(); stale.items[0]!.review.reviewed = '2026-12-04'; expect(() => validateCv(stale)).toThrow('changed');
    expect(() => validateCv({ ...clone(), items: [{ ...clone().items[0], privateNotes: 'NO' }, ...clone().items.slice(1)] })).toThrow('fields');
    for (const change of [{ maturity: 'synthetic' }, { status: 'draft' }, { publishApproved: false }, { publicRightsConfirmed: false }, { locale: 'pl' }]) {
      const altered = structuredClone(core); Object.assign(altered.items.find(i => i.id === 'exp-01-en')!, change);
      expect(() => projectCv(input, altered, 'en')).toThrow('source');
    }
  });
  it('binds the reviewed exact PDF bytes and extracted reading-order text to the current source, version and generator', async () => {
    await expect(verifyCvArtifacts()).resolves.toBeUndefined();
    await expect(verifyCvArtifacts('/missing')).rejects.toThrow();
  });
});

import { contactAllowed, reviewedContactMarkup } from '../../src/lib/contact-output-policy';
it('allows only exact reviewed contact markup on intended locale pages', () => {
  const data = validateCv(input);
  for (const locale of ['en', 'pl'] as const) for (const section of ['contact', 'cv']) {
    const path = `${locale === 'pl' ? '/pl' : ''}/${section}/`;
    for (const href of contactDestinations) {
      expect(contactAllowed(href, path, data)).toBe(true);
      const html = `<a href="${href}" rel="noreferrer">${href.replace('mailto:', '')}</a>`;
      expect(reviewedContactMarkup(html, path, data)).not.toContain(href);
      for (const wrong of ['/', '/pl/about/', '/experience/', '/fixtures/contact/']) {
        expect(contactAllowed(href, wrong, data)).toBe(false);
        expect(reviewedContactMarkup(html, wrong, data)).toBe(html);
      }
      for (const alternate of [href + '?x=1', href + '#x', href.toUpperCase()]) expect(contactAllowed(alternate, path, data)).toBe(false);
    }
  }
});
