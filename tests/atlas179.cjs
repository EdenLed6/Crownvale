'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780},userAgent:'Android'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(3500);
  const ev=x=>p.evaluate(x),tap=k=>p.locator('.cvChart [data-do="'+k+'"]:visible').first().tap();
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev("state=fresh();state.chapter=2;state.sound=false;screen();worldAtlas()");
  assert.equal(await p.locator('[data-place179]').count(),4,'Four distinct Realm landmarks');
  const coords=()=>ev("Array.from(modal.querySelectorAll('[data-place179]'),n=>[n.dataset.place179,n.style.left,n.style.top])");
  const original=await coords();
  assert.equal(new Set(original.map(x=>x.slice(1).join('/'))).size,4);
  await tap('quests175');await tap('filter175:available');await tap('take179:case1');
  assert.equal(await ev('state.trackedQuest'),'case1');assert.deepEqual(await coords(),original);
  await tap('inquiry:1');assert.match(await p.locator('.dossier').innerText(),/Ferry house/);await ev('gameBack()');
  await tap('brief:0');await tap('take179:job0-0-0');
  assert(await ev("state.trackedQuest==='job0-0-0'&&acceptedGuides161(state).some(g=>g.key==='case1')&&!state.journey&&checkSave(state)"));
  assert.equal(await p.locator('.worldSheet [data-matches161="job0-0-0"]').count(),1);
  const prior=await ev('JSON.stringify(state)');await ev("action('take179:job0-0-2');action('take179:case8')");
  assert.equal(await ev('JSON.stringify(state)'),prior);
  await ev("closePanel();state=fresh();state.sound=false;state.chapter=10;state.works13=blankWorks13();state.works13.levels.fill(1,0,4);state.works13.focus=-1;state.watch13={turn:0,side:1};worldAtlas('lands');mapBook175()");
  await tap('show175:watch-land-10');await tap('country:10');
  assert.equal(await ev('atlas23.tier'),4);
  await tap('risk:1');assert.match(await p.locator('.worldSheet').innerText(),/No credit.*Risk 4/i);
  await tap('min179:4');assert.equal(await ev('atlas23.tier'),4);
  assert(!await ev('state.journey'));assert.deepEqual(errors,[]);
  console.log('PASS permanent Realm, direct tracking and retention, stale inputs, minimum risk and reversible preview');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
