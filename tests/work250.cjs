'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:760},hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(4800);
  const ev=x=>page.evaluate(x),tap=x=>page.locator(x).first().tap();
  const shot=async k=>{if(process.env.SHOTS250)await page.screenshot({path:path.join(process.env.SHOTS250,'trade25-'+k+'.png'),animations:'disabled'})};
  await page.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;state.town.push({t:'farm',l:1,x:8,z:6,at:Date.now()},{t:'mill',l:1,x:-9,z:9,at:Date.now()});refresh();management(1)");
  assert.equal(await ev("(()=>{const busy=initJobs16(fresh());busy.domain.workers[0]=workforce(busy);return postControls229(busy,0,1).includes('Work · Assign or move workers')})()"),true,'Busy hint matches roster action');
  await tap('.post229 .add229');
  assert.equal(await ev('postSlots17(state,0)'),2,'One local slot per Windmill');
  await ev('gameBack();management(5)');
  assert.deepEqual(await ev('[batch239(state,state.town[1]),batch239(state,state.town[5])]'),[240000,300000]);
  await tap('.post229 .add229');
  assert.deepEqual(await ev('[workersAt240(state,1),workersAt240(state,5),postYield17(state,0),checkSave(state)]'),[[0],[1],2,true]);
  await ev('gameBack();workPanel16()');await tap('.roster239 summary');await tap('[data-choose240="0"]');
  assert(await page.locator('[data-at240="5"][data-send240]').isDisabled());
  await shot('move');
  await tap('.targets240 [data-at240="6"]');
  assert.deepEqual(await ev('[workersAt240(state,1),workersAt240(state,5),workersAt240(state,6),freeHands(state),checkSave(state)]'),[[],[1],[0],3,true]);
  await tap('[data-choose240="1"]');await tap('.targets240 [data-at240="1"]');
  assert.deepEqual(await ev('[workersAt240(state,1),workersAt240(state,5),freeHands(state),checkSave(state)]'),[[1],[],3,true]);
  await page.reload();
  assert.deepEqual(await ev('[workersAt240(state,6),workersAt240(state,1),batch239(state,state.town[5])]'),[[0],[1],300000]);
  await ev("gameBack();workPanel16()");await tap('.roster239 summary');await tap('[data-choose240="0"]');
  for(const [width,height] of [[320,568],[640,360],[412,915]]){
   await page.setViewportSize({width,height});
   assert.deepEqual(await ev("[...modal.querySelectorAll('.targets240,.targets240 button')].filter(b=>b.scrollWidth>b.clientWidth+1||b.getBoundingClientRect().height<44).map(b=>b.innerText)"),[]);
   if(width!==640)await shot('choices'+width);
  }
  assert.deepEqual(await ev(`(()=>{
   const s=initJobs16(fresh()),now=Date.now(),b=s.town[1];
   b.at=now-450000;b.l=1;b.employees240=[0,1];
   const twin={t:'farm',l:3,at:b.at,x:8,z:6};
   s.town.push(twin);s.posts17=[2,0,0];s.hands239=['p0','p0'];
   const before=checkSave(s);
   migratePosts250(s,now);
   const first=JSON.stringify(s);
   migratePosts250(s,now+2000000);
   const ok=[before,checkSave(s),first===JSON.stringify(s),workersAt240(s,b),workersAt240(s,twin),
    ready(b,now,s),ready(twin,now,s),ready(b,now+119999,s),ready(twin,now+120000,s)];
   b.employees240=[0,1];delete twin.employees240;
   ok.push(checkSave(s));delete b.employees240;ok.push(checkSave(s));
   return ok;
  })()`),[true,true,true,[0],[1],2,6,2,9,false,false]);
  assert.deepEqual(await ev(`(()=>{
   const s=initJobs16(fresh()),now=Date.now();
   s.chapter=5;s.town[0].l=2;s.wood=500;s.food=500;s.gold=500;s.stone=500;s.steel=100;
   const job=queueJob16(s,{kind:'build',t:'mill',x:5.9,z:-2.7},now);
   s.town.push({t:'council',l:1,x:-8,z:7,at:now});
   postWorker17(s,0,1,now);
   while(freeHands(s))if(!assignHands(s,1,1))throw Error('Council');
   const before=JSON.stringify(s),full=!!transfer250(s,2,'c1','p0',1,now),last=!!transfer250(s,0,'j1','c1',5,now);
   const ok=[!!job,freeHands(s),full,last,before===JSON.stringify(s)];
   ok.push(!!transfer250(s,1,'p0','j1',-1,now),job.hands,freeHands(s),!!transfer250(s,1,'j1','c2',5,now),job.hands,
    !!transfer250(s,1,'c2','p0',1,now),workersAt240(s,1),checkSave(s));
   return ok;
  })()`),[true,0,false,false,true,true,2,0,true,1,true,[1],true]);
  assert.deepEqual(await ev(`(()=>{
   const s=initJobs16(fresh()),now=Date.now(),source=s.town[1];
   s.town.push({t:'farm',l:1,x:15,z:15,at:now},{t:'alchemist',l:1,x:15,z:11,at:now});
   postWorker17(s,0,1,now,source);
   const before=terms174(s,0).cost;
   const moved=transfer250(s,0,'p0','p0',5,now);
   return [before,!!moved,terms174(s,0).cost,checkSave(s)];
  })()`),[8,true,4,true]);
  assert.deepEqual(await ev(`(()=>{
   const s=initJobs16(fresh()),now=Date.now();
   s.posts17=[1,0,0];s.hands239=['p0'];s.town[1].employees240=[0];
   s.town.push({t:'farm',l:1,x:8,z:6,at:now-260000});
   const saved=unpackVale(JSON.stringify(s)),b=saved.town[5],clock=b.at;
   const restored=unpackVale(JSON.stringify(saved));
   return [ready(b,now+5000,saved),batch239(saved,b),batch239(saved,saved.town[1]),
    !!saved.local250,restored.town[5].at===clock,checkSave(restored)];
  })()`),[1,300000,240000,true,true,true]);
  await ev("gameBack();workPanel16()");
  await tap('.crew17 summary');
  await tap('[data-do="jobs16:crewAdd-0-5"]');
  assert.deepEqual(await ev('[workersAt240(state,1),workersAt240(state,5),checkSave(state)]'),[[1],[2],true]);
  await shot('local');
  await tap('[data-do="jobs16:crewSub-0-5"]');
  assert.deepEqual(await ev('[workersAt240(state,1),workersAt240(state,5),checkSave(state)]'),[[1],[],true]);
  assert.deepEqual(errors,[]);
  console.log('PASS per-site production, direct transfer, full targets, reload');
 }finally{await browser.close()}
})()
