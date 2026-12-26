'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const faults=[];p.on('pageerror',e=>faults.push(e.message));await p.goto(url);
  for(const [width,height] of [[360,780],[780,360]]){
   await p.setViewportSize({width,height});
   const results=await p.evaluate(()=>{
    const gl=renderer.getContext(),render=renderer.render,buf=()=>new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);
    const a=buf(),b=buf(),read=data=>gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,data);
    const report={routes:0,poses:0,framePairs:0,culledDifferences:0,maxVelocity:0};
    try{
     for(const mode of ['royal','lands','wild','saga'])for(const [key] of atlasPlaces(mode)){
      if(!key.includes(':'))continue;
      const [type,id]=key.split(':'),road={progress:0};
      state.journey={road,...(type==='zone'?{id:+id}:type==='wild'?{wild:id}:type==='land'?{expanse:+id}:{saga:{region:+id}})};
      if(trailKey(state.journey)!==key)throw Error(key);
      let last;report.routes++;
      for(let step=0;step<=160;step++){
       road.progress=step/160;road.riding=step%2===0;
       renderer.render=()=>{};drawAtlas(2);
       const {root,mapCam,man,routes,chunks,horse}=atlas23.view,route=routes[key];
       if(!man.visible||horse.visible!==road.riding||!(man.position.distanceTo(route.getPoint(road.progress))<.001)||!Number.isFinite(man.rotation.y))throw Error(key+' pose '+step);
       if(last)report.maxVelocity=Math.max(report.maxVelocity,last.distanceTo(mapCam.position)*160/route.getLength());
       last=mapCam.position.clone();report.poses++;
       if(step===39||step===120){
        if(!chunks.every(c=>c.frustumCulled))throw Error('Disabled culling '+key);
        render.call(renderer,root,mapCam);read(a);
        chunks.forEach(c=>c.frustumCulled=false);render.call(renderer,root,mapCam);read(b);
        chunks.forEach(c=>c.frustumCulled=true);
        if(gl.getError()!==gl.NO_ERROR)throw Error('GL error '+key);
        for(let j=0;j<a.length;j++)if(a[j]!==b[j])report.culledDifferences++;
        report.framePairs++;
       }
      }
     }
    }finally{renderer.render=render;state.journey=null}
    return report;
   });
   console.log(width,results);
   assert.equal(results.routes,48);assert.equal(results.culledDifferences,0);
   assert.ok(results.maxVelocity<=1.001);
  }
  assert.deepEqual(faults,[]);console.log('PASS walking, riding, camera and culling across all routes');
 }finally{await b.close()}
})();
