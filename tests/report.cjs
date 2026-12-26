const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const page=await b.newPage({viewport:{width:390,height:844}});
await page.goto(require('url').pathToFileURL(require('path').resolve('Crownvale-Review.html')).href);
assert.equal(await page.locator('article').count(),63);
assert.equal(await page.locator('table').filter({hasText:'After claim'}).locator('tr').count(),11);
await page.selectOption('#state','Gate');assert.equal(await page.locator('article:visible').count(),3);
await page.click('#clear');await page.fill('#query','sawmill');assert(await page.locator('article:visible').count()>0);
await page.click('#clear');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=390 && [...document.images].every(i=>i.naturalWidth>0)));
await page.setViewportSize({width:1200,height:860});await page.screenshot({path:'qa/review.png'});
console.log('PASS report 63 findings, 10 milestone rows, 3 gates, search and clear, 390px layout, all images loaded');
}finally{await b.close()}})()
