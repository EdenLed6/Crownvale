'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(5500);
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async k=>{if(process.env.SHOTS161)await p.screenshot({animations:'disabled',path:path.join(process.env.SHOTS161,k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const start="closePanel();state=fresh();state.sound=false;";
  await ev(start+"state.chapter=1;depart(state,0);refresh()");
  assert.match(await p.locator('.area strong').innerText(),/pack leader.*0\/1/i);
  assert.match(await p.locator('.area span').innerText(),/key/i);
  await shot('field161');await tap('objective151');
  assert.match(await p.locator('.trailList161').innerText(),/pack leader/i);await shot('objective161');await tap('close');
  await ev('save()');await p.reload();await tap('close');
  assert(await ev("checkSave(state)&&state.journey.trail161[0].key==='main'"));
  assert(!await ev("(()=>{const x=structuredClone(state);x.journey.trail161[0].key='unknown';return checkSave(x)})()"));
  await ev("state.alpha=true;state.journey.cleared=true;homecoming()");
  assert.match(await p.locator('.returnTrail161').innerText(),/Claim reward/i);assert.equal((await p.locator('.card').innerText()).match(/defeat the pack leader/gi)?.length,1,'Repeated objective on return');await shot('credit161');await tap('close');
  await ev(start+"state.chapter=2;state.trackedQuest='pale';depart(state,0);refresh()");
  await tap('objective151');assert.match(await p.locator('.trailList161').innerText(),/Pale King/);await tap('close');
  await ev("state.journey.cleared=true;homecoming()");
  assert.match(await p.locator('.returnTrail161').innerText(),/Different trip.*Pale King/i);
  await shot('mismatch161');await tap('close');
  await ev(start+"state.chapter=2;state.trackedQuest='pale';depart(state,0,true);refresh()");
  assert.match(await p.locator('.area strong').innerText(),/Pale King/i);
  await ev('homecoming()');assert.match(await p.locator('.returnTrail161').innerText(),/Unfinished/);await tap('close');
  await ev(start+"state.chapter=2;state.jobs41={done:[],pins:['job0-2-0']};state.trackedQuest='job0-0-0';depart(state,0);refresh()");
  await ev("state.journey.tracked=true;state.journey.kills=1;save();screen()");
  assert(await ev('state.jobs41.done.includes("job0-2-0")'));
  await p.reload();await tap('close');await ev('homecoming()');
  const receipt=await p.locator('.returnTrail161').innerText();
  assert.match(receipt,/1\/2/);assert.match(receipt,/18 XP/);assert.match(receipt,/Read paw prints/);
  await shot('partial161');await tap('close');
  for(const [w,h] of [[320,568],[568,320],[640,360],[412,915]]){
   await p.setViewportSize({width:w,height:h});
   await ev(start+"state.chapter=2;state.jobs41={done:[],pins:[]};state.trackedQuest='job0-1-0';startWild(state,'wood');refresh()");
   assert.match(await p.locator('.area strong').innerText(),/Chart/i);
   assert(await ev("(()=>{const a=hud.querySelector('.area'),r=a.getBoundingClientRect();return r.x>=0&&r.right<=innerWidth&&a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&a.scrollWidth<=a.clientWidth+1})()"),w+' tracker');
   await shot('wild161-'+w);
  }
  await p.setViewportSize({width:360,height:780});
  await ev(start+"initJobs16(state);queueJob16(state,{kind:'build',t:'mill',x:8,z:-5});refresh()");
  assert.match(await p.locator('.quest[data-do=quest]').innerText(),/Work.*in progress/i);
  await tap('quest');await p.locator('[data-tab161=available]').tap();
  await p.locator('[data-track=guard12]').tap();
  await tap('close');await p.reload();
  assert(await ev("activeQuest(state).key==='guard12'&&checkSave(state)"));
  await ev("state.drill16=true;refresh()");
  assert.equal(await ev("activeQuest(state).key"),'main');
  assert(await ev(`(()=>{const s=fresh();s.chapter=2;s.council13=newMarch13();
    return toggleJob41(s,'guard0')&&checkSave(s)&&!toggleJob41(s,'guard9')&&!toggleJob41(s,'guard12')})()`));
  for(const tab of ['active','available','completed']){
   await ev(start+"initJobs16(state);queueJob16(state,{kind:'build',t:'mill',x:8,z:-5});refresh();questPanel();selectTab161('"+tab+"')");
   assert.equal(await p.locator('[data-do=claim]').count(),0);
   await ev('state.jobs16.at-=700000;state.jobs16.queue[0].start-=700000;nextPoll16=0;pollJobs16()');
   assert(await ev("lvl(state,'mill')===1&&checkSave(state)"));
   assert.equal(await p.locator('.folio').getAttribute('data-view161'),tab);
   assert.equal(await p.locator('[data-do=claim]').count(),1,'Journal was stale on '+tab);
  }
  assert.deepEqual(errors,[]);console.log('PASS tracked route, current step, completion, wrong trip, unfinished hunt, paid order, partial counts, reload and four viewports');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
