'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}}),errors=[];
  const ev=expr=>p.evaluate(expr),tap=op=>p.locator('[data-do="'+op+'"]:visible').first().tap({timeout:4000});
  const shot=async name=>{if(process.env.SHOTS270)await p.screenshot({path:path.join(process.env.SHOTS270,'crew-'+name+'.png')})};
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('closePanel();state=fresh();state.sound=false;refresh()');
  await tap('bag');await shot('hero');
  assert.equal(await p.locator('[data-do="hr:companions"]:visible').count(),1,'Hero must include Companions');
  await tap('hr:companions');await shot('first');
  const roster=async n=>{
   assert.equal(await p.locator('.companionPanel270 .partySeats > span').count(),2);
   assert.equal(await p.locator('.companionPanel270 .partySeats .portrait15').count(),n);
   assert.equal(await p.locator('.crewPerks270').count(),Number(n>0));
   assert.equal(await p.locator('.crewMember270 .active270 .crewTalent280').count(),n);
   if(n)assert.match(await p.locator('.crewPerks270').innerText(),new RegExp('\\+'+5*n+'\\s*Case XP','i'));
  };
  await roster(0);
  assert.match(await p.locator('.companionPanel270').innerText(),/chapter 2/i);
  await ev('gameBack()');
  assert(await p.locator('.hrBook').isVisible(),'Back returns to Hero');
  await ev("closePanel();state.chapter=2;screen()");
  await tap('bag');await tap('hr:companions');await tap('sagaList:0:bond');
  assert(await p.locator('[data-do^="sagaShow:0:bond"]').count()>0);
  await ev("closePanel();finishBook270(state,{region:0,kind:'bond',index:0});screen()");
  assert.equal(await ev('travelling270(state)'),0);
  await ev("finishBook270(state,{region:0,kind:'bond',index:1});save();screen()");
  assert.deepEqual(await ev('state.saga.followers'),[0,-1]);
  await tap('bag');await tap('hr:companions');await shot('travelling');
  await roster(1);
  assert.equal(await ev('companionInsight270(state)'),5);
  await tap('sagaJoin:0');
  await roster(0);
  assert.deepEqual(await ev('state.saga.followers'),[-1,-1]);
  assert.deepEqual(await ev('(()=>{const s=structuredClone(state),before=s.wood;companionReturn270(s);return [s.wood-before,companionInsight270(s)]})()'),[1,0]);
  await p.reload();
  assert.deepEqual(await ev('state.saga.followers'),[-1,-1]);
  await ev('closePanel()');await tap('bag');await tap('hr:companions');await shot('town');
  await tap('sagaJoin:0');await p.reload();
  assert.deepEqual(await ev('state.saga.followers'),[0,-1]);
  await ev("closePanel();state.chapter=10;for(let i=0;i<3;i++)Object.assign(state.saga.books[i],{story:8,choice:0,bond:[0,1]});state.saga.followers=[0,1];screen()");
  await tap('bag');await tap('hr:companions');
  await roster(2);
  for(const [width,height] of [[320,568],[640,360],[412,883]]){
   await p.setViewportSize({width,height});
   assert(await ev("modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1"));
   await shot('roster'+width);
  }
  await tap('sagaCompare:2');await tap('sagaSwap:2:0');
  assert.deepEqual(await ev('state.saga.followers'),[2,1]);
  assert.equal(await ev("companionInsight270(state)"),10);
  assert.deepEqual(await ev("[0,1,2].map(i=>caseXP270(state,i))"),[85,110,135]);
  assert(await ev("(()=>{const s=structuredClone(state),before=s.stone;companionReturn270(s);return before===s.stone})()"));
  await ev("closePanel();startWild(state,'wood');refresh();animateWorld(1)");
  assert.equal(await ev('companionModels270.length'),2);
  await ev("action('hr:companions');action('sagaJoin:2')");
  assert.deepEqual(await ev('state.saga.followers'),[2,1]);
  assert.equal(await p.locator('.companionPanel270').count(),0);
  assert(await ev('companionModels270.every(entry=>entry.model.parent===root3&&entry.model.visible)'));
  assert.equal(await ev('Math.round((sight(state.journey)-baseSight250(state.journey))*100)'),150);
  const before=await ev("companionModels270[0].model.position.x");
  await ev("state.journey.x+=1;animateWorld(1.2)");
  assert.notEqual(await ev('companionModels270[0].model.position.x'),before);
  await shot('field');
  assert(await ev(`(()=>{
   const hit=withCrew=>{const s=structuredClone(state);if(!withCrew)s.saga.followers=[-1,-1];
    return heroDamage(s,{hp:10,max:10,x:0,z:0},10)};
   return hit(true)-hit(false)===2;
  })()`));
  await ev("state=fresh();state.chapter=2;state.saga.books[0].bond=[0,1];state.saga.followers=[0,-1];depart(state,0);refresh();animateWorld(2)");
  assert.equal(await ev('companionModels270.length'),1);
  await shot('dungeon');
  await ev('state=fresh();refresh()');assert.equal(await ev('companionModels270.length'),0);
  for(const outcome of ['return','won','fallen']){
   const gain=await ev(`(()=>{
    closePanel();state=fresh();state.sound=false;state.chapter=2;state.saga.books[0].bond=[0,1];
    depart(state,0);refresh();
    state.journey.cleared='${outcome}'!=='return';
    const before=state.wood;
    homecoming('${outcome}'==='fallen');
    return {paid:document.querySelector('.paid17')?.textContent.includes('+1')||false,gain:state.wood-before};
   })()`);
   assert.equal(gain.paid,outcome==='won','Town yield only on victory');
   if(outcome==='won')assert(gain.gain>=1);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS companions, Hero Back, recruitment, assignment, combat, exploration, investigation, models and reload');
 }finally{await browser.close()}
})()
