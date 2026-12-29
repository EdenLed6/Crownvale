'use strict';
// Manual launch only. Continue an earned export using the UI, including import, walking, combat and puzzle hints.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const real=require('./realtime28.cjs'),serve=require('../tools/serve.cjs');
const [input,tag='journey28',length='2700']=process.argv.slice(2);
const watch=process.argv.includes('--watch');
const saved=fs.readFileSync(input,'utf8');
assert(/^[a-z0-9-]+$/i.test(tag)&&Number(length)>0);
(async()=>{
 const host=serve().listen(0,'127.0.0.1');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--enable-precise-memory-info']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 p.setDefaultTimeout(15000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s),loc=k=>p.locator('[data-do="'+k+'"]:visible').last();
 let taps=0,dodges=0,rooms=0,battles=0,wins=0,losses=0,stages=0,puzzles=0,upgrades=0;
 const tap=async k=>{await loc(k).tap();taps++};
 const started=performance.now(),elapsed=()=>Math.round((performance.now()-started)/1000);
 const progress=()=>ev('({book:sagaRegion(state),story:state.saga.books[sagaRegion(state)].story,win:state.hero.wins,loot:state.hero.bag.length,level:level(state),steel:state.steel,wood:state.wood,stone:state.stone,health:health(state),power:power(state),potion:state.potion,active:Math.round(state.activeMs/1000),storageOK})');
 const snap=async suffix=>p.screenshot({path:'qa/'+tag+'-'+suffix+'.png'});
 async function fight(){
  battles++;
  await wait('!goal||!modal.hidden||!state.journey');
  if(!await ev('modal.hidden&&state.journey&&threat(state.journey)&&enemy(reachable(state.journey)||{})'))return;
  const [a,d]=await Promise.all(['act','evade'].map(k=>loc(k).boundingBox()));
  await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();
  try{
   for(let action=0;action<40;action++){
    const trigger=await wait(`(()=>{
     const j=state.journey;
     if(!j||!modal.hidden||!threat(j)||!enemy(reachable(j)||{}))return 'stop';
     if(document.querySelector('.dodge.counter')&&!j.roll)return 'evade';
     if(j.hp<health(state)*.28&&state.potion)return 'heal';
     return false;
    })()`);
    const event=await trigger.jsonValue();await trigger.dispose();
    if(event==='stop')return;
    if(event==='evade'){await p.touchscreen.tap(d.x+d.width/2,d.y+d.height/2);dodges++}
    else await tap('drink');
   }
   throw Error('Combat action limit');
  }finally{await p.mouse.up()}
 }
 async function puzzle(){
  puzzles++;
  for(let i=0;i<120;i++){
   if(await loc('vaultClaim').count()){await tap('vaultClaim');return}
   await tap('vaultHint');await p.locator('.dvBoard .focus').tap();
  }
  throw Error('Puzzle exceeded hint budget');
 }
 async function expedition(){
  await tap('travel');await tap('quests175');await tap('sagas');
  const r=[11,0,7,4,8,3,6,2,10,5,1,9][wins%12],f=(wins+Math.floor(wins/12))%4;
  if(watch){
   if(r!==11){await tap('sagaAtlas');await tap('sagaBook:'+r)}
   await tap('sagaWatch:'+r);
  }
  const next=watch?loc('sagaVow:'+r+':'+f):p.locator('.sagaNext [data-do]');
  if(!await next.count())throw Error('Frontier blocked: '+await p.locator('#modal').innerText());
  const id=await next.getAttribute('data-do');
  await next.tap();
  if(id.endsWith(':story:7'))await tap(id.replace('sagaShow:','sagaPreview:')+':0');
  const start=watch?loc('sagaLight:'+r+':'+f):p.locator('#modal [data-do^="sagaStart:"]').first();
  const command=await start.getAttribute('data-do');
  const t=elapsed(),doors=rooms;
  await start.tap();await real.travel(p,command);
  if(!wins)await snap('arrival');
  for(let turn=0;turn<600;turn++){
   const x=await ev(`(()=>{
    const j=state.journey;
    if(!j)return {lost:true};
    const m=j.saga;
    return {room:j.room,h:sagaHint(j),event:sagaCanDecide(j)?m.encounter.id:-1,won:j.cleared,
      modal:!modal.hidden,hp:j.hp,full:health(state),floor:m.floor,tag:m.tag,end:m.end,turns:j.turns};
   })()`);
   if(turn&&turn%45===0)console.log('Progress',elapsed(),turn,x.room,x.tag,x.floor,x.h.text,x.hp);
   if(x.lost){losses++;console.log('Defeat',id,elapsed());await tap('close');return}
   if(x.modal){
    if(await loc('pledge:guard').count())await tap(x.hp<x.full*.85?'pledge:guard':'pledge:steel');
    else if(await loc('safeGold').count()){await tap((wins%2)?'pickLock':'safeGold');await tap('close')}
    else throw Error('Unexpected panel '+await p.locator('#modal').innerText());
    continue;
   }
   if(x.won){
    if(watch){assert(await ev('!!(state.saga.books['+r+'].watch&(1<<'+f+'))'));await snap('won'+wins)}
    assert(await ev('state.journey.saga.awarded&&storageOK'));
    await tap('status');await tap('leave');await tap('close');
    wins++;stages+=x.floor+1;
    console.log('WIN',JSON.stringify({id,elapsed:elapsed(),seconds:elapsed()-t,floors:x.floor+1,rooms:rooms-doors,tag:x.tag,end:x.end,hp:x.hp,...await progress()}));return;
   }
   await tap('status');
   if(x.event>=0){
    if(!wins)await snap('map');
    await p.locator('.detour91 summary').tap();
    await tap('sagaOption:'+((wins+x.event+x.floor)%2));
    await tap('sagaDecide:'+((wins+x.event+x.floor)%2));continue;
   }
   const {op,d}=x.h;
   if(d){
    const known=p.locator('.sagaMap [data-do="'+op+'"]');
    if(await known.count())await known.tap();else{await tap('close');await tap(op)}
    rooms++;
    await wait('!state.journey||state.journey.room!=='+JSON.stringify(x.room));
   }else{
    await p.locator('#modal [data-do="'+op+'"]').first().tap();
    if(op==='seek')await fight();
    else if(op==='sagaPuzzle')await puzzle();
    else if(op==='sagaCross')await tap('sagaMarch:'+(x.hp<x.full*.65?'camp':'arm'));
    else if(op.startsWith('sagaTarget:'))await wait('!state.journey||!modal.hidden||state.journey.nodes['+op.split(':')[1]+'].done');
    else throw Error('Unsupported action '+op);
   }
  }
  throw Error('Too many turns');
 }
 async function town(){
  await tap('realm');await tap('viewSites:ready');
  const site=p.locator('#modal .site.ready').first();
  if(await site.count()){
   await site.tap();const upgrade=p.locator('#modal [data-do^="up:"]:enabled');
   if(await upgrade.count()){await upgrade.tap();await p.locator('.receipt').waitFor();upgrades++}
  }
  await tap('close');
 }
 try{
  await real.observe(p,tag);
  await p.goto('http://127.0.0.1:'+host.address().port+'/');await wait('navigator.serviceWorker.controller&&window.gameBack');
  await p.context().setOffline(true);await p.reload();
  await tap('settings');await tap('records');await p.locator('#saveText').fill(saved);
  await tap('readSave');await tap('commitSave');assert(await ev('modal.hidden&&state.chapter===10'));
  console.log('START',JSON.stringify(await progress()));
  while(elapsed()<+length&&(!watch||wins<48)){
   await expedition();assert(losses<4,'Repeated defeat');
   if(!watch&&wins%2===1)await town();
   await real.exportTown(p,tag);
   if(wins&&wins%(watch?2:6)===0){
    const before=await progress();
    await p.reload();await wait('window.gameBack&&modal.hidden');
    const after=await progress();delete before.active;delete after.active;
    assert.deepEqual(after,before);
    console.log('RESTORED',elapsed(),wins);
   }
   assert.deepEqual(errors,[]);
  }
  assert(wins>0);
  console.log('PASS',JSON.stringify({elapsed:elapsed(),wins,losses,stages,rooms,battles,dodges,taps,puzzles,upgrades,...await progress()}));
 }catch(e){
  console.error(e,errors);
  console.log(await ev('JSON.stringify({room:state.journey?.room,objective:state.journey?.saga&&sagaHint(state.journey),x:state.journey?.x,z:state.journey?.z,goal,modal:modal.innerText.slice(0,250),toast:$("toast").innerText})'));
  await snap('failure');process.exitCode=1;
 }finally{await browser.close();host.close()}
})();
