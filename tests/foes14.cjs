'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(7500);
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await p.evaluate('document.fonts.ready');
  const stats=await p.evaluate(()=>{
   const check=(condition,name)=>{if(!condition)throw Error(name)};
   const results={models:0,casts:0,openings:0,rays:0,restores:0,revisits:0};
   state=fresh();state.sound=false;startExpanse(state,0,1);
   const j=state.journey;
   j.fog.fill(1);j.grid.fill(1);j.found=3;j.hazards=[];
   const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));
   const shapes=new Set();
   for(let r=0;r<20;r++){
    const rigs=new Set();
    for(let v=0;v<50;v++){
     const foe=bestiaryFoe(r,v,1,0,0),model=bestiaryModel(foe);
     let h=0;
     model.traverse(o=>{
      if(!o.geometry)return;
      const coords=o.geometry.attributes.position.array;
      check(coords.every(Number.isFinite),'non-finite rig');
      for(let k=0;k<coords.length;k+=7)h=Math.imul(37,h)+(coords[k]*10000|0);
      o.geometry.dispose();
     });
     rigs.add(h);results.models++;
     if(v<5)continue;
     for(let t=1;t<=5;t++){
      const theta=(r+v+t)*.47;
      const n=bestiaryFoe(r,v,t,0,0);n.rest=0;
      Object.assign(j,{x:Math.sin(theta),z:Math.cos(theta),nodes:[n],hp:100,cool:0,roll:0,counter:0});
      bestiaryTick(state,n,.01,0,0);
      check(n.beast.swipe14&&n.wind>=1.06&&bestiaryThreat(j,n),'no locked warning '+[r,v,t]);
      if(r===0&&t===1){
       const rig=model.userData.rig;
       n.wind=n.windTotal*.24;
       bestiaryPose(model,n,1.2,ring);
       check(rig.torso.rotation.x||rig.torso.rotation.z,'no body anticipation '+v);
       state.motion6=true;bestiaryPose(model,n,1.2,ring);
       check(!rig.torso.rotation.x&&!rig.torso.rotation.z,'unstable reduced motion');
       state.motion6=false;
      }
      check(bestiaryValid(JSON.parse(JSON.stringify(n))),'invalid wind');
      if(r===0&&t===1){
       const invalid=structuredClone(n);
       invalid.beast.swipe14='yes';check(!bestiaryValid(invalid),'bad signature accepted');
       invalid.beast.swipe14=true;invalid.beast.aimZ=800;check(!bestiaryValid(invalid),'bad aim accepted');
      }
      results.casts++;
      if(t===1&&r<3){
       bestiaryWarning(n,ring);ring.updateMatrixWorld(true);
       shapes.add(ring.geometry);
       const {aimX,aimZ}=n.beast;
       for(let i=0;i<100;i++){
        j.x=aimX+.52*(i%10-4.67);j.z=aimZ+.52*(Math.floor(i/10)-4.12);
        const ray=new T.Raycaster(new T.Vector3(j.x,4,j.z),new T.Vector3(0,-1,0));
        check(!!ray.intersectObject(ring,false).length===bestiaryThreat(j,n),'mismatched footprint '+[r,v,i]);
        results.rays++;
       }
       j.x=aimX;j.z=aimZ;
      }
      if(t===1){
       const before=j.hp;
       bestiaryTick(state,n,n.wind,0,0);
       check(j.hp<before&&!n.beast.swipe14,'no impact '+[r,v]);
       n.rest=0;n.beast.lunge=0;j.x=n.x;j.z=n.z+1;
       bestiaryTick(state,n,.02,0,0);
       check(n.wind&&!n.beast.swipe14,'ordinary followup missing');
      }else{
       // Move off the locked footprint into a nearby gap before impact.
       for(let k=0;k<16&&bestiaryThreat(j,n);k++){
        j.x=n.beast.aimX+1.8*Math.sin(k*Math.PI/8);
        j.z=n.beast.aimZ+1.8*Math.cos(k*Math.PI/8);
       }
       check(!bestiaryThreat(j,n),'no step out');
       bestiaryTick(state,n,n.wind,0,0);
       check(n.open>0&&j.hp===100&&!n.beast.swipe14,'no opening '+[r,v,t]);results.openings++;
      }
     }
    }
    check(rigs.size===50,'reused geometry '+[r,rigs.size]);
   }
   check(shapes.size===45,'missing locked footprints');
   const natural=Math.random;
   try{
    Math.random=roll23(859);
    for(let i=0;i<20;i++){
     const pool=new Set();
     for(let run=1;run<=17;run++){
      state=fresh();state.sound=false;state.outlands=Array(20).fill(0);state.outlands[i]=run;
      startExpanse(state,i,1+(run-1)%5);
      results.revisits++;
      const pack=state.journey.nodes.filter(n=>n.beast?.boss===-1).map(n=>n.beast.variant);
      check(new Set(pack).size===pack.length,'repeated foe in patrol');
      check(pack.filter(v=>v%5===(i+season5(state))%5).length>=2,'lost migrants');
      pack.forEach(v=>pool.add(v));
     }
     check(pool.size===50,'missed long run patrols '+[i,pool.size]);
    }
   }finally{Math.random=natural}
   for(let i=0;i<20;i++){
    state=fresh();state.sound=false;startExpanse(state,i,1+i%5);
    const j=state.journey,n=j.nodes.find(n=>n.beast?.mutation);
    if(!n)continue;
    j.x=n.x;j.z=n.z;n.rest=0;
    bestiaryTick(state,n,.01,0,0);
    const save=unpackVale(JSON.stringify(state));
    check(n.beast.swipe14&&save?.journey.nodes[j.nodes.indexOf(n)].beast.swipe14,'save drop '+i);
    results.restores++;
   }
   return results;
  });
  console.log('Regional foes',stats);
  assert.equal(stats.casts,4500);
  assert.equal(stats.models,1000);
  assert(stats.restores>=18);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
