// Capture the actual static preview for the selected revision, without resizing or synthesizing images.
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
const stage = process.argv[2];
if (!['before', 'after'].includes(stage)) throw new Error('Use before or after against the matching built revision.');
const root = `docs/design/ui03/${stage}`;
const examples = new Set(['en-desktop-dark-theme.png', 'en-desktop-light-language.png', 'pl-desktop-light-language.png', 'pl-touch-dark-theme.png']);
await mkdir(root, {recursive:true});
const browser = await chromium.launch({...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
const records=[];
for(const locale of ['en','pl']) for(const theme of ['light','dark']) for(const profile of ['desktop','touch']) {
 const context=await browser.newContext({viewport:{width:profile==='desktop'?1440:390,height:900},hasTouch:profile==='touch',colorScheme:theme,deviceScaleFactor:1,reducedMotion:'reduce'});
 await context.addInitScript(value=>localStorage.setItem('theme',value),theme);
 const page=await context.newPage();
 await page.goto(`${process.env.UI_PREVIEW_URL || 'http://127.0.0.1:4321'}${locale==='pl'?'/pl':''}/`);
 await page.locator('.theme-control:not([hidden])').waitFor();
 for(const state of ['language','theme']) {
  await page.keyboard.press('Escape');
  await page.locator(`.${state==='language'?'language-disclosure':'theme-control'} summary`).click();
  const geometry=await page.evaluate(()=>{
   const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};
   return {settings:rect('.header-settings'),header:rect('.site-header'),main:rect('main'),triggers:[...document.querySelectorAll('.header-settings summary')].map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};}),panel:rect('.header-settings details[open] .header-panel'),rows:[...document.querySelectorAll('.header-settings details[open] .header-panel a, .header-settings details[open] .header-panel button')].map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};}),overflow:document.documentElement.scrollWidth>innerWidth,pointerFine:matchMedia('(pointer: fine)').matches,pointerCoarse:matchMedia('(pointer: coarse)').matches};
  });
  const name=`${locale}-${profile}-${theme}-${state}.png`;
  if (examples.has(name)) await page.screenshot({path:`${root}/${name}`,clip:{x:0,y:0,width:profile==='desktop'?1440:390,height:Math.ceil(Math.max(geometry.header.height,geometry.panel.y+geometry.panel.height)+40)}});
  records.push({name,locale,theme,profile,...geometry});
 }
 await context.close();
}
await writeFile(`${root}/measurements.json`,JSON.stringify({browser:browser.version(),stage,records},null,2)+'\n');
await browser.close();
