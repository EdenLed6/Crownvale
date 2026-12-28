'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=src=>p.evaluate(src),tap=a=>p.locator('[data-do="'+a+'"]').first().tap();
  const shot=async k=>{if(process.env.SHOTS229)await p.screenshot({path:path.join(process.env.SHOTS229,'work-'+k+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;refresh();openPane('inspect:1')");
  assert.equal(await p.locator('.post229').count(),1,'No assignment on windmill');
  await shot('first');
  await tap('work229:give-1');
  assert.deepEqual(await ev("[modal.querySelector('.sitePanel').dataset.site,state.posts17[0],freeHands(state),postYield17(state,0)]"),['1',1,4,1]);
  assert(await p.locator('[data-do="work229:give-1"]').isDisabled());
  await ev("action('work229:give-1');action('work229:take-2')");
  assert.equal(await ev('staffTotal17(state)'),1);
  await shot('staffed');
  await p.reload();assert.equal(await ev('state.posts17[0]'),1);
  await ev("openPane('inspect:1')");
  await tap('work229:take-1');
  assert.equal(await ev('freeHands(state)'),5);
  await ev("state.town[1].at=Date.now()-3400000;hallClock()");
  assert.equal(await ev("document.querySelector('.bin229 progress').value"),8);
  await tap('get:1');assert.equal(await ev('state.food'),32);
  await ev("closePanel();state.chapter=9;state.boss=true;state.town[0].l=4;state.town[1].l=3;state.steel=900;state.domain.bars=50;for(const k of goods)state[k]=800;state.domain.known.push(0);state.town.push({t:'council',x:8,z:6,l:1,at:Date.now()});refresh();management(1)");
  await tap('work229:slot-1');assert.equal(await ev('postYield17(state,0)'),2);
  await tap('work229:give-1');assert.equal(await ev('postYield17(state,0)'),3);
  await tap('up:1');assert.equal(await ev('crew161(state)'),1);
  const solo=await p.locator('.active229 time').innerText();
  await tap('work229:faster-1');assert.equal(await ev('crew161(state)'),2);
  assert.notEqual(await p.locator('.active229 time').innerText(),solo);
  await ev("$('toast').className=''");await shot('upgrade');
  await tap('work229:slower-1');assert.equal(await ev('crew161(state)'),1);
  await ev("closePanel();openPane('jobs16')");
  await shot('overview');
  await p.locator('.labor229 summary').tap();
  const hp=await ev('health(state)');
  await tap('work229:join-2');assert.equal(await ev('health(state)'),hp+3);
  assert(await ev("!!modal.querySelector('.work16 .labor229[open]')"));
  await tap('work229:leave-2');assert.equal(await ev('health(state)'),hp);
  await p.locator('.crew17 summary').tap();await shot('crews');
  for(const [width,height] of [[320,568],[360,780],[412,915],[640,360]]){
   await p.setViewportSize({width,height});
   for(const mode of ['work','station']){
    if(mode==='work')await ev("workPanel16();modal.querySelector('.crew17').open=true;modal.querySelector('.labor229').open=true");
    else await ev('management(1)');
    assert.deepEqual(await ev(`[...document.querySelectorAll('.work16,.work16 button,.post229,.bin229,.speed229,.post229 button,.speed229 button')].filter(b=>b.clientWidth&&(b.scrollWidth>b.clientWidth+1||b.matches('button')&&(b.getBoundingClientRect().width<44||b.getBoundingClientRect().height<44))).map(b=>b.outerHTML.slice(0,100))`),[],mode+' '+width);
    if(mode==='station'&&width===320)await shot('compact');
   }
  }
  await ev("closePanel();state=fresh();state.sound=false;state.domain.workers=[5,0,0];refresh();management(1)");
  assert(await p.locator('[data-do="work229:give-1"]').isDisabled());
  assert.match(await p.locator('.post229').innerText(),/idle|free/i);
  await ev("closePanel();state=fresh();state.sound=false;state.town[1].at=Date.now()-3200000;refresh();management(1)");
  assert.equal(await ev("document.querySelector('.bin229 progress').value"),3);
  await tap('work229:give-1');assert.equal(await ev('postYield17(state,0)'),1);
  await ev("state.town.push({...state.town[1],x:10,z:9});management(5)");
  assert.match(await p.locator('.post229').innerText(),/shared/i);
  assert(await p.locator('[data-do="work229:give-5"]').isDisabled());
  await tap('work229:take-5');assert.equal(await ev('postYield17(state,0)'),0);
  await ev("closePanel();state=fresh();initJobs16(state);state.sound=false;refresh();workPanel16()");
  await p.setViewportSize({width:360,height:760});
  assert.match(await p.locator('.crew17 summary').innerText(),/Assign workers/i);
  await shot('idle');
  await p.locator('.crew17 summary').tap();
  await tap('jobs16:crewAdd-0');assert.equal(await ev('postYield17(state,0)'),1);
  await tap('jobs16:crewSub-0');assert.equal(await ev('postYield17(state,0)'),0);
  await ev("closePanel();state.town[0].l=3;state.wood=state.food=state.stone=state.gold=state.steel=800;state.domain.workers=[5,0,0];refresh();management(1)");
  assert(await p.locator('[data-do="up:1"]').isDisabled());
  assert.match(await p.locator('[data-do="up:1"]').innerText(),/free a worker/i);
  assert.deepEqual(errors,[]);
  console.log('PASS building assignment and release, job speed, council, disabled slots, storage, classic, reload and four touch layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
