'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('../tools/serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780},serviceWorkers:'block'});
  const errors=[],requests=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(r.url().includes('saltwind.mp3'))requests.push(r.url())});
  const ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s,null,{timeout:12000});
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  await p.locator('[data-do=settings]').tap();await ev('soundtrack.status.loading');
  await ev("closePanel();openPane('realm')");
  assert.equal(requests.length,0);
  await p.locator('[data-do="court219:open"]').tap();
  await wait("soundtrack.status.score==='saltwind'");
  const seconds=await ev('soundtrack.status.buffers.saltwind.duration');
  assert(seconds>37&&seconds<39);
  await ev('state.sound=false;soundtrack.sceneMix()');
  await wait("soundtrack.status.context.state==='suspended'");
  await ev('state.sound=true;soundtrack.unlock()');
  await wait("soundtrack.status.context.state==='running'&&soundtrack.status.score==='saltwind'");
  await ev('closePanel()');
  await wait("['ferry','festival'].includes(soundtrack.status.score)");
  await ev("worldAtlas();atlasPreview('zone:0')");
  await p.locator('[data-do="enter219"]').tap();
  await wait("soundtrack.status.score==='saltwind'");
  assert.equal(requests.length,1);assert.deepEqual(errors,[]);
  console.log('PASS Saltwind loop, mute, town return, location reuse',seconds);
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
