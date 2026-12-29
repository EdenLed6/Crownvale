'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
const rescue270=async(p,route)=>{
 const act=k=>p.locator('[data-rescue="'+k+'"]').tap();
 await act('cloth1');await act('left');await act('right');await act('right');
 await act(route);
 for(const move of {stealth:['wait','cross','cross','wait','cross'],talk:['letter','gate'],duel:['guard','thrust','evade','thrust']}[route])await act(move);
 await act('short');await act('long');await act('short');
};
module.exports=rescue270;
if(require.main===module)(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
  const ev=t=>p.evaluate(t),act=k=>p.locator('[data-rescue="'+k+'"]').tap();
  p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const start=async()=>{
   await ev("closePanel();state=fresh();state.sound=false;state.trackedQuest='case0';caseFiles(state)[0].mask=63;screen();casePanel(0)");
   await p.locator('[data-solve]').tap();await p.locator('[data-answer="1"]').tap();
   assert.equal(await ev('caseRecord(state,0).trail270?.step'),0,'Deduction unlocks the tailor before the reward');
  };
  const shot=async name=>{if(process.env.SHOTS270)await p.screenshot({animations:'disabled',path:path.join(process.env.SHOTS270,name+'.png')})};
  for(const [route,w,h] of [['talk',320,568],['stealth',568,320],['duel',390,844]]){
   await p.setViewportSize({width:w,height:h});
   await start();await act('cloth0');await shot('tailor'+w);
   assert(await ev("checkSave(state)&&!resolveCase(state,0,1)&&!caseRecord(state,0).choice"));
   const stock={stealth:'stone',talk:'food',duel:'gold'}[route],before=await ev('state.'+stock);
   assert(await ev("modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1&&[...modal.querySelectorAll('[data-rescue]')].every(el=>el.getBoundingClientRect().width>=44&&el.getBoundingClientRect().height>=44)"));
   await rescue270(p,route);
   assert.equal(await ev('caseRecord(state,0).trail270.step'),4);await shot('landing'+w);
   assert(await ev('checkSave(state)'));
   await p.locator('[data-fate="2"]').tap();
   assert(await ev("modal.querySelector('[data-seal15]').getBoundingClientRect().bottom <= innerHeight"),"Seal decision visible after choice");
   await p.locator('[data-seal15]').tap();
   assert.deepEqual(await ev('[caseRecord(state,0).choice,state.xp,checkSave(state)]'),[2,75,true]);
   assert.equal(await ev('state.'+stock),before+8);
   assert(await ev('!resolveCase(state,0,1)'));
   assert.equal(await ev('state.'+stock),before+8);
  }
  await ev("closePanel();state=fresh();state.sound=false;Object.assign(caseFiles(state)[0],{mask:63,room:1,choice:2});state.xp=75;screen();casePanel(0)");
  await p.locator('[data-recall270]').tap();
  assert(await ev("checkSave(state)&&caseRecord(state,0).choice===2"));
  await rescue270(p,'talk');
  assert.deepEqual(await ev('[caseRecord(state,0).choice,state.xp,state.food,checkSave(state)]'),[2,75,24,true]);
  assert.equal(await p.locator('[data-fate],[data-seal15],[data-recall270]').count(),0,'Older cases cannot be awarded twice');
  await start();await act('cloth1');await act('left');await shot('tracks');
  await p.reload();await ev('casePanel(0)');
  assert.equal(await ev('caseRecord(state,0).trail270.beat'),1);
  await act('right');await act('right');await act('stealth');await act('cross');
  assert.equal(await ev('caseRecord(state,0).trail270.beat'),0,'Guard spotted us');
  await shot('camp');await act('change');await act('duel');await act('guard');await shot('duel');
  assert(await ev("(()=>{const clone=JSON.parse(JSON.stringify(state));clone.inquiries[0].trail270.step=90;return !checkSave(clone)})()"));
  for(const [width,height] of [[360,780],[640,360]]){
   await p.setViewportSize({width,height});await start();
   await ev("closePanel();state.chapter=2;screen();worldAtlas()");
   const stops=new Set();
   for(const [place,moves] of [['Thimble Row',['cloth1']],['Cart road',['left','right','right']],['Reed camp',['talk','letter','gate']],['Watch tent',['short','long','short']],['Mill landing',[]]]){
    const pin=p.locator('.cvChart [data-place179="case0"]');
    assert.equal(await pin.getAttribute('aria-label'),'Tracked quest, '+place+', The empty bed');
    assert.equal(await pin.getAttribute('data-stop270'),String(stops.size));
    stops.add(await pin.evaluate(x=>[x.style.left,x.style.top].join('/')));
    await shot('map'+width+'x'+stops.size);
    await pin.tap();assert.equal(await p.locator('.caseIdentity15').innerText(),place);
    for(const move of moves)await act(move);
    await p.locator('#modal .headrow [data-do=close]').tap();
   }
   assert.equal(stops.size,5,'Each location has its own map position');
  }
  assert.deepEqual(errors,[]);console.log('PASS original clues, tailor, tracks, stealth, parley, duel, rescue, persistence, legacy recall, four resource and XP checks and all five moving map pins');
 }finally{await b.close()}
})()
