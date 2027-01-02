'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap({timeout:5200});
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("closePanel();state=fresh();state.chapter=2;state.sound=false;refresh();action('quest')");
  await tap('[data-tab161=available]');
  assert.equal(await p.locator('.folio [data-do=sagas]:visible').count(),1,'Regional quests in the Journal');
  await tap('.folio [data-do=sagas]');
  assert.equal(await p.locator('.sagaNext [data-do]').count(),1);
  assert.equal(await p.locator('.sagaSheet .route270').count(),0,'Campaign has one next step, no competing trip');
  await tap('.sagaNext [data-do]');
  assert.match(await p.locator('.sagaSheet').innerText(),/same progress/i);
  assert.equal(await p.locator('[data-do^="sagaStart:"]').count(),1);
  await tap('.route270');
  assert(await p.locator('.land270').isVisible());
  const move=n=>tap('[data-do="regional270:move:'+n+'"]');
  assert.equal(await ev("state.routes270.active.type"),2);
  const shot=async name=>{if(process.env.SHOTS270)await p.screenshot({path:'qa/evidence/27.0/'+name+'.png'})};
  await shot('rescue270');
  await move(7);await move(4);
  assert(await ev("field270(state.routes270.active).lost"));
  await tap('[data-do="regional270:retry"]');
  await move(7);
  assert(await ev("validRegional270(state)&&checkSave(state)"));
  assert(!await ev("validRegional270({...state,routes270:{recent:[],active:{...state.routes270.active,moves:[0]}}})"));
  await p.reload();
  assert.deepEqual(await ev("state.routes270.active.moves"),[7]);
  await ev("closePanel();action('quest')");
  await tap('.doors270 .route270');
  const receipt=await ev("({xp:state.xp,steel:state.steel})");
  for(const n of [8,5,2,1,0])await move(n);
  await shot('regional-win');
  assert.equal(await ev("state.saga.books[0].story"),1);
  assert.equal(await ev("state.xp"),receipt.xp+60);
  assert((await ev("state.steel"))>receipt.steel);
  assert(await ev("!state.routes270.active&&checkSave(state)"));
  await ev("action('regional270:move:0');action('regional270:start:0:story:0:-1')");
  assert.equal(await ev("state.xp"),receipt.xp+60);
  assert.deepEqual(await ev("state.routes270.recent"),[2]);
  for(const [width,height] of [[320,568],[640,320],[390,844]]){
   await p.setViewportSize({width,height});
   for(let type=0;type<15;type++){
    await p.evaluate(type=>routePanel270({r:0,k:'story',i:1,choice:-1,type,moves:[]}),type);
    assert(await ev("Array.from(document.querySelectorAll('.land270 button')).every(b=>b.getBoundingClientRect().height>=44&&b.scrollWidth<=b.clientWidth+1)&&modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1"),'fit '+type+' at '+width);
    if([9,12].includes(type))await shot('mission-'+type+'-'+width);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS regional rescue, failure, retry, reload, award once, 45 mobile layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
