'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[],ev=q=>p.evaluate(q),get=k=>p.locator(k.startsWith('@')?k.slice(1):'[data-do="'+k+'"]:visible').last();
  const tap=async k=>{await get(k).tap();assert.deepEqual(errors,[])};
  const snap=async note=>{
   if(process.env.CROWNVALE_15_SHOTS)await p.screenshot({path:path.join(process.env.CROWNVALE_15_SHOTS,'hero15-'+note+'.png'),animations:'disabled'});
   assert.deepEqual(errors,[],note);
   assert(await ev('!modal.hidden&&modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'),note+' overflow');
  };
  p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const fixture=()=>ev(`closePanel();state=fresh();state.chapter=10;state.sound=false;state.town.push({t:'forge',x:6,z:-3,l:4,at:1},{t:'barracks',x:9,z:4,l:1,at:1},{t:'academy',x:8,z:6,l:1,at:1},{t:'alchemist',x:7,z:3,l:1,at:1});
   state.outlands=Array(20).fill(1);Object.assign(state.hero,{lands:1,dust:58,wins:30,marks:1});
   state.steel=90;state.domain.ink=150;state.domain.bars=78;give(state,cost(500,500,500,500));
   state.wards7={day:4,stock:[12,12,12,12,12],lots:[{job:0,folk:1,short:0,streak:1,since:0,star:1,aid:false},...Array(8).fill(null)]};refresh()`);
  await tap('bag');await snap('arrival');
  assert.match(await get('hr:slot:0').innerText(),/starter/i);
  await tap('hr:slot:0');assert.match(await ev('modal.innerText'),/Starter blade/i);await tap('hr:back');await tap('hr:relics');await snap('discoveries');
  assert.equal(await p.locator('.relicRow42:visible').count(),0);await tap('close');
  await tap('catalog');await tap('catalog:filter-2');await p.locator('#craftSearch').fill('bow');await snap('bow');
  await tap('catalog:ready');await snap('hidden');await tap('catalog:showlocked');assert.equal(await p.locator('#craftSearch').inputValue(),'bow');assert.equal(await ev('modal.querySelector(".craftBook").group'),2);
  await p.locator('#craftSearch').fill('unlisted-name');assert.equal(await p.locator('.craftTile').count(),0);
  await fixture();await tap('catalog');await tap('catalog:filter-4');await tap('@.runes6 summary');
  const special=async()=>{
   assert.equal(await p.locator('#craftDetail .cta:visible').count(),0);
   assert.equal(await p.locator('#craftList .craftTile:visible').count(),0);
  };
  for(let i=0;i<10;i++){
   await tap('@[data-rune="view:'+i+'"]');await special();
   assert((await get('@[data-rune="make:'+i+'"]').innerText()).includes(await ev('dies6['+i+'][0]')));
  }
  await tap('@[data-rune="view:3"]');await snap('rune');await tap('@[data-rune="make:3"]');await tap('@[data-rune="set:3"]');await special();
  await tap('@.runes6 summary');await tap('@.relics7 summary');
  for(let i=0;i<5;i++){
   await tap('@[data-house7="'+i+'"]');
   for(let j=0;j<2;j++){
    await tap('@[data-piece15="'+j+'"]');await special();
    assert.equal(await p.locator('.relics7 [data-smith7]').count(),1);
    assert.equal(await p.locator('[data-smith7="'+(2*i+j)+'"]').count(),1);
   }
  }
  await tap('@[data-house7="0"]');await snap('masterwork');await tap('@[data-smith7="0"]');await tap('@.relics7 summary');
  assert(await p.locator('#craftDetail .cta').isVisible());
  await tap('catalog:filter-2');await tap('catalog:pick-g10');await snap('craft');await tap('catalog:make-g10');await snap('bagged');
  assert.equal(await ev('heroKit(state).wear[0]'),-1);
  await tap('close');await tap('bag');await snap('kit');await tap('hr:slot:0');await tap('hr:item:10');
  const rect=await get('hr:equip:10').boundingBox();await tap('hr:equip:10');await snap('worn');
  await p.touchscreen.tap(rect.x+rect.width/2,rect.y+rect.height/2);
  assert.equal(await ev('heroWeapon(state)'),3);
  await tap('close');await tap('bag');await tap('hr:kit:1');await tap('hr:undoKit:0');assert.equal(await ev('heroKit(state).wear[0]'),10);
  await tap('close');await ev('smithy()');await tap('hr:catalog');await snap('filter');
  await tap('hr:item:0');assert.equal(await p.locator('[data-do="hr:confirm:0"]').count(),0);assert.match(await ev('modal.innerText'),/Masterwork protected/);
  await tap('hr:back');await tap('hr:item:10');
  const initial=await ev('state.hero.dust');
  for(const kind of ['gem','enchant'])for(let i=0;i<3;i++)await tap('hr:'+kind+':10:'+i);
  assert.equal(await ev('state.hero.dust'),initial);
  await tap('hr:gem:10:0');await snap('gem');await tap('hr:apply:10:0:gem');assert.equal(await ev('state.hero.dust'),initial-2);
  await tap('hr:gem:10:1');await snap('pearl');await tap('hr:apply:10:1:gem');assert.equal(await ev('state.hero.dust'),initial-4);
  await tap('close');await ev('trainingPanel()');await snap('points');await tap('hr:tree');await tap('hr:learn:0');await tap('hr:tree:0:2');await tap('hr:learn:2');await tap('hr:tree:0:4');await tap('hr:learn:4');await snap('skill');
  await tap('hr:bar');await snap('arts');assert.match(await get('hr:bind:0:2').innerText(),/Swap 1 ↔ 3/i);await tap('hr:bind:0:2');
  assert.deepEqual(await ev('heroKit(state).bar'),[2,1,0,-1]);
  await tap('hr:tree');await tap('hr:forget:0');await snap('retrain');await tap('hr:tree');assert.equal(await ev('state.hero.skills.length'),3);
  const gold=await ev('state.gold');await tap('hr:forget:0');await tap('hr:reset:0');
  assert.equal(await ev('state.gold'),gold-5);assert(await ev("state.hero.kits.every(k=>k.bar.join()==='0,1,-1,-1')"));
  await fixture();await p.setViewportSize({width:320,height:568});await tap('learn');await tap('studyPay:0');await tap('study:1');await tap('@.fit15');await snap('fork');
  assert.match(await ev('modal.innerText'),/Either unlocks Furrows/);
  assert(await ev(`[1,2,3].every(n=>{const r=modal.querySelector('[data-do="study:'+n+'"]').getBoundingClientRect(),m=modal.querySelector('.researchMap').getBoundingClientRect();return r.height>=44&&r.left>=m.left&&r.right<=m.right&&r.top>=m.top&&r.bottom<=m.bottom})`),'both branches and merge in view');
  await tap('pinStudy:1');assert(await p.locator('.pinned15').isVisible());await tap('close');
  await tap('realm');await tap('inspect:7');await tap('station:service');await tap('@.fit15');await snap('academy');
  assert(await p.locator('.pinned15').isVisible());
  await tap('study:2');await tap('study:1');await tap('@.fit15');
  assert.equal(await p.locator('.studyVault').count(),1);
  assert(await ev("modal.querySelector('.studySelection .cta').getBoundingClientRect().bottom<=modal.querySelector('.card').getBoundingClientRect().bottom"));
  await tap('station:upgrade');assert.equal(await p.locator('.studyVault,.schoolMenu15').count(),0);await tap('close');
  await tap('catalog');await get('@#craftSearch').fill('medicine');await snap('missing');
  await tap('close');await ev('state.domain.known.push(64);refresh()');await tap('catalog');await get('@#craftSearch').fill('medicine');await tap('catalog:pick-r64');await tap('@[data-batch10="5"]');await snap('brew');
  assert.match(await ev('modal.innerText'),/5 batches = 5 tonics/);const pot=await ev('state.potion');await tap('catalog:make-r64');assert.equal(await ev('state.potion'),pot+5);
  console.log('PASS hero15 touch: 10 runes, 10 masterwork choices, protected gear, starter, kits, craft filters, batch, preview, replacement, art swap, retrain and compact research');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
