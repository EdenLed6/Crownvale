'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.4/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  const client=await p.context().newCDPSession(p);
  const send=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  const pt=async (selector,id,dx=0)=>{const r=await p.locator(selector).boundingBox();return {x:r.x+r.width/2+dx,y:r.y+r.height/2,id}};
  await ev("state.chapter=10;depart(state,0);state.potion=4;state.journey.hp=10;refresh()");
  const left=await pt('.stick',1,18),right=await pt('.tonic',2);
  await send('Start',left);await send('Start',left,right);await send('End',right);
  check(await ev('state.potion===3&&!!stick'),'Second thumb drink failed while steering');
  const dodge=await pt('.dodge',3);await send('Start',left,dodge);await send('End',dodge);
  check(await ev('state.journey.roll>0&&!!stick'),'Second thumb dodge failed while steering');
  await send('End');
  check(await ev('!stick'),'Stick after release');
  await send('Start',left);await send('Start',left,right);
  await send('Move',left,{...right,x:right.x-128});await send('End',{...right,x:right.x-128});await send('End');
  check(await ev('state.potion===3'),'Off-button release consumed potion or previous dose failed');
  await tap('drink');check(await ev('state.potion===2'),'Primary tap following multitouch failed or doubled');
  const result=await p.evaluate(()=>{
   const j=state.journey,issues=[];
   goal=null; pointers.set(802,{x:70,z:300,ox:70,oz:300});dragged=false;
   canvas.onpointerup({pointerId:802,clientX:200,clientY:400});
   if(goal)issues.push('Distant pointerup without move triggers walk');
   goal={target:j.nodes[0]};j.nodes[0].done=true;j.x=-4;j.z=-4;tick(.025);
   if(goal||j.x!==-4||j.z!==-4)issues.push('Walking toward completed objective');
   goal={x:4,z:4};action('status');closePanel();tick(.025);
   if(goal)issues.push('Old walk resumed after opening map');
   state.journey=null;refresh();state.gold=234;save();state.gold=300;save();
   openPane('settings');openPane('reset');
   if(!modal.querySelector('[data-do=settings]'))issues.push('Cancel reset skips settings');
   openPane('erase');
   if(localStorage.getItem(key+'-backup')||localStorage.getItem(key+'-previous'))issues.push('Reset retains previous data');
   return issues;
  });
  errors.push(...result);
  assert.deepEqual(errors,[]);console.log('PASS multitouch, canceled gestures, target lifetime, reset and settings');
 }finally{await b.close()}
})();
