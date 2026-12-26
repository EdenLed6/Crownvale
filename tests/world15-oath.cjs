'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap({timeout:3500});
  const launch=async()=>{
   await ev('state=fresh();state.sound=false;state.chapter=2;refresh();oathBrief(0)');
   await tap('swear:0');assert.equal(await ev('state.food'),6);
  };
  await launch();await tap('roadPause');await tap('turnHome');
  assert.deepEqual(await ev('[!!state.journey,state.food]'),[false,24],'cancel before walking must refund 18');
  await launch();await p.reload();
  await p.waitForFunction('!!state.journey?.road');
  await tap('roadPause');await tap('turnHome');assert.equal(await ev('state.food'),24);
  await p.reload();await p.waitForFunction('!!state');assert.deepEqual(await ev('[!!state.journey,state.food]'),[false,24]);
  await launch();await tap('walkRoad');await p.waitForFunction('state.journey.road.progress>0');
  await tap('roadPause');assert.match(await ev('modal.innerText'),/18 food/i);await tap('turnHome');
  assert.deepEqual(await ev('[!!state.journey,state.food]'),[false,6]);
  await ev('state=fresh();state.chapter=2;depart(state,0);startRoad();roadAction("roadPause");roadAction("turnHome")');
  assert.equal(await ev('state.food'),24);
  assert.deepEqual(errors,[]);
  console.log('PASS WU20 food refund before walking, save and reload, paid cancellation after walking, regular trip');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
