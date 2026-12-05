import { readFile } from 'node:fs/promises';
import { renderCv } from '../src/lib/cv.ts';
import type { CvProjection } from '../src/lib/cv.ts';
export async function printDocument(cv: CvProjection): Promise<string> {
  const font = (await readFile(new URL('./cv-assets/NotoSans-Regular.ttf', import.meta.url))).toString('base64');
  const bold = (await readFile(new URL('./cv-assets/NotoSans-Bold.ttf', import.meta.url))).toString('base64');
  // Source paths remain visible in both formats. Only approved direct destinations
  // are clickable in the downloaded PDF, which has no production origin yet.
  const content = renderCv(cv).replace(/href="\/[^"]*"/g, '');
  return `<!doctype html><html lang="${cv.locale}"><head><meta charset="utf-8"><title>${cv.title}</title><style>
@font-face{font-family:CV;src:url(data:font/ttf;base64,${font})} @font-face{font-family:CV;font-weight:700;src:url(data:font/ttf;base64,${bold})} @page{size:A4;margin:15mm 17mm}
body{font-family:CV,sans-serif;font-size:10.5pt;line-height:1.35;color:#17212b;background:white;margin:0}
h1{font-size:23pt;margin:0 0 6pt}h2{font-size:14pt;border-bottom:1px solid #aeb8c2;padding-bottom:3pt;margin:12pt 0 6pt;break-after:avoid}
h3{font-size:11pt;margin:7pt 0 3pt;break-after:avoid}p{margin:3pt 0 4pt;orphans:3;widows:3}a{color:#174c74;text-decoration:underline;overflow-wrap:anywhere}.cv-entry{break-inside:avoid}
</style></head><body>${content}</body></html>`;
}
