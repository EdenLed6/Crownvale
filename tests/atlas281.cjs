'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.setDefaultTimeout(7000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('#modal [data-do="'+k+'"]:visible').first().tap();
  await ev('document.fonts.ready');
  assert.equal(await ev("questGuide({...fresh(),chapter:10},'bells').where"),'World › Trials');
  await ev("state=fresh();state.sound=false;state.chapter=3;state.trackedQuest='pale';openPane('travel')");
  await tap('brief:0');
  assert.equal(await p.locator('.worldSheet .local270,.worldSheet .levels270,.worldSheet .valeDoor280').count(),0,'Optional trips displaced the hunt');
  assert.equal(await p.locator('[data-do=quests175][data-quest161=primary]').count(),0,'Two badges for one quest');
  assert.equal(await p.locator('.atlasTools [data-quest161=primary]').count(),1);
  assert.equal(await ev("modal.querySelector('.worldSheet .split .preferred260').dataset.do"),'wolf11');
  await tap('dismissWorld');await tap('atlasIn');
  const view=()=>ev('[atlas23.mode,atlas23.scale,atlas23.offset,state.trackedQuest]');
  const before=await view();
  await tap('oaths');await tap('levels270');
  assert.equal(await p.locator('[data-do^="district281:"]:enabled').count(),2);
  await ev("action('district281:3');action('step270:1')");
  assert(await ev("!state.journey&&modal.querySelector('#steps270').dataset.zone==='0'"));
  await tap('district281:1');await tap('district281:0');await tap('oathBrief:0');await ev('gameBack()');
  assert.equal(await ev("modal.querySelector('#steps270').dataset.zone"),'0');
  await tap('district281:1');await tap('goBack');
  assert.equal(await p.locator('[data-do=levels270]').count(),1);
  await ev('gameBack()');assert.deepEqual(await view(),before);
  for(const [width,height] of [[320,480],[360,740],[412,915],[568,320]]){
   await p.setViewportSize({width,height});
   await tap('tales');await tap('vale:open');
   const places=p.locator('.valeMap281 [data-do^="vale:brief:"]');
   assert.equal(await places.count(),5);
   for(let i=0;i<5;i++){
    const site=places.nth(i);await site.scrollIntoViewIfNeeded();
    assert(await site.evaluate(el=>{
     const r=el.getBoundingClientRect();
     return r.width>=44&&r.height>=44&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&
      el.scrollWidth<=el.clientWidth+1&&modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1;
    }),width+' site '+i);
   }
   await tap('vale:brief:2');await tap('close');
   assert.equal(await ev('atlas23.mode'),'royal');
   assert(await ev("!state.journey&&state.trackedQuest==='pale'&&checkSave(state)"));
  }
  assert.deepEqual(errors,[]);console.log('PASS World routing, quest priority, chapter locks, Back and five landmarks on four screen sizes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
