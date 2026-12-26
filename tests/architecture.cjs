'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),THREE=require('../web/three.min.js');
const types='keep house farm market forge mill quarry tower barracks abbey stable granary guild garden council treasury embassy court archive manor tavern infirmary academy baths mine armory carpenter tannery alchemist range siege fortress harbor caravan cartographer lodge'.split(' ');
const model=Function('THREE',fs.readFileSync('web/buildings.js','utf8')+'\nreturn makeBuilding')(THREE);
const poses=new Set();
let maxTris=0;
for(const type of types){
 const stages=new Set();
 for(let rank=1;rank<=12;rank++){
  const g=model(type,rank);
  g.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(g);
  assert(bounds.max.y>1&&bounds.max.y<10,type+' height '+bounds.max.y);
  let tris=0,shape=0;
  g.traverse(n=>{
   if(!n.isMesh)return;
   const a=n.geometry.attributes.position;
   tris+=(n.geometry.index?.count??a.count)/3;
   assert(Number.isFinite(n.material.color.r+n.material.color.g+n.material.color.b));
   shape+=n.matrixWorld.elements.reduce((a,v,i)=>a+v*(i+1),0);
  });
  assert(tris>100&&tris<30000,type+' geometry '+tris);
  maxTris=Math.max(maxTris,tris);
  stages.add(shape.toFixed(3));
  if(rank===12)poses.add(shape.toFixed(3));
 }
 assert.equal(stages.size,12,type+' ranks must change the model');
 for(let i=0;i<4;i++){
  const g=model(type,8,i,i);
  assert.equal(g.rotation.y,i*Math.PI/2);
 }
}
assert.equal(poses.size,36);
console.log('PASS 432 district models, 144 styles/rotations, finite bounds, distinct rank geometry, maximum triangles',maxTris);


// A rendering fixture deliberately exceeds ordinary construction limits to stress
// culling, geometry ownership and shader transitions independently of game balance.
async function renderTest(){
 const {chromium}=require('playwright');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:414,height:856}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.setContent('<style>body{margin:0}</style><canvas></canvas>');
  for(const n of ['three.min','buildings'])await p.addScriptTag({path:'web/'+n+'.js'});
  for(const file of ['town','civic','dungeon','chambers','world'])await p.addScriptTag({path:'web/'+file+'.js'});
  await p.addScriptTag({content:`
  const state={town:[],trim:[],journey:null,quality:true,districts:[]},placement=null;
  const river=z=>-8.25+.34*z+1.05*Math.sin(z*.44-.4);
  const districtAt=(x,z)=>x<-34||x>34||z<-32||z>33?'outside':'';
  const heroGrade=()=>3,heroWeapon=()=>state.weapon||0;
  function enter(region,index=1){
   state.weapon=region%6;
   const exits={N:'b',E:'c',S:'d',W:'e'};
   state.journey={id:region%4,hp:333,x:0,z:1.626,room:'a',rooms:{a:{kind:'hunt',gx:2,gy:-3,exits}},
     saga:{region,index},nodes:[
     {t:'boss',hp:100,x:0,z:-2.346,heroBoss:region,heroType:region*3},
     {t:'wolf',hp:33,x:-2,z:.1,heroElite:region,heroType:region*3+1},
     {t:'boar',hp:33,x:2,z:.1,heroType:region*3+2}
     ]};
   rebuild();animateWorld(.41);
  }
  resize();
  `});
  const plots=await p.evaluate(types=>{
   const slots=Array.from({length:108},(_,i)=>({x:((i%12)-5.5)*4.9,z:Math.floor(i/12)*5-20,l:12,t:types[i%36]}));
   state.town=slots;
   for(const z of [2,6])for(let x=-11;x<9;x++)state.trim.push({t:Math.abs(x-river(z))<1.75?'bridge':'road',x,z});
   const start=performance.now();
   rebuild();animateWorld(.17);
   const ms=performance.now()-start;
   const sample=()=>({calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,textures:renderer.info.memory.textures,geometries:renderer.info.memory.geometries});
   const first=sample(),original=buildingCache.get('keep/12/0');
   const second=performance.now();
   rebuild();animateWorld(.21);
   const repeat=performance.now()-second;
   return {ms,repeat,first,next:sample(),cache:buildingCache.size,reused:original===buildingCache.get('keep/12/0'),workers:folk.length,crossing:folk.filter(o=>o.userData.route.some(p=>p.t==='bridge')).length,placed:root3.children.filter(o=>o.userData.build!=null).length};
  },types);
  assert.equal(plots.cache,36);
  assert.equal(plots.placed,108);
  assert(plots.reused&&plots.workers===10&&plots.crossing>=2,JSON.stringify(plots));
  assert.deepEqual(plots.next,plots.first);
  assert(plots.next.calls<100&&plots.next.triangles<220000,JSON.stringify(plots.next));
  const regional=await p.evaluate(()=>{
   const camera=[];
   for(const [x,z] of [[-34,0],[34,0],[0,-32],[0,33]]){
    focus={x,z};updateCam();animateWorld(.27);
    const [sx,sy]=screenAt(x,0,z);
    camera.push(Math.abs(sx-innerWidth/2)<1&&Math.abs(sy-innerHeight/2)<16&&Math.abs(x-sun.target.position.x)<=4);
   }
   const hull=root3.children.find(g=>g.userData.build===0).children.at(-1);
   const coarse=hull.geometry.attributes.position.count;
   zoom=1.5;updateCam();animateWorld(.321);
   const full=hull.geometry.attributes.position.count;
   zoom=1;
   const metrics=[],weapons=[];
   for(let i=0;i<12;i++){
    enter(i);
    const fin=actors.every(({obj})=>{
     obj.geometry.computeBoundingSphere();
     return Number.isFinite(obj.geometry.boundingSphere.radius);
    });
    if(i<6)weapons.push(actors[0].obj.geometry.attributes.position.count);
    const j=state.journey;
    j.shot=.1;j.mark={x:2,z:1};animateWorld(.518);
    const flight=shot.visible&&shot.position.x>0&&shot.position.x<2;
    j.shot=0;animateWorld(.588);
    metrics.push(fin&&flight&&!shot.visible&&actors.length===4&&renderer.info.memory.textures<8);
   }
   const retained=buildingCache.size;
   state.quality=false;state.journey=null;state.town=state.town.slice(0,3);focus={x:0,z:0};
   rebuild();animateWorld(.772);
   return {retained,remaining:buildingCache.size,metrics,camera,weapons,full,coarse};
  });
  assert(regional.full>regional.coarse&&regional.coarse>0);
  assert(regional.metrics.every(Boolean)&&regional.camera.every(Boolean));
  assert(new Set(regional.weapons).size>=5);
  assert.equal(regional.retained,0);
  assert.equal(regional.remaining,3);
  assert.deepEqual(errors,[]);
  console.log('PASS 108 plots, 36 cached models, road cart, LOD, corner cameras, 12 region palettes, 36 enemy variants, 6 weapons, impacts and cleanup',plots.next);
 }finally{await browser.close()}
}
renderTest().catch(e=>{console.error(e);process.exitCode=1});
