'use strict';
const {chromium}=require('playwright');
const path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android',viewport:{width:360,height:780}});
 const errors=[];
 p.on('pageerror',e=>errors.push(String(e)));
 const tap=async k=>{console.log(k);await p.locator('[data-do="'+k+'"]:visible').last().tap({timeout:3500})};
 const closeMap=()=>p.locator('#modal .headrow [data-do=close]').tap({timeout:3500});
 const inspect=async (name,expected)=>{
  await tap('status');
  const hint=await p.locator('#modal .hint189').innerText({timeout:2500});
  assert(hint.includes('The missing heir')&&hint.includes(expected),hint);
  await shot(name);
  await closeMap();
 };
 const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/189/walk-'+name+'.png'})};
 const tales=async()=>{await p.locator('.nav [data-do=travel]').tap();await tap('tales');await tap('tales189:board');await tap('tales189:read-0')};
 p.setDefaultTimeout(18000);
 try{
  await p.goto(pathToFileURL(path.resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  await tales();
  await tap('tales189:pick-0-1');await tap('tales189:solve-0-1-1');
  await shot('lead');
  await p.locator('#modal .headrow [data-do=close]').tap({timeout:2500});
  if(process.argv.includes('--pin')){
   await tap('quests175');await tap('show175:mystery189');
  }else await tap('expeditions');
  await tap('country:0');await tap('venture');await tap('walkRoad');
  await p.locator('.stick').waitFor({state:'visible'});
  const cdp=await p.context().newCDPSession(p);
  const touch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  const box=await p.locator('.stick').boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;
  const start=await p.evaluate(()=>{
   const j=state.journey;
   return {x:j.x,z:j.z,seen:exploration(j),title:test189(state,state.cases189.files[0],j).title,seed:j.seed};
  });
  console.log('origin',start);
  assert.equal(start.title,'Chart 25%');assert(start.seen<25);
  await inspect('map-start','Chart 25%');
  // Read the nearest frontier, then steer with a single live finger through adjacent cells.
  const next=()=>p.evaluate(()=>{
   const j=state.journey;
   if(!j)return null;
   const k=fieldCell(j.x,j.z),f=fieldFlood(j.grid,k);
   const goal=f.list.find(i=>!j.fog[i]);
   let dest=goal;
   while(f.dist[dest]>1)dest=adj23(dest).find(t=>f.dist[t]===f.dist[dest]-1);
   const v=fieldPoint(dest),mid=fieldPoint(k);
   const target=v.x===mid.x&&Math.abs(mid.x-j.x)>.52||v.z===mid.z&&Math.abs(mid.z-j.z)>.52?mid:v;
   return {x:j.x,z:j.z,hp:j.hp,k,seen:exploration(j),dx:target.x-j.x,dz:target.z-j.z,ok:test189(state,state.cases189.files[0],j).met};
  });
  let count=0,last,previous=start,distance=0;
  await touch('Start',{x,y,id:0});
  try{
   while(++count<650){
    const v=await next();
    assert(v&&v.hp>0);
    const step=Math.hypot(v.x-previous.x,v.z-previous.z);
    assert(step<3,'Unexpected jump '+step);
    distance+=step;previous=v;
    if(v.k!==last)console.log(v.k,v.seen,v.hp);
    last=v.k;
    if(v.ok)break;
    const size=34/Math.hypot(v.dx,v.dz);
    await touch('Move',{x:x+size*v.dx,y:y+size*v.dz,id:0});
    await p.waitForFunction(prev=>{
     const j=state.journey;
     return !j||fieldCell(j.x,j.z)!==prev.k||Math.hypot(j.x-prev.x,j.z-prev.z)>=.48||exploration(j)>=25;
    },v,{timeout:3000});
   }
  }finally{await touch('End')}
  assert((await next()).ok);
  assert(distance>5,'Expected a walk before evidence');
  console.log('arrival',await next(),{distance});
  assert.equal(await p.evaluate(()=>!!state.cases189.files[0].proof),false);
  await shot('route');
  await inspect('map-found','Evidence');
  await tap('leave');await tap('confirmLeave');
  await p.waitForFunction(()=>!state.journey&&state.cases189.files[0].proof);
  assert((await p.locator('#modal').innerText()).includes('Verdict in Tales'));
  await shot('home');
  await p.reload();
  await tales();
  await tap('tales189:judge-0-1');
  assert.equal(await p.evaluate(()=>!!state.cases189.files[0].verdict),false);
  await tap('tales189:verdict-0-1');
  assert((await p.locator('#modal').innerText()).includes('Hide the child'));
  await shot('verdict');
  await p.reload();
  assert.equal(await p.evaluate(()=>state.cases189.files[0].verdict),1);
  assert.deepEqual(errors,[]);
  console.log('PASS Touch walk, safe return, verdict, two reloads');
 }catch(e){console.error(await p.evaluate(()=>[document.body.innerText.slice(-450),[...document.querySelectorAll('[data-do]')].filter(v=>v.offsetWidth).slice(-25).map(v=>v.dataset.do)]),errors);throw e}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
