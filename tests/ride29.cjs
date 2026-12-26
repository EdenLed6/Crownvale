'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const old=process.argv.includes('--before'),tag='qa/ride29'+(old?'-before':'');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:1.5});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.8/web/index.html':'web/index.html')).href);
  for(const [width,height] of [[360,780],[780,360]]){
   await p.setViewportSize({width,height});
   const stats=await p.evaluate(()=>{
    const results=[];
    for(const key of ['zone:0','land:19','saga:1','wild:peaks']){
     const [type,index]=key.split(':');
     const r={progress:0,riding:true};
     state.journey={id:0,road:r,...(type==='land'?{expanse:+index}:type==='wild'?{wild:index}:type==='saga'?{saga:{region:+index}}:{})};
     drawAtlas(0);
     const {mapCam,root,man,halo,horse,body,routes}=atlas23.view,route=routes[key],length=route.getLength();
     let previous,peak=0,triangles=0,draws=0,n=0,height=0,drift=0;
     const render=renderer.render;
     // Evaluate projection on a dense path. Render representative frames to count GPU workload.
     try{
      for(let i=0;i<=400;i++){
       if(i%20)renderer.render=()=>{};
       else renderer.render=render;
       r.progress=i/400;drawAtlas(i/60);
       if(!i||!(i%20)){
        if(!horse.visible||!man.visible||!body.visible)throw Error('Lost rider');
        n++;triangles+=renderer.info.render.triangles;draws+=renderer.info.render.calls;
       }
       height=Math.max(height,halo.scale.y);
       const focus=new V(mapCam.position.x,0,mapCam.position.z);
       if(previous)peak=Math.max(peak,previous.distanceTo(focus)/(length/400));
       previous=focus;
       drift=Math.max(drift,man.position.distanceTo(route.getPoint(r.progress)));
      }
     }finally{renderer.render=render}
     let total=0;
     root.traverse(o=>{if(o.isMesh&&o.userData.batched&&o!==body)total+=o.geometry.attributes.position.count/3});
     results.push({key,total,average:Math.round(triangles/n),draws:Math.round(draws/n),peak:+peak.toFixed(3),height:+height.toFixed(3),drift:+drift.toFixed(3)});
    }
    state.journey=null;
    return results;
   });
   console.log(width,JSON.stringify(stats));
   for(const v of stats){
    if(v.height>.1)errors.push('Marker sticks through horse '+v.key);
    if(!Number.isFinite(v.peak)||v.peak>2)errors.push('Camera snaps '+v.key);
    if(v.drift>.001)errors.push('Uneven path speed '+v.key);
    if(v.key==='zone:0'&&v.draws>16)errors.push('Extra draw calls on the short ride '+width);
    if(v.key==='land:19'&&v.average>v.total*.6)errors.push('Offscreen cost '+width);
   }
  }
  await p.setViewportSize({width:360,height:780});
  await p.evaluate(()=>{state=fresh();state.chapter=2;state.routes=['zone:0'];depart(state,0,true);startRoad();state.journey.road.riding=true;state.journey.road.progress=.34;drawAtlas(2)});
  await p.screenshot({path:tag+'.png'});
  assert.deepEqual(errors,[]);
  console.log('PASS four atlas modes, two orientations, camera velocity, marker height, frustum clipping and route alignment');
 }finally{await b.close()}
})();
