'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}}),errors=[];
  p.setDefaultTimeout(4000);
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap(),body=()=>p.locator('#modal').innerText();
  const shot=async k=>{if(process.env.WORLD15_DIR)await p.screenshot({path:path.join(process.env.WORLD15_DIR,'world15-'+k+'.png')})};
  await ev('sagaPanel()');
  assert.equal(await p.locator('#modal [data-do=quest]').count(),0);assert.match(await body(),/Royal chapter/i);
  await tap('sagaAtlas');await tap('sagaBook:1');assert.match(await body(),/Royal chapter/i);
  await ev('state.chapter=2;state.saga.books[0].story=1;sagaPanel()');await shot('seal');
  assert.match(await body(),/1 seal/i);assert.match(await body(),/A broken snare/);
  await tap('sagaList:0:contract');await tap('sagaShow:0:contract:0');await shot('contract');
  await tap('sagaPreview:0:contract:0:outdoor');assert.equal(await p.locator('[data-do^="sagaField:"]').count(),1);
  await tap('sagaPreview:0:contract:0:risk');await shot('risk');assert.match(await body(),/55%/);assert.equal(await ev('state.journey'),null);
  await tap('sagaStart:0:contract:0:-1:risk');assert.ok(await ev('state.journey.saga.risk&&state.journey.hp===Math.floor(health(state)*.55)'));
  await ev('closePanel();state=fresh();state.chapter=2;Object.assign(state.saga.books[0],{story:7,bond:[0,1,2,3,4,5,6]});sagaBrief(0,"story",7)');
  assert.equal(await p.locator('[data-do^="sagaStart:"]').count(),0);
  for(const k of [1,0]){
   await tap('sagaPreview:0:story:7:'+k);assert.ok(await ev('state.saga.books[0].choice===-1&&!state.journey'));assert.match(await body(),/\+9/);
  }
  await shot('policy');await tap('sagaStart:0:story:7:0');assert.ok(await ev('state.journey.saga.choice===0&&state.saga.books[0].choice===-1'));
  await ev('closePanel();state=fresh();state.chapter=10;for(let i=0;i<3;i++)Object.assign(state.saga.books[i],{story:8,choice:0,bond:[0,1]});state.saga.followers=[0,1];sagaCrew()');
  await tap('sagaCompare:2');await shot('bench');await tap('sagaSwap:2:0');assert.deepEqual(await ev('state.saga.followers'),[2,1]);
  await tap('sagaCompare:0');await tap('sagaSwap:0:2');assert.deepEqual(await ev('state.saga.followers'),[0,1]);
  assert.deepEqual(await ev('state.saga.books.slice(0,3).map(v=>v.bond.length)'),[2,2,2]);
  await ev('closePanel();state=fresh();state.chapter=2;sagaLaunch(state,0,"bond",0);recenter();refresh();sagaMap(state.journey)');await shot('field');
  assert.match(await body(),/Rooms/);await p.locator('.detour91 summary').tap();await tap('sagaOption:1');
  assert.ok(await ev('!state.journey.saga.encounter.used'));await tap('sagaDecide:1');assert.ok(await ev('state.journey.saga.encounter.used'));
  await ev('state.journey.saga.stageWon=true;state.journey.hp=health(state);sagaAction("sagaCross")');assert.match(await body(),/\+0 HP/);
  await ev('state.journey.hp=1;sagaAction("sagaCross")');assert.ok((await body()).includes('+'+await ev('Math.ceil(health(state)*.6)')+' HP'));
  assert.deepEqual(errors,[]);
  console.log('PASS Saga locks, seals, preview, vote, crew exchange, detour and camp');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
