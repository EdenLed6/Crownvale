'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}});
  p.setDefaultTimeout(7000);
  const errors=[],ev=s=>p.evaluate(s);
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   navigator.serviceWorker.register=()=>Promise.reject(Error('test denial'));
   window.starts=[];const start=AudioBufferSourceNode.prototype.start;
   AudioBufferSourceNode.prototype.start=function(...args){window.starts.push(this);return start.apply(this,args)};
  });
  await p.route('**/ferry.mp3',r=>r.fulfill({status:503,body:'unavailable'}),{times:1});
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  assert.match(await ev('$("toast").textContent'),/Offline installation unavailable/);
  await p.locator('[data-do=settings]').tap();await ev('soundtrack.status.loading');
  assert.match(await ev('$("toast").textContent'),/Audio unavailable/);
  await p.locator('[data-do=audio]').tap();await p.locator('[data-do=audio]').tap();
  await ev('soundtrack.status.loading');
  assert(await ev('!!soundtrack.status.buffers.ferry'),'Sound on did not retry the unavailable clip');
  const result=await p.evaluate(async()=>{
   const layer=starts.find(x=>x.buffer===soundtrack.status.buffers.ferry);
   const ended=new Promise(r=>layer.addEventListener('ended',()=>r(true),{once:true}));
   layer.stop();
   await ended;
   soundtrack.sceneMix();
   return [starts.filter(x=>x.buffer===layer.buffer).length,soundtrack.status.context.state,soundtrack.status.scene];
  });
  assert.deepEqual(result,[1,'running','town']);
  assert.deepEqual(errors,[]);
  console.log('PASS worker denial, transient missing audio retry, decoded clip end, no duplicated theme');
 }finally{await b.close();host.close()}
})();
