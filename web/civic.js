'use strict';

// Transient building effects stay outside saved town data and placement meshes.
let construction = null;
function clearConstruction(){
 if(!construction)return;
 const {target,effect}=construction;
 target.scale.setScalar(1);
 effect.removeFromParent();
 effect.traverse(part=>{
  if(part.isMesh){
   if(part.isInstancedMesh)part.dispose();
   part.geometry.dispose();
   part.material.dispose();
  }
 });
 renderer.shadowMap.needsUpdate=true;
 construction=null;
}

function startConstruction(index,upgrade=false){
 clearConstruction();
 const target=root3.children.find(o=>o.userData.build===index);
 if(!target||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const effect=new THREE.Group();
 effect.position.copy(target.position);
 const ring=new THREE.Mesh(
  new THREE.RingGeometry(.952,1,48),
  new THREE.MeshBasicMaterial({color:upgrade?0xffdf6d:0xc1ffff,transparent:true,depthWrite:false})
 );
 ring.rotation.x=-Math.PI/2;
 ring.position.y=.112;
 effect.add(ring);
 const radius=state.town[index].t==='keep'?2.878:1.622;
 const glints=new THREE.InstancedMesh(
  new THREE.OctahedronGeometry(),
  new THREE.MeshBasicMaterial({color:upgrade?0xffd743:0xffefab,transparent:true,depthWrite:false}),
  24
 );
 glints.frustumCulled=false;
 effect.add(glints);
 const dust=new THREE.InstancedMesh(
  new THREE.IcosahedronGeometry(),
  new THREE.MeshBasicMaterial({color:upgrade?0xffeac3:0xf7d393,transparent:true,depthWrite:false}),
  16
 );
 dust.frustumCulled=false;
 effect.add(dust);
 root3.add(effect);
 construction={target,effect,ring,glints,dust,radius,upgrade,start:null,pose:new THREE.Object3D()};
}

function animateConstruction(t){
 if(!construction)return;
 const {target,ring,glints,dust,radius,upgrade,pose}=construction;
 if(construction.start===null||t<construction.start)construction.start=t;
 const u=(t-construction.start)/1.147;
 if(u>=1){clearConstruction();return}
 const rise=Math.min(u*1.91,1),pulse=Math.sin(Math.PI*rise);
 target.scale.y=upgrade?1+.116*pulse:1-.802*(1-rise)**3+.079*Math.sin(2*Math.PI*rise)*pulse;
 target.scale.x=target.scale.z=1-.051*pulse;
 if(!construction.raised&&rise>.45){
  renderer.shadowMap.needsUpdate=true;
  construction.raised=true;
 }
 ring.scale.setScalar(radius*(.893+.684*(1-(1-u)**3)));
 ring.material.opacity=(1-u)**2;
 for(let i=0;i<glints.count;i++){
  const a=i*2.39996,k=1+i%5*.216;
  const age=Math.max(0,Math.min(1,(u-.023*(i%6))*1.19));
  const r=radius*(.81+.343*age);
  pose.position.set(Math.cos(a)*r,.173+(1-(1-age)**2)*k*radius*1.52,Math.sin(a)*r);
  pose.rotation.set(.221,age*5,a*.043);
  pose.scale.set(.078,.187,.078).multiplyScalar(Math.sin(Math.PI*age)*k);
  pose.updateMatrix();glints.setMatrixAt(i,pose.matrix);
 }
 glints.instanceMatrix.needsUpdate=true;
 glints.material.opacity=Math.min(1,(1-u)*2);
 const lift=Math.min(1,u*1.71);
 dust.visible=lift<1;
 if(dust.visible){
  for(let i=0;i<dust.count;i++){
   const a=i*Math.PI/8,r=radius*(.781+.55*lift);
   pose.position.set(Math.cos(a)*r,.076+lift*(.23+i%4*.131),Math.sin(a)*r);
   pose.rotation.set(i+lift*2.5,a,lift);
   pose.scale.setScalar((.217+i%3*.09)*Math.sin(Math.PI*lift));
   pose.updateMatrix();dust.setMatrixAt(i,pose.matrix);
  }
  dust.instanceMatrix.needsUpdate=true;dust.material.opacity=.69*(1-lift);
 }
}

// Routes are rebuilt only when construction changes the map. The same grid is
// used by pedestrians and wagons, so a new wall immediately cuts the trip.
function roadLinked(p,q){
 if(!q)return false;
 for(const n of [p,q])if(n.t==='gate'&&(n.vertical?p.z!==q.z:p.x!==q.x))return false;
 if(p.t==='bridge'||q.t==='bridge')return p.z===q.z;
 return true;
}
function townRoutes(){
 const key=(x,z)=>x+128*z;
 const roads=new Map(),blocked=new Set(),marks=state.trim||[];
 const barriers=new Map(marks.map(p=>[p.x*100+p.z,p.t]));
 for(const {t,x,z} of marks){
  if(t==='road'||t==='bridge'||t==='gate')roads.set(key(x,z),{x,z,y:t==='bridge'?.31:.115,t,vertical:t==='gate'&&verticalGate(x,z,barriers)});
  else blocked.add(key(x,z));
 }
 // A double sweep follows curves through each connected road network.
 function sweep(start,seen){
  const q=[start],from=new Map([[start,null]]);
  for(let i=0;i<q.length;i++){
   const p=q[i],id=key(p.x,p.z);
   if(seen)seen.add(p);
   for(const step of [1,-1,128,-128]){
    const n=roads.get(id+step);
    if(!from.has(n)&&roadLinked(p,n)){q.push(n);from.set(n,p)}
   }
  }
  const route=[];
  for(let p=q.at(-1);p;p=from.get(p))route.push(p);
  return route;
 }
 const paths=[],seen=new Set();
 for(const p of roads.values()){
  if(seen.has(p))continue;
  const edge=sweep(p,seen);
  if(edge.length>=3)paths.push(sweep(edge[0]));
 }
 paths.sort((a,b)=>b.length-a.length);

 // Before a road exists, walk between accessible doorsteps instead of cutting
 // through buildings. Only player-built bridges may connect the riverbanks.
 const land=new Map(),doorsteps=[];
 for(const b of state.town){
  const radius=b.t==='keep'?2.52:1.61;
  for(let x=Math.ceil(b.x-radius);x<=b.x+radius;x++){
   for(let z=Math.ceil(b.z-radius);z<=b.z+radius;z++)blocked.add(key(x,z));
  }
 }
 function tile(x,z){
  const id=key(x,z);
  if(roads.has(id))return roads.get(id);
  if(blocked.has(id)||cityTrees.has(id))return;
  if(land.has(id))return land.get(id);
  const district=districtAt(x,z);
  if(district&&!state.districts?.includes(district))return;
  if(Math.abs(x-river(z))<1.86)return;
  const p={x,z,y:.01,t:'land'};
  land.set(id,p);return p;
 }
 for(const b of state.town){
  const count=b.t==='house'||b.t==='keep'||b.t==='market'?2:1;
  for(let k=0;k<count;k++){
   for(let trial=0;trial<4;trial++){
    const a=((b.turn||0)+trial+k*2)*PI/2,r=b.t==='keep'?3:2;
    const p=tile(Math.round(b.x+r*Math.sin(a)),Math.round(b.z+r*Math.cos(a)));
    if(p&&!doorsteps.includes(p)){doorsteps.push(p);break}
   }
  }
 }
 const alleys=[],total=Math.min(32,doorsteps.length);
 for(let i=0;i<total;i++){
  const start=doorsteps[Math.floor(i*doorsteps.length/total)],from=new Map([[start,null]]);
  const q=[start],range=[0],steps=i%2?[[1,0],[0,1],[-1,0],[0,-1]]:[[0,1],[-1,0],[0,-1],[1,0]];
  let stop;
  for(let k=0;k<q.length&&k<240;k++){
   const p=q[k];
   if(range[k]>=4&&(p.t==='road'||doorsteps.includes(p))){stop=p;break}
   if(range[k]>=13)break;
   for(const [dx,dz] of steps){
    const n=tile(p.x+dx,p.z+dz);
    if(roadLinked(p,n)&&!from.has(n)){q.push(n);range.push(range[k]+1);from.set(n,p)}
   }
  }
  stop=stop||q.at(-1);
  const line=[];
  for(let p=stop;p;p=from.get(p))line.push(p);
  if(line.length>=3)alleys.push(line);
 }
 return {paths,alleys,tile};
}

function freightCart(){
 const g=new T.Group();
 box3(g,0x764021,0,.31,0,.527,.248,.76);
 for(const d of [-1,1]){
  box3(g,0xc0803b,d*.227,.467,0,.072,.15,.759);
  for(const off of [-.22,.22])post(g,0x583622,d*.277,.189,off,.161,.093).rotation.z=PI/2;
 }
 for(let k=0;k<3;k++)blob(g,[0xeab136,0xbc5539,0x9bbe48][k],0,.512,k*.208-.209,.167,.122,.181);
 return bake(g,false);
}

// Four trades share articulated boots and sleeves. Each outfit is instanced once
// for the whole city, keeping the number of draw calls independent of population.
function townsfolkModel(job){
 const g=new T.Group(),cloth=[0x167c88,0xb82c40,0x5061aa,0x338056][job];
 const skin=[0xffcb8c,0xb77958,0xe7a170,0x8e573e][job];
 piece3(g,trunkGeo,cloth,0,.48,0,.236,.436,.218);
 box3(g,0x593522,0,.391,0,.44,.068,.406);
 box3(g,0xfada79,0,.391,.21,.083,.079,.048);
 boulder(g,skin,0,.86,.021,.222,.244,.222);
 boulder(g,0x462927,0,.93,-.052,.248,.197,.217);
 if(job===0){
  post(g,0xce862a,0,1,0,.328,.062);cone(g,0xf1bc49,0,1.119,0,.228,.238);
  box3(g,0x985632,0,.51,-.265,.358,.375,.226);
  for(let k=-1;k<=1;k++)bud(g,0xffcf56,k*.09,.74,-.267,.089,.199,.089);
 }else if(job===1){
  box3(g,0x6e3722,0,.472,.211,.332,.378,.049);
  boulder(g,cloth,0,1.027,0,.256,.171,.248);
  box3(g,0xffd279,0,.962,.137,.414,.059,.122);
 }else if(job===2){
  post(g,0x8ba7b5,0,1,0,.241,.238);
  post(g,0x334369,0,.975,0,.266,.066);
  box3(g,0xffb44d,0,1.175,0,.071,.166,.211);
  box3(g,cloth,0,.447,-.218,.466,.532,.092).rotation.x=.184;
 }else{
  cone(g,cloth,0,1.1,0,.291,.427);
  box3(g,0x713920,0,.52,-.264,.416,.463,.203);
  post(g,0xffebc1,0,.703,-.289,.079,.511).rotation.z=PI/2;
 }
 return g;
}

function cityWorkers(){
 const {paths,alleys,tile}=townRoutes();
 const register=o=>{root3.add(o);cityScenery.push(o);return o};
 if(typeof townWatch240==='function')townWatch240(register);
 if(!paths.length&&!alleys.length)return null;
 const yards=typeof yardScenes179==="function"?yardScenes179(tile,alleys):null;
 const growth=state.town.reduce((sum,b)=>sum+1+(b.l-1)*.46,0);
 const settlers=state.realms5?borough5(state,state.realms5).households:0;
 const count=Math.min(state.quality?36:14,3+Math.floor(growth*.55)+settlers);
 const crews=Math.min(8,count),citizens=[],wagons=[];
 const stalls=typeof wardMarket7==='function'&&wardMarket7(state,register);
 const courtFlags=typeof realmCourtFlags5==='function'?realmCourtFlags5(state,register):null;
 const riverTraffic=typeof ferryTraffic42==='function'&&ferryTraffic42(state,register);
 const patrol=typeof patrolGuard239==='function'?patrolGuard239(tile,register):null;
 const pair=typeof neighborWalk43==='function'&&neighborWalk43(state,[...alleys,...paths],register);
 const deliveries=paths.slice(0,state.quality?5:2);
 for(const route of deliveries){
  const cart=register(freightCart());cart.userData.route=route;folk.push(cart);wagons.push(cart);
 }
 const gateTraffic=patrol?wagons.concat(patrol.units):wagons;
 const jobs=[0,0,0,0];
 const steps=paths.reduce((sum,p)=>sum+p.length,0);
 const merchants=alleys.length?Math.min(Math.ceil(count*.58),Math.ceil(steps/4)):count;
 for(let i=0;i<count;i++){
  const neighbor=pair&&i<2;
  const route=neighbor?pair.route:i<merchants?paths[i%paths.length]:alleys[(i-merchants)%alleys.length];
  const job=neighbor?pair.team[i]:(state.wards7?.lots[i]?.job??i)%4,body=new T.Object3D();
  if(neighbor)body.userData.resident43=residents43[job][0];
  body.userData.route=route;body.userData.job=job;body.userData.slot=jobs[job]++;
  if(i<crews){register(body);folk.push(body)}
  citizens.push(body);
 }
 const batch=(g,n,name)=>{
  const mesh=register(new T.InstancedMesh(bake(g,false).geometry,vertexMat,n));
  mesh.name=name;mesh.userData.batched=true;mesh.frustumCulled=false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);return mesh;
 };
 const bodies=jobs.map((n,i)=>n?batch(townsfolkModel(i),n,'trade'+i):null);
 const leg=new T.Group(),arm=new T.Group();
 box3(leg,0x593829,0,-.146,0,.135,.292,.143);
 box3(leg,0x37242a,0,-.284,.036,.169,.151,.235);
 box3(arm,0xeee1b6,0,-.117,0,.153,.256,.155);
 box3(arm,0xe89c6c,0,-.257,.021,.132,.137,.139);
 const legs=batch(leg,count*2,'walkingBoots'),arms=batch(arm,count*2,'walkingSleeves');
 const pose=new T.Object3D(),limb=new T.Matrix4();
 function travel(o,phase){
  const route=o.userData.route,len=route.length-1,u=phase%(len*2),forward=u<len;
  const at=forward?u:2*len-u,k=Math.min(len-1,Math.floor(at)),a=route[k],b=route[k+1];
  const dx=b.x-a.x,dz=b.z-a.z,f=at-k;
  o.position.set(a.x+dx*f,a.y+(b.y-a.y)*f,a.z+dz*f);
  o.rotation.y=Math.atan2(dx,dz)+(forward?0:PI);
 }
 const tick=t=>{
  yards?.(t);
  if(stalls&&!state.motion6)stalls.position.y=.064*Math.sin(t*3.1);
  if(courtFlags)courtFlags.rotation.x=.11*Math.sin(t*2.4);
  if(riverTraffic)riverTraffic(t);
  if(pair?.mark)pair.mark.rotation.z=.122*Math.sin(t*2.21);
  for(let i=0;i<wagons.length;i++)travel(wagons[i],t*.81+i*.729);
  for(let i=0;i<citizens.length;i++){
   const person=citizens[i],{job,slot,route}=person.userData;
   const neighbor=person.userData.resident43;
   const phase=neighbor?t*.94: t*(.847+job*.081)+((i*.618+.367)%1)*2*(route.length-1);
   travel(person,phase);
   const pace=phase*9.84,stride=Math.sin(pace),bob=Math.abs(Math.cos(pace))*.028;
   person.translateX(neighbor?(i?-.247:.247):.078);person.position.y+=bob;
   person.scale.setScalar(neighbor?.93:.716+.026*job);
   const greeting=neighbor&&pair.level>=4&&phase%(route.length-1)<.76;
   person.updateMatrix();bodies[job].setMatrixAt(slot,person.matrix);
   for(let d=0;d<2;d++){
    const side=d*2-1;
    pose.position.set(side*.114,.349,0);pose.rotation.x=side*stride*.654;
    pose.updateMatrix();legs.setMatrixAt(i*2+d,limb.multiplyMatrices(person.matrix,pose.matrix));
    pose.position.set(side*.233,.663,0);pose.rotation.x=greeting&&d===i?-2.1+Math.sin(t*12)*.48:-side*stride*.551-.197;
    pose.updateMatrix();arms.setMatrixAt(i*2+d,limb.multiplyMatrices(person.matrix,pose.matrix));
   }
  }
  if(patrol)patrol.tick(t);
  if(cityGates.length)animateGates(citizens,gateTraffic);
  for(const mesh of bodies)if(mesh)mesh.instanceMatrix.needsUpdate=true;
  legs.instanceMatrix.needsUpdate=arms.instanceMatrix.needsUpdate=true;
 };
 return tick;
}
