'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const server=require('./serve.cjs')().listen(0,'127.0.0.1');
 await require('node:events').once(server,'listening');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  const output=await page.evaluate(async()=>{
   state.sound=true;await soundtrack.unlock();await soundtrack.status.loading;
   const {context,limiter,buffers}=soundtrack.status;
   const meter=context.createAnalyser();meter.fftSize=4096;limiter.connect(meter);
   const wave=new Float32Array(meter.fftSize),results=[];
   for(const name of ['triumph','lament','coronation']){
    soundtrack.result(name);
    const start=context.currentTime;let peak=0,frames=0;
    while(context.currentTime-start<1){
     await new Promise(requestAnimationFrame);
     meter.getFloatTimeDomainData(wave);frames++;
     for(const value of wave)peak=Math.max(peak,Math.abs(value));
    }
    results.push({name,score:soundtrack.status.score,peak,frames});
   }
   limiter.disconnect(meter);
   return {loaded:Object.keys(buffers).length,results};
  });
  console.log(JSON.stringify(output));
  for(const row of output.results){
   assert.equal(row.name,row.score);assert(row.frames>0&&row.peak>.001&&row.peak<1);
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close();server.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
