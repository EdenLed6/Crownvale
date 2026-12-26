'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage({isMobile:true,viewport:{width:320,height:568}});
  await p.goto(require('url').pathToFileURL(require('path').resolve('Crownvale-2.3-Review.html')).href);
  for(const width of [320,390,844,1360]){
   await p.setViewportSize({width,height:844});
   const [images,valid, fits]=await p.evaluate(()=>[document.images.length,[...document.images].every(i=>i.naturalWidth>=300),document.documentElement.scrollWidth<=innerWidth]);
   assert.deepEqual([images,valid,fits],[14,true,true]);
  }
  console.log('PASS gallery 14 embedded captures at 4 sizes');
 }finally{await b.close()}
})();
