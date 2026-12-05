import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { cvs } from '../src/lib/cv-registry.ts';
import { cvText, normalizeCvText, pdfPath } from '../src/lib/cv.ts';
export const sha256 = (bytes: string | Buffer): string => createHash('sha256').update(bytes).digest('hex');
export async function cvInputHash(): Promise<string> {
  const inputs = await Promise.all(['src/content/cv-contact.json', 'src/lib/cv.ts', 'scripts/cv-print.ts', 'scripts/generate-cv.ts', 'scripts/cv-audit.py', 'scripts/cv-assets/NotoSans-Regular.ttf', 'scripts/cv-assets/NotoSans-Bold.ttf', 'scripts/cv-assets/OFL.txt'].map(path => readFile(path)));
  return sha256(Buffer.concat([Buffer.from(JSON.stringify(cvs)), ...inputs]));
}
export async function verifyCvArtifacts(root = 'public'): Promise<void> {
  const manifest = JSON.parse(await readFile('src/content/cv-artifacts.json', 'utf8'));
  if (manifest.inputHash !== await cvInputHash() || manifest.artifacts.length !== 2) throw new Error('Stale PDF source/version/generator; regenerate and review CV PDFs');
  for (const locale of ['en', 'pl'] as const) {
    const cv = cvs[locale]; const artifact = manifest.artifacts.find((item: { path: string }) => item.path === pdfPath(locale));
    if (!cv || !artifact || artifact.language !== locale || artifact.title !== cv.title || artifact.tagged !== true || normalizeCvText(artifact.text) !== normalizeCvText(cvText(cv))) throw new Error('PDF projection/locale/publication mismatch');
    const bytes = await readFile(`${root}${artifact.path}`);
    if (sha256(bytes) !== artifact.sha256 || !bytes.subarray(0, 8).toString().startsWith('%PDF-1.')) throw new Error('Missing or unreviewed PDF bytes');
  }
}
