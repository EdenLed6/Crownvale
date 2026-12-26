'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const serve=require('../tools/serve.cjs');
(async()=>{
 const server=serve().listen(0,'127.0.0.1'),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
 p.setDefaultTimeout(12000);
 const errors=[],ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s),el=k=>p.locator('[data-do="'+k+'"]:visible').last(),tap=k=>el(k).tap();
 const snap=name=>p.screenshot({path:'qa/session28-'+name+'.png'});
 p.on('pageerror',e=>errors.push(e.message));
 try{
  const data=fs.readFileSync('qa/endurance28-save.json','utf8');
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await wait('navigator.serviceWorker.controller&&window.gameBack');await p.context().setOffline(true);await p.reload();
  await tap('settings');await tap('records');await p.locator('#saveText').fill(data);await tap('readSave');await tap('commitSave');
  const stats=()=>ev('[level(state),state.bells,state.hero.bag.length,state.domain.known.length,state.gold,state.saga.ending,state.hero.wins,storageOK]');
  const before=await stats();console.log('Imported',before);assert(before[0]>100&&before[1]===12&&before[7]);
  const bad=[];
  const units=await ev('[9999,10000,999999,1000000,1999999,10999999,999999999,1000000000].map(short)');
  console.log('units',units);
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});await wait('document.querySelectorAll(".resources .stat").length===8');
   await snap('city'+width);
   const geometry=await ev(`[...document.querySelectorAll('.resources .stat')].map(k=>{
    const r=k.getBoundingClientRect();return [k.innerText,Math.round(r.x),Math.round(r.right),k.clientWidth,k.scrollWidth]})`);
   console.log(width,JSON.stringify(geometry));
   if(geometry.some(([_,x,r,c,w])=>!c||x<0||r>width||w>c+1))bad.push(width);
   for(const key of ['realm','bag','quest','build']){
    await tap(key);await snap(key+width);
    if(key==='build'){
     if(await ev("document.querySelector('.benchStock span:last-child').getBoundingClientRect().right>innerWidth"))bad.push('stock'+width);
    }else if(await ev('modal.scrollWidth>modal.clientWidth+1'))bad.push(key+width);
    await tap(key==='build'?'doneBuild':'close');
   }
  }
  await p.reload();await wait('window.gameBack&&modal.hidden');
  assert.deepEqual(await stats(),before);assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);assert.deepEqual(units,[9999,'10k','999k','1M','1.9M','10M','999M','1B']);
  console.log('PASS: late export, small screens, menus and offline restart');
 }catch(e){console.error(e,errors);await snap('failure');process.exitCode=1}finally{await browser.close();server.close()}
})();
