'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
 const ev=s=>p.evaluate(s),errors=[],tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const shot=async n=>{if(process.argv.includes('--captures'))await p.screenshot({path:'qa/v23-'+n+'.png'})};
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 for(const [width,height] of [[568,320],[320,568],[390,844],[844,390],[768,1024]]){
  await p.setViewportSize({width,height});
  await ev("action('expeditions')");
  const faults=await p.evaluate(()=>{
   const field=modal.querySelector('.cvTerrain').getBoundingClientRect(),pins=[...modal.querySelectorAll('.cvPin')],bad=[];
   for(const [i,e] of pins.entries()){
    const a=e.getBoundingClientRect(),b=e.querySelector('.cvRibbon').getBoundingClientRect();
    if(Math.min(a.width,a.height)<44||Math.min(a.left,b.left)<field.left-1||a.top<field.top-1||Math.max(a.right,b.right)>field.right+1||a.bottom>field.bottom+1)bad.push(e.dataset.do);
    for(const other of pins.slice(i+1)){
     const r=other.getBoundingClientRect();
     if(Math.min(a.right,r.right)-Math.max(a.left,r.left)>1&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>1)bad.push(e.dataset.do+' overlaps '+other.dataset.do);
    }
   }
   return bad;
  });
  assert.deepEqual(faults,[],width+' x '+height+' '+faults.join());
  await tap('country:19');await tap('risk:5');
  assert(await ev('modal.querySelector(".worldSheet").scrollWidth<=modal.querySelector(".worldSheet").clientWidth+1'));
  await tap('dismissWorld');await tap('close');
 }
 await p.setViewportSize({width:390,height:844});
 await tap('travel');await tap('brief:0');await tap('zone:0');
 assert.equal(await p.locator('.trailArt').count(),0,'Static journey overlay still shown');
 await tap('walkRoad');await p.waitForFunction('!state.journey.road');
 assert(!/Loot|Rest|Key|Camp|Guard/.test(await ev('[...pins.querySelectorAll(".gate")].map(b=>b.innerText).join()')));
 await tap('leave');await tap('confirmLeave');await tap('close');
 await tap('travel');await tap('expeditions');await shot('atlas');
 assert.equal(await p.locator('[data-do^="country:"]').count(),20);
 await tap('country:0');await tap('risk:2');await shot('country');
 await tap('venture');await tap('walkRoad');
 await p.waitForFunction('state.journey.road?.progress>.14');await shot('travel');
 await p.waitForFunction('!state.journey.road');assert(await ev('state.journey.tier===2&&state.journey.expanse===0'));
 await shot('grove');await tap('hr:cast:0');assert(await ev('state.journey.heroCD[0]>0&&checkSave(state)'));
 await tap('status');await shot('survey');await p.reload();
 assert(await ev('state.journey?.expanse===0&&checkSave(state)'));
 assert.deepEqual(errors,[]);console.log('PASS continuous travel, hidden doors, tier selection, arrival, survey and persistence');
 }finally{await browser.close()}
})();
