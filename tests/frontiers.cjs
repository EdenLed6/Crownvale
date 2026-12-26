const followRoad=require('./follow-road.cjs');
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
eval(src+'\n('+test.toString()+')()');
function test(){
 assert.equal(Object.keys(wildRegions).length,12);
 const state=fresh();
 for(const k of frontierKeys)assert(!startWild(state,k));
 state.chapter=2;
 for(const k of frontierKeys)for(let run=0;run<2;run++){
  assert(startWild(state,k));
  const j=state.journey;
  assert.equal(j.run,run);
  assert(checkSave(JSON.parse(JSON.stringify(state))));
  const a=wildObjective(j),goal=j.nodes.find(n=>n.t==='landing'||n.final);
  assert(a.n&&goal&&!inSight(j,goal));
  if(k==='frost'){j.hp-=24;assert.equal(j.hp,health(state)-24)}
  const oldSight=sight(j),step=()=>updateWild(j,.1);
  const go=n=>{j.x=n.x;j.z=n.z;step()};
  go(goal);assert(!wildUse(state,goal)&&!j.cleared,'No shortcut '+k);
  const clone=JSON.parse(JSON.stringify(j));
  clone.nodes.splice(clone.nodes.findIndex(n=>n.stage===0),1);
  assert(!validWild(clone));
  let progress=0;
  while(!j.cleared&&progress++<30){
   const n=wildObjective(j).n;
   assert(n&&Number.isFinite(n.x+n.z),k);
   go(n);
   if(enemy(n)){j.cool=0;n.hp=1;assert(attack(state,n))}
   else{
    if(n.t==='landing'&&j.rescued){assert(!j.cleared);for(let t=0;t<120;t++)step()}
    if(k==='isles'&&n.t==='landing'){for(let i=0;i<65&&Math.sin(j.clock*.53)>0;i++)step();assert(Math.sin(j.clock*.53)<=0)}
    wildUse(state,n);
    if(k==='frost'&&n.stage===0)assert.equal(j.hp,health(state)-12);
   }
   assert(checkSave(JSON.parse(JSON.stringify(state))),'Save after checkpoint '+k);
  }
  assert(j.cleared,'Finish '+k);
  assert.equal(state.explorations[k],run+1);
  assert(!finishWild(state));assert.equal(landTotal(state),0);
  assert(Number.isFinite(oldSight+sight(j)));
  state.journey=null;
 }
 console.log('PASS 18 new wilderness runs, 9 climates, first/repeat rewards, alternate routes, gated exits, checkpoint saves, migration and legacy keys');
}

async function checkFields(){
 const {chromium}=require('playwright');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const tap=async op=>{await p.locator('[data-do="'+op+'"]:visible').last().tap({timeout:4500});await followRoad(p,op)};
  await p.evaluate(()=>{state=fresh();state.sound=false;state.chapter=2;action('outdoors')});
  assert.equal(await p.locator('.contract').count(),12);
  await tap('wildBrief:frost');await tap('wild:frost');
  assert.equal(await p.evaluate(()=>state.journey.wild),'frost');
  await tap('status');
  assert(await p.locator('#atlas').isVisible());
  await tap('close');
  const log=await p.evaluate(()=>{
   const report=[];
   for(const k of frontierKeys){
    state.journey=null;
    startWild(state,k);recenter();refresh();
    const j=state.journey;
    const task=wildObjective(j);
    animateWorld(.051);
    const visible=actors.every(({obj,n})=>obj.visible===!!inSight(j,n));
    const p=wildRegions[k].region;
    const palette=veilMat.uniforms.base.value.getHex()===sagaStyles[p].water;
    const text=document.querySelector('#taskLine').textContent;
    const valid=checkSave(JSON.parse(JSON.stringify(state)));
    report.push([k,visible,palette,text.includes(task.text),valid]);
   }
   state.journey=null;startWild(state,'frost');recenter();refresh();
   const j=state.journey,target=wildObjective(j).n;
   j.x=target.x;j.z=target.z;updateWild(j,.05);interact(target);
   return report;
  });
  assert(log.every(([,visible,palette,task,valid])=>visible&&palette&&task&&valid),JSON.stringify(log));
  await p.reload();
  assert(await p.evaluate(()=>state.journey?.wild==='frost'&&state.journey.found===1));
  const insight=await p.evaluate(()=>{
   const before=state.domain.ink;
   for(let i=0;i<2;i++){
    if(i){state.journey=null;startWild(state,'frost');recenter();refresh()}
    const j=state.journey;
    for(let k=0;k<5&&!j.cleared;k++){
     const n=wildObjective(j).n;
     j.x=n.x;j.z=n.z;updateWild(j,.08);interact(n);
    }
    if(!j.cleared||!modal.textContent.includes('Rime lens'))throw Error('Frostmere claim');
    closePanel();
   }
   return [state.domain.ink-before,state.explorations.frost,frontierCount(state),landTotal(state)];
  });
  assert.deepEqual(insight,[2,2,1,0]);
  assert.deepEqual(errors,[]);
  console.log('PASS 12 route cards, touch launch, map, 9 regional WebGL palettes and first-frame visibility, reload after the first lantern');
 }finally{await browser.close()}
}
checkFields().catch(e=>{console.error(e);process.exitCode=1});
