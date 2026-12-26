'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.1/web/index.html':'web/index.html')).href);
  await ev('state.sound=false;action("zone:0");action("walkRoad");tickRoad(20);state.journey.nodes.forEach(n=>n.done=true);screen()');
  await tap('act');
  assert(await ev('modal.hidden'),'Empty action opened a menu');
  assert.match(await p.locator('.strike').innerText(),/Search/);
  for(const type of ['room','wild','frontier']){
   await ev('state=fresh();state.chapter=10;state.sound=false;'+({room:'action("zone:0");action("walkRoad");tickRoad(20)',wild:'startWild(state,"wood")',frontier:'startExpanse(state,4,3)'})[type]+';refresh()');
   await p.locator('.radar').tap();
   assert(await ev('!modal.hidden'));
   await tap('close');
   await ev('state.journey.nodes.forEach(n=>n.done=true);state.journey.cleared=true;fieldHUD()');
   await tap('act');
   assert(await ev('modal.hidden&&!!state.journey'),'Action tried to leave '+type);
   assert.match(await p.locator('.strike').innerText(),/Search/);
  }
  await ev('state=fresh();state.chapter=2;depart(state,0,true);refresh()');
  for(const [change,objective] of [['','Follow the tracks'],['tracked','Find the brass key'],['rune','Hunt the Pale King'],['cleared','Secured']]){
   if(change)await p.evaluate(k=>state.journey[k]=true,change);
   await p.locator('.radar').tap();
   assert.equal(await p.locator('h3 + p').last().innerText(),objective);
   await tap('close');
  }
  assert.deepEqual(errors,[]);console.log('PASS search, minimap, no unsolicited map or departure in rooms, wild and frontier');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
