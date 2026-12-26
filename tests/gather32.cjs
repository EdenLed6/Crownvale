'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
  const errors=[],ev=s=>p.evaluate(s);
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.1/web/index.html':'web/index.html')).href);
  await ev('state.sound=false;state.chapter=10;depart(state,0);refresh()');
  const toggle=p.locator('#hud [data-do="autoGather"]');
  assert.equal(await toggle.count(),1,'Offer gather on adventure HUD');
  await toggle.tap();
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await toggle.tap();assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  await toggle.tap();
  await p.keyboard.down('d');await p.keyboard.up('d');assert(!await ev('!!autoGather'),'keys interrupt');
  await toggle.tap();
  const pad=await p.locator('.stick').boundingBox();
  await p.touchscreen.tap(pad.x+pad.width*.8,pad.y+pad.height*.5);
  assert(!await ev('!!autoGather'),'joystick interrupts');
  await toggle.tap();await p.touchscreen.tap(180,375);
  assert(!await ev('!!autoGather'),'tap interrupts');
  await toggle.tap();await ev('gameBack()');
  assert(await ev('!autoGather&&!modal.hidden&&!goal'),'menu interrupts');
  await ev('closePanel();toggleGather();crownPause()');
  assert(!await ev('!!autoGather'),'suspension interrupts');
  const stats=await p.evaluate(()=>{
   let checks=0,steps=0;
   const ok=(v,m)=>{if(!v)throw Error(m);checks++};
   const reset=(start)=>{
    state=fresh();state.sound=false;state.chapter=10;ok(start(state),'start');
    refresh();return state.journey;
   };
   const run=(j,check=()=>{})=>{
    toggleGather();
    for(let i=0;autoGather&&i<600;i++){
     const a={x:j.x,z:j.z};
     tick(.05);steps++;check();
     if(dist(a,j)>.23)throw Error('teleport');
    }
    ok(!autoGather&&!goal&&modal.hidden,'route ends cleanly');
   };
   const basic=n=>['wood','stone','food'].includes(n.t);
   let j=reset(s=>depart(s,0));
   run(j);
   ok(j.nodes.filter(basic).every(n=>n.done)&&!j.tracked&&j.room==='entry','room supplies only');
   const earned=JSON.stringify(j.loot);
   run(j);ok(earned===JSON.stringify(j.loot),'no second payout');
   ok(checkSave(state)&&unpackVale(JSON.stringify(state)).journey.nodes.filter(basic).every(n=>n.done),'save cleared nodes');
   j=reset(s=>depart(s,0));
   j.nodes.push(monster(0,1,1,false));
   toggleGather();ok(!autoGather&&!j.nodes.some(n=>n.done),'danger at start');
   j=reset(s=>depart(s,0));toggleGather();ok(autoGather,'started');
   const foe=monster(0,1,1,false);
   j.nodes.push(foe);const hp=foe.hp;
   tick(.05);ok(!autoGather&&foe.hp===hp&&!j.nodes.some(n=>n.done),'ambush stops without attacking');
   j=reset(s=>depart(s,1));
   j.nodes=[{t:'trap',x:0,z:0},{t:'wood',x:0,z:-4},{t:'chest',x:1,z:2.55},{t:'rune',x:0,z:3},{t:'track',x:1,z:3,plate:'end'}];
   current(j).nodes=j.nodes;
   run(j,()=>ok(dist(j,j.nodes[0])>1.48,'avoid trap'));
   ok(j.nodes[1].done&&!j.nodes.some(n=>!basic(n)&&n.done),'manual-only interactions');
   j=reset(s=>sagaLaunch(s,0,'contract',0));
   run(j);ok(j.nodes.filter(basic).every(n=>n.done)&&j.room==='entry','saga room');
   j.nodes=[{t:'track',plate:'end',x:0,z:0},{t:'food',x:0,z:-4}];
   Object.assign(current(j),{nodes:j.nodes,circuit:true});
   Object.assign(j,{x:0,z:3});
   run(j);ok(j.nodes[1].done&&!j.nodes[0].done,'route around pressure plate');
   j=reset(s=>startWild(s,'wood'));
   j.found=3;j.fog.forEach(row=>row.fill(1));
   j.nodes=[{t:'stag',x:0,z:6},{t:'treeheart',x:4,z:9},{t:'wood',x:0,z:0,seen:true}];
   run(j);ok(j.nodes[2].done&&!j.led,'do not start escort');
   j=reset(s=>startWild(s,'wood'));
   j.nodes=[{t:'stone',x:0,z:7,seen:true},{t:'wood',x:0,z:4},{t:'food',x:0,z:0,seen:true}];
   j.fog[21].fill(0);
   const original=structuredClone(j.fog);
   run(j,()=>ok(original[Math.round(j.z)+16][Math.round(j.x)+16],'stay on explored land'));
   ok(j.nodes[0].done&&j.nodes[1].seen&&!j.nodes[1].done&&!j.nodes[2].done,'ignore new discoveries and unreachable fog');
   j=reset(s=>startExpanse(s,0,2));
   j.x=0;j.z=0;j.grid.fill(0);j.fog.fill(0);
   for(const [x,z] of [[0,0],[0,1],[1,1],[2,1],[3,1],[3,0],[1,0],[2,0],[4,0],[5,0]]){
    const id=fieldId(x,z);j.grid[id]=1;if(x!==4)j.fog[id]=1;
   }
   j.hazards=[fieldId(1,0),fieldId(2,0)];
   j.nodes=[{t:'wood',stash:true,homeCell:0,seen:true,...fieldPoint(fieldId(3,0))},
    {t:'food',stash:true,homeCell:1,seen:true,...fieldPoint(fieldId(5,0))},
    {t:'stone',site:0,seen:true,x:0,z:0}];
   const fog=j.fog.slice();
   run(j,()=>{const id=fieldCell(j.x,j.z);ok(fog[id]&&j.grid[id]&&!j.hazards.includes(id),'safe field path')});
   ok(j.nodes[0].done&&!j.nodes[1].done&&!j.nodes[2].done&&!j.found,'detour without quest steps or fog');
   // A supply detour must not silently commit the one crossing choice for this run.
   j=reset(s=>startExpanse(s,0,2));
   const swift=terrain42(j).gates.find(g=>g.boon===0);
   Object.assign(j,swift.point);
   autoGather={j,run:false};
   chooseCrossing42(j);
   ok(j.land42.boon===-1,'Gather chose the speed boon');
   const origin={x:j.x,z:j.z};
   const dir=[1,-1].find(d=>j.grid[fieldId(swift.x+d,swift.z)]);
   expanseMove(j,dir||1,0,.225);
   ok(dist(origin,j)>.22&&dist(origin,j)<.23,'local supply speed');
   autoGather=null;Object.assign(j,origin);chooseCrossing42(j);
   ok(j.land42.boon===0,'manual crossing earns speed');
   expanseMove(j,dir||1,0,.225);
   ok(dist(origin,j)>.25&&dist(origin,j)<.26,'manual speed bonus');
   // Check route geometry against game collision on every terrain and difficulty.
   let routes=0,blocked=0;
   function path(j,target,expected,label){
    const a={j,targets:[target],...gatherGround(j)};
    const route=gatherRoute(a);
    if(route!==expected)throw Error(label+' wrong reachability');
    if(!route){blocked++;return}
    const start={x:j.x,z:j.z};
    for(const p of a.path.reverse()){
     for(let i=0;dist(j,p)>.035;i++){
      if(i>600)throw Error(label+' stuck');
      moveTo(j,p.x-j.x,p.z-j.z,.19);
      if(!a.open[a.cell(j)]||!j.walk||j.expanse!=null&&j.hazards.includes(a.cell(j)))throw Error(label+' unsafe path');
     }
    }
    if(dist(j,target)>1.85)throw Error(label+' too far');
    Object.assign(j,start);routes++;
   }
   for(const key of allWildKeys){
    state=fresh();state.chapter=10;ok(startWild(state,key),'wild '+key);
    const w=state.journey;
    w.fog.forEach(row=>row.fill(1));
    for(const n of w.nodes.filter(basic)){n.seen=true;path(w,n,true,key)}
   }
   const random=Math.random;
   try{
    Math.random=roll23(3120);
    for(let i=0;i<regions23.length;i++)for(let tier=1;tier<=5;tier++){
     state=fresh();state.chapter=10;ok(startExpanse(state,i,tier),'field '+i);
     const w=state.journey;
     w.fog.fill(1);
     const pass=w.grid.map((open,k)=>open&&!w.hazards.includes(k));
     const distances=fieldFlood(pass,fieldCell(w.x,w.z)).dist;
     for(const n of w.nodes.filter(n=>n.stash)){
      n.seen=true;
      path(w,n,distances[fieldCell(n.x,n.z)]!==-1,i+'/'+tier);
     }
    }
   }finally{Math.random=random}
   ok(routes+blocked>=600,'all 600 frontier caches');
   return {checks,steps,routes,blocked};
  });
  assert.deepEqual(errors,[]);console.log('PASS auto gather',stats);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
