'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.stack));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await p.evaluate('document.fonts.ready');
 const ev=x=>p.evaluate(x),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
 const result=await ev(()=>{
  const logs=[];
  function reset(mode,assist){
   closePanel();stopGather();state=fresh();state.chapter=10;state.sound=false;state.hero.assist=assist;
   if(mode==='field'){
    const random=Math.random;Math.random=roll23(137);
    try{startExpanse(state,0,3)}finally{Math.random=random}
   }
   else if(mode==='hunt')startWild(state,'wood');
   else depart(state,0);
   const j=state.journey;
   const n=mode==='field'?j.nodes.find(o=>o.beast&&o.beast.boss<0):monster(0,j.x,j.z,false);
   j.nodes=[n];if(j.rooms)j.rooms.entry.nodes=j.nodes;
   Object.assign(n,{x:j.x,z:j.z});if(mode==='field')bestiaryWind(j,n,'C');else windUp(j,n);
   n.wind=.18;j.cool=.5;refresh();
   return j;
  }
  for(const mode of ['dungeon','hunt','field'])for(const assist of [false,true]){
   const row={mode,assist};
   for(const cmd of ['manual','auto','evade']){
    const j=reset(mode,assist),start=j.hp;
    if(cmd==='auto')toggleRun41();
    if(cmd==='evade')evade(j,null);
    for(let t=0;t<4;t++)tick(.05);
    row[cmd]=start-j.hp;
    if(!document.getElementById('health').textContent.startsWith(j.hp+' / '))throw Error('stale health');
   }
   logs.push(row);
  }
  const j=reset('dungeon',false);j.hp=1;toggleRun41();
  for(let t=0;t<4&&state.journey;t++)tick(.05);
  return {logs,death:!state.journey&&/Defeat/.test(modal.innerText)&&!autoGather};
 });
 console.log('Manual, automatic and manual dodge damage',result);
 const start="dismissEnding();closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,0);refresh();";
 await ev(start);
 assert.equal(await p.locator('.tactics5 span').innerText(),'Pause');
 await tap('hr:plan5');
 assert.equal(await p.locator('.orders5 .hint5').count(),0);
 assert.equal(await p.locator('.order5:visible').count(),0,'pause should start simple');
 assert.equal(await p.locator('.orders5 .pause5').innerText().then(t=>t.includes(String(108))),true);
 await p.locator('.skills91 summary').tap();assert.equal(await p.locator('.order5:visible').count(),6);
 await p.locator('.skills91 summary').tap();
 if(process.argv.includes('--shots'))await p.screenshot({path:'qa/combat91-pause.png'});
 await tap('close');await tap('autoRun41');
 const natural=await ev(`(()=>{
  const j=state.journey,start=j.hp;let low=start,hits=0,evades=0;
  for(let t=0;t<3000&&autoGather;t++){
   const before=j.hp;tick(.05);
   if(j.hp<before)hits++;
   low=Math.min(j.hp,low);if(j.roll>0)evades++;
  }
  return {start,low,hits,evades,room:j.room,kills:j.kills,stopped:!autoGather,handoff:!!modal.querySelector('.rivalReady41')};
 })()`);
 console.log('One-tap Briarwood',natural);
 for(const row of result.logs){
  assert(row.manual>0,row.mode+' should take damage');
  assert.equal(row.auto,row.manual,row.mode+' auto received different damage');
  assert.equal(row.evade,0,row.mode+' manual dodge should protect');
 }
 assert(result.death,'Auto Run must die and stop at zero health');
 assert(natural.low>0&&natural.low<natural.start&&natural.hits>0&&!natural.evades&&natural.room==='lair'&&natural.kills===2&&natural.stopped&&natural.handoff);
 if(process.argv.includes('--shots'))await p.screenshot({path:'qa/combat91-handoff.png'});
 await tap('close');
 const healed=await ev('state.journey.hp');await tap('drink');
 assert(await ev('state.journey.hp>'+healed+'&&state.potion===2'));
 assert.deepEqual(errors,[]);
 console.log('PASS automatic and manual incoming damage, optional assistance, manual dodge, fatal blow, one-tap navigation, healing and boss handoff');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
