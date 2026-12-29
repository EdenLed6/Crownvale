'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}), errors=[];
  p.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/guide31-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.0/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  await tap('quest');
  assert.equal(await p.locator('[data-track="main"][aria-pressed=true]').count(),1,'Show the tracked objective in the quest journal');
  assert((await ev('modal.innerText')).split(/\s+/).length<36);
  await shot('first');
  const track=async key=>p.locator('[data-track="'+key+'"]').tap();
  const sides=async()=>{await p.locator('[data-tab161=available]').tap();assert(await p.locator('.sideQuests summary').isVisible())};
  await sides();
  assert(await p.locator('[data-track="pale"]').isDisabled());
  await track('moon');
  assert.equal(await ev('state.trackedQuest'),'moon');
  assert.equal(await p.locator('[data-track][aria-pressed=true]').count(),1);
  await shot('sides');
  await p.reload();assert.equal(await ev('state.trackedQuest'),'moon');
  assert.match(await ev('hud.querySelector(".quest").innerText'),/ninth stone/i);
  await tap('travel');assert.equal(await ev('modal.querySelector(".cvPin[data-rank175=primary]").dataset.do'),'nine');
  await tap('close');
  await ev('state.moon=true;state.chapter=1;screen()');
  await tap('travel');
  assert.deepEqual(await ev('[...modal.querySelectorAll(".questArea")].map(b=>b.dataset.do)'),['brief:0']);
  await shot('region');
  await tap('close');await ev('state.chapter=2;screen()');
  await tap('quest');await sides();await track('pale');await tap('close');
  await tap('travel');
  assert.equal(await ev('modal.querySelector(".cvPin[data-rank175=primary]").dataset.do'),'brief:0');
  assert.equal(await p.locator('.questArea').count(),0,'Normal Briarwood trip must not be marked for Pale King');
  await tap('close');await tap('quest');await track('main');await tap('close');
  await ev('state.chapter=4;state.town.push({t:"quarry",x:6,z:4,l:1,at:1});state.explorations={wood:1};screen()');
  await tap('travel');assert.equal(await ev('modal.querySelector(".questRoute").dataset.do'),'outdoors');await tap('outdoors');
  assert.deepEqual(await ev('[...modal.querySelectorAll(".questArea")].map(b=>b.dataset.do)'),['wildBrief:coast','wildBrief:dunes']);
  await shot('wild');await tap('close');
  for(const [width,height] of [[320,568],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   const issues=await p.evaluate(()=>{
    const issues=[];
    closePanel();
    state=fresh();state.chapter=2;screen();
    const quest=hud.querySelector('.quest');
    if(!quest.innerText.includes('0/3'))issues.push(['progress',innerHeight]);
    if(!quest.innerText.includes('Build › Industry'))issues.push(['craftTab',quest.innerText]);
    if(quest.getBoundingClientRect().right>hud.querySelector('.tools').getBoundingClientRect().left)issues.push('overlap');
    for(let i=0;i<=10;i++){
     state=fresh();state.chapter=i;questPanel();
     selectTab161('active');
     const card=modal.firstElementChild;
     if(card.scrollWidth>card.clientWidth+1||card.querySelector('[data-do]:not([data-do=close]):not([data-do=claim])'))issues.push(i);
     for(const b of card.querySelectorAll('[data-track]')){
      selectTab161(b.dataset.track==='main'?'active':'available');
      if(b.closest('details'))b.closest('details').open=true;
      b.scrollIntoView({block:'center'});
      const rect=b.getBoundingClientRect(),hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      if(rect.height<44||!b.contains(hit))issues.push([i,b.dataset.track]);
     }
    }
    return issues;
   });assert.deepEqual(issues,[]);
  }
  const guides=await p.evaluate(()=>{
   const s=fresh(),results=[];
   s.trackedQuest='invalid';
   for(const chapter of [1,3,5,8]){s.chapter=chapter;results.push(activeQuest(s).areas.join(','))}
   s.chapter=2;s.blade=1;results.push(activeQuest(s).title);s.blade=0;
   s.chapter=7;results.push(activeQuest(s).where);
   s.town.push({t:'forge',l:1});results.push(activeQuest(s).where);
   s.town.at(-1).l=2;results.push(activeQuest(s).where);
   s.blade=2;results.push(activeQuest(s).title);
   s.chapter=9;s.town[0].l=2;s.explorations={wood:1,coast:1};
   results.push(activeQuest(s).areas.join(','));
   s.explorations.dunes=1;results.push(activeQuest(s).where);
   s.trackedQuest='bells';results.push(activeQuest(s).key);
   s.chapter=10;results.push(activeQuest(s).tool);
   s.medals=[3,3,3,3];results.push(activeQuest(s).tool);
   s.saga.books.forEach(b=>b.story=8);s.town[0].l=12;results.push(activeQuest(s).progress);
   return results;
  });
  assert.deepEqual(guides,['zone:0','zone:1','zone:2','zone:3','Build a granary','Build › Industry','City › Smithy','Craft › Arms','Claim reward','wild:dunes','City › Highkeep','main','trials','sagas','96/96']);
  assert.deepEqual(errors,[]);
  console.log('PASS guide31 tracking, reload, marker routing, 33 journal layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
