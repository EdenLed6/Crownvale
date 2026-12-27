const followRoad=require('./follow-road.cjs');
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const ev=s=>p.evaluate(s),tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)};
  const pin=()=>p.locator('#modal .pinned');
  await p.goto(require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
  await require('./classic16.cjs')(p);
  await tap('realm');await tap('inspect:0');
  assert.equal(await p.locator('#modal .pinPlan').count(),1,'Cannot track the next building level');
  await tap('pinSite:0');await tap('goBack');assert.match(await pin().innerText(),/Highkeep/);
  await tap('close');await p.reload();await tap('realm');assert.match(await pin().innerText(),/Highkeep/);assert.equal(await pin().getAttribute('data-do'),null);await tap('close');await tap('travel');
  await tap('brief:0');await tap('zone:0');await tap('leave');await tap('confirmLeave');
  assert.equal(await pin().count(),0);await tap('close');await tap('realm');assert.match(await pin().innerText(),/Highkeep/);await tap('inspect:0');assert.equal(await ev('modal.querySelector("h2").textContent'),'Highkeep');
  await ev('state.town.push({t:"academy",x:8,z:6,l:1,at:1},{t:"council",x:10,z:-5,l:1,at:1});state.chapter=4;state.steel=9;give(state,cost(300,300,200,200));state.explorations={wood:1,coast:1};management(0)');
  await tap('up:0');assert(await ev('!state.targetPlan&&state.town[0].l===2'));
  await tap('close');await tap('realm');await tap('inspect:5');await tap('station:service');await tap('pinStudy:0');await tap('goBack');
  assert.match(await pin().innerText(),/Seed bank/);await tap('close');await tap('quest');assert.equal(await pin().count(),0);await tap('close');await tap('realm');await tap('inspect:5');await tap('station:service');await tap('pinStudy:0');
  assert(await ev('!state.targetPlan'));
  await tap('pinStudy:0');await ev('state.domain.ink=2;researchHall()');await tap('studyPay:0');
  assert(await ev('!state.targetPlan&&state.domain.known.includes(0)'));
  assert(await ev('!checkSave({...state,targetPlan:"b:700"})&&!checkSave({...state,targetPlan:"t:1"})&&!checkSave({...state,targetPlan:"r:999"})'));
  await ev('closePanel();openPane("realm");openPane("inspect:3");openPane("pinSite:3");openPane("removeSite:2")');
  assert(await ev('state.targetPlan==="b:2"&&checkSave(state)'));
  await ev('state.town[2].l=12;management(2)');assert.equal(await p.locator('.pinPlan').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS pin, reload, supplies, expedition return, upgrade, study, unpin, completed levels, deletion and invalid imports');
 }finally{await browser.close()}
})();
