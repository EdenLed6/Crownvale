'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
  p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').first().tap();
  const shot=async name=>{
   if(process.env.SHOTS280)await p.screenshot({path:path.join(process.env.SHOTS280,name+'.png')});
  };
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await tap('travel');await tap('tales');await tap('vale:open');await shot('stories');
  await tap('vale:brief:0');await shot('brief');
  await tap('vale:start:0');
  // Only the timed approach is accelerated. The field runs at game speed.
  for(let i=0;i<5&&await ev('!!state.journey?.road');i++){
   await tap('walkRoad');await ev('tickRoad(30)');
  }
  await shot('inn');
  for(let k=0;k<5;k++){
   for(let i=0;i<6;i++){
    const [distance,[x,y]]=await ev("(()=>{const j=state.journey,t=nextVale280(j);return [dist(j,t),screenAt(t.x,.67,t.z)]})()");
    if(distance<2.43)break;
    await p.touchscreen.tap(Math.max(30,Math.min(x,328)),Math.max(140,Math.min(y,510)));
    await p.waitForFunction(()=>{const j=state.journey;return dist(nextVale280(j),j)<2.43||!goal});
   }
   if(k===4)await p.waitForFunction(()=>dist(state.journey,state.journey.vale280.nell)<2.7);
   await tap('vale:use');await shot('act'+k);
   assert(await ev('state.journey.vale280.'+(k===4?'ready':'phase==='+String(k+1))));
  }
  await tap('vale:win:0');await shot('home');
  await p.reload();
  assert.deepEqual(await ev('state.vale280.ends'),[0,-1,-1,-1,-1]);
  assert.deepEqual(errors,[]);
  console.log('PASS Briarwood rescue on foot, no kills required, first ending survives reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
