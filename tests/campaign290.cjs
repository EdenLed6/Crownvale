'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:740}}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
  const tap=a=>p.locator('[data-do="'+a+'"]:visible').first().tap();
  const ev=s=>p.evaluate(s),reset=()=>ev("closePanel();state=fresh();state.sound=false;state.chapter=10;state.town[0].l=8;refresh()");
  const shot=async k=>{if(process.env.SHOTS290)await p.screenshot({path:path.join(process.env.SHOTS290,'campaign-'+k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const read=()=>ev(`(()=>{
   const sc=modal.firstElementChild,foot=sc.querySelector('.sagaBar');
   return {text:sc.innerText,scroll:sc.scrollHeight-sc.clientHeight,y:foot.getBoundingClientRect().y,
    actions:[...sc.querySelectorAll('button[data-do]')].map(x=>x.dataset.do)};
  })()`);
  await reset();await tap('travel');await tap('sagas');
  const bare=await read();
  assert.equal(bare.scroll,0,'All footer actions visible at 360 x 740');
  assert.match(bare.text,/0 \/ 40/);
  assert.equal(bare.actions.filter(x=>x.startsWith('sagaShow:')).length,1);
  assert(!bare.actions.some(x=>x.startsWith('regional270:')));
  await shot('home');await ev('gameBack()');await tap('brief:0');await tap('sagas');
  assert.deepEqual(await read(),bare,'Selecting Briarwood must not move campaign controls');
  await tap('sagaList:0:contract');
  assert.match(await p.locator('.local270').innerText(),/Briarwood/i);
  await shot('contracts');await p.locator('.local270 summary').tap();
  await p.locator('.local270 .route270').tap();
  assert.equal(await ev('state.routes270.active.k'),'contract');
  await reset();await tap('travel');await tap('sagas');await tap('sagaShow:0:story:0');
  assert.match(await p.locator('.sagaSheet').innerText(),/either route · 60 xp/i);
  await shot('brief');await tap('regional270:start:0:story:0:-1');await tap('regional270:move:7');
  await tap('close');await ev("closePanel();openPane('travel');openPane('sagas')");
  assert.match(await p.locator('.sagaNext').innerText(),/resume/i);
  await tap('sagaShow:0:story:0');await tap('regional270:start:0:story:0:-1');
  assert.deepEqual(await ev("state.routes270.active.moves"),[7]);
  await reset();await tap('travel');await tap('sagas');await tap('sagaShow:0:story:0');await tap('sagaStart:0:story:0:-1');
  assert(await ev('!!state.journey.saga'));
  assert.deepEqual(await ev(`(()=>{
   const s=state,j=s.journey;j.room='lair';j.nodes=j.rooms.lair.nodes;
   j.nodes.forEach(n=>n.done=true);j.cleared=true;
   const paid=settleSaga280(s,j,false),twice=settleSaga280(s,j,false);s.journey=null;
   return [paid,twice,s.saga.books[0].story,!!order270(s,0,'story',0)];
  })()`),[true,false,1,false]);
  await ev("closePanel();refresh();openPane('travel');openPane('sagas')");
  const gated=await read();
  assert.equal(gated.scroll,0,'Seal requirement must leave footer visible');
  assert.match(gated.text,/seal.*episode 2/i);
  await shot('seal');
  await reset();
  for(const entry of [['travel','sagaCrew'],['travel','sagas','sagaCrew'],['bag','hr:companions']]){
   for(const seats of [[-1,-1],[0,-1],[0,1]]){
    await p.evaluate(seats=>{
     closePanel();state.saga.followers=seats;
     for(let i=0;i<2;i++)state.saga.books[i].bond=seats.includes(i)?[0,1]:[];
     refresh();
    },seats);
    for(const id of entry)await tap(id);
    const n=seats.filter(i=>i>=0).length;
    assert.equal(await p.locator('.companionPanel270 .partySeats > span').count(),2);
    assert.equal(await p.locator('.partySeats .portrait15').count(),n);
    assert.equal(await p.locator('.crewPerks270').count(),Number(n>0));
    if(entry.length===2&&entry[0]==='travel')await shot('companions-'+n);
   }
  }
  await reset();await tap('realm');await tap('bonds13:open');
  assert.match(await p.locator('#modal h2').innerText(),/campfire/i);
  await p.locator('.campDoor219').tap();
  assert.match(await p.locator('#modal h2').innerText(),/stories/i);
  assert.deepEqual(errors,[]);
  console.log('PASS 26 campaign hierarchy, local contract, saved route, expedition single credit, 9 roster states, Campfire');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
