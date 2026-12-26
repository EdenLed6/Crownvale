'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(4500);
  const errors=[],ev=s=>p.evaluate(s),tap=s=>p.locator(s).tap(),ward=k=>tap('[data-ward7="'+k+'"]'),house=k=>tap('[data-house9="'+k+'"]');
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  async function stage(){
   await ev(`closePanel();state=fresh();state.sound=false;
    state.wards7={day:12,lots:[{job:0,folk:4,since:0,streak:1,short:0,star:1,aid:false},...Array(8).fill(null)],stock:[3,0,0,0,0],colonies9:[{growth:12,era:0,heir:-1,pending:-1},emptyColony9(),emptyColony9()]};
    refresh();save();upgrades()`);
   assert(await ev('checkSave(state)'));
   await tap('.wards7 summary');
  }
  const profile=()=>ev('[state.wood,state.food,state.gold,state.stone,state.wards7]');
  await stage(); const start=await profile();
  await ward('plan:2');await ward('start:2');
  const replaced=await profile();
  await stage();await tap('.settlements9');await house('heir:1');
  const dormant=await profile();
  assert.deepEqual([replaced,dormant],[start,start],'Inspecting a replacement or dormant heir must never spend progress');
  await house('cancel:1');assert.deepEqual(await profile(),start);
  await house('heir:1');await house('accept:1');
  await p.reload();
  assert(await ev('state.wards7.colonies9[0].heir===1&&state.wards7.colonies9[0].growth===0&&checkSave(state)'));
  assert.equal(await ev('settle9(state)'), '');
  await stage();await ward('plan:2');await ward('start:2');await ward('keep:0');assert.deepEqual(await profile(),start);
  await ward('plan:2');await ward('start:2');await ward('replace:2');await p.reload();
  assert(await ev('state.wards7.lots[0].folk===1&&state.wards7.lots[0].star===0&&state.wards7.lots[0].job===2&&state.wards7.stock[0]===3&&checkSave(state)'));
  assert.deepEqual((await profile()).slice(0,4),[44,20,11,30]);
  assert.deepEqual(errors,[]);console.log('PASS C.31/C.33 preview, cancel, confirm, prices, fallback and reloading');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

