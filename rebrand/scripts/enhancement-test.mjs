import {chromium,expect} from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const origin=process.env.REVIEW_ORIGIN||'http://127.0.0.1:3102';
const manifest=JSON.parse(fs.readFileSync('src/content/enhanced-assets.json','utf8'));
const results={masters:[],pages:[],errors:[]};
fs.mkdirSync('qa/enhanced/browser',{recursive:true});
for(const [file,widths] of Object.entries(manifest)){
 const master=await sharp('public/'+file).metadata();
 assert.ok(Math.max(master.width,master.height)>=2048,file);
 const stem=file.replace(/^images\//,'').replace(/\.[^.]+$/,'').replaceAll('/','-');
 for(const width of widths){
  const derivative=await sharp(`public/images/responsive/${stem}-${width}.webp`).metadata();
  assert.equal(derivative.width,width);
  assert.ok(Math.abs(derivative.width*master.height/master.width-derivative.height)<=1);
  if(master.hasAlpha)assert.ok(derivative.hasAlpha,`Alpha retained: ${file}`);
 }
 results.masters.push({file,width:master.width,height:master.height,derivatives:widths.length});
}
assert.ok(results.masters.length>0);
const browser=await chromium.launch();
for(const width of [320,375,390,430,768,1440]){
 const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
 const page=await context.newPage();
 page.on('pageerror',e=>results.errors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)results.errors.push(`${r.status()} ${r.url()}`)});
 for(const route of ['','about/','projects/home-cctv-wifi/']){
  await page.goto(`${origin}/website2/en/${route}`,{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('img').evaluateAll(async images=>{await Promise.all(images.map(async image=>{image.loading='eager';await image.decode()}))});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width} ${route} overflow`);
  const selected=await page.locator('img[srcset*="/responsive/"]').evaluateAll(images=>images.map(i=>({source:i.currentSrc,naturalWidth:i.naturalWidth,width:i.getBoundingClientRect().width})));
  assert.ok(selected.length>0);
  assert.ok(selected.every(i=>i.naturalWidth>0));
  if(route==='about/'){
   await expect(page.locator('.about-hero>.editorial-hero-image')).toHaveCSS('object-fit','contain');
   const logos=page.locator('.company-logos img');
   assert.equal(await logos.count(),8);
   const heights=await logos.evaluateAll(es=>es.map(e=>e.getBoundingClientRect().height));
   assert.ok(Math.max(...heights)-Math.min(...heights)<1);
  }
  await page.screenshot({path:`qa/enhanced/browser/${width}-${route.replaceAll('/','-')||'home'}.png`,fullPage:true,animations:'disabled'});
  results.pages.push({width,route,images:selected.length});
 }
 await context.close();
 console.log(width,'image and layout checks passed');
}
await browser.close();
assert.deepEqual(results.errors,[]);
fs.writeFileSync('qa/enhanced/browser/results.json',JSON.stringify(results,null,2));
console.log(`${results.masters.length} masters and ${results.pages.length} page/viewport combinations passed`);
