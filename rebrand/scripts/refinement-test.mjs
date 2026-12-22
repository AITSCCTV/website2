import {chromium,expect} from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const origin=process.env.REVIEW_ORIGIN||'http://127.0.0.1:3102';
const browser=await chromium.launch(),results=[],errors=[];
fs.mkdirSync('qa/refinements',{recursive:true});
for(const language of ['en','th','zh'])for(const width of [320,375,390,430,768,1440]){
 const context=await browser.newContext({viewport:{width,height:900},isMobile:width<901,hasTouch:width<901,reducedMotion:'reduce'});
 const p=await context.newPage(),base=`${origin}/website2/${language==='th'?'':language+'/'}`;
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 for(const path of ['about','contact','blog','solutions/offices-retail']){
  await p.goto(base+path+'/',{waitUntil:'domcontentloaded'});await p.evaluate(()=>document.fonts.ready);
  await p.locator('main img').evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()}))});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${language} ${width} ${path}`);
  if(path==='about'){
   const photo=p.locator('.about-hero>.editorial-hero-image');
   assert.equal(await photo.evaluate(e=>getComputedStyle(e).objectFit),'contain');
   const rect=await photo.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=width);
   assert.equal(await p.locator('.company-trust.dark-section img').count(),10);
   const sizes=await p.locator('.company-logos img').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().height));
   assert.ok(Math.max(...sizes)-Math.min(...sizes)<1,'Consistent client-logo height');
  }
  if(path==='contact'){
   const options=p.locator('.service-choices label');assert.equal(await options.count(),8);
   for(const option of await options.all()){
    const input=await option.locator('input').boundingBox(),label=await option.locator('span').boundingBox();
    assert.ok(input.x+input.width<label.x,'Checkbox precedes text');
    assert.ok(Math.abs(input.y+input.height/2-label.y-label.height/2)<2,'Vertical alignment');
   }
   await options.first().click();await expect(options.first().locator('input')).toBeChecked();
   const map=p.locator('.company-map');assert.match(await map.getAttribute('src'),/570.*output=embed/);
   const sequence=await p.locator('.corporate-address').evaluate(e=>Array.from(e.children).map(x=>x.tagName));
   assert.deepEqual(sequence.slice(-3),['P','IFRAME','A']);
   const iframe=await map.boundingBox();assert.ok(iframe.width<=width&&iframe.height>=280);
  }
  if(path==='blog'){
   assert.equal(await p.locator('.article-list>a').count(),2);
   const previews=p.locator('.blog-preview img');assert.equal(await previews.count(),2);
   for(const preview of await previews.all()){assert.ok((await preview.getAttribute('alt')).length>8);assert.equal(await preview.evaluate(e=>getComputedStyle(e).objectFit),'contain');const box=await preview.boundingBox();assert.ok(box.width>=200&&box.height>=130,'Recognizable blog preview');}
   assert.equal(await p.locator('.blog-visual-label').count(),2);
   assert.deepEqual(await p.locator('time').evaluateAll(es=>es.map(e=>e.dateTime)),['2026-12-21','2026-12-10']);
   for(const lang of ['th','en','zh'])assert.equal(await p.locator(`.language-switch a[hreflang="${lang==='zh'?'zh-Hans':lang}"]`).getAttribute('href'),`/website2/${lang==='th'?'':lang+'/'}blog/`);
  }
  if(path==='solutions/offices-retail'){
   assert.match(await p.locator('.editorial-hero-image').getAttribute('src'),/office.webp$/);
   assert.ok(await p.locator('.editorial-hero-image').evaluate(e=>e.naturalWidth>=2048));
   assert.equal(await p.locator('.image-note').count(),1);
  }
  if(language==='en'){
   await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`qa/refinements/${width}-${path.replaceAll('/','_')}.png`,fullPage:true});
  }
  results.push({language,width,path,passed:true});
 }
 if(width===1440){
  for(const id of ['services','solutions','about','resources']){
   const group=p.locator(`.nav-group:has([data-menu=${id}])`),panel=p.locator('#sub-'+id);
   await p.locator('h1').hover();await group.locator('.nav-top>button').hover();await expect(panel).toBeVisible();
   const label=await group.locator('.nav-top>a>span').boundingBox(),arrow=await group.locator('.nav-chevron').boundingBox();
   assert.ok(arrow.x-label.x-label.width>=0&&arrow.x-label.x-label.width<=10,'Arrow immediately beside label');
   assert.ok(Math.abs(arrow.y+arrow.height/2-label.y-label.height/2)<=2,'Arrow centered with label');
   const firstRow=await panel.locator('a').first().boundingBox();assert.ok(firstRow.height>=44&&firstRow.height<=48,'Compact, accessible menu row');
   await group.locator('.nav-top>a').hover();await expect(panel).toBeVisible();
   const r=await panel.boundingBox(),progress=await p.locator('.reading-progress').boundingBox();
   assert.ok(r.y>=progress.y+progress.height+8,'Dropdown must clear the progress bar');
   await panel.locator('a').first().hover();await expect(panel).toBeVisible();
   const textStyle=await panel.locator('a span').first().evaluate(e=>getComputedStyle(e).backgroundImage);
   assert.match(textStyle,/200, 16, 46/);
   await p.keyboard.press('Escape');await expect(panel).toBeHidden();
   await p.locator('h1').hover();
  }
 }else{
  await p.locator('.menu-button').click();await p.locator('[data-menu=resources]').click();
  await expect(p.locator('#sub-resources a').first()).toHaveAttribute('href',`/website2/${language==='th'?'':language+'/'}blog/`);
  await p.keyboard.press('Escape');await p.keyboard.press('Escape');
 }
 console.log(language,width,'refinement checks passed');await context.close();
}
assert.deepEqual(errors,[]);await browser.close();
fs.writeFileSync('qa/refinements/results.json',JSON.stringify({results,errors},null,2));
console.log(`${results.length} page/viewport checks passed, plus hover, touch and language navigation.`);
