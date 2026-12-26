'use strict';
const {chromium}=require('playwright'),serve=require('../tools/serve.cjs'),assert=require('node:assert/strict');
(async()=>{
 const host=serve().listen(0,'127.0.0.1');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  await p.waitForFunction('window.gameBack&&navigator.serviceWorker.controller');
  await p.context().setOffline(true);await p.reload();
  await p.locator('[data-do=settings]').tap();
  await p.evaluate('soundtrack.status.loading');
  const result=await p.evaluate(async()=>{
   const c=soundtrack.status.context;
   const resume=c.resume.bind(c);
   let count=0,paused,running;
   const suspend=c.suspend.bind(c);
   c.suspend=()=>paused=suspend();
   c.resume=()=>{count++;return running=resume()};
   for(let i=0;i<50;i++){
    // A second interruption arrives before Android's first resume finishes.
    crownPause();crownResume();crownPause();
    await paused;
    await Promise.resolve();
    if(c.state!=='suspended'||count!==i)throw Error('Unwanted resume '+i);
    crownResume();
    await running;
    if(c.state!=='running'||count!==i+1)throw Error('Lost resume '+[i,count,c.state]);
   }
   return [count,c.state,storageOK,checkSave(state)];
  });
  assert.deepEqual(errors,[]);assert.deepEqual(result,[50,'running',true,true]);
  console.log('PASS 50 pause-resume-pause races, exactly one resume after each final foreground event. Offline saves valid.');
 }finally{await b.close();host.close()}
})();
