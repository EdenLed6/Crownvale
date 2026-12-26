'use strict';
// Loaded only by the isolated Android benchmark.
(async()=>{
 const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 await raf();
 for(const quality of [true,false]){
  state=fresh();state.chapter=10;state.quality=quality;state.sound=false;
  detailScale=1;frameWindow=frameTotal=previousFrame=stableWindows=0;slowDevice=false;resize();
  for(const key of ['zone:0','land:19']){
   state.journey=null;state.routes=[key];
   if(key==='zone:0')depart(state,0,true);else startExpanse(state,19,2);
   startRoad();
   const original=renderer.render,times=[];
   try{
    renderer.render=function(root,camera){
     if(root===atlas23.view.root&&roadMoving)times.push(performance.now());
     return original.call(this,root,camera);
    };
    await raf();await raf();roadAction('rideRoad');
    if(!roadMoving)throw Error('No ride');
    while(roadMoving)await raf();
   }finally{renderer.render=original}
   const gaps=times.slice(1).map((time,i)=>time-times[i]).sort((a,b)=>a-b);
   if(!gaps.length||state.journey.road)throw Error('Incomplete route '+key);
   const q=p=>+gaps[Math.floor(gaps.length*p)].toFixed(2);
   console.log('CV_PROBE '+JSON.stringify({quality,key,frames:times.length,span:Math.round(times.at(-1)-times[0]),width:renderer.domElement.width,median:q(.5),p95:q(.95),over100:gaps.filter(x=>x>100).length}));
  }
 }
 console.log('CV_PROBE DONE');
})().catch(e=>console.error('CV_PROBE FAIL '+e.stack));
