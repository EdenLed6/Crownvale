'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(8000);
 const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/places11-'+name+'.png'})};
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const tap=selector=>p.locator(selector).first().tap();
 const at=async(k,expected)=>{
  const label=await p.evaluate(k=>{
   const j=state.journey;
   Object.assign(j,fieldPoint(j.tale11.cells[k]));
   j.z+=.86;recenter(j.x,j.z);surveyField(j);fieldHUD();
   return hud.querySelector('.strike').dataset.mode;
  },k);
  assert.equal(label,expected);
 };
 const ev=s=>p.evaluate(s);
 for(const side of [1,2]){
  await p.setViewportSize(side===1?{width:360,height:780}:{width:320,height:568});
  await ev(`closePanel();state=fresh();state.sound=false;state.chapter=10;state.xp=20000;
   {const r=Math.random;Math.random=()=>.991;try{startExpanse(state,0,1)}finally{Math.random=r}}refresh()`);
  await at(0,'Tale');
  await photo('flag'+side);await tap('.strike');
  await photo('start'+side);await tap('#modal [data-do="close"]');
  assert(await ev('state.journey.tale11.step===0'));
  await tap('.strike');await tap('[data-tale11="0"]');
  await at(2,'Blue');await tap('.strike');
  await ev('save()');await p.reload();
  await p.waitForFunction(()=>state.journey?.tale11?.step===3&&!modal.hidden);
  await p.locator('.taleHint11').scrollIntoViewIfNeeded();
  await photo('hint'+side);await tap('#modal [data-do="close"]');
  await at(1,'Amber');await tap('.strike');
  await at(3,'Decide');await tap('.strike');
  assert.equal(await p.locator('[data-tale11]').count(),0);
  await tap('[data-deduce11="0"]');
  assert.equal(await p.locator('[data-tale11]').count(),0);
  assert(await ev('!state.tales11'));
  await tap('[data-deduce11="1"]');
  await photo('verdict'+side);
  const xp=await ev('state.xp');
  await tap('[data-tale11="'+side+'"]');
  assert(await ev('state.tales11[0]==='+side+'&&state.xp==='+Number(xp+30)+'&&checkSave(state)&&restore().tales11[0]==='+side));
  await ev('state.journey=null;startExpanse(state,0,1);state.journey.hp-=25;refresh()');
  await at(0,side===1?'Rest':'Scout');await photo('service'+side);await tap('.strike');
  assert(await ev('state.journey.tale11.used&&checkSave(state)'));
 }
 for(const i of [1,2,3,4]){
  await p.evaluate(i=>{
   state=fresh();state.sound=false;state.chapter=10;
   startExpanse(state,i,1);refresh();
   const j=state.journey,a=j.tale11;
   Object.assign(j,fieldPoint(a.cells[0]));
   if(!taleAct11(state,0))throw Error('failed to accept');
   const k=taleNext11(j)[0];
   Object.assign(j,fieldPoint(a.cells[k]));surveyField(j);recenter(j.x,j.z);fieldHUD();animateStory10(0,false);
   if(!taleScene11.pieces[k].node.visible)throw Error('missing prop');
   fieldMap(j);
  },i);
  await p.locator('.taleHint11').scrollIntoViewIfNeeded();
  assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
  await tap('#modal [data-do="close"]');
 }
 assert.deepEqual(errors,[]);console.log('PASS touch opt-in, cancel, read evidence, reload, verdict, healing and scouting at 360 and 320');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

