'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const ev=x=>p.evaluate(x),tap=s=>p.locator(s).first().tap(),errors=[];
  const shot=async k=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.resolve(process.env.CV_SHOTS,'city24-'+k+'.png')})};
  p.setDefaultTimeout(4200);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("closePanel();state=initJobs16(fresh());state.sound=false;refresh()");
  await shot('fresh');
  await tap('.startWork229');await tap('.post229 .add229');await ev('gameBack()');
  await ev("clearCrew229();animateWorld(5)");
  assert.equal(await ev("root3.getObjectByName('Trade crews')?.children.filter(o=>o.userData.task==='farm').length"),1,'visible baker at Windmill');
  await shot('baker');
  await ev("state.town[1].at-=400000;screen();action('get:1');animateWorld(6)");
  assert(await ev("!!root3.getObjectByName('Goods in transit')"),'visible harvest delivery');
  await ev("state.gold=500;state.wood=500;state.stone=500;state.food=500;state.steel=50;state.town[0].l=2;state.chapter=5;rebuild();screen()");
  assert(await ev("!!queueJob16(state,{kind:'build',t:'mill',x:5.9,z:-2.7})"));
  assert(await ev("!!queueJob16(state,{kind:'upgrade',index:1})"));
  await ev("adjustJob16(state,1,1);adjustJob16(state,1,1);refresh();animateWorld(7)");
  assert.equal(await p.locator('.siteClock239').count(),2);
  assert.equal(await ev("sites16.get(1).crew240.filter(u=>u.visible).length"),3);
  assert.equal(await ev("sites16.get(2).crew240.filter(u=>u.visible).length"),1);
  const money=await ev('[state.wood,state.gold,state.stone,state.food]');
  for(const [width,height] of [[390,844],[320,568],[640,360],[412,915]]){
   await p.setViewportSize({width,height});
   await ev('zoom=1;focus.x=0;focus.z=0;updateCam();screen();positionPins()');
   assert(await ev("(()=>{const a=[...pins.querySelectorAll('.siteClock239:not([hidden])')].map(b=>b.getBoundingClientRect());return a.every(r=>r.left>=0&&r.right<=innerWidth&&r.bottom<innerHeight)&&!(a.length===2&&a[0].right>a[1].left&&a[1].right>a[0].left&&a[0].bottom>a[1].top&&a[1].bottom>a[0].top)})()"));
   await shot('sites'+width);
  }
  await ev("focus.x=5.9;focus.z=-2.7;updateCam();positionPins()");
  await tap('.siteClock239[data-job240="1"]');
  assert.equal(await ev("modal.querySelector('[data-task16].selected240')?.dataset.task16"),'1');
  await shot('project');
  await tap('.selected240 .sub229');
  assert.equal(await ev("modal.querySelector('.work16 > .selected240:first-child')?.dataset.task16"),'1','crew adjustment retains selected project');
  await tap('.selected240 .add229');
  assert.equal(await ev("state.jobs16.queue[0].hands"),3);
  await tap('.selected240 .cancel16');
  assert.equal(await p.locator('.selected240 .jobRefund16').count(),1);
  await tap('[data-do="jobs16:keep"]');
  await ev("gameBack();action('build');animateWorld(8)");
  assert(await ev("!root3.getObjectByName('Trade crews').visible&&!sites16.get(1).crew240.some(o=>o.visible)"));
  await ev("gameBack();state.motion6=true;screen();animateWorld(9)");
  assert.deepEqual(await ev("[state.wood,state.gold,state.stone,state.food]"),money);
  assert.equal(await ev("sites16.get(1).hammer.rotation.x===(()=>{animateWorld(10);return sites16.get(1).hammer.rotation.x})()"),true);
  await ev("state=initJobs16(fresh());state.sound=false;refresh();animateWorld(11)");
  assert(await ev("!root3.getObjectByName('Goods in transit')"));
  await ev("state.chapter=5;state.gold=500;state.steel=50;state.food=500;state.wood=500;state.stone=500;state.town.push({t:'forge',l:1,x:6,z:-3,at:Date.now()});refresh();action('catalog')");
  await tap('.craftBook #craftDetail .cta');
  await ev("gameBack();animateWorld(13)");
  assert(await ev("!!root3.getObjectByName('Blacksmith')"));
  await shot('smith');
  await ev("animateWorld(23);animateWorld(24)");
  assert(await ev("!root3.getObjectByName('Blacksmith')"));
  assert.deepEqual(errors,[]);
  console.log('PASS real assignment, delivery, individual site clocks, crew sizes, edit, reduced motion, reload and four viewports');
 }finally{await b.close()}
})()
