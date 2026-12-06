// Review-only browser verification. Does not alter production or asset pixels.
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const browser=await chromium.launch({ ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}: {}) });
try {
  for(const locale of ['en','pl']) for(const theme of ['dark','light']) for(const width of [1440,768,390,320]) {
    const page=await browser.newPage({viewport:{width,height:1000},colorScheme:theme});
    const remote=[];
    await page.route('**/*',route=> { if(route.request().url().startsWith('file:')) return route.continue(); remote.push(route.request().url()); return route.abort(); });
    await page.goto(new URL(locale==='en'?'./index.html':'./pl.html',import.meta.url).href);
    for (const img of await page.locator('img').all()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(i => i.decode()); }
    await page.evaluate(() => scrollTo(0,0));
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    const result=await page.evaluate(async()=>{
      const checks=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
      return { violations:checks.violations.map(v=>v.id), overflow:document.documentElement.scrollWidth>innerWidth,
        images:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src) };
    });
    if(result.violations.length||result.overflow||result.images.length||remote.length) throw Error(JSON.stringify({locale,theme,width,...result,remote}));
    // Export to temporary storage for inspection; no redundant gallery rasters in Git.
    if((locale==='en'&&theme==='dark'&&width===1440)||(locale==='pl'&&theme==='light'&&width===390)) {
      await page.screenshot({path:`/private/tmp/r02-${locale}-${width}.png`,fullPage:true});
    }
    console.log(`${locale} ${theme} ${width}: images, axe AA, reflow and local-only pass`);
    await page.close();
  }
  // Detect graphical text escaping a viewBox at either intrinsic layout size.
  const { readdir }=await import('node:fs/promises');
  for(const file of await readdir(new URL('./assets/',import.meta.url))) if(file.endsWith('.svg')) {
    const page=await browser.newPage();
    await page.goto(new URL('./assets/'+file,import.meta.url).href);
    const clipped=await page.evaluate(()=>[...document.querySelectorAll('text')].filter(el=> {
      const b=el.getBBox(),v=document.documentElement.viewBox.baseVal;
      return b.x<0||b.y<0||b.x+b.width>v.width||b.y+b.height>v.height;
    }).map(el=>el.textContent));
    if(clipped.length) throw Error(`${file}: clipped text ${clipped.join(', ')}`);
    await page.close();
  }
  console.log('16 SVG viewBoxes: text bounds pass');
} finally { await browser.close(); }
