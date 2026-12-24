import {chromium,expect} from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const origin=process.env.REVIEW_ORIGIN||'http://127.0.0.1:3102';
const projects=JSON.parse(fs.readFileSync('src/locales/projects.json','utf8'));
const browser=await chromium.launch();
fs.mkdirSync('qa/company-content',{recursive:true});
let layouts=0,galleries=0;
try{
 for(const language of ['th','en','zh']){
  const prefix=`${origin}/website2/${language==='th'?'':language+'/'}`;
  for(const width of [320,375,390,430,768,1440]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
   const page=await context.newPage();
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   for(const path of ['', 'about/','resources/warranty/','resources/faq/','quote/','legal/privacy/','legal/terms/','legal/cookies/','careers/','services/cctv-rental/']){
    await page.goto(prefix+path+'?content=company',{waitUntil:'domcontentloaded'});
    await page.evaluate(()=>document.fonts.ready);
    const text=await page.locator('body').innerText();
    assert.doesNotMatch(text,/pending|placeholder|website review preview|Company approval required|Sentinel_|(?:QT|INV|RE)\d{10}/i);
    assert.doesNotMatch(text,/Get a Free Quote|Free site check|2-year camera|1-year service warranty|two-year warranty|รับประกันกล้องและเครื่องบันทึก 2 ปี|保修两年/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${language} ${width} ${path}: overflow`);
    assert.equal(await page.locator('h1').count(),1);
    if(path===''||path==='resources/faq/'){
     const warranty=page.locator('.faq-item').nth(3);await warranty.locator('summary').click();
     assert.match(await warranty.innerText(),/serial number|หมายเลขเครื่อง|序列号/i);
    }
    if(path==='quote/'){
     await page.locator('.email-help summary').click();
     assert.match(await page.locator('.email-help').innerText(),/10 MB/);
     await page.locator('.project-terms summary').click();
     await expect(page.locator('.project-terms p')).toBeVisible();
     assert.equal(await page.locator('a[href^="https://docs.google.com/forms/"]').count(),1);
    }
    if(path==='about/')assert.match(await page.locator('.timeline-year').last().innerText(),language==='th'?/2567/:/2024/);
    if(width===390&&['resources/warranty/','resources/faq/','quote/'].includes(path))await page.screenshot({path:`qa/company-content/${language}-${path.split('/').filter(Boolean).at(-1)}.png`,fullPage:true});
    if(width===1440&&path==='about/')await page.screenshot({path:`qa/company-content/${language}-about.png`,fullPage:true});
    layouts++;
   }
   assert.deepEqual(errors,[]);
   await context.close();
  }
  const context=await browser.newContext({viewport:{width:390,height:900},reducedMotion:'reduce'});
  const page=await context.newPage();
  for(const project of projects){
   await page.goto(prefix+'projects/'+project.id+'/?content=company',{waitUntil:'networkidle'});
   const date=page.locator('main time');assert.equal(await date.count(),1);assert.match(await date.getAttribute('datetime'),/^20\d\d-\d\d-\d\d$/);
   assert.match(await date.innerText(),language==='th'?/เผยแพร่ผลงาน/:language==='zh'?/案例发布日期/:/Project published/);
   const gallery=page.locator('.case-gallery'),img=gallery.locator('img'),caption=gallery.locator('figcaption>span');
   const first=await img.getAttribute('alt');assert.equal(first,await caption.innerText());assert.ok(first.length>10);
   await gallery.locator('button').nth(1).click();
   await expect(gallery.locator('button').nth(1)).toHaveAttribute('aria-pressed','true');await expect(img).not.toHaveAttribute('alt',first);assert.equal(await img.getAttribute('alt'),await caption.innerText());
   await img.evaluate(image=>image.decode());assert.ok(await img.evaluate(image=>image.naturalWidth>0));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(project.id==='school-kasetsart')await gallery.screenshot({path:`qa/company-content/${language}-gallery.png`});
   galleries++;
  }
  await context.close();
 }
 console.log(`${layouts} localized content layouts and ${galleries} two-photo galleries passed.`);
}finally{await browser.close();}
