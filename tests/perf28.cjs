'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const source=process.argv.includes('--before')?'backup-v2.7/web/index.html':'web/index.html';
const rounds=process.argv.includes('--soak')?180:process.argv.includes('--extended')?36:5;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(require('node:url').pathToFileURL(path.resolve(source)).href);
  await page.evaluate(()=>document.fonts.ready);
  const cdp=await page.context().newCDPSession(page);
  // Cancel an active pan without a pointerup inside the map. Subsequent drags must stay single-touch.
  await page.evaluate(()=>{worldAtlas('lands');atlas23.scale=2;drawAtlas(0)});
  const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  await send('Start',[{x:143,y:311,id:1}]);
  await send('Move',[{x:171,y:342,id:1}]);
  await send('Move',[{x:183,y:360,id:1}]);
  const held=await page.evaluate(()=>{
   const field=modal.querySelector('.cvTerrain'),[id]=atlas23.drag.keys();
   if(!field.hasPointerCapture(id))return false;
   // CDP can return before Chromium delivers a coalesced pointermove.
   // Snapshot the first requested move after release, without polling the result.
   window.afterMove28=undefined;
   const delivered=e=>{
    if(e.pointerId!==id||Math.abs(e.clientX-179)>1)return;
    window.afterMove28=atlas23.drag.size;
    field.removeEventListener('pointermove',delivered);
   };
   field.addEventListener('pointermove',delivered);
   field.releasePointerCapture(id);return true;
  });
  assert(held,'Expected captured drag');
  await send('Move',[{x:179,y:358,id:1}]);
  await page.waitForFunction(()=>window.afterMove28!==undefined,null,{timeout:5000});
  const stale=await page.evaluate(()=>window.afterMove28);
  await send('End',[]);
  const pressure=await page.evaluate(()=>{
   const chart=chartScene('lands',false);
   const vertices=view=>(view.chunks||[view.root.children[2]]).reduce((n,o)=>n+o.geometry.attributes.position.count,0);
   const holder=new T.Group(),fragment=new T.Group();holder.add(fragment);
   holder.position.set(11,21,31);fragment.rotation.set(.1,.2,.3);
   const m=box3(fragment,0xff3366,1,2,3,1,2,1);
   const tiny=blob(fragment,0xbbaaaa,2,3,4,.01);
   const shapes=[m,tiny],checks=[];
   for(const coarse of [false,true]){
    const g=bake(holder,false,coarse).geometry,ia=g.attributes.position,ca=g.attributes.color;
    let offset=0;
    for(const shape of coarse?[m]:shapes){
     const geo=shape.geometry,index=geo.index,c=shape.material.color,p=geo.attributes.position;
     for(let i=0;i<(index?index.count:p.count);i++){
      const v=new V().fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(shape.matrix).applyMatrix4(fragment.matrix);
      if(new V().fromBufferAttribute(ia,offset).distanceTo(v)>1e-5||Math.abs(c.r-ca.getX(offset))>1e-6||
       Math.abs(c.g-ca.getY(offset))>1e-6||Math.abs(c.b-ca.getZ(offset))>1e-6)throw Error('Baked attribute mismatch');
      offset++;
     }
    }
    checks.push([offset,ia.count,ca.count,g.attributes.normal.count]);g.dispose();
   }
   const empty=bake(new T.Group()).geometry;
   checks.push([0,empty.attributes.position.count,empty.attributes.color.count,empty.attributes.normal.count]);empty.dispose();
   const push=Array.prototype.push;let triples=0;
   try{
    Array.prototype.push=function(a,b,c){
     if(arguments.length===3&&this.length>=2048&&typeof a==='number')triples++;
     return push.apply(this,arguments);
    };
    const test=chartScene('lands',false);
    if(vertices(test)!==vertices(chart))throw Error('Geometry drift');
   }finally{Array.prototype.push=push}
   return {checks,triples,vertices:vertices(chart)};
  });
  const timings={},samples=[],heap=[];
  // Apply the same quality transition as Settings before comparing resource counts.
  const shadows=await page.evaluate(()=>{
   closePanel();
   if(!state.quality){action('graphics');closePanel()}
   drawWorld();
   const initial=sun.shadow.map?.width;
   action('graphics');const off=sun.shadow.map?.width||0;
   action('graphics');const restored=sun.shadow.map?.width;
   action('graphics');closePanel();
   // Initialize the static terrain passes before sampling. They first run once the
   // camera has settled, including between two evaluation calls during a long run.
   const snapshot=()=>[renderer.info.memory.geometries,renderer.info.programs.length];
   const cold=snapshot();
   for(let k=0;k<4;k++)drawWorld();
   if(!surfaceCache.ready)throw Error('Static terrain pass did not warm up');
   return {initial,off,restored,cold,warm:snapshot()};
  });
  console.log('Shadow widths',shadows);
  assert(shadows.initial>=1024&&shadows.initial===shadows.restored);
  for(let i=0;i<rounds;i++){
   const row=await page.evaluate(()=>{
    const sample={};
    const time=(name,run)=>{const t=performance.now();run();sample[name]=Math.round((performance.now()-t)*10)/10};
    state=fresh();state.chapter=10;state.quality=false;state.sound=false;closePanel();
    if(renderer.shadowMap.enabled)throw Error('Unexpected active shadows in saver mode');
    time('royal',()=>worldAtlas('royal'));
    time('wild',()=>worldAtlas('wild'));
    time('lands',()=>worldAtlas('lands'));
    closePanel();
    const build=()=>{rebuild();drawWorld()};
    time('dungeon',()=>{if(!depart(state,0))throw Error('No dungeon');build()});
    state.journey=null;
    time('forest',()=>{if(!startWild(state,'wood'))throw Error('No forest');build()});
    state.journey=null;
    time('town',build);
    time('tile',()=>renderModelTile('keep',12,1,1,'',0));
    return {sample,gpu:{...renderer.info.memory,programs:renderer.info.programs.length,materials:palette.size,models:buildingCache.size}};
   });
   samples.push(row.gpu);
   if(i>0)for(const [k,v] of Object.entries(row.sample))(timings[k]??=[]).push(v);
   if(i===1||i===rounds-1||(i+1)%36===0){
    await cdp.send('HeapProfiler.collectGarbage');
    const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage');
    const {nodes,jsEventListeners}=await cdp.send('Memory.getDOMCounters');
    heap.push({round:i+1,usedSize,backingStorageSize,nodes,jsEventListeners});
   }
  }
  const medians=Object.fromEntries(Object.entries(timings).map(([k,v])=>[k,v.sort((a,b)=>a-b)[Math.floor(v.length/2)]]));
  const variants=[...new Set(samples.slice(1).map(s=>JSON.stringify(s)))].map(s=>JSON.parse(s));
  console.log(JSON.stringify({source,rounds,pressure,stale,medians,heap,first:samples[1],last:samples.at(-1),variants,errors}));
  assert.deepEqual(errors,[]);
  for(const counts of pressure.checks)assert.equal(new Set(counts).size,1);
  const faults=[];
  if(shadows.off!==0)faults.push('Saver mode retained a full shadow framebuffer');
  if(pressure.triples!==0)faults.push('Large temporary number arrays in map batching');
  if(stale!==0)faults.push('Captured map drag persisted after capture loss');
  if(samples.slice(2).some(s=>!require('node:util').isDeepStrictEqual(s,samples[1])))faults.push('Resource count changed in repeated scenes');
  assert.deepEqual(faults,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

