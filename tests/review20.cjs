const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage({viewport:{width:360,height:760}});
  await p.goto(require('node:url').pathToFileURL(require('path').resolve('Crownvale-2.0-Review.html')).href);
  await p.selectOption('#filter','Gate');assert.equal(await p.locator('article:visible').count(),4);
  await p.selectOption('#filter','Review');assert.equal(await p.locator('article:visible').count(),21);
  await p.selectOption('#filter','');await p.fill('#needle','Orrek');assert.equal(await p.locator('article:visible').count(),1);
  await p.fill('#needle','');assert.equal(await p.locator('article:visible').count(),63);
  assert(await p.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)&&document.documentElement.scrollWidth<=360));
  console.log('PASS 63 items, 21 reviews, 4 gates, screenshots, search and mobile bounds');
 }finally{await b.close()}
})();
