// Deterministic production selection from reviewed R02 bytes; no app recapture.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../', import.meta.url));
await mkdir(root+'public/visuals',{recursive:true});
const inventory=JSON.parse(await readFile(root+'docs/design/r02/asset-inventory.json'));
const assets=[];
for(const a of inventory.assets.filter(a=>a.group==='webmcp')){
 const name=a.path.split('/').pop(); await copyFile(root+a.path,root+'public/visuals/'+name);
 assets.push({...a,path:'/visuals/'+name,sourceAsset:a.path,allowedRoutes:a.locale==='pl'?['/pl/']:['/']});
}
for(const [variant,source,crop] of [
 ['desktop','pulselens-960-detail.webp',{left:20,top:754,width:660,height:365}],
 ['mobile','pulselens-390-detail.webp',{left:12,top:1239,width:366,height:365}]
]){
 const bytes=await sharp(root+'docs/design/r02/assets/'+source).extract(crop).webp({lossless:true}).toBuffer();
 const name='pulselens-chart-'+variant+'.webp';await writeFile(root+'public/visuals/'+name,bytes);
 const original=inventory.assets.find(a=>a.path.endsWith(source));
 assets.push({...original,path:'/visuals/'+name,sourceAsset:original.path,crop,rights:original.rights+' Pixel-exact chart crop authorized in Goal #55.',sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length,width:crop.width,height:crop.height,variant,detail:false,allowedRoutes:['/','/pl/'],alt:{en:'Daily activity chart from the real local PulseLens demo. Blue bars show events; green bars show active users. Synthetic data only.',pl:'Wykres dziennej aktywności z prawdziwego lokalnego demo PulseLens. Niebieskie słupki: zdarzenia; zielone: aktywni użytkownicy. Wyłącznie dane syntetyczne.'},caption:{en:'Authentic local demo · synthetic data, not achievement metrics. The mobile crop retains the source’s partial chart; the full-size view includes all seven days and exact values.',pl:'Prawdziwe lokalne demo · dane syntetyczne, nie miary osiągnięć. Kadr mobilny zachowuje częściowy wykres źródła; pełny widok zawiera siedem dni i dokładne wartości.'}});
}
const full=inventory.assets.find(a=>a.path.endsWith('pulselens-960-detail.webp'));
await copyFile(root+full.path,root+'public/visuals/pulselens-full.webp');
assets.push({...full,path:'/visuals/pulselens-full.webp',sourceAsset:full.path,allowedRoutes:['/','/pl/']});
await copyFile(root+'docs/design/r02/PROJECT-LICENSE.txt',root+'public/visuals/PROJECT-LICENSE.txt');
const license=await readFile(root+'public/visuals/PROJECT-LICENSE.txt');
assets.push({path:'/visuals/PROJECT-LICENSE.txt',sha256:createHash('sha256').update(license).digest('hex'),bytes:license.length,allowedRoutes:['/','/pl/'],kind:'license'});


// R04 reuses only reviewed R02 bytes on supporting routes. The historical
// filename also owns the shared inventory; it is not a broad asset exemption.
const projectRoutes = ['/projects/', '/pl/projects/'];
for (const asset of assets) {
 if (asset.group === 'pulselens') asset.allowedRoutes.push(...projectRoutes, '/projects/pulselens/', '/pl/projects/pulselens/');
 if (asset.group === 'webmcp') asset.allowedRoutes.push(...projectRoutes.filter(p => p.startsWith('/pl/') === (asset.locale === 'pl')), ...(asset.locale === 'pl' ? ['/pl/projects/webmcp-tool-history/'] : ['/projects/webmcp-tool-history/']));
 if (asset.kind === 'license') asset.allowedRoutes.push(...projectRoutes, '/projects/pulselens/', '/pl/projects/pulselens/', '/projects/ai-workflow-feedback/', '/pl/projects/ai-workflow-feedback/');
}
for (const a of inventory.assets.filter(a => ['feedback', 'storage', 'spree'].includes(a.group) && !a.path.endsWith('feedback-390-detail.webp'))) {
 const name = a.path.split('/').pop();
 await copyFile(root+a.path, root+'public/visuals/'+name);
 const routes = a.allowedRoutes.filter(p => p !== '/' && p !== '/pl/');
 const localized = a.locale === 'en' || a.locale === 'pl';
 const allowedRoutes = routes.filter(p => !localized || p.startsWith('/pl/') === (a.locale === 'pl'));
 if (a.group === 'spree') allowedRoutes.push(a.locale === 'pl' ? '/pl/experience/' : '/experience/');
 if (a.group === 'feedback') allowedRoutes.push(...projectRoutes);
 const caption = a.group === 'storage' ? {en: 'Original architecture diagram. Local demo; no queue, cross-database atomicity or production-scale guarantee.', pl: 'Oryginalny schemat architektury. Lokalne demo; bez gwarancji kolejek, atomowości między bazami i skali produkcyjnej.'} : a.caption;
 assets.push({...a, caption, path:'/visuals/'+name, sourceAsset:a.path, allowedRoutes});
}
await writeFile(root+'src/content/home-visuals.json', JSON.stringify({assets},null,2)+'\n');
