'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  const snap=async name=>{if(process.env.WORLD280_DIR)await p.screenshot({path:path.join(process.env.WORLD280_DIR,name+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const models=await ev(`(()=>{
   function expect(v,label){if(!v)throw Error(label)}
   function reach(s){
    const j=s.journey,m=j.saga;
    for(const t of m.targets){
     const room=j.rooms[t];
     room.seen=true;
     for(const n of room.nodes)n.done=true;
    }
    m.solved=true;
   }
   function full(s){
    const j=s.journey;
    j.room='lair';j.nodes=current(j).nodes;current(j).seen=true;
    for(const n of j.nodes)n.done=true;
    finishRoom(s);
   }
   const s=fresh();s.chapter=10;
   s.town.push({t:'mill',l:1,x:8,z:8,at:0});
   for(const [kind,i] of [['bond',0],['bond',1],['city',0],['contract',28]]){
    expect(sagaLaunch(s,0,kind,i),'start '+kind);
    const j=s.journey,m=j.saga;
    if(m.floors>1){
     reach(s);expect(!earlyAction280(s,j),'premature stage');
     full(s);expect(sagaAdvance(s,'camp'),'crossing');
    }
    expect(!earlyAction280(s,j),'premature target');
    reach(s);
    if(m.needsPuzzle){m.solved=false;expect(!earlyAction280(s,j),'cipher');m.solved=true}
    for(const patch of [{hp:0},{road:{}},{shot:1},{cleared:true},{room:'lair'},{nodes:[{t:'wolf'}]}]){
     const copy={...j,...patch};expect(!earlyReady280(copy),'safety '+JSON.stringify(patch));
    }
    for(const patch of [{risk:true},{watch:true},{replay:true},{kind:'trial'},{kind:'story'},{awarded:true}]){
     expect(!earlyReady280({...j,saga:{...m,...patch}}),'eligibility '+JSON.stringify(patch));
    }
    const before={...s},pay=sagaPay(s,m),bonus=structuredClone(s);
    full(bonus);
    expect(bonus.steel-before.steel===pay.steel+steelYield(j)&&bonus.xp-before.xp===85,'optional extra');
    expect(!earlyAction280(bonus,bonus.journey),'double full');
    expect(!earlyAction280(s,bonus.journey),'different owner');
    expect(earlyAction280(s,j)&&sagaDone(s,0,kind,i)&&!j.rooms.lair.seen,'direct hand-in');
    expect(s.steel-before.steel===pay.steel&&s.xp-before.xp===60,'base pay');
    for(const k of goods)expect(s[k]-before[k]>=pay[k],'restoration '+k);
    expect(!earlyAction280(s,j)&&!sagaClear(s,j)&&!awardSteel(s,j),'no second award');
    s.journey=null;
   }
   expect(s.saga.followers.includes(0),'recruit');
   expect(sagaLaunch(s,0,'contract',28),'replay');reach(s);
   expect(!earlyAction280(s,s.journey),'replay gated');
   return s.saga.books[0];
  })()`);
  assert.deepEqual([models.bond,models.city,models.contract],[[0,1],[0],[28]]);
  console.log('PASS direct and full rewards, bond recruitment, building grant, replay, puzzle, threat, stale actions');
  // Seed one adjacent rescue, then walk the door and reach the fire using real controls.
  const plan=await ev(`(()=>{
   for(let i=0;i<80;i++){
    state=fresh();state.chapter=2;state.sound=false;state.visits=i;
    if(!sagaLaunch(state,0,'contract',8))throw Error('Launch blocked');
    const j=state.journey,t=j.saga.targets[0];
    if(Object.values(current(j).exits).includes(t)){
     closePanel();screen();recenter();
     return [sagaHint(j).op,state.steel,state.xp,sagaPay(state,j.saga).steel];
    }
   }
  })()`);
  assert(plan);
  assert.equal(await ev('earlyAction280(state,state.journey)'),false);
  await tap(plan[0]);
  await p.waitForFunction(()=>state.journey.room===state.journey.saga.targets[0]);
  await tap('status');
  await tap(await ev('sagaHint(state.journey).op'));
  await tap('pledge:steel');
  await p.waitForFunction(()=>earlyReady280(state.journey));
  assert(await ev('!state.journey.rooms.lair.seen&&checkSave(state)'));
  assert.equal(await ev('state.xp'),plan[2]+8,'Camp blessing');
  await ev('save()');await p.reload();await ev('closePanel();screen()');
  const early=p.locator('#hud [data-do="sagaEarly280"]');
  await early.waitFor({state:'visible'});
  assert.equal(await early.getAttribute('aria-label'),'Finish & return');
  assert(await early.evaluate(e=>{
   const a=e.getBoundingClientRect(),b=document.querySelector('#hud .hp').getBoundingClientRect();
   return a.left>=b.right&&a.height>=44&&a.width>=44&&e.scrollWidth<=e.clientWidth+1;
  }),'Early finish fits beside health');
  assert(await ev(`(()=>{
   const j=state.journey;
   runStart41(j,{bonus280:false});
   runTick41(autoGather,.016);
   if(autoGather)return false;
   runStart41(j);
   const resume=autoGather.bonus280;
   stopGather();
   return resume;
  })()`),'Auto pauses at the goal and can resume the bonus route');
  await snap('early');
  await tap('status');
  assert(await ev("modal.innerText.includes('Optional')&&!!modal.querySelector('[data-do=sagaEarly280]')"));
  await tap('close');
  await tap('sagaEarly280');
  assert(await ev('!state.journey&&checkSave(state)&&sagaDone(state,0,"contract",8)'));
  assert.deepEqual(await ev('[state.steel,state.xp]'),[plan[1]+plan[3],plan[2]+8+60]);
  await p.waitForFunction(()=>getComputedStyle(modal.querySelector('.card')).opacity==='1');
  assert.match(await p.locator('#modal header').textContent(),/Mission complete/i);
  await snap('earlyWon');
  await p.reload();assert(await ev('!state.journey&&sagaDone(state,0,"contract",8)'));
  assert.deepEqual(errors,[]);
  console.log('PASS rescue by touch, save before and after direct return, 320px HUD, payout and optional room');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
