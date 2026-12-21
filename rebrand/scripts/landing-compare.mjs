import {chromium} from '@playwright/test';import sharp from 'sharp';import fs from 'node:fs';import assert from 'node:assert/strict';
const browser=await chromium.launch(),dir='qa/fullsite-after';fs.mkdirSync(dir,{recursive:true});const results=[];
for(const width of [1440,768,390]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});await p.goto('http://127.0.0.1:3102/website2/en/',{waitUntil:'networkidle'});
 for(const id of ['solution','services','standards','process','trust','work','faq','contact','final-cta']){
  await p.locator('#'+id).screenshot({path:`${dir}/${width}-${id}.png`,style:'.landing-header,.mobile-bar,.floating-line,.skip-link{visibility:hidden!important}'});
  const before=`qa/fullsite-before/${width}-${id}.png`,after=`${dir}/${width}-${id}.png`;if(!fs.existsSync(before))continue;
  const a=await sharp(before).raw().toBuffer({resolveWithObject:true}),b=await sharp(after).raw().toBuffer({resolveWithObject:true});assert.equal(a.info.width,b.info.width,`${width} ${id} width`);assert.equal(a.info.height,b.info.height,`${width} ${id} height`);
  let changed=0;for(let i=0;i<a.data.length;i+=a.info.channels){let diff=0;for(let c=0;c<3;c++)diff=Math.max(diff,Math.abs(a.data[i+c]-b.data[i+c]));if(diff>12)changed++}
  const fraction=changed/(a.info.width*a.info.height);results.push({width,id,changedPixelFraction:fraction,explanation:['work','services'].includes(id)?'Internal project/service link labels updated; layout retained':'Expected unchanged body section'});
  if(!['work','services'].includes(id))assert.ok(fraction<.01,`${width} ${id} unexpected visual change ${fraction}`);
 }
 await p.close();
}await browser.close();fs.writeFileSync(`${dir}/comparison.json`,JSON.stringify(results,null,2));console.log('Landing body baseline comparisons passed.');
