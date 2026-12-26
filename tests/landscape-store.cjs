const followRoad=require('./follow-road.cjs');
'use strict';
const {chromium}=require('playwright'),sharp=require('sharp'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  for(const [file,k] of [['06-gloamwood','wood'],['07-windward','coast'],['08-saffron','dunes']]){
   const p=await browser.newPage({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.stack));
   await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('Crownvale.html')).href);
   await p.evaluate(()=>document.fonts.ready);
   for(const a of ['travel','outdoors','wildBrief:'+k,'wild:'+k])await p.locator('[data-do="'+a+'"]:visible').last().tap();
   await followRoad(p,"wild:"+k);await p.waitForFunction(()=>document.getElementById('taskLine')?.textContent.length>0&&state.journey.clock>.5);
   const info=await sharp(await p.screenshot({animations:'disabled'})).removeAlpha().png().toFile('store/'+file+'.png');
   assert.deepEqual([info.width,info.height,info.channels],[1080,1920,3]);
   assert.deepEqual(errors,[]);
   await p.close();console.log('PASS '+file);
  }
 }finally{await browser.close()}
})();
