const followRoad=require('./follow-road.cjs');
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:360,height:640},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(12000);
 const ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s),tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)};
 const fits=async()=>assert(await ev('modal.querySelector(".card").scrollWidth<=modal.querySelector(".card").clientWidth+1'),await ev('modal.innerText'));
 try{
  await p.goto(pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  // Start a chapter-two fixture in veteran equipment. Route movement, combat and awards use game controls.
  await ev('state.chapter=2;state.xp=90000;state.blade=5;state.coat=5;refresh()');
  await tap('travel');await tap('quests175');await tap('sagas');await fits();
  await tap('sagaList:0:contract');await tap('sagaList:0:contract:2');await fits();
  await tap('sagaShow:0:contract:2');await fits();
  await tap('sagaList:0:contract:2');await tap('sagaBook:0');await tap('sagaCrew');await fits();
  await tap('sagas');await tap('sagaShow:0:story:0');await fits();await tap('sagaStart:0:story:0:-1');
  await tap('status');await fits();
  assert(await ev('document.querySelectorAll(".sagaMap .cell").length < Object.keys(state.journey.rooms).length'));
  await p.reload();await wait('!!state.journey?.saga && !modal.hidden');await fits();
  await tap('close');
  for(let i=0;i<48;i++){
   const [h,room,c]=await ev('[directionHint(state.journey),state.journey.room,state.journey.cleared]');
   if(c)break;
   await tap('status');
   if(h.d){
    const mapped=await ev('(()=>{const j=state.journey,q=j.rooms[current(j).exits["'+h.d+'"]];return !!(q.seen||q.charted)})()');
    const door=p.locator('.sagaMap [data-do="door:'+h.d+'"]');
    assert.equal(await door.count(),mapped?1:0);
    if(mapped)await door.tap();else{await tap('close');await tap('door:'+h.d)}
   }else await p.locator('.card .cta').first().tap();
   if(h.d)await wait('state.journey?.room!=="'+room+'"');
   else if(h.op==='seek'){
    await wait('!goal');
    const box=await p.locator('[data-do="act"]').boundingBox();
    await p.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await p.mouse.down();
    try{
     await wait('!threat(state.journey)||!enemy(reachable(state.journey)||{})');
    }finally{await p.mouse.up()}
    // A ranged enemy can retreat out of melee reach. Use the map to close again.
   }else if(h.op.startsWith('sagaTarget:'))await wait('state.journey.nodes['+h.op.split(':')[1]+'].done');
   else throw Error(h.op);
  }
  assert(await ev('state.journey.saga.awarded && state.saga.books[0].story===1 && state.steel>0 && storageOK'));
  await tap('status');await tap('leave');assert.equal(await p.locator('#modal [data-do=sagas]').count(),0);await tap('close');await tap('travel');await tap('quests175');await tap('sagas');
  assert(await ev('modal.innerText.includes("1 seal needed")&&modal.innerText.includes("errand, ordeal or new contract")'));await fits();
  await p.reload();assert(await ev('!state.journey && state.saga.books[0].story===1'));
  await ev(`state.chapter=10;state.town[0].l=12;
    for(let i=0;i<11;i++)Object.assign(state.saga.books[i],{story:8,choice:1,bond:[0,1,2,3,4,5,6,7]});
    Object.assign(state.saga.books[11],{story:7,choice:-1,bond:[0,1,2,3,4,5,6,7],city:[0,1,2,3],trial:[0,1,2,3],contract:Array.from({length:32},(_,i)=>i)});
    refresh();sagaPanel()`);
  for(const [width,height] of [[320,568],[780,360],[390,844]]){
   await p.setViewportSize({width,height});
   await fits();
   await tap('sagaShow:11:story:7');await fits();
   assert(await ev('modal.innerText.includes("The Crownless Regent")'));
   await tap('sagaBook:11');await tap('sagaList:11:contract');await fits();
   await tap('sagaShow:11:contract:32');await fits();
   await tap('sagaList:11:contract:0');await tap('sagaBook:11');await tap('sagaCrew');await fits();await tap('sagas');
  }
  await tap('sagaList:11:contract');await tap('sagaShow:11:contract:32');
  await tap('sagaPreview:11:contract:32:risk');await fits();assert(await ev('!state.journey'));
  await tap('sagaStart:11:contract:32:-1:risk');
  assert(await ev('state.journey.saga.risk && state.journey.hp===Math.floor(health(state)*.55)'));
  await p.reload();await wait('state.journey?.saga?.risk && !modal.hidden');await fits();
  assert.deepEqual(errors,[]);
  console.log('PASS saga touch, brief, fog, map navigation, reload, combat, award, advancement, return, finale choices, companions, typed contract stakes and reload at three viewports');
 }catch(e){
  console.error(errors,await ev('JSON.stringify({modal:modal.innerText.slice(0,200),room:state.journey?.room,cue:state.journey&&directionHint(state.journey),hp:state.journey?.hp,save:storageOK})'));
  await p.screenshot({path:'tools/saga-ui-fail.png'});throw e;
 }finally{await browser.close()}
})();
