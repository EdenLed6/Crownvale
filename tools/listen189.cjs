'use strict';
// Use elapsed audio time and real track completions, with no forced transitions.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),serve=require('./serve.cjs');
(async()=>{
 const host=serve().listen(0,'127.0.0.1'),b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780},serviceWorkers:'block'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  await p.locator('[data-do=settings]').tap();await p.evaluate(()=>soundtrack.status.loading);
  const length=await p.evaluate(()=>{
   state.town=state.town.concat(state.town);soundtrack.sceneMix();
   const {context,buses,buffers}=soundtrack.status,meters=['Music','Ambience'].map(k=>{
    const a=context.createAnalyser();buses[k].connect(a);
    const s=new Float32Array(a.fftSize);
    return ()=>{a.getFloatTimeDomainData(s);return Math.sqrt(s.reduce((sum,x)=>sum+x*x,0)/s.length)};
   });
   window.tracks=[];
   window.listen189=()=>{
    const key=soundtrack.status.score;
    if(key!==tracks.at(-1)?.key)tracks.push({key,at:context.currentTime,music:0,work:0});
    const current=tracks.at(-1);
    current.music=Math.max(current.music,meters[0]());current.work=Math.max(current.work,meters[1]());
    return tracks.length>=3&&current.music>0&&current.work>0;
   };
   listen189();return buffers.ferry.duration+buffers.festival.duration;
  });
  await p.waitForFunction(()=>listen189(),null,{polling:250,timeout:Math.ceil(length*1600+15000)});
  const tracks=await p.evaluate(()=>tracks);console.log({length,tracks});
  assert.deepEqual(tracks.map(x=>x.key),['ferry','festival','ferry']);
  assert(Math.abs(tracks[2].at-tracks[0].at-length)<3);
  assert(tracks.every(x=>x.music>0&&x.work>0));assert.deepEqual(errors,[]);
  console.log('PASS two complete natural tracks, music and ambience active');
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
