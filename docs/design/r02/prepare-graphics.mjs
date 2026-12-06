// Original passive SVG assets. No product UI or third-party artwork is recreated.
import { mkdir, writeFile } from 'node:fs/promises';
const out = new URL('./assets/', import.meta.url);
await mkdir(out, { recursive: true });
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const text = (x,y,s,size=26,fill='#F3F4F5') => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}">${esc(s)}</text>`;
const line = (x1,y1,x2,y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8994A3" stroke-width="2"/>`;
const box = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#292F37"/>`;
const copy = {
  en: {
    hero: ['Engineering focus', 'Positioning · not an architecture', 'Ruby / Rails', 'APIs / integrations', 'Data', 'AI-assisted work'],
    storage: ['Two storage roles', 'Architecture · local demo', 'Rails', 'PostgreSQL', 'App metadata', 'ClickHouse', 'Events'],
    webmcp: ['At the checkpoint', 'Concept · selected PR #82 behavior', 'Before stop', 'Completed activity', 'Pending tool call', 'After stop', 'History retained', 'Pending call stopped'],
    spree: ['Three contribution scopes', 'Concept · separate merged changes', 'References', 'integer → bigint', 'Store credit', 'Store association', 'Storefront cards', 'Current user only'],
  },
  pl: {
    hero: ['Obszary pracy', 'Profil · nie architektura', 'Ruby / Rails', 'API / integracje', 'Dane', 'Praca wspierana AI'],
    storage: ['Dwie role danych', 'Architektura · lokalne demo', 'Rails', 'PostgreSQL', 'Metadane', 'ClickHouse', 'Zdarzenia'],
    webmcp: ['Punkt zatrzymania', 'Schemat · wybrane zachowanie PR #82', 'Przed zatrzymaniem', 'Zakończone działania', 'Oczekujące wywołanie', 'Po zatrzymaniu', 'Historia zachowana', 'Wywołanie zatrzymane'],
    spree: ['Trzy zakresy zmian', 'Schemat · osobne scalone zmiany', 'Referencje', 'integer → bigint', 'Store credit', 'Powiązanie ze sklepem', 'Karty Storefront', 'Tylko bieżący użytkownik'],
  },
};
for (const locale of ['en','pl']) for (const mobile of [false,true]) {
  const width = mobile ? 360 : 720;
  for (const kind of ['hero','storage','webmcp','spree']) {
    const c = copy[locale][kind];
    const height = mobile ? (kind === 'hero' ? 488 : kind === 'webmcp' ? 520 : 448) : 400;
    let body = text(24,44,c[0],mobile ? 25 : 30) + text(24,76,c[1],mobile ? 16 : 20,'#C4C9D0');
    if (kind === 'hero') {
      c.slice(2).forEach((label,i) => {
        const x = mobile ? 24 : 24 + i%2*344;
        const y = mobile ? 108+i*88 : 116+Math.floor(i/2)*126;
        body += box(x,y,mobile?312:328,mobile?72:102) + text(x+20,y+(mobile?44:60),label,mobile?23:27);
      });
    } else if (kind === 'storage') {
      const cx = width/2;
      body += box(cx-96,108,192,64)+text(cx-37,150,c[2],28);
      // Both stores are siblings: never turn this into a sequential mobile flow.
      const left = mobile?100:190, right=mobile?260:530, top=mobile?252:236;
      body += line(cx,172,cx,202)+line(left,202,right,202)+line(left,202,left,top)+line(right,202,right,top);
      for (const [x,label,sub] of [[left,c[3],c[4]],[right,c[5],c[6]]]) {
        const w=mobile?144:300;
        body += box(x-w/2,top,w,116)+text(x-w/2+12,top+42,label,mobile?21:28)+text(x-w/2+12,top+78,sub,mobile?18:22,'#C4C9D0');
      }
    } else if (kind === 'webmcp') {
      for (let i=0;i<2;i++) {
        const x=mobile?24:24+i*356, y=mobile?110+i*204:116;
        body += box(x,y,mobile?312:340,172)+text(x+18,y+36,c[2+i*3],22,'#A9C6E8')+text(x+18,y+86,c[3+i*3],mobile?22:24)+text(x+18,y+132,c[4+i*3],mobile?21:23);
      }
      if (!mobile) body += line(364,202,376,202);
    } else {
      for(let i=0;i<3;i++) {
        const y=108+i*(mobile?104:90);
        body += box(24,y,width-48,mobile?88:76)+text(42,y+30,c[2+i*2],mobile?21:22,'#C4C9D0')+text(mobile?42:350,y+(mobile?64:46),c[3+i*2],mobile?24:27);
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc"><title id="title">${esc(c[0])}</title><desc id="desc">${esc(c.slice(1).join('. '))}</desc><rect width="${width}" height="${height}" rx="12" fill="#23262B"/><g font-family="system-ui, sans-serif">${body}</g></svg>\n`;
    await writeFile(new URL(`${kind}-${locale}-${mobile?'mobile':'desktop'}.svg`,out),svg);
  }
}
