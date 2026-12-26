'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v2.7/web/index.html':'web/index.html')).href);
  const faults=await p.evaluate(async()=>{
   const errors=[],check=(v,label)=>{if(!v)errors.push(label)};
   state.chapter=2;sagaLaunch(state,0,'story',0);
   const j=state.journey,m=j.saga;
   refresh();
   const text=()=>document.querySelector('.area span').textContent;
   const frame=()=>new Promise(requestAnimationFrame);
   toast('Ferryman');await frame();
   await Promise.all($('toast').getAnimations().map(a=>a.finished));
   status();check(getComputedStyle($('toast')).opacity==='0','fading message covers map');closePanel();
   check(text().includes('tracks'),'missing track objective');
   sagaLanding(j,m.targets[0]);
   j.nodes.filter(n=>n.t==='track').forEach(n=>n.done=true);
   m.encounter.used=true;
   fieldHUD();check(text().includes('tracks')&&text().includes('2/2'),'missing second trail');
   sagaLanding(j,m.targets[1]);
   j.nodes.filter(n=>n.t==='track').forEach(n=>n.done=true);
   fieldHUD();
   check(!text().includes('tracks')&&text().includes('sentinel'),'keeps asking for tracks');
   m.needsPuzzle=true;fieldHUD();
   check(text().includes('gate'),'gate objective hidden');
   m.solved=true;m.stageWon=true;fieldHUD();
   check(text().includes('road'),'stage transition hidden');
   m.stageWon=false;j.cleared=true;fieldHUD();check(text()==='Secured','victory hidden');
   return errors;
  });
  assert.deepEqual(faults,[]);console.log('PASS map message, objective, gate, next floor and victory HUD');
 }finally{await b.close()}
})();
