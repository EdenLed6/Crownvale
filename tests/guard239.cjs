'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6500);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="front16:'+k+'"]:visible').first().tap();
  const shot=async k=>{if(process.env.GUARD_SHOTS)await p.screenshot({path:path.join(process.env.GUARD_SHOTS,'guard239-'+k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;refresh();enterFront16(0)");
  assert.equal(await p.locator('[data-do="front16:bow"]').count(),1,'Post archers independently');
  await tap('bow');
  const pikes=await ev("JSON.stringify(state.front16.allies.filter(n=>n.t==='pike'))");
  await p.touchscreen.tap(...await ev("screenAt(state.front16.keep.x+3,0,state.front16.keep.z-6)"));
  assert.equal(await ev("JSON.stringify(state.front16.allies.filter(n=>n.t==='pike'))"),pikes);
  assert(await ev("!!state.front16.posts239?.bow&&checkSave(state)"));
  await ev("new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))");
  await shot('archers');
  await tap('pause');await p.reload();await tap('resume');
  assert(await ev("!!state.front16.posts239?.bow&&checkSave(state)"));
  assert(await ev(`(()=>{
   const r=structuredClone(state.front16);r.posts239.bow.x=100;
   if(validAssault16(r))return false;
   const s=fresh(),a=createAssault16(s);s.domain.workers[2]=1;
   const b=createAssault16(s);if(b.cover239!==3)return false;
   if(!validAssault16(a)||!validAssault16(b)||b.allies[0].max-a.allies[0].max!==3)return false;
   b.cover239=33;return !validAssault16(b)
  })()`));
  await tap('start');
  assert(await ev("(()=>{const r=state.front16;tickAssault16(r,.2);return !r.allies.find(a=>a.t==='bow').moving&&!!r.posts239.bow})()"));
  await ev("targetFront16({x:0,z:-5})");
  assert(await ev("!state.front16.posts239&&checkSave(state)"),'Rally regroups everyone');
  await ev(`(()=>{
   const r=state.front16;
   for(let i=0;i<3000&&r.phase==='fight';i++)tickAssault16(r,.2);
   if(r.phase!=='lost')throw Error(r.phase);
   concludeFront16(r)
  })()`);
  assert(await ev("modal.querySelectorAll('.trace239 polyline').length>0"),'Replay recorded paths');
  await p.waitForFunction(()=>modal.querySelector('.loss239').textContent==='0 HP');
  assert.equal(await p.locator('.trace239 .blow239:visible').count(),1, 'Final hit visible');
  await shot('breach');
  await tap('replay');
  assert(await ev("!state.front16&&checkSave(state)"));
  await tap('enter-0');
  await ev("frontAction16('pause');frontAction16('quit');state=fresh();state.sound=false;state.motion6=false");
  assert(await ev(`(()=>{
   state.trim=[{x:0,z:-6,t:'gate'},...[-2,-1,1,2].map(x=>({x,z:-6,t:'wall'})),...[-3,-2,-1,1,2].map(d=>({x:0,z:-6+d,t:'road'}))];
   state.town.push({x:4,z:-5,l:2,t:'tower',at:Date.now()},{x:-4,z:-5,l:1,t:'stable',at:Date.now()});
   state.domain.workers[2]=1;refresh();redrawScene();animateWorld(1);
   const group=root3.children.find(m=>m.name==='Patrol body:pike');
   if(!group||!group.count)return false;
   const arr=group.instanceMatrix.array,z=arr[14];
   walkCity(3/.92);const up=cityGates[0].lift;
   return Math.abs(z-arr[14])>1&&Math.abs(arr[14]+6)<.01&&up>.99
  })()`),'Patrol crosses the gate and opens it');
  await ev("enterFront16(0);animateWorld(1)");
  assert(await ev("frontView16.batches.get('body:bow').count===2"));
  assert.match(await p.locator('.next16').innerText(),/3 HP each/);
  for(const [width,height] of [[320,480],[512,256],[412,840]]){
   await p.setViewportSize({width,height});
   await ev("resize();animateWorld(2);updateFront16(state.front16,true)");
   assert(await ev(`[...hud.querySelectorAll('.front16 button:not([hidden])')].every(b=>{
    const r=b.getBoundingClientRect();
    return r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   })`),'All posts tappable at '+width);
   assert(await ev(`(()=>{
    const a=hud.querySelector('.crest16').getBoundingClientRect(),b=hud.querySelector('.next16').getBoundingClientRect();
    return a.right<=b.left||a.bottom<=b.top
   })()`),'Health clear of warning at '+width);
   await shot('patrol'+width);
  }
  await tap('horse');await tap('post');
  assert(await ev("!!state.front16.posts239?.horse"));
  await tap('pike');await p.touchscreen.tap(...await ev("screenAt(2,0,-8)"));
  assert(await ev("!!state.front16.posts239.pike&&!!state.front16.posts239.horse"));
  await tap('rally');await p.touchscreen.tap(...await ev("screenAt(2,0,-9)"));
  assert(await ev("!state.front16.posts239"));
  assert.deepEqual(errors,[]);
  console.log('PASS distinct archers, two taps, reload, council troops, regroup, recorded breach playback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
