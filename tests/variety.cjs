'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=['rules','legends','progress','dungeon','hunt','wild','hero','realm','sagas','archive'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
eval(src+'\n('+test.toString()+')()');
function test(){
 const s=fresh();s.chapter=10;
 s.town=[];s.districts=['east','north'];
 for(let z=-19;z<=13;z+=4.5)for(let x=-14;x<=22&&s.town.length<buildingOrder.length;x+=4.5){
  if(!plot(s,x,z))s.town.push({t:buildingOrder[s.town.length],l:12,x,z,at:200});
 }
 assert.equal(s.town.length,buildingOrder.length);
 assert.equal(typeof sagaRecommend,'function','Cannot recommend varied next assignments');
 const paths=new Set();
 for(let seed=0;seed<192;seed++){
  const nodes=sagaCircuit(seed),room={circuit:true,nodes},near={x:0,z:0};
  assert.equal(nodes.length,6);
  assert.equal(new Set(nodes.map(n=>n.x+','+n.z)).size,6);
  paths.add(nodes.map(n=>n.x+','+n.z).join(';'));
  for(let i=0;i<6;i++){
   assert.equal(sagaCircuitProgress(room),i);
   if(i<5){
    const [x,z]=cardinal[nodes[i].plate];
    assert.equal(Math.sign(nodes[i+1].x-nodes[i].x),x);assert.equal(Math.sign(nodes[i+1].z-nodes[i].z),z);
   }else assert.equal(nodes[i].plate,'end');
   nodes[i].done=true;
  }
  assert.equal(sagaCircuitProgress(room),6);nodes[3].done=false;
  assert(!sagaCircuitCheck(room));assert.equal(sagaCircuitProgress(room),0);
  nodes[5].done=true;assert(!sagaCircuitCheck(room));assert.equal(sagaCircuitProgress(room),0);
 }
 assert(paths.size>=8);
 console.log('PASS 192 spatial circuit checks and resets;',paths.size,'distinct paths');
 let wins=0,stages=0,streak=0,worst=0,last='';
 const ends={},mix={},encounters={},branches={};
 function walk(j){
  stages++;
  const m=j.saga;
  const key=m.tag+'/'+m.end;
  mix[key]=(mix[key]||0)+1;
  ends[m.end]=(ends[m.end]||0)+1;
  const event=m.encounter;
  assert(event&&!event.used);
  const id=event.id;
  encounters[id]=(encounters[id]||0)+1;
  if(encounters[id]===1){
   for(const choice of [0,1]){
    const snapshot=unpackVale(JSON.stringify(s));
    assert(sagaDecide(snapshot,choice));
    assert(!sagaDecide(snapshot,1-choice));
    assert(sagaValid(snapshot));assert.equal(unpackVale(JSON.stringify(snapshot)).journey.saga.encounter.option,choice);
    branches[id+'-'+choice]=true;
   }
  }
  if(stages%3!==0)assert(sagaDecide(s,stages%2));
  for(let step=0;!j.cleared&&!m.stageWon;step++){
   assert(step<500,JSON.stringify({key,room:j.room,tag:m.tag,end:m.end,h:directionHint(j)}));
   const h=directionHint(j);
   if(h.op==='seek'){
    threat(j).done=true;finishRoom(s);
   }else if(h.d){
    Object.assign(j,gateAt(h.d));assert.equal(barred(j,h.d),'',h.op);assert(passage(j,h.d));
   }else if(h.op.startsWith('sagaTarget:')){
    const n=j.nodes[Number(h.op.split(':')[1])];
    assert(n,JSON.stringify({h,room:j.room}));
    j.x=n.x;j.z=n.z;
    if(n.t==='camp')assert(pledge(s,'guard'));else assert(harvest(s,n));
   }else if(h.op==='sagaPuzzle')j.saga.solved=true;
   else assert.fail(h.op);
  }
  assert(!sagaDecide(s,1));
  assert(sagaValid(s));
 }
 while(s.saga.books[11].story<8){
  const r=sagaRegion(s),m=sagaRecommend(s,r);
  assert(m&&wins<672,'Recommendation became stuck');
  assert(!m.replay);
  streak=last===m.objective?streak+1:1;worst=Math.max(streak,worst);last=m.objective;
  assert(sagaLaunch(s,r,m.kind,m.index,m.kind==='story'&&m.index===7?1:-1));
  const j=s.journey;
  while(!j.cleared){
   walk(j);
   if(!j.cleared)assert(sagaAdvance(s,'camp'));
  }
  assert(j.saga.awarded);assert(!sagaClear(s,j));s.journey=null;wins++;
 }
 assert.equal(wins,672);assert.equal(stages,1054);
 assert(worst<=3,'Consecutive identical primary goals '+worst);
 assert(Object.keys(ends).length>=5);
 assert(Object.keys(encounters).length>=8);assert.equal(Object.keys(branches).length,2*Object.keys(encounters).length);
 console.log('PASS assignment recommendations + field choices',{wins,stages,worst,goalsAndEnds:Object.keys(mix).length,ends,encounters,branches:Object.keys(branches).length});
 console.log('Navigation simulation substitutes combat victory and puzzle solutions.');
}

if(process.argv.includes('--touch'))(async()=>{
 const {chromium}=require('playwright');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:360,height:640},isMobile:true,hasTouch:true});
 const faults=[];page.on('pageerror',e=>faults.push(e.message));page.setDefaultTimeout(4500);
 const ev=s=>page.evaluate(s),wait=s=>page.waitForFunction(s);
 try{
  await page.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev(`state.chapter=2;
   sagaLaunch(state,0,'contract',11);
   const walk=state.journey,stage=walk.saga;
   stage.objective=7;sagaFloor(state,walk);sagaLanding(walk,stage.targets[0]);recenter();refresh()`);
  const tap=async i=>page.locator('[data-do="target:'+i+'"]').tap();
  await wait('document.querySelectorAll(".sagaPlate").length===6');
  await tap(5);await wait('current(state.journey).misses===1');
  for(let i=0;i<6;i++){
   if(i===3){
    await page.reload();
    await wait('!!state.journey && !modal.hidden');await page.locator('[data-do="close"]').first().tap();
   }
   await tap(i);await wait('sagaCircuitProgress(current(state.journey))==='+String(i+1));
  }
  assert(await ev('current(state.journey).misses===1 && checkSave(state)'));
  const fixtures=await ev(`(()=>{
   const table={};
   for(let i=0;i<200&&Object.keys(table).length<8;i++){
    const s=fresh();s.chapter=2;s.visits=i;
    sagaLaunch(s,0,'contract',i%40);
    table[s.journey.saga.encounter.id]=i;
   }
   return Object.values(table);
  })()`);
  assert.equal(fixtures.length,8);
  for(const seed of fixtures)for(const option of [0,1]){
   await ev('state=fresh();state.chapter=2;state.visits='+seed+';sagaLaunch(state,0,"contract",'+seed%40+');recenter();refresh();status()');
   await page.locator('.detour91 summary').tap();
   await page.locator('[data-do="sagaOption:'+option+'"]').tap();assert(await ev('!state.journey.saga.encounter.used'));
   await page.locator('[data-do="sagaDecide:'+option+'"]').tap();
   assert(await ev('modal.hidden && state.journey.saga.encounter.option==='+option+' && checkSave(state)'));
  }
  console.log('PASS all 16 tactical choices by touch with save validation');
  assert.deepEqual(faults,[]);
  console.log('PASS six in-world pressure plates, incorrect star, reload mid-route, full chain by touch');
 }catch(e){
  console.error(faults,await ev('JSON.stringify({hint:state.journey&&sagaHint(state.journey),room:state.journey?.room,field:state.journey?.nodes,modal:modal.innerText.slice(0,130)})'));
  throw e;
 }finally{await browser.close()}
})();
