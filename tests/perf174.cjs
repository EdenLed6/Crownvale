'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const app=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:3,viewport:{width:390,height:844}});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(app);
  const markers=await p.evaluate(()=>{
   state=fresh();state.sound=false;
   for(const building of state.town)building.at-=310000;
   rebuild();screen();
   for(let k=0;k<12;k++){
    cityYaw=k*Math.PI/6;focus.x=Math.cos(cityYaw);changeZoom(.9+.1*(k%4));
    const goods=pinList.filter(pin=>pin.el.dataset.do.startsWith('get:'));
    if(goods.length!==4)throw Error('Missing pickups');
    for(const {el} of goods){
     const r=el.getBoundingClientRect();
     if(Math.abs(r.left+r.width/2-el._px42)>.1||Math.abs(r.bottom-el._py42)>.1)throw Error('Pickup drift');
     if(el.style.left||el.style.top)return false;
    }
   }
   recenter();return true;
  });
  assert(markers,'camera motion must not move town pickups through layout');
  await p.locator('.pin[data-do^="get:"]:not(.stacked15)').first().tap();
  assert(await p.evaluate(()=>state.town.filter(b=>ready(b)>0).length<4),'visible pickup must collect');
  const d=await p.evaluate(()=>{
   state=fresh();state.sound=false;state.quality=true;slowDevice=true;detailScale=.67;
   Math.random=roll23(17);resize();rebuild();screen();
   const tris=()=>renderer.info.render.triangles;
   const sample=(frames,draw)=>{
    let total=0,calls=0;
    for(let k=0;k<frames;k++){draw(k);total+=tris();calls+=renderer.info.render.calls}
    return {tris:Math.round(total/frames),calls:Math.round(calls/frames)};
   };
   const pan=sample(12,k=>{focus.x=k-6;focus.z=k%5-2;cityYaw=k*Math.PI/6;updateCam();drawWorld()});
   const width=116,height=251,buffer=new T.WebGLRenderTarget(width,height);
   const snap=(root,camera)=>{
    const pixels=new Uint8Array(width*height*4);
    try{
     renderer.setRenderTarget(buffer);renderer.render(root,camera);
     renderer.readRenderTargetPixels(buffer,0,0,width,height,pixels);
    }finally{renderer.setRenderTarget(null)}
    if(!pixels.some((v,i)=>v!==pixels[i%4]))throw Error('Blank reference frame');
    return pixels;
   };
   const floor=root3.getObjectByName('valleyFloor').geometry;
   let pairs=0;
   for(const [x,z,yaw] of [[0,0,0],[-12,4,.8],[29,-32,3.1],[0,1,4.8]]){
    focus.x=x;focus.z=z;cityYaw=yaw;updateCam();
    const actual=snap(scene,cam),index=floor.index,n=floor.drawRange.count;
    floor.setIndex(null);floor.setDrawRange(0,Infinity);
    const expected=snap(scene,cam);
    floor.setIndex(index);floor.setDrawRange(0,n);
    if(actual.some((v,i)=>v!==expected[i]))throw Error('Active floor omitted visible pixels at '+x+','+z);
    pairs++;
   }
   focus.x=1;focus.z=cityYaw=0;updateCam();drawWorld();
   const town=tris();
   for(let i=0;i<5;i++)drawWorld();
   const idle=tris(),cached=surfaceCache.ready;
   state.chapter=10;state.routes=['land:19'];startExpanse(state,19,2);startRoad();roadAction('rideRoad');
   const road=sample(10,k=>{state.journey.road.progress=(k+.5)/10;drawAtlas(k/10)});
   const ride=atlas23.view.horse.visible;
   for(const u of [.025,.33,.72,.98]){
    state.journey.road.progress=u;drawAtlas(1);
    const {root,mapCam,chunks}=atlas23.view;
    const actual=snap(root,mapCam);
    chunks.forEach(part=>{part.visible=true;part.frustumCulled=false});
    const expected=snap(root,mapCam);
    chunks.forEach(part=>{part.frustumCulled=true});
    if(actual.some((v,i)=>v!==expected[i]))throw Error('Travel culling hid visible detail at '+u);
    pairs++;
   }
   buffer.dispose();
   state=fresh();state.quality=true;state.sound=false;depart(state,0);resize();rebuild();screen();
   const combat=[canvas.width,canvas.height];
   for(let i=0;i<5;i++)drawWorld();
   const hall=tris(),gl=renderer.getContext(),err=gl.getError();
   slowDevice=false;detailScale=1;resize();
   return {pan,town,pairs,idle,cached,road,ride,combat,hall,err,restored:[canvas.width,canvas.height]};
  });
  console.log(JSON.stringify(d));
  assert.equal(d.pairs,8);assert.deepEqual(errors,[]);assert.equal(d.err,0);
  assert(d.pan.tris<60000&&d.town<60000,'avoid processing distant scenery during pan');
  assert(d.cached&&d.idle>1000&&d.idle<9000,'cache static roofs and keep animations live');
  assert(d.ride&&d.road.tris<20000,'mounted trip must skip offscreen landmarks');
  assert.deepEqual(d.combat,[390,844],'sustained overload should stop supersampling at native layout size');
  assert(d.restored[0]>600&&d.restored[1]>1350&&d.hall>1000);
  console.log('PASS rotating pan, stationary cache, horseback visibility, battle pixels and recovery');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
