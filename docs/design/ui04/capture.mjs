// Capture actual built output at the matching revision; no image synthesis or resizing.
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
const stage = process.argv[2];
if (!['before', 'after'].includes(stage)) throw new Error('Use before or after against the matching built revision.');
const root = new URL(`./${stage}/`, import.meta.url).pathname;
await mkdir(root, {recursive:true});
const browser = await chromium.launch({...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
const records=[];
for(const locale of ['en','pl']) for(const theme of ['light','dark']) for(const profile of ['desktop','touch','desktop-touch']) {
 const context=await browser.newContext({viewport:{width:profile==='touch'?390:1440,height:900},hasTouch:profile!=='desktop',colorScheme:theme,deviceScaleFactor:1,reducedMotion:'reduce'});
 await context.addInitScript(value=>localStorage.setItem('theme',value),theme);
 const page=await context.newPage();
 await page.goto(`${process.env.UI_PREVIEW_URL || 'http://127.0.0.1:4321'}${locale==='pl'?'/pl':''}/`);
 await page.locator('.theme-control:not([hidden])').waitFor();
 for(const state of ['closed','language','theme','more']) {
  await page.keyboard.press('Escape');
  if(state!=='closed') await page.locator(`.${state==='language'?'language-disclosure':state==='theme'?'theme-control':'more-disclosure'} summary`).click();
  const geometry=await page.evaluate(()=>{
   const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};
   const selected=s=>rect(document.querySelector(s));
   const style=s=>{const c=getComputedStyle(document.querySelector(s));return {fontSize:c.fontSize,fontWeight:c.fontWeight,lineHeight:c.lineHeight,color:c.color};};
   const open=document.querySelector('details[open] .header-panel');
   return {settings:selected('.header-settings'),header:selected('.site-header'),main:selected('main'),wordmark:selected('.site-header .wordmark'),navigation:selected('#main-navigation'),nameStyle:style('.site-header .wordmark'),navStyle:style('.nav-list > li > a'),navTargets:[...document.querySelectorAll('.nav-list > li > a,.more-disclosure summary')].map(rect),triggers:[...document.querySelectorAll('.header-settings summary')].map(rect),panel:open?rect(open):null,rows:open?[...open.querySelectorAll('a,button')].map(rect):[],overflow:document.documentElement.scrollWidth>innerWidth,pointerFine:matchMedia('(pointer: fine)').matches,pointerCoarse:matchMedia('(pointer: coarse)').matches};
  });
  const name=`${locale}-${profile}-${theme}-${state}.png`;
  if ((profile==='desktop' && ((locale==='en' && theme==='light' && state==='closed') || (locale==='pl' && theme==='dark' && state==='closed') || (locale==='en' && theme==='dark' && state==='theme') || (locale==='pl' && theme==='light' && state==='language'))) || (profile==='touch' && locale==='pl' && theme==='dark' && state==='more')) await page.screenshot({path:`${root}/${name}`,clip:{x:0,y:0,width:profile==='touch'?390:1440,height:Math.ceil(Math.max(geometry.header.height,geometry.panel?geometry.panel.y+geometry.panel.height:0)+40)}});
  records.push({name,locale,theme,profile,...geometry});
 }
 await context.close();
}
await writeFile(`${root}/measurements.json`,JSON.stringify({browser:browser.version(),stage,records},null,2)+'\n');
// Enlarge the actual computed root size by 2, rather than assigning 200% of the browser default.
const textRecords=[];
for(const locale of ['en','pl']) for(const theme of ['light','dark']) for(const width of [1440,768,320]) {
 const context=await browser.newContext({viewport:{width,height:1000},colorScheme:theme,deviceScaleFactor:1,reducedMotion:'reduce'});
 await context.addInitScript(value=>localStorage.setItem('theme',value),theme);
 const page=await context.newPage();
 await page.goto(`${process.env.UI_PREVIEW_URL || 'http://127.0.0.1:4321'}${locale==='pl'?'/pl':''}/`);
 await page.locator('.theme-control:not([hidden])').waitFor();
 const sizes=await page.evaluate(()=>{
  const root=document.documentElement;
  const initialRoot=parseFloat(getComputedStyle(root).fontSize);
  const initialNavigation=parseFloat(getComputedStyle(document.querySelector('.nav-list > li > a')).fontSize);
  root.style.fontSize=`${initialRoot*2}px`;
  return {initialRoot,enlargedRoot:parseFloat(getComputedStyle(root).fontSize),initialNavigation,enlargedNavigation:parseFloat(getComputedStyle(document.querySelector('.nav-list > li > a')).fontSize)};
 });
 for(const state of ['closed','language','theme','more']) {
  await page.keyboard.press('Escape');
  if(state!=='closed') await page.locator(`.${state==='language'?'language-disclosure':state==='theme'?'theme-control':'more-disclosure'} summary`).click();
  const geometry=await page.evaluate(()=>{
   const header=document.querySelector('.site-header').getBoundingClientRect();
   const panel=document.querySelector('details[open] .header-panel')?.getBoundingClientRect();
   return {headerHeight:header.height,panelBottom:panel?.bottom??0,panelX:panel?.x??null,panelWidth:panel?.width??null,panelOutsideViewport:!!panel && (panel.x < 0 || panel.right > innerWidth),overflow:document.documentElement.scrollWidth>innerWidth,clipped:[...document.querySelectorAll('.site-header a,.site-header summary,.site-header button')].filter(e=>e.getBoundingClientRect().width && (e.scrollWidth>e.clientWidth+1 || e.scrollHeight>e.clientHeight+1)).map(e=>e.textContent.trim())};
  });
  const name=`${locale}-${width}-${theme}-text-200-${state}.png`;
  if((locale==='pl' && width===320 && theme==='dark' && state==='theme') || (locale==='en' && width===1440 && theme==='light' && state==='closed') || (locale==='pl' && width===768 && theme==='dark' && state==='more')) await page.screenshot({path:`${root}/${name}`,clip:{x:0,y:0,width,height:Math.ceil(Math.max(geometry.headerHeight,geometry.panelBottom)+40)}});
  textRecords.push({name,locale,theme,width,...sizes,...geometry});
 }
 await context.close();
}
await writeFile(`${root}/text-enlargement.json`,JSON.stringify({browser:browser.version(),stage,records:textRecords},null,2)+'\n');
await browser.close();
