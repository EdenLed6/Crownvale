'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const app=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
const benchmark=process.argv.includes('--benchmark');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[];
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:390,height:844}});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.goto(app);
  await page.evaluate(()=>document.fonts.ready);
  const gpu=await page.evaluate(()=>{
   const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
   return [ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unknown',gl.getContextAttributes().antialias];
  });
  console.log('GPU, multisampling',gpu);
  const samples={};
  for(const name of ['town','capital','forest','dungeon','saver']){
   const stats=await page.evaluate(async({name,benchmark})=>{
    closePanel();state=fresh();state.sound=false;state.quality=name!=='saver';
    if(name==='capital'){
     state.town=Array.from({length:108},(_,i)=>({t:buildingOrder[i%36],l:12,x:(i%12-5.5)*4.9,z:Math.floor(i/12)*5-20,at:Date.now()}));
    }
    if(name==='forest')startWild(state,'wood');
    if(name==='dungeon')depart(state,0);
    resize();rebuild();screen();
    const frames=[],work=[],ram=[];
    let frame=renderer.info.render.frame,mark=performance.now();
    const warm=benchmark?32:name==='town'?24:7,limit=benchmark?72:10;
    for(let i=0;i<warm+limit;i++){
     let idle=0;
     do{
      await new Promise(requestAnimationFrame);
      if(++idle>32)throw Error('No render in '+name);
     }while(renderer.info.render.frame===frame);
     frame=renderer.info.render.frame;
     const t=performance.now();
     if(i>=warm){
      frames.push(t-mark);work.push(renderer.info.render.triangles);
      ram.push(renderer.info.memory.geometries+renderer.info.memory.textures);
     }
     mark=t;
    }
    const q=(a,p)=>+a.slice().sort((x,y)=>x-y)[Math.ceil(p*a.length)-1].toFixed(1);
    return {p50:q(frames,.5),p95:q(frames,.95),draw:renderer.info.render.calls,tris:q(work,.5),w:canvas.width,h:canvas.height,resources:ram.at(-1),growth:ram.at(-1)-ram[0]};
   },{name,benchmark});
   samples[name]=stats;
   console.log(name,JSON.stringify(stats));
  }
  const review=await page.evaluate(()=>{
   // Compare a frozen instant, including depth occlusion, to a direct render.
   const film=document.createElement('canvas');
   film.width=240;film.height=512;
   const ctx=film.getContext('2d',{willReadFrequently:true});
   const capture=()=>{
    ctx.drawImage(canvas,0,0,film.width,film.height);
    return ctx.getImageData(0,0,film.width,film.height).data;
   };
   const step=()=>animateWorld(22);
   function parity(){
    step();
    const direct=capture(),base=renderer.info.render.triangles;
    for(let i=0;i<4;i++)step();
    const cached=capture(),tris=renderer.info.render.triangles;
    let total=0,delta=0;
    for(let i=0;i<direct.length;i+=4){
     total+=direct[i]+direct[i+1]+direct[i+2];
     for(let k=0;k<3;k++)delta+=Math.abs(direct[i+k]-cached[i+k]);
    }
    const n=direct.length*.75;
    return {base,tris,cached:surfaceCache.ready,light:Math.round(total/n),delta:+(delta/n).toFixed(2)};
   }
   state=fresh();state.quality=true;state.sound=false;slowDevice=true;
   resize();rebuild();screen();
   const town=parity();
   focus.x+=4;updateCam();step();const pan=!surfaceCache.ready;
   for(let i=0;i<4;i++)step();
   const resumed=surfaceCache.ready;
   const target=root3.children.find(o=>o.userData.build===0);
   startConstruction(0);step();const building=!surfaceCache.ready;
   clearConstruction();
   resize();const evicted=!surfaceCache.target;
   depart(state,0);rebuild();screen();const hall=parity();
   state.journey=null;startWild(state,'wood');rebuild();screen();step();
   const roaming=!surfaceCache.target&&surfaceCache.objects.length===0;
   return {town,hall,pan,resumed,evicted,building,roaming,restored:target.children.every(o=>o.layers.mask===1)};
  });
  for(const frame of [review.town,review.hall]){
   assert(frame.cached&&frame.tris<.45*frame.base,JSON.stringify(frame));
   assert(frame.light>18&&frame.delta<12,JSON.stringify(frame));
  }
  assert(review.pan&&review.resumed&&review.evicted&&review.building&&review.roaming&&review.restored,JSON.stringify(review));
  console.log('PASS depth and color parity, camera moves, construction, resize, wilderness eviction and picking',JSON.stringify(review));
  assert.deepEqual(errors,[]);
  for(const [name,s] of Object.entries(samples)){
   assert(s.w>=257&&s.h>=555,name+' drawing buffer too small');
   assert(s.growth<=2,name+' growing idle GPU resource count');
   assert(s.tris>1000,name+' missing geometry');
  }
  assert(samples.town.tris<80000,'Near-camera town geometry should stay below 80k triangles');
  assert(samples.forest.tris<25000,'Fog should limit forest geometry');
  console.log('PASS mobile rendering budget, nonblank geometry, bounded GPU ownership');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

