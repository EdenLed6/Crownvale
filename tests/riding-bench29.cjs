'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  for(const high of [true,false])for(const old of process.argv.includes('--current')?[false]:high?[true,false]:[false,true]){
   const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2.75});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.8/web/index.html':'web/index.html')).href);
   for(const [key,ride] of [['zone:0',false],['zone:0',true],['land:19',true]]){
    const report=await p.evaluate(async({high,key,ride})=>{
     state=fresh();state.chapter=10;state.quality=high;state.routes=[key];resize();
     if(key==='zone:0')depart(state,0,true);else startExpanse(state,19,2);
     startRoad();
     const prev=renderer.render,frames=[],calls=[],tris=[],times=[];
     let last=0,begin;
     renderer.render=function(scene,camera){
      const a=performance.now(),result=prev.call(this,scene,camera);
      if(scene===atlas23.view.root&&roadMoving){
       if(last)frames.push(a-last);
       times.push(performance.now()-a);last=a;
       calls.push(this.info.render.calls);tris.push(this.info.render.triangles)
      }
      return result;
     };
     try{
      await new Promise(resolve=>requestAnimationFrame(resolve));
      begin=performance.now();roadAction(ride?'rideRoad':'walkRoad');
      if(!roadMoving)throw Error('Did not set out');
      while(roadMoving)await new Promise(resolve=>requestAnimationFrame(resolve));
     }finally{renderer.render=prev}
     if(state.journey.road||frames.length<5)throw Error('No arrival or too few frames');
     frames.sort((a,b)=>a-b);times.sort((a,b)=>a-b);
     const q=(a,v)=>+a[Math.floor(a.length*v)].toFixed(2),mean=a=>Math.round(a.reduce((s,v)=>s+v)/a.length);
     return {width:renderer.domElement.width,elapsed:Math.round(performance.now()-begin),gaps:frames.length,p50:q(frames,.5),p95:q(frames,.95),over100:frames.filter(x=>x>100).length,cpu:q(times,.5),triangles:mean(tris),draws:mean(calls)};
    },{high,key,ride});
    console.log(JSON.stringify({version:old?'2.8':'2.9',high,key,ride,...report}));
   }
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await b.close()}
})();
