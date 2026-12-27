'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(5000);
  const ev=x=>p.evaluate(x),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const shot=async name=>{if(process.env.SHOTS17)await p.screenshot({path:path.join(process.env.SHOTS17,name+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const cue=async x=>assert.deepEqual(await p.locator('#hud .guide17').evaluateAll(els=>els.map(e=>e.dataset.do)),[x]);
  await cue('build');await shot('home17');await tap('build');await cue('plan:mill');await shot('plan17');
  await tap('plan:mill');await cue('put');await shot('place17');
  await tap('put');await cue('doneBuild');await tap('doneBuild');await cue('jobs16');
  await tap('jobs16');assert(await p.locator('.work16 [data-do^="jobs16:add-"]').isVisible());
  await ev('closePanel();settleJobs16(state,Date.now()+700000);refresh()');await cue('quest');
  await tap('quest');await tap('claim');
  await ev('closePanel();refresh()');await cue('travel');
  await ev('state.sound=false;depart(state,0);state.journey.cleared=true;state.domain.ink++;homecoming()');
  assert.match(await p.locator('.lesson17').textContent(),/Academy/);
  await ev('closePanel();state.domain.known=[0];depart(state,0);state.journey.cleared=true;homecoming()');
  assert.equal(await p.locator('.lesson17').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS Build, plan, place, save, Work, claim, World and research prompts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
