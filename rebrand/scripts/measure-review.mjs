import {chromium} from '@playwright/test';
import fs from 'node:fs';
const browser=await chromium.launch();const output=[];
for(const width of [1440,390]){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});const page=await context.newPage();
 await page.addInitScript(()=>{window.reviewMetrics={lcp:0,cls:0};new PerformanceObserver(list=>{for(const entry of list.getEntries())window.reviewMetrics.lcp=entry.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.reviewMetrics.cls+=entry.value}).observe({type:'layout-shift',buffered:true})});
 await page.goto('http://127.0.0.1:3102/website2/en/',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const metrics=await page.evaluate(()=>({...window.reviewMetrics,resources:performance.getEntriesByType('resource').map(r=>({url:r.name,bytes:r.transferSize})),navigation:performance.getEntriesByType('navigation')[0].toJSON()}));
 output.push({width,lcpMs:Math.round(metrics.lcp),cls:metrics.cls,initialTransferredBytes:metrics.resources.reduce((n,r)=>n+r.bytes,0),initialRequests:metrics.resources.length,domContentLoadedMs:Math.round(metrics.navigation.domContentLoadedEventEnd),method:'Headless Chromium, local static server, unthrottled fresh context; lab observation, not a field CWV or Lighthouse score'});await context.close();
}await browser.close();fs.writeFileSync('qa/performance.json',JSON.stringify(output,null,2));console.log(JSON.stringify(output,null,2));
