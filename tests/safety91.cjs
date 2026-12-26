'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[],bugs=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
 const ev=x=>p.evaluate(x),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
 const check=(ok,k)=>{if(!ok)bugs.push(k)};
 const shot=async n=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/safety91-'+n+'.png'})};
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 await ev("closePanel();state=fresh();state.sound=false;state.chapter=2;sagaLaunch(state,0,'contract',0);recenter();refresh()");
 check(await ev("sagaCanDecide(state.journey)"),'invalid fixture');
 await tap('status');await shot('map');
 check(await p.locator('[data-do^="sagaDecide:"]:visible').count()===0,'forced tactics');
 check(await p.locator('.trailSettings42 summary').innerText().then(t=>!t.includes('Nearest')),'unnecessary priority');
 await tap('close');await tap('autoRun41');
 const movement=await ev(()=>{const j=state.journey,x=j.x,z=j.z;for(let k=0;k<30&&autoGather;k++)tick(.035);return {moved:Math.hypot(j.x-x,j.z-z),turns:j.turns,choice:j.saga.encounter.used}});
 check(movement.moved>1||movement.turns>0,'blocked by choice');check(!movement.choice,'decided without user');
 const data=await ev(()=>{
  closePanel();state=fresh();state.sound=false;state.chapter=10;depart(state,0);recenter();refresh();
  const j=state.journey,results={};if(autoGather)throw Error("Travel leaked into another expedition");
  toggleRun41();window.dispatchEvent(new KeyboardEvent('keydown',{key:'VolumeUp'}));results.kept=!!autoGather&&!keys.size;
  window.dispatchEvent(new KeyboardEvent('keyup',{key:'VolumeUp'}));stopGather();
  j.hp-=11;fieldHUD();results.meter=hud.querySelector('.hp').getAttribute('aria-label');results.health=j.hp;
  results.loss=hud.querySelector('.hp').dataset.loss;
  j.hp+=4;fieldHUD();results.heal=hud.querySelector('.hp').dataset.loss;
  state.motion6=true;
  results.still=keepExit42(j,Object.keys(current(j).exits)[0])===null;
  return results;
 });
 check(data.kept,'unrelated key stopped travel');check(data.meter.includes('Health '+data.health+' '),'stale spoken HP');
 check(data.loss==='11'&&!data.heal,'missing damage or stale loss after heal');check(data.still,'reduce motion built passage');
 await tap('autoRun41');await p.waitForFunction('!!autoGather');await shot('auto');
 await p.evaluate(()=>crownPause());await p.evaluate(()=>crownResume());
 assert(await ev('!modal.hidden&&!autoGather&&!goal&&!keys.size&&checkSave(state)'));
 await tap('close');await tap('status');await p.locator('.trailSettings42 summary').tap();await tap('policy42:stone');await tap('close');
 await p.reload();assert(await ev("state.path42.first==='stone'&&checkSave(state)"));
 console.log({movement,data,bugs});assert.deepEqual(errors,[]);assert.deepEqual(bugs,[]);
 console.log('PASS optional entry, one tap run, HP, controls, interruption and saved preference');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

