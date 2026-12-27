'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const app=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(app);
  const results=await p.evaluate(()=>{
   state=fresh();state.sound=false;state.quality=false;resize();rebuild();screen();updateCam();drawWorld();
   let checks=0,uploaded=0,frames=0,triangles=0;
   const test=viewFrustum.intersectsBox,gl=renderer.getContext(),submit=gl.bufferSubData;
   viewFrustum.intersectsBox=function(box){checks++;return test.call(this,box)};
   const {geo,indices}=floorTiles174;
   gl.bufferSubData=function(target,offset,array,start,count){
    if(array.buffer===indices.buffer)uploaded+=(count??array.length)*array.BYTES_PER_ELEMENT;
    return submit.apply(this,arguments);
   };
   let idle=0;
   try{
    for(let i=0;i<60;i++)updateCam();
    idle=checks;checks=0;
    for(let i=0;i<16;i++){
     const version=geo.index.version;
     // Two gestures can land before the GPU consumes the dirty range.
     for(let n=0;n<2;n++){
      focus.x=Math.sin(i+n*.25)*20;focus.z=i-8;cityYaw=(i*2+n)/5;updateCam();
     }
     if(geo.index.version!==version)frames++;
     triangles+=geo.drawRange.count/3;
     drawWorld();
    }
   }finally{gl.bufferSubData=submit;viewFrustum.intersectsBox=test}
   rebuild();updateCam();
   if(!floorTiles174.blocks.some(b=>!b.active))throw Error('Rebuild reused a stale view');
   const next=floorTiles174.geo;
   indexFloor174(next);
   if(!next.drawRange.count)throw Error('Empty terrain before initial camera update');
   const all=floorTiles174.blocks.flatMap(b=>Array.from(b.vertices));
   if(all.length!==next.attributes.position.count||new Set(all).size!==all.length||all.some(i=>i>=all.length))throw Error('Incomplete floor partition');
   state=fresh();state.chapter=10;state.sound=false;Math.random=roll23(72);
   startExpanse(state,1,1);const j=state.journey;recenter(j.x,j.z);refresh();animateWorld(1);
   const target=actors.find(a=>!a.obj.visible&&a.n.hp&&a.n.beast&&a.n.role!=='lord');
   if(!target)throw Error('Missing hidden enemy');
   function countHidden(){
    const unseen=new Set();
    for(const a of actors){
     for(const m of [a.obj,a.shadow,a.ring,a.burst])if(m&&!m.visible)m.traverse(x=>unseen.add(x));
    }
    const original=T.Object3D.prototype.updateMatrix;
    let hidden=0,total=0;
    T.Object3D.prototype.updateMatrix=function(){
     if(unseen.has(this))hidden++;
     total++;return original.call(this);
    };
    try{scene.updateMatrixWorld(true)}finally{T.Object3D.prototype.updateMatrix=original}
    return {hidden,total,unseen:unseen.size};
   }
   const entry=countHidden();
   for(let i=0;i<3;i++){
    const {obj,n,shadow}=target;
    j.x=n.x-1;j.z=n.z;recenter(j.x,j.z);updateCam();animateWorld(2+i);
    for(const el of [obj,shadow]){
     const world=new T.Vector3().setFromMatrixPosition(el.matrixWorld);
     if(!el.visible||Math.hypot(world.x-n.x,world.z-n.z)>1e-6)throw Error('Reveal offset');
    }
    j.x+=40;updateCam();animateWorld(2.5+i);
    if(obj.visible||shadow.visible)throw Error('Enemy should be behind fog');
    n.x+=.4;
   }
   return {idle,checks,uploaded,full:frames*indices.byteLength,frames,triangles,entry,leave:countHidden(),error:gl.getError()};
  });
  console.log(JSON.stringify(results));
  assert.deepEqual(errors,[]);assert.equal(results.error,0);
  assert.equal(results.idle,0,'Stationary camera repeated frustum checks');
  assert(results.frames>=12&&results.checks>0&&results.triangles>0);
  assert(results.triangles<24500&&results.checks<12000,'Panning should avoid long strips spanning the whole map');
  assert(results.uploaded>0&&results.uploaded<.6*results.full,'Floor upload included unused indices');
  for(const frame of [results.entry,results.leave]){
   assert(frame.unseen>10&&frame.total>0);assert.equal(frame.hidden,0,'Transforms behind fog');
  }
  console.log('PASS idle camera, rapid pans, rebuilt geometry, hidden enemy and shadow reveals');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
