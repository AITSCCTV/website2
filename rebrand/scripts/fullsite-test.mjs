import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const origin=process.env.REVIEW_ORIGIN||'http://127.0.0.1:3102',dir='qa/fullsite';fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch(),results=[],errors=[];const resultFile=process.env.REVIEW_PATHS?'results-targeted.json':'results.json';
const allPaths=['services','services/cctv','services/access-control','services/solar','solutions','solutions/education','projects','projects/home-cctv-wifi','about','standards','resources','resources/articles','resources/articles/wifi-coverage','resources/videos','resources/faq','resources/warranty','contact','quote','careers','legal/privacy','legal/terms','legal/cookies'];
const paths=process.env.REVIEW_PATHS?process.env.REVIEW_PATHS.split(','):allPaths;
for(const language of ['en','th','zh'])for(const width of language==='en'?[320,375,390,430,768,1440]:[390,768]){
 const context=await browser.newContext({viewport:{width,height:900},isMobile:width<=768,hasTouch:width<=768,reducedMotion:'reduce'}),page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 for(const path of paths){
  const url=`${origin}/website2/${language==='th'?'':language+'/'}${path}/`;await page.goto(url,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('lang'),language==='zh'?'zh-Hans':language);assert.equal(await page.locator('h1').count(),1,path);assert.ok(await page.locator('script[type="application/ld+json"]').evaluateAll(es=>es.every(e=>JSON.parse(e.textContent)['@graph'].length>=2)));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${language} ${width} ${path} overflow`);
  await page.locator('main img').evaluateAll(els=>els.forEach(e=>e.loading='eager'));
  const assets=await page.locator('main img').evaluateAll(async els=>{await Promise.all(els.map(e=>e.decode().catch(()=>{})));return els.filter(e=>!e.naturalWidth).map(e=>e.src)});assert.deepEqual(assets,[],path);
  const main=await page.locator('main').innerText();if(language!=='th')assert.equal(/[\u0e00-\u0e7f]/.test(main),false,`${language} ${path} Thai fallback`);
  if(width<=768){await page.locator('.menu-button').click();assert.equal(await page.locator('main').evaluate(e=>e.inert),true);await page.locator('[data-menu=services]').click();assert.equal(await page.locator('#sub-services a').count(),8);await page.keyboard.press('Escape');assert.equal(await page.locator('[data-menu=services]').getAttribute('aria-expanded'),'false');await page.keyboard.press('Escape');assert.equal(await page.locator('main').evaluate(e=>e.inert),false)}
  for(const lang of ['th','en','zh'])assert.equal(await page.locator(`.language-switch a[lang="${lang==='zh'?'zh-Hans':lang}"]`).getAttribute('href'),`/website2/${lang==='th'?'':lang+'/'}${path}/`);
  if(path==='projects'){await page.locator('.portfolio-filters select').first().selectOption('0');assert.equal(await page.locator('.portfolio-grid article').count(),3);await page.locator('.portfolio-filters select').last().selectOption('cctv');assert.equal(await page.locator('.portfolio-grid article').count(),2);await page.locator('.portfolio-filters select').last().selectOption('solar');assert.equal(await page.locator('.portfolio-grid article').count(),0);await page.locator('.portfolio-filters select').first().selectOption('all');await page.locator('.portfolio-filters select').last().selectOption('all')}
  if(path==='projects/home-cctv-wifi'){const gallery=await page.locator('.case-gallery').boundingBox();assert.ok(gallery.width>width*.7,'Gallery must use the full content width');await page.locator('.case-gallery button').last().click();assert.match(await page.locator('.case-gallery>img').getAttribute('src'),/-2.webp$/)}
  if(path==='quote'){await page.locator('[name=name]').fill('Review ทดสอบ 测试');await page.locator('[name=contact]').fill('@review-only');await page.locator('[name=property]').selectOption({index:1});await page.locator('[name=services]').first().check();await page.locator('[name=services]').nth(3).check();await page.locator('button[type=submit]').click();await page.locator('.draft-result').waitFor();const body=new URL(await page.locator('.draft-result a[href^=mailto]').getAttribute('href')).searchParams.get('body');assert.match(body,/Review ทดสอบ 测试/);assert.ok(body.includes(await page.locator('[name=services]').first().getAttribute('value')));await page.locator('[name=notes]').fill('Changed');assert.equal(await page.locator('.draft-result').count(),0)}
  if(path==='resources/videos'){await page.locator('.video-options button').nth(2).click();assert.equal(await page.locator('.video-options button').nth(2).getAttribute('aria-pressed'),'true');await page.locator('.video-frame button').click();assert.match(await page.locator('.video-frame iframe').getAttribute('src'),/R61OJIJ15hQ/);await page.locator('.video-stop').click();assert.equal(await page.locator('.video-frame iframe').count(),0)}
  if(path==='resources/faq'){await page.locator('summary').first().click();assert.equal(await page.locator('details').first().evaluate(e=>e.open),true)}
  let violations=[];if(width===390){const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();violations=axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}));}
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`${dir}/${language}-${width}-${path.replaceAll('/','_')}.png`,fullPage:true});
  results.push({language,width,path,violations});fs.writeFileSync(`${dir}/${resultFile}`,JSON.stringify({results,errors},null,2));assert.deepEqual(violations,[],`${language} ${path} accessibility`);
 }
 console.log(language,width,paths.length,'page types passed');await context.close();
}
assert.deepEqual(errors,[]);await browser.close();console.log('Responsive full-site checks passed. No enquiries sent.');
