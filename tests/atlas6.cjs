'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/atlas6-'+name+'.png'})};
 const report=await browser.newPage({userAgent:'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/132 Mobile Safari/537.36',isMobile:true,hasTouch:true,viewport:{width:393,height:803}});
 await report.goto(page.url());
 report.on('pageerror',e=>errors.push(e.stack));
 const timing=await report.evaluate(()=>{
  const samples=[];state.sound=false;state.chapter=10;
  for(let r=0;r<3;r++)for(const mode of ['royal','wild','lands']){
   const t=performance.now();worldAtlas(mode);
   const paper=atlas23.view.ground.material.map.image;
   if(paper.width>1440||paper.height>1440)throw Error('outsize atlas');
   samples.push([mode,Math.round(performance.now()-t),paper]);
  }
  if(pageCache6.size!==3||samples[0][2]!==samples[6][2])throw Error('missing page reuse');
  state.town[0].paint=1;drawAtlas(0);worldAtlas('royal');
  if(pageCache6.size!==3||samples[0][2]===atlas23.view.ground.material.map.image)throw Error('stale city paint');
  return samples.map(([mode,n])=>[mode,n]);
 });
 for(const key of ['expeditions','travel','outdoors','travel','expeditions']){
  await report.locator('.atlasTabs [data-do="'+key+'"]').tap();
  assert.equal(await report.locator('.atlasTabs .chosen').getAttribute('data-do'),key);
 }
 console.log('PASS bounded Android map reuse, city invalidation and touch sequence',JSON.stringify(timing));
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
