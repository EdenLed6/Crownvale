'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(4500);
  const ev=x=>page.evaluate(x),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
  const shot=async k=>{if(process.env.SHOTS179)await page.screenshot({path:path.join(process.env.SHOTS179,'roads-'+k+'.png'),animations:'disabled'})};
  await page.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;state.chapter=10;refresh();worldAtlas('lands');atlasPreview('land:0')");
  assert.equal(await page.locator('[data-do="charter179:0"]').count(),1,'Optional expedition on region sheet');
  await page.locator('.road179 summary').tap();await shot('offer');await tap('charter179:0');
  assert.equal(await ev('!!state.journey.road&&state.journey.road179.kind===0'),true);
  await page.reload();
  await ev('delete state.journey.road;refresh()');await tap('status');
  assert.equal(await page.locator('.road179').count(),1);
  assert.equal(await page.locator('[data-do^="task179"]').count(),0,'No remote solving');
  await tap('close');
  for(let step=0;step<3;step++){
   await ev('Object.assign(state.journey,target179(state.journey))');
   await tap('status');if(step===2)await shot('trail');
   await tap('task179:'+step+'-'+(step===2?await ev('state.journey.road179.key'):0));
   assert.equal(await ev('state.journey.road179.step'),step+1);
  }
  await ev('homecoming()');assert.equal(await ev('state.landmarks179[0]'),1);
  await page.reload();await ev("worldAtlas('lands')");
  assert.equal(await page.locator('.built179').count(),1);
  await ev("atlasPreview('land:0')");await tap('venture');
  assert.equal(await ev('!!state.journey.road179'),false,'Normal travel stays normal');
  await ev('delete state.journey.road;refresh()');await shot('landmark');
  await ev('closePanel();state.journey=null;refresh()');
  const checks=await page.evaluate(()=>{
   const failures=[],kinds=new Set();let total=0;
   for(let i=0;i<20;i++)for(let tier=1;tier<=5;tier++){
    const s=fresh();startExpanse(s,i,tier);
    const j=s.journey;installRoad179(s,j);
    const r=j.road179;kinds.add(r.kind);
    const walkable=fieldFlood(j.grid,fieldCell(j.x,j.z)).list;
    if(!checkSave(s)||!validRoad179(s)||!r.sites.every(k=>walkable.includes(k)))failures.push('invalid '+i+' / '+tier);
    const broken=structuredClone(s);broken.journey.road179.sites[1]=-1;
    if(validExpanseSave(broken))failures.push('off-map target allowed');
    broken.journey.road179.sites=r.sites;broken.journey.road179.step=4;
    if(validRoad179(broken))failures.push('overshoot allowed');
    if(r.kind===1){
     broken.journey.road179.step=1;broken.journey.road179.mode=-1;
     if(validRoad179(broken))failures.push('missing keep approach');
    }
    if(r.kind===4){
     tickRoad179(j,200);if(!r.failed||r.left!==0)failures.push('time limit');
    }
    if(r.kind===5){
     r.step=1;
     const before=target179(j);j.x=100;tickRoad179(j,16);if(!dist(before,target179(j)))failures.push('static maze');
    }
    if(r.kind===6){
     r.step=1;r.mode=0;
     const hp=j.hp;
     if(r.guard!==3)failures.push('default market support');
     j.hp--;tickRoad179(j,.01);j.hp--;tickRoad179(j,.01);if(r.failed||r.guard!==1)failures.push('market shield');
     j.hp--;tickRoad179(j,.01);if(!r.failed)failures.push('convoy vulnerable');
     j.hp=hp;
    }
    r.failed=false;r.step=3;
    const item=routes179[r.kind][3],before=s[item];
    if(settleRoad179(s,j,true)||s[item]!==before||s.landmarks179)failures.push('death reward');
    if(!settleRoad179(s,j,false)||settleRoad179(s,j,false)||s[item]!==before+payout179(r.kind,tier))failures.push('payout');
    total++;
   }
   return {failures,total,kinds:kinds.size};
  });
  assert.deepEqual(checks,{failures:[],total:100,kinds:8});
  for(const region of [10,2,5,7,1,4,8]){
   await page.evaluate(region=>{
    closePanel();state.journey=null;startExpanse(state,region,1);installRoad179(state,state.journey);refresh();
   },region);
   for(let step=0;step<3;step++){
    const option=await page.evaluate(()=>{
     const j=state.journey,r=j.road179;
     if(r.kind===2&&r.step===2)j.nodes[r.quarry].done=true;
     Object.assign(j,target179(j));
     return Math.max(0,scene179(j)[2]);
    });
    await tap('status');
    if(region===5&&step===2){
     await tap('task179:2-'+((option+1)%3));
     assert.equal(await ev('state.journey.road179.step'),2,'Wrong suspect must not advance the investigation');
    }
    await tap('task179:'+step+'-'+option);
    assert.equal(await ev('state.journey.road179.step'),step+1,'Progress '+region+' / '+step);
   }
  }
  console.log('100 region/risk combinations, 8 touch expeditions, save/reload, legacy travel, failure and payout checks');
  const begin=async region=>page.evaluate(region=>{
   closePanel();state.journey=null;startExpanse(state,region,1);installRoad179(state,state.journey);
   Object.assign(state.journey,target179(state.journey));refresh();
  },region);
  await begin(10);await tap('status');await tap('task179:0-2');
  await ev('Object.assign(state.journey,target179(state.journey))');await tap('status');
  assert.equal(await page.locator('[data-do^="task179"]').count(),0,'Storm cannot skip the patrol');
  await tap('close');
  await ev('state.journey.kills+=2');await tap('status');await tap('task179:1-0');
  assert.equal(await ev('state.journey.road179.step'),2);
  await begin(10);await tap('status');await tap('task179:0-1');
  assert.equal(await ev('fieldCell(target179(state.journey).x,target179(state.journey).z)===state.journey.road179.sites[3]'),true,'Sabotage detour');
  await begin(4);await tap('status');await tap('task179:0-1');
  await ev('Object.assign(state.journey,target179(state.journey));state.journey.road179.support=2');
  await tap('status');await tap('task179:1-3');
  assert.equal(await ev('state.journey.road179.used && validRoad179(state)'),true);
  assert.equal(await page.locator('[data-do="task179:1-3"]').count(),0,'No repeated support');
  await tap('task179:1-0');assert.equal(await ev('state.journey.road179.guard===8 && validRoad179(state)'),true,'Full escort protection');await begin(7);await tap('status');
  const timer=await ev('state.journey.road179.left');
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  assert.equal(await ev('state.journey.road179.left'),timer,'Planning must pause the cave-in');
  await tap('close');
  await ev('state.landmarks179=Array(20).fill(3);state.journey=null;startExpanse(state,0,1);installRoad179(state,state.journey);refresh()');
  assert.equal(await ev('state.journey.road179.step=3;settleRoad179(state,state.journey,false);state.landmarks179[0]'),3,'Regional rank cap');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
