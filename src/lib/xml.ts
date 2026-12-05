/** XML 1.0 character range; also rejects unpaired UTF-16 surrogates. */
export function validXmlText(value: string): boolean { return !/[^\u0009\u000a\u000d\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/u.test(value); }
export function xml(value: string): string {
  if (!validXmlText(value)) throw new Error('Invalid XML character');
  return value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!);
}
