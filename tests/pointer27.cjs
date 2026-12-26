'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.6/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');

  const client=await p.context().newCDPSession(p);
  const touch=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  await touch('Start',{id:1,x:177,y:490});await touch('Move',{id:1,x:139,y:410});
  await p.waitForFunction('dragged');
  await touch('End');check(await ev('modal.hidden&&Math.hypot(focus.x,focus.z)>0'),'pan opened building');
  await ev('state.chapter=10;depart(state,0);refresh()');
  const r=await p.locator('.stick').boundingBox();
  const pad={x:r.x+r.width/2,y:r.y+r.height/2,id:4};
  await touch('Start',pad);
  await touch('Move',{...pad,x:pad.x+28});
  await p.waitForFunction('stick?.x>.8');
  await ev('document.querySelector(".stick").releasePointerCapture(stickId)');
  await touch('Move',{...pad,x:pad.x+100});
  await ev('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
  check(await ev('!stick&&stickId===null'),'Joystick continued after lost capture');
  await touch('End');
  await ev('const j27=state.journey;goal={x:-3,z:-2};window.dispatchEvent(new Event("resize"))');
  check(await ev('!goal'),'old walk survives resize');
  await ev('closePanel();cancelControls();goal={x:-2,z:0};window.crownPause();window.crownResume()');
  check(await ev('!goal&&!modal.hidden'),'background stuck');
  console.log('Pointer faults',errors);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
