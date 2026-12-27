'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const app=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(app);
  const recovery=await page.evaluate(()=>{
   state.quality=true;detailScale=1;slowDevice=false;
   frameWindow=frameTotal=stableWindows=previousFrame=0;
   let clock=0;
   const frames=(n,hz)=>{for(let i=0;i<n;i++)adjustResolution(clock+=1/hz)};
   frames(16,14);
   const low=detailScale;
   frames(48,30);
   const brief=slowDevice;
   frames(48*32,30);
   const recovered=!slowDevice&&detailScale===1&&sun.shadow.mapSize.width===2048;
   state.quality=false;frames(16,14);frames(48*32,30);
   return {reduced:low<1,brief,recovered,saver:!renderer.shadowMap.enabled};
  });
  assert.deepEqual(recovery,{reduced:true,brief:true,recovered:true,saver:true},'Recover from the 30 FPS cap without promoting transient or saver frames');
  const result=await page.evaluate(benchmark=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;
   Math.random=roll23(72);startExpanse(state,1,1);
   const j=state.journey;
   recenter(j.x,j.z);refresh();
   const layers=new Set();
   root3.traverse(o=>{if(o.userData.batched)layers.add(o.geometry)});
   const edge=batchMesh([0,0,0,0,0,0,0,0,0,0,0,0,0,0,.125,0,1,.25],Array(18).fill(.5)).geometry;
   const empty=bake(new T.Group()).geometry;
   layers.add(edge);layers.add(empty);
   let vertices=0;
   for(const g of layers){
    const actual=g.attributes.normal.array;
    const reference=new T.BufferGeometry().setAttribute('position',g.attributes.position);
    reference.computeVertexNormals();
    const expect=reference.attributes.normal.array;
    if(actual.length!==expect.length||actual.some((x,i)=>x!==expect[i]))throw Error('Triangle normals changed');
    vertices+=actual.length/3;
    reference.dispose();
   }
   const samples=[];
   if(benchmark){
    for(let i=0;i<20;i++){
     const start=performance.now();
     for(const g of layers){
      const m=batchMesh(g.attributes.position.array,g.attributes.color.array);
      m.geometry.dispose();
     }
     if(i>=5)samples.push(performance.now()-start);
    }
   }
   edge.dispose();empty.dispose();
   const measure=()=>{
    const original=landRise42;
    let hidden=0,calls=0;
    landRise42=(trip,n)=>{
     if(actors.some(a=>a.n===n)){
      calls++;if(!actorVisible(trip,n))hidden++;
     }
     return original(trip,n);
    };
    try{animateWorld(1)}finally{landRise42=original}
    for(const a of actors){
     if(!!a.obj.visible!==!!actorVisible(j,a.n)||a.obj.visible!==a.shadow.visible)throw Error('Actor or shadow drift');
     if(!a.obj.visible&&(a.ring?.visible||a.burst?.visible||a.ring?.userData.aim41?.visible))throw Error('Hidden effects');
    }
    return {calls,hidden,actors:actors.length};
   };
   const entry=measure();
   const target=actors.find(a=>!a.obj.visible&&a.n.hp&&a.n.beast&&a.n.role!=='lord');
   if(!target)throw Error('Expected a hidden enemy');
   const {n,shadow,obj,ring}=target;
   j.x=n.x-1;j.z=n.z;recenter(j.x,j.z);updateCam();
   bestiaryWind(j,n,bestiaryPlan(n.beast).code);n.hit=.1;
   const nearby=measure();
   if(!obj.visible||!ring.visible||Math.abs(shadow.position.y-landRise42(j,n)-.064)>1e-7)throw Error('Revealed enemy misplaced');
   n.done=true;measure();
   if(obj.visible)throw Error('Defeated enemy still shown');
   samples.sort((a,b)=>a-b);
   return {vertices,layers:layers.size,entry,nearby,medianMs:samples[7]};
  },process.argv.includes('--benchmark'));
  console.log(JSON.stringify(result));
  assert(result.vertices>10000&&result.entry.calls>0);
  assert.equal(result.entry.hidden,0,'Hidden actors must skip terrain elevation');
  assert.equal(result.nearby.hidden,0);
  const host=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
  try{
   await require('node:events').once(host,'listening');
   await page.goto('http://127.0.0.1:'+host.address().port+'/');
   await page.locator('[data-do=settings]').tap();
   const gains=await page.evaluate(async()=>{
    await soundtrack.status.loading;
    const ramp=AudioParam.prototype.linearRampToValueAtTime,levels=[];
    AudioParam.prototype.linearRampToValueAtTime=function(value,time){
     if(value>0)levels.push(+value.toFixed(4));
     return ramp.call(this,value,time);
    };
    try{
     const elite={t:'boss',x:0,z:0,hp:5,wind:1,elite:true};
     const foe={...elite,elite:false,t:'wolf'};
     const j=state.journey={x:0,z:0,nodes:[elite,foe]};
     // Collection and a dodge on the same frame must not consume the attack alarms.
     soundtrack.play('gear');soundtrack.play('roll');
     soundtrack.foley(j,1);soundtrack.foley(j,2);
     return levels;
    }finally{AudioParam.prototype.linearRampToValueAtTime=ramp;state.journey=null}
   });
   console.log('Pickup, dodge, elite and common warning gains',gains);
   assert.deepEqual(gains,[.19,6.9,.3648,3.312],'Independent warnings, normal pickup ducking and one alarm per windup');
  }finally{host.close()}
  assert.deepEqual(errors,[]);
  console.log('PASS baked geometry parity and hidden, revealed, defeated actor transitions');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
