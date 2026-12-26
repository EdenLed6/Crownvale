'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs'),fs=require('node:fs');
(async()=>{
 const server=serve().listen(0,'127.0.0.1'),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[],ev=s=>page.evaluate(s),wait=s=>page.waitForFunction(s),el=k=>page.locator('[data-do="'+k+'"]:visible').last();
 const tap=async k=>el(k).tap(),snap=k=>page.screenshot({path:'qa/session30-'+k+'.png'});
 let dodges=0;
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await wait('window.gameBack && navigator.serviceWorker.controller');
  await page.context().setOffline(true);await page.reload();
  await tap('settings');await tap('records');await page.locator('#saveText').fill(fs.readFileSync('qa/opening28-chapter10-save.json','utf8'));
  await tap('readSave');await tap('commitSave');
  assert(await ev('modal.hidden&&state.chapter===10'));
  await page.addInitScript(()=>window.musicLog=new Set());
  await ev('window.musicLog=new Set();window.logMusic=setInterval(()=>musicLog.add(soundtrack.status.score),50)');
  async function start(){
   for(const key of ['travel','tales','legend','startHunt','rideRoad'])await tap(key);
   await wait('!state.journey.road');
  }
  async function gather(type){
   const index=await ev('state.journey.nodes.findIndex(n=>n.t==="'+type+'"&&!n.done)');
   assert(index>=0);await tap('target:'+index);await wait('state.journey.nodes['+index+'].done');
  }
  async function door(key){
   const d=await ev('Object.keys(current(state.journey).exits).find(d=>current(state.journey).exits[d]==="'+key+'")');
   assert(d);await tap('door:'+d);await wait('state.journey.room==="'+key+'"');
  }
  async function fight(){
   await tap('act');await wait('!goal && (reachable(state.journey)?.hp||!threat(state.journey))');
   const [a,d]=await Promise.all(['act','evade'].map(k=>el(k).boundingBox()));
   await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();
   try{
    for(let i=0;i<35;i++){
     const event=await wait('!state.journey||!threat(state.journey)||(!state.journey.roll&&document.querySelector(".dodge.counter"))');
     await event.dispose();
     assert(await ev('!!state.journey'));
     if(await ev('!threat(state.journey)'))return;
     await page.touchscreen.tap(d.x+d.width/2,d.y+d.height/2);dodges++;
    }
    throw Error('Fight unfinished');
   }finally{await page.mouse.up()}
  }
  await start();await gather('wood');await gather('track');await door('hunt');
  const before=await ev('[state.wood,state.journey.loot.wood,state.steel,state.xp]');
  console.log('BEFORE',before);
  await page.waitForFunction('!state.journey&&endingScene?.finished',null,{timeout:75000});
  await snap('fallen');
  const after=await ev('[state.wood,state.lostPacks?.["zone:0"]?.wood,state.steel,state.xp,Array.from(musicLog),modal.innerText]');
  console.log('AFTER',after);assert(after[1]>0&&after[4].includes('lament'));assert.equal(after[0]+after[1],before[0]);assert.deepEqual(after.slice(2,4),before.slice(2));
  await tap('close');await page.reload();
  await ev('window.logMusic=setInterval(()=>musicLog.add(soundtrack.status.score),50)');
  await start();assert(await ev('!state.lostPacks["zone:0"]'));assert.equal(await ev('state.wood'),before[0]);await snap('restored');
  await gather('track');await door('hunt');await fight();await door('trial');await gather('rune');await door('hunt');await door('lair');await fight();
  assert(await ev('state.journey.trophy&&state.journey.cleared'));
  await tap('leave');await wait('endingScene?.finished');await snap('conquered');
  const music=await ev('Array.from(musicLog)');console.log('SCORE',music,dodges);
  assert(music.includes('warden')&&music.includes('coronation'));
  await tap('close');await page.reload();
  assert(await ev('state.hunts===4&&!state.journey&&checkSave(state)&&!state.lostPacks["zone:0"]'));
  assert.deepEqual(errors,[]);console.log('PASS offline player controls, real defeat, reload, recovery, fight, key, wolf kill, persistent fourth victory');
 }catch(err){
  console.log(await ev('({room:state.journey?.room,hp:state.journey?.hp,music:Array.from(window.musicLog||[]),dialog:modal.innerText})'),errors);
  await snap('failure');throw err
 }finally{await browser.close();server.close()}
})();
