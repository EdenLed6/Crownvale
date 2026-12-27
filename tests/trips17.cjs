'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>errors.push(e.message));
  const ev=src=>p.evaluate(src),tap=op=>p.locator('#modal [data-do="'+op+'"]:visible').first().tap();
  const shot=async name=>{if(process.env.TRIPS17_DIR)await p.screenshot({path:path.join(process.env.TRIPS17_DIR,'trips-'+name+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const load=(key,pins=[])=>p.evaluate(([key,pins])=>{
   closePanel();state=fresh();Object.assign(state,{sound:false,chapter:2,trackedQuest:key,jobs41:{done:[],pins}});
   refresh();worldAtlas();
  },[key,pins]);
  const primary=()=>p.locator('.worldSheet>.split .primary').getAttribute('data-do');
  await load('pale',['job0-0-0']);await tap('brief:0');
  assert.equal(await primary(),'wolf11','The main action must match the tracked Pale King hunt');
  assert.match(await p.locator('.worldSheet').innerText(),/Pale King[\s\S]*65 XP[\s\S]*Defeat 2 foes/);
  const other=p.locator('.other17');
  assert.equal(await other.count(),1,'Keep Pack Leader details separate from the tracked hunt');
  assert.equal(await other.evaluate(el=>el.open),false);
  await shot('choice');
  await other.locator('summary').tap();
  assert.match(await other.innerText(),/Pack Leader/);
  await other.locator('summary').tap();
  for(const [width,height] of [[320,480],[568,320],[360,780]]){
   await p.setViewportSize({width,height});
   const actions=await ev(`Array.from(modal.querySelectorAll('.worldSheet>.split button'),b=>{
    const r=b.getBoundingClientRect();
    return [b.dataset.do,r.height>=44&&r.width>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&b.scrollWidth<=b.clientWidth+1]
   })`);
   assert.deepEqual(actions,[['wolf11',true],['zone:0',true]],'Both choices need unobstructed touch targets at '+width);
  }
  await tap('wolf11');
  assert.equal(await primary(),'startHunt');
  assert.match(await p.locator('.wolfSheet11').innerText(),/Read tracks/);
  assert.equal(await ev('state.journey'),null);
  await shot('hunt');await tap('backHunts17');assert.equal(await primary(),'wolf11');
  await tap('wolf11');await tap('startHunt');
  assert(await ev('state.journey.legend&&!!state.journey.road'));
  await load('job0-0-0',['pale']);await tap('brief:0');assert.equal(await primary(),'zone:0');
  await tap('dismissWorld');await tap('find11');
  assert.equal(await p.locator('.pickList11 .pick11').first().getAttribute('data-do'),'see11:zone:0','Primary order should appear before the pinned hunt');
  await shot('finder');await tap('see11:zone:0');await tap('wolf11');await tap('backHunts17');
  assert.equal(await primary(),'zone:0');
  assert(await ev("(()=>{const title=modal.querySelector('.worldHead h2');return title.getBoundingClientRect().height<=parseFloat(getComputedStyle(title).lineHeight)+1})()"),'Briarwood must fit without splitting its name');
  await shot('pack');await tap('zone:0');assert(await ev('!state.journey.legend&&!!state.journey.road'));
  await load('pale');await tap('brief:0');await tap('zone:0');
  assert(await ev('!state.journey.legend&&!!state.journey.road&&state.trackedQuest==="pale"'));
  await load('pale');await tap('find11');await tap('wolf11');await tap('dismissWorld');
  assert.equal(await p.locator('.pickList11:visible').count(),1);
  await ev("closePanel();state=fresh();state.chapter=1;refresh();worldAtlas()");await tap('brief:0');
  assert.equal(await primary(),'zone:0');assert.equal(await p.locator('.worldSheet [data-do="wolf11"]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS primary and secondary Briarwood choices, ordinary and legend roads, preview return, locked chapter and three phone sizes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
