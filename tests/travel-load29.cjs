'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const errors=[];
  for(const quality of [true,false]){
   const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:2.75});
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
   const result=await page.evaluate(high=>{
    const raf=window.requestAnimationFrame;
    try{
     // Drive the actual frame handler synchronously with known intervals.
     window.requestAnimationFrame=()=>0;
     state=fresh();state.quality=high;state.chapter=10;state.routes=['land:19'];
     detailScale=1;slowDevice=false;frameWindow=frameTotal=stableWindows=0;
     resize();startExpanse(state,19,2);startRoad();
     last=1000;previousFrame=1;
     const width=()=>renderer.domElement.width,initial=width();
     const drive=(n,ms)=>{for(let i=0;i<n;i++)frame(last+ms)};
     drive(20,70);
     const paused=width();
     roadAction('rideRoad');
     drive(32,high?17:34);
     const stable=width(),road=state.journey.road,progress=road.progress;
     drive(32,70);
     const loaded=width();
     drive(64,70);
     const sustained=width();
     return {high,initial,paused,stable,loaded,sustained,detailScale,progress,after:road.progress,visible:atlas23.view.horse.visible,gl:renderer.getContext().getError()};
    }finally{window.requestAnimationFrame=raf}
   },quality);
   console.log(result);await page.close();
   assert.equal(result.paused,result.initial);
   assert.equal(result.stable,result.initial);
   assert.ok(result.loaded<result.stable,'Sustained slow travel did not lower render cost');
   assert.ok(result.sustained<=result.loaded&&result.detailScale>=.67);
   assert.ok(result.visible&&result.after>result.progress&&result.after<1);assert.equal(result.gl,0);
  }
  assert.deepEqual(errors,[]);console.log('PASS stable, paused and overloaded mounted travel at both graphics settings');
 }finally{await browser.close()}
})();
