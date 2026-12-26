'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.1/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v42-'+tag+'.png'})};
 const server=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
 try{
  await require('node:events').once(server,'listening');
  if(!process.argv.includes('--before'))await p.goto('http://127.0.0.1:'+server.address().port+'/');
  const observed=await ev(`(()=>{
   state=fresh();state.quality=false;detailScale=.67;frameWindow=frameTotal=stableWindows=previousFrame=0;
   for(let i=1;i<600;i++)adjustResolution(i/30);
   return detailScale;
  })()`);
  assert(observed>.8,'saver mode stuck at minimum resolution after load clears');
  await ev(`state.sound=true;window.spatial=[];const oldPan42=AudioContext.prototype.createStereoPanner;
  AudioContext.prototype.createStereoPanner=function(){const n=oldPan42.call(this);spatial.push(n);return n}`);
  await tap('settings');
  await ev('soundtrack.unlock()');
  await p.waitForFunction(()=>soundtrack.status.buffers.metal&&soundtrack.status.buffers.valley);
  const r=await ev(`(()=>{
   const j={x:0,z:0,face:Math.PI};
   soundtrack.at('strike',j,{x:-3,z:0});
   soundtrack.at('hurt',j,{x:3,z:0});
   const n=spatial.length;
   state.sound=false;soundtrack.at('cache',j,{x:2,z:0});
   state.sound=true;soundtrack.pause();soundtrack.at('gear',j,{x:2,z:0});
   return [n,spatial.length,spatial.map(p=>p.pan.value)];
  })()`);
  assert.equal(r[0],r[1]);assert(r[2].at(-2)<-.3&&r[2].at(-1)>.3);
  console.log('PASS sustained saver recovery and spatial output, mute and background',observed,r);
 }finally{server.close()}
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
