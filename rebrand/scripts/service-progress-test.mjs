import {chromium} from '@playwright/test';import assert from 'node:assert/strict';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto((process.env.REVIEW_ORIGIN||'http://127.0.0.1:3102')+'/website2/en/',{waitUntil:'networkidle'});await p.waitForFunction(()=>!document.documentElement.dataset.entrance);await p.addStyleTag({content:'html{scroll-behavior:auto!important}'});await p.clock.install();
const sequences=[[0,1,2,3,4,5],[0,2,3,4,5,6],[0,2,3,4,5,6],[0,1,2,3,4,5,6],[0,2,3,4,5,6]];
for(let category=0;category<5;category++){
 await p.locator('#segments button').nth(category).click();await p.clock.runFor(100);
 const order=sequences[category];assert.equal(Number(await p.locator('.service-visual').getAttribute('data-service')),order[0]);
 if(order.length>1){
  await p.clock.runFor(2000);const fill=await p.locator('.service-showcase').evaluate(e=>Number(e.style.getPropertyValue('--service-progress')));assert.ok(fill>.3&&fill<.6);
  await p.clock.runFor(3000);assert.equal(Number(await p.locator('.service-visual').getAttribute('data-service')),order[1]);
  await p.locator('.service-row summary').last().click();await p.clock.runFor(100);assert.equal(Number(await p.locator('.service-visual').getAttribute('data-service')),order.at(-1));
  await p.clock.runFor(4900);assert.equal(Number(await p.locator('.service-visual').getAttribute('data-service')),order[0]);
 }else{await p.clock.runFor(10000);assert.equal(await p.locator('.service-visual').getAttribute('data-service'),'6');assert.equal(await p.locator('.service-visual').getAttribute('data-mode'),'single')}
 console.log('Category',category,'progress, order and wrap passed');
}
await p.locator('#segments button').nth(1).click();await p.clock.runFor(1000);
await p.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
// IntersectionObserver is delivered by browser layout, independently of the mocked clock.
await p.evaluate(()=>new Promise(resolve=>{const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting){observer.disconnect();resolve(true)}});observer.observe(document.querySelector('#services'))}));
await p.clock.runFor(100);
const stopped=await p.locator('.service-showcase').evaluate(e=>e.style.getPropertyValue('--service-progress'));
await p.clock.runFor(10000);assert.equal(await p.locator('.service-showcase').evaluate(e=>e.style.getPropertyValue('--service-progress')),stopped);
await p.locator('#segments button').nth(1).click();await p.emulateMedia({reducedMotion:'reduce'});await p.clock.runFor(100);
assert.equal(await p.locator('.service-visual').getAttribute('data-service'),'0');await p.clock.runFor(10000);assert.equal(await p.locator('.service-visual').getAttribute('data-service'),'0');
await p.locator('.service-row summary').nth(2).click();await p.clock.runFor(100);assert.equal(await p.locator('.service-visual').getAttribute('data-service'),'3');
console.log('Offscreen pause and reduced-motion manual selection passed');
await b.close();
