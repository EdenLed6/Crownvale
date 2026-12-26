const followRoad=require('./follow-road.cjs');
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 p.setDefaultTimeout(12000);
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const ev=s=>p.evaluate(s),tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)},wait=s=>p.waitForFunction(s);
 const route=process.argv[2];
 const scopes=route?[route]:['wood','coast','dunes'];
 try{
 await p.goto(require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
 await p.evaluate(()=>document.fonts.ready);
 assert(await ev("(()=>{const original=state;state=fresh();startWild(state,'coast');rebuild();screen();const ok=actors.every(({obj,n})=>!obj.visible||inSight(state.journey,n));state=original;rebuild();screen();return ok})()"),'Out-of-sight actors must be hidden before the first animation frame');
 for(const k of scopes){
  if(k==='coast'){await tap('settings');await tap('graphics');await tap('close')}
  await tap('travel');await tap('outdoors');await tap('wildBrief:'+k);await tap('wild:'+k);
  await wait('state.journey&&document.getElementById("taskLine").textContent.length>0');
  assert.deepEqual(errors,[]);
  for(const [width,height] of [[844,390],[320,568],[390,844]]){
   await p.setViewportSize({width,height});
   await wait('renderer.domElement.clientWidth===innerWidth');
   const ok=await ev(`[...hud.querySelectorAll('button,.stick')].every(b=>{let r=b.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})`);
   assert(ok,k+' controls '+width);
   assert(await ev('actors.every(({obj,n})=>obj.visible===false||inSight(state.journey,n)===true)&&pinList.every(({el,n})=>el.hidden||inSight(state.journey,n))'));
  }
  assert(await ev('actors.every(a=>a.n===state.journey||a.obj.visible===true||a.obj.visible===false)'),'Every actor must explicitly opt in or out of rendering');
  await p.screenshot({path:'qa/'+k+'.png'});
  await p.locator('.radar').tap();assert(await ev('!!document.getElementById("atlas")'));
  await tap('close');
  let reloaded=false;
  for(let i=0;i<85;i++){
   const info=await ev(`(()=>{const j=state.journey,a=wildObjective(j);return {win:j.cleared,found:j.found,x:j.x,z:j.z,health:j.hp,mode:document.querySelector('.strike').dataset.mode,target:a.n?.t,goal:!!goal,modal:modal.hidden?'':modal.querySelector('h2').textContent}})()`);
   if(info.win)break;
   if(info.found===1&&!reloaded){
    const seen=await ev('JSON.stringify(state.journey.fog)');
    await p.reload();await wait('!modal.hidden');
    assert.equal(await ev('JSON.stringify(state.journey.fog)'),seen);await tap('close');reloaded=true;
   }
   if(info.modal==='The stolen noon'){
    const code=await ev('state.journey.pattern.map(i=>skyHue.indexOf(allNodes(state.journey,"obelisk")[i].hue))');
    for(const i of [...code].reverse())await tap('selectSky:'+i);
    await tap('solveSky');assert(!await ev('state.journey.cleared'));await tap('clearSky');
    for(const i of code)await tap('selectSky:'+i);await tap('solveSky');continue;
   }
   assert(!info.modal,JSON.stringify(info));
   if(info.health<55)await tap('drink');
   if(info.mode==='wolf'||info.mode==='boar'){
    const a=await p.locator('.strike').boundingBox();
    await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();
    await wait('!threat(state.journey)||!modal.hidden');await p.mouse.up();
   }else{
    await tap('act');await wait('!goal||!modal.hidden');
   }
   if(i>0&&i%12===0)console.log(k,i,info.mode,info.target,info.found,info.x.toFixed(1),info.z.toFixed(1));
  }
  assert(await ev('state.journey.cleared'));assert(reloaded);
  assert.deepEqual(errors,[]);
  console.log('PASS',k,await ev('exploration(state.journey)'),'percent charted, completion and reload');
  await tap('leave');await tap('close');assert(await ev('state.explorations.'+k+'===1'));
 }
 assert.deepEqual(errors,[]);
 }catch(e){
 console.error(errors.slice(0,3),await ev('document.body.innerText.slice(0,380)'));
 assert(await ev('actors.every(a=>a.n===state.journey||a.obj.visible===true||a.obj.visible===false)'),'Every actor must explicitly opt in or out of rendering');
  await p.screenshot({path:'qa/open-error.png'});throw e;
 }finally{await b.close()}
})()
