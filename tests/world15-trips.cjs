'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(3600);
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap(),body=()=>p.locator('#modal').innerText();
  const shot=async k=>{if(process.env.WORLD15_DIR)await p.screenshot({path:path.join(process.env.WORLD15_DIR,'world15-'+k+'.png')})};
  await tap('travel');await tap('outdoors');
  await tap('quests175');await tap('sagas');assert.equal(await p.locator('.sagaSheet [data-do=sagaCrew]').count(),1);await tap('close');
  await tap('wildBrief:frost');assert.match(await body(),/Finish royal chapter 2/i);assert.equal(await ev('state.journey'),null);
  await tap('dismissWorld');await tap('expeditions');await shot('map');await tap('country:0');await shot('land');
  assert.match(await body(),/boss attack/i);
  await ev('closePanel();state=fresh();state.chapter=2;state.trackedQuest="pale";refresh();worldAtlas()');
  await tap('brief:0');await shot('hunt');assert.match(await body(),/Pack Leader/);
  await tap('wolf11');assert.match(await body(),/Starsteel/);
  await ev('closePanel();state=fresh();state.chapter=2;state.food=17;refresh();oathBoard()');
  assert.equal(await p.locator('[data-do=market]:visible').count(),1);
  await ev('state.food=18;oathBoard()');assert.equal(await p.locator('[data-do=market]:visible').count(),0);
  await ev('state.chapter=10;trialsPanel()');await tap('previewTrial15:0');assert.match(await body(),/\+4 damage/);assert.ok(await ev('!state.journey'));
  await ev('closePanel();depart(state,1);startRoad();Object.assign(state.journey.road,{stage:1,progress:.5,seed:0});state.journey.hp=roadEvent().qty;roadView()');
  assert.equal(await p.locator('[data-do=cutRoad]').isDisabled(),true);
  assert.match(await p.locator('[data-do=cutRoad]').innerText(),/need/i);
  await ev('state.journey.hp++;roadView()');await shot('crossing');
  await tap('cutRoad');assert.equal(await ev('state.journey.hp'),1);
  await ev('roadAction("roadPause");roadAction("turnHome");state=fresh();state.chapter=2;depart(state,0,true);startItinerary11(state,state.journey);homecoming();closePanel();questPanel()');
  assert.match(await ev('modal.textContent'),/Pale King.*Missed/);
  assert.ok(await ev('checkSave(state)'));
  await ev('closePanel();state=fresh();Object.assign(state,{chapter:2,trackedQuest:"job0-0-0",jobs41:{done:[],pins:["job0-2-0"]}});depart(state,0);startItinerary11(state,state.journey);state.journey.kills=2;updateJobs41(state);homecoming()');
  assert.match(await ev('travelLedger11(state)'),/✓ Defeat 2 foes.*× Read paw prints/);
  assert.ok(await ev('checkSave(state)&&!validItinerary11({...state,log11:[{...state.log11[0],awards:"111"}]})'));
  assert.ok(await ev('delete state.log11[0].mission;delete state.log11[0].orders;delete state.log11[0].awards;checkSave(state)&&!travelLedger11(state).includes("XP")'));
  assert.deepEqual(errors,[]);
  console.log('PASS three map toolbars, locked detail, danger preview, hunt and normal, trial, low health route, ledger');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
