'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760},userAgent:'Android'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const ev=x=>p.evaluate(x),tap=op=>p.locator('.cvChart [data-do="'+op+'"]:visible').first().tap();
  const shot=async name=>{if(process.env.SHOTS260)await p.screenshot({path:path.join(process.env.SHOTS260,name+'.png'),animations:'disabled'})};
  const setup=async x=>{await ev('closePanel();state=fresh();state.sound=false;'+x+';screen()');await p.locator('.nav [data-do=travel]').tap()};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);await ev('document.fonts.ready');
  await setup('');
  assert.match(await p.locator('[data-do=cityMap].cvPin').innerText(),/Build a sawmill/i,'The first task must show where it belongs');
  assert.equal(await p.locator('.cvPin.tracked260').count(),0);await shot('city-map');
  const wolf="state.chapter=2;state.trackedQuest='pale';state.jobs41={done:[],pins:['job0-0-0']}";
  await setup(wolf);
  assert.equal(await p.locator('.cvPin.tracked260').getAttribute('data-do'),'brief:0');
  await shot('wolf-map');
  await tap('brief:0');
  assert.equal(await p.locator('.preferred260').getAttribute('data-do'),'wolf11');
  assert.match(await p.locator('.worldSheet .hunt17').innerText(),/XP/);
  assert(await ev("modal.querySelector('.hunt17').getBoundingClientRect().top < modal.querySelector('.enter219').getBoundingClientRect().top"));
  await shot('wolf-sheet');
  await tap('dismissWorld');await tap('quests175');await tap('show175:job0-0-0');await tap('brief:0');
  assert.equal(await p.locator('.preferred260').getAttribute('data-do'),'zone:0');
  assert.equal(await ev('state.trackedQuest'),'pale','Preview must not change tracking');
  await setup("state.chapter=2;state.trackedQuest='job0-1-0';state.explorations={wood:1}");
  await tap('wildBrief:wood');
  assert.equal(await p.locator('.preferred260').getAttribute('data-do'),'wild:wood');
  assert.equal(await p.locator('#roamHunt.preferred260').count(),0);
  assert.match(await p.locator('.questList161').innerText(),/0% of 25%/);
  await shot('explore-sheet');
  for(const [width,height] of [[320,480],[568,320],[393,852]]){
   await p.setViewportSize({width,height});
   await setup("state.chapter=2;state.trackedQuest='case0'");
   assert.equal(await p.locator('.tracked260').getAttribute('data-do'),'inquiry:0');
   await shot('inn-'+width);
   await setup(wolf);await tap('brief:0');
   assert(await ev(`(()=>{const t=modal.querySelector('.preferred260'),r=t.getBoundingClientRect(),s=modal.querySelector('.atlasScroll91');return r.height>=44&&t.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&s.scrollWidth<=s.clientWidth+1})()`),'Trip control inaccessible '+width);
  }
  console.log('Map 26.0 passed');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
