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

  const part=await p.evaluate(()=>{
   const failed=[];
   const ok=(condition,m)=>{if(!condition)failed.push(m)};
   steering({clientX:0,clientY:0});
   brush='road';screen();ok(hud.querySelector('.brushes'),'legacy street tools');
   gameBack();ok(!brush,'legacy street Back trapped');
   brush='';styling=2;
   pointers.set(92,{ox:105,oz:338});dragged=false;
   canvas.onpointerup({pointerId:92,clientX:105,clientY:338});
   ok(modal.hidden&&styling===2,'legacy color tap');
   gameBack();ok(styling===-1,'legacy color Back trapped');
   styling=-1;state.chapter=10;depart(state,0);refresh();const j=state.journey;
   action('build');ok(!townEditor,'stale Build command opens editor on expedition');
   if(townEditor)townEditor=null;
   const touch=(i,x,y)=>{pointers.set(i,{x,z:y,ox:x,oz:y});dragged=false;canvas.onpointerup({pointerId:i,clientX:x,clientY:y})};
   touch(21,75,247);ok(goal&&Number.isFinite(goal.x),'tap ground');
   goal=null;animateWorld(0);root3.updateMatrixWorld();
   const n=j.nodes[0],at=screenAt(n.x,.45,n.z);
   touch(22,...at);ok(goal?.target===n,'3D target');
   goal=null;
   const strike=hud.querySelector('.strike'),foe=monster(0,j.x,j.z-1,false,false);
   j.nodes.push(foe);
   const event={pointerType:'touch',target:strike,pointerId:21,isPrimary:false};
   hud.onpointerdown(event);const hp=foe.hp;hud.onpointerdown({...event,pointerId:22});release({...event,type:'pointerup'});
   ok(hp<foe.max&&!consumedStrike&&!attackId&&foe.hp===hp,'second attack doubled');
   canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}));
   strike.click();hud.onpointerdown(event);canvas.onpointerdown(event);
   window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp'}));
   ok(!keys.size&&!attackId&&!pointers.size,'input during graphics loss');
   canvas.dispatchEvent(new Event('webglcontextrestored'));
   window.dispatchEvent(new KeyboardEvent('keydown',{key:'Shift'}));
   window.dispatchEvent(new KeyboardEvent('keydown',{key:' '}));
   ok(j.roll>0,'keyboard dodge');
   cancelControls();document.dispatchEvent(new Event('visibilitychange'));
   return failed;
  });
  console.log('Gesture faults',part);errors.push(...part);
  const audio=await b.newPage();
  await audio.addInitScript(()=>{window.AudioContext=window.webkitAudioContext=undefined});
  await audio.goto(require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
  check(await audio.evaluate('soundtrack.unlock().then(()=>!soundtrack.status.context)'),'no audio device');
  await audio.close();
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
