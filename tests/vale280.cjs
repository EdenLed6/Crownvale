'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
  p.setDefaultTimeout(5500);p.on('pageerror',e=>errors.push(e.stack));
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').first().tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await tap('travel');await tap('brief:0');assert.equal(await p.locator('.worldSheet .valeDoor280').count(),0);await tap('tales');
  assert(await p.locator('[data-do="vale:open"]').isVisible(),'Missing playable Briarwood stories on the map');
  const snap=async name=>{if(process.env.VALE_SHOTS)await p.screenshot({path:process.env.VALE_SHOTS+'/'+name+'.png'})};
  await snap('briarwood');await tap('vale:open');await snap('list');await tap('vale:brief:0');await tap('vale:start:0');
  assert(await ev('!!state.journey?.road&&checkSave(state)'));
  await tap('walkRoad');await ev('tickRoad(6)');await snap('lost');
  assert(await ev("!state.journey.road&&checkSave(state)"));
  await p.keyboard.down('w');await p.waitForFunction(()=>state.journey.z<8.9);await p.keyboard.up('w');
  const approach=async(x,z)=>{
   const [px,py]=await ev('screenAt('+x+',0,'+z+')');
   assert(px>0&&py>0&&px<360&&py<740);
   await p.touchscreen.tap(px,py);
   await p.waitForFunction(()=>!document.querySelector('[data-do="vale:use"]').disabled);
  };
  await approach(-3,6);await tap('vale:use');assert.equal(await ev('state.journey.vale280.phase'),1);
  await p.reload();assert.equal(await ev('state.journey.vale280.phase'),1);await tap('close');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
