// Build review inventory and bilingual gallery from the local, reviewed pack.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
const base = new URL('./',import.meta.url);
const descriptions = {
  hero: {
    claims: ['ID-01','ID-02'], source: ['src/content/identity.json','docs/readability-first-design.md'], routes: ['/','/pl/'],
    en: ['Engineering focus','Four focus areas: Ruby/Rails, APIs and integrations, data, and AI-assisted work.','Original positioning graphic; not a system architecture.'],
    pl: ['Obszary pracy','Cztery obszary: Ruby/Rails, API i integracje, dane oraz praca wspierana AI.','Oryginalna grafika profilu; nie przedstawia architektury systemu.'],
  },
  pulselens: {
    claims:['PROJ-01','PE-021','PE-022'], source:['https://github.com/szymoniwacz/pulselens/tree/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7'], routes:['/','/pl/','/projects/pulselens/','/pl/projects/pulselens/'],
    en:['PulseLens dashboard','Real local PulseLens dashboard showing 2,000 synthetic events and 212 synthetic users.','Authentic interface, synthetic data. Generated demo values, not throughput, adoption or benchmark results. English source UI is preserved.'],
    pl:['Panel PulseLens','Rzeczywisty lokalny panel PulseLens: 2000 syntetycznych zdarzeń i 212 syntetycznych użytkowników.','Autentyczny interfejs, dane syntetyczne. Wartości demonstracyjne, nie wyniki przepustowości, popularności ani benchmarku. Zachowano angielski interfejs źródłowy.'],
  },
  storage: {
    claims:['PROJ-01','PE-021'], source:['https://github.com/szymoniwacz/pulselens/blob/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7/README.md'], routes:['/projects/pulselens/','/pl/projects/pulselens/'],
    en:['PulseLens storage roles','Rails connects separately to PostgreSQL for application metadata and ClickHouse for events. Neither store feeds the other.','Original architecture diagram. Local demo; no queue, cross-database atomicity or production-scale guarantee. Detail view only; do not pair with the dashboard in a third home column.'],
    pl:['Role magazynów PulseLens','Rails łączy się osobno z PostgreSQL dla metadanych aplikacji i ClickHouse dla zdarzeń. Magazyny nie tworzą łańcucha.','Oryginalny schemat architektury. Lokalne demo; bez gwarancji kolejek, atomowości między bazami i skali produkcyjnej. Tylko widok szczegółowy; bez trzeciej kolumny na stronie głównej.'],
  },
  feedback: {
    claims:['PROJ-03','PE-024'], source:['https://github.com/szymoniwacz/feedback-inbox/tree/012dbd250893b1d76c74b1fad12cb5d05491b447'], routes:['/','/pl/','/projects/ai-workflow-feedback/','/pl/projects/ai-workflow-feedback/'],
    en:['Feedback Inbox','Real local Feedback Inbox with category filters and a synthetic item about clarifying the default category.','Authentic interface and supplied synthetic seed data. Crop shows one of three items; full view shows all three. No private workflow UI or measured productivity claim. English source UI is preserved.'],
    pl:['Feedback Inbox','Rzeczywisty lokalny Feedback Inbox z filtrami kategorii i syntetycznym wpisem o objaśnieniu kategorii domyślnej.','Autentyczny interfejs i dostarczone dane syntetyczne. Kadr pokazuje jeden z trzech wpisów; pełny widok zawiera wszystkie. Bez prywatnego interfejsu workflow i twierdzeń o zmierzonej produktywności. Zachowano angielski interfejs źródłowy.'],
  },
  webmcp: {
    claims:['OSS-01','PE-005'], source:['https://github.com/GoogleChromeLabs/webmcp-extension/pull/82','docs/project-portfolio.md'], routes:['/','/pl/','/projects/webmcp-tool-history/','/pl/projects/webmcp-tool-history/'],
    en:['WebMCP checkpoint','Before stopping: completed activity and a pending tool call. After stopping: completed history is retained and the pending call is stopped.','Original conceptual before/after diagram of selected merged PR #82 behavior, not a product screenshot or universal side-effect guarantee. Submission does not establish sole authorship or Google employment; external tests were not rerun.'],
    pl:['Zatrzymanie WebMCP','Przed zatrzymaniem: zakończone działania i oczekujące wywołanie narzędzia. Po zatrzymaniu: historia pozostaje zachowana, a oczekujące wywołanie jest zatrzymane.','Oryginalny schemat przed/po wybranego zachowania scalonego PR #82, nie zrzut produktu ani gwarancja braku wszystkich skutków ubocznych. Zgłoszenie nie dowodzi wyłącznego autorstwa ani zatrudnienia w Google; zewnętrznych testów nie uruchomiono ponownie.'],
  },
  spree: {
    claims:['CASE-05','PE-001','PE-002','PE-003'], source:['https://github.com/spree/spree/pull/11182','https://github.com/spree/spree/pull/11155','https://github.com/spree/spree/pull/11000','docs/professional-content.md'], routes:['/','/pl/','/experience/spree-data-and-access/','/pl/experience/spree-data-and-access/'],
    en:['Spree contribution scopes','Three separate changes: integer references to bigint; store credit associated with a store; Storefront card collection limited to the current user.','Original scope diagram grounded in three merged contributions. Separate changes, not a sequential workflow. No copied code, logo, zero-downtime, tenant-isolation or comprehensive access guarantee. Spree tests were not rerun; submission does not establish sole authorship.'],
    pl:['Zakresy zmian Spree','Trzy osobne zmiany: referencje integer na bigint; store credit powiązany ze sklepem; lista kart Storefront ograniczona do bieżącego użytkownika.','Oryginalny schemat zakresu trzech scalonych zmian. Osobne zmiany, nie kolejne kroki procesu. Bez kopiowania kodu i logo, gwarancji migracji bez przestoju, izolacji sklepów czy pełnego bezpieczeństwa dostępu. Testów Spree nie uruchomiono ponownie; zgłoszenie nie dowodzi wyłącznego autorstwa.'],
  },
};
const files = (await readdir(new URL('./assets/',base))).sort();
const assets = [];
for(const file of files) {
  const data = await readFile(new URL('./assets/'+file,base));
  const group=file.split('-')[0], d=descriptions[group];
  if(!d) throw new Error('Unreviewed asset '+file);
  const meta=await sharp(data).metadata();
  const detail=file.includes('-detail.');
  assets.push({ path:'docs/design/r02/assets/'+file, sha256:createHash('sha256').update(data).digest('hex'), bytes:data.length,
    width:meta.width,height:meta.height,group,kind:file.endsWith('.svg')?'original-diagram':'authentic-synthetic-screenshot',
    locale:file.endsWith('.svg')?file.split('-')[1]:'en-source-ui', variant: /mobile|390/.test(file)?'mobile':'desktop',detail,
    claims:d.claims,source:d.source,allowedRoutes:detail?d.routes.filter(r=>r!=='/'&&r!=='/pl/'):d.routes,
    rights:file.endsWith('.svg')?'Original public-safe diagram, MIT repository license; owner delegated in Goal #54.':'Pinned public MIT app; copyright 2026 Szymon Iwacz. Notice in PROJECT-LICENSE.txt. Synthetic local data only.',
    review:{accuracy:true,rights:true,confidentiality:true,metadata:true,alternativeText:true},
    alt:{en:d.en[1],pl:d.pl[1]},caption:{en:d.en[2],pl:d.pl[2]},
  });
}
const inventory={goal:'szymoniwacz/personal-website#54',status:'Prepared assets; production integration and R05 acceptance pending',budgets:{cssGzip:40960,jsGzip:51200,homeInitialIncludingImages:512000,homeImages:307200,firstVisibleImage:153600},assets};
await writeFile(new URL('./asset-inventory.json',base),JSON.stringify(inventory,null,2)+'\n');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const locale of ['en','pl']) {
  const pl=locale==='pl';
  let body=`<header><p>R02 · ${pl?'Przegląd materiałów':'Asset review'}</p><h1>${pl?'Autentyczne interfejsy i czytelne schematy':'Authentic interfaces and readable diagrams'}</h1><p>${pl?'Materiały do późniejszej integracji. To nie jest wdrożony projekt ani akceptacja R05.':'Prepared for later integration. This is not the implemented redesign or R05 acceptance.'}</p><nav aria-label="Language"><a href="index.html" lang="en"${!pl?' aria-current="page"':''}>English</a> <a href="pl.html" lang="pl"${pl?' aria-current="page"':''}>Polski</a></nav></header><main>`;
  for(const group of ['hero','pulselens','feedback','webmcp','spree','storage']) {
    const d=descriptions[group], c=d[locale];
    const main=assets.filter(a=>a.group===group&&!a.detail&&(a.locale===locale||a.locale==='en-source-ui'));
    const desktop=main.find(a=>a.variant==='desktop'),mobile=main.find(a=>a.variant==='mobile');
    const src=a=>'assets/'+a.path.split('/').pop();
    const details=assets.filter(a=>a.group===group&&a.detail);
    body+=`<section><h2>${escape(c[0])}</h2><figure><picture><source media="(max-width: 600px)" srcset="${src(mobile)}" width="${mobile.width}" height="${mobile.height}"><img src="${src(desktop)}" width="${desktop.width}" height="${desktop.height}" alt="${escape(c[1])}" loading="lazy"></picture><figcaption>${escape(c[2])}</figcaption></figure><p>${escape(c[1])}</p>`;
    if(details.length) body+=`<p>${pl?'Pełny widok:':'Full-size view:'} ${details.map(a=>`<a href="${src(a)}">${a.variant==='mobile'?'390px':'960px'}</a>`).join(' · ')}</p>`;
    body+='</section>';
  }
  body+=`</main><footer><a href="../../project-visual-assets.md">${pl?'Źródła, prawa i odtwarzanie':'Sources, rights and reproduction'}</a> · <a href="asset-inventory.json">${pl?'Inwentarz':'Inventory'}</a></footer>`;
  const html=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>R02 · ${pl?'Materiały wizualne':'Visual assets'}</title><link rel="stylesheet" href="gallery.css"></head><body>${body}</body></html>\n`;
  await writeFile(new URL(pl?'pl.html':'index.html',base),html);
}
