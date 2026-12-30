'use strict';
const T=THREE, V=T.Vector3, PI=Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,alpha:false,powerPreference:'high-performance'});
const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,170);
scene.background=new T.Color(0xafdad5);scene.fog=new T.Fog(0x9ecbc9,54,84);
const sun=new T.DirectionalLight(0xffefcc,2.28);
sun.position.set(-13,23,9);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.5,far:62});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.028;sun.shadow.bias=-.00016;
renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const sky=new T.HemisphereLight(0xfff6ed,0xb1adcf,1.74);
scene.add(sun,sun.target,sky);
let focus={x:0,z:0},zoom=1,cityYaw=0,viewW,viewH,zone=-1,actors=[],spinners=[],folk=[],waves,roomTick,preview;
const root3=new T.Group(),cube=new T.BoxGeometry(),stoneGeo=new T.DodecahedronGeometry(),pineGeo=new T.ConeGeometry(1,1,7),postGeo=new T.CylinderGeometry(1,1,1,8),roundGeo=new T.IcosahedronGeometry();
scene.add(root3);
const palette=new Map(),vertexMat=new T.MeshLambertMaterial({flatShading:true,vertexColors:true});
function piece3(p,geo,c,x,y,z,w,h,d){
 if(!palette.has(c))palette.set(c,new T.MeshLambertMaterial({color:c,flatShading:true}));
 const o=new T.Mesh(geo,palette.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o;
}
function box3(p,c,x,y,z,w,h,d){return piece3(p,cube,c,x,y,z,w,h,d)}
function blob(p,c,x,y,z,w,h=w,d=w){return piece3(p,stoneGeo,c,x,y,z,w,h,d)}
function cone(p,c,x,y,z,r,h){return piece3(p,pineGeo,c,x,y,z,r,h,r)}
function post(p,c,x,y,z,r,h){return piece3(p,postGeo,c,x,y,z,r,h,r)}
function batchMesh(pos,col,cast=true){
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(pos instanceof Float32Array?pos:new Float32Array(pos),3));
 geo.setAttribute('color',new T.BufferAttribute(col instanceof Float32Array?col:new Float32Array(col),3));
 // Every baked triangle owns its corners. Normalize once per face, retaining
 // the float32 cross product and zero-area handling used by Three.js.
 const p=geo.attributes.position.array,normals=new Float32Array(p.length);
 for(let i=0;i<p.length;i+=9){
  const ax=p[i+6]-p[i+3],ay=p[i+7]-p[i+4],az=p[i+8]-p[i+5];
  const bx=p[i]-p[i+3],by=p[i+1]-p[i+4],bz=p[i+2]-p[i+5];
  const x=Math.fround(ay*bz-az*by),y=Math.fround(az*bx-ax*bz),z=Math.fround(ax*by-ay*bx);
  const inv=1/(Math.sqrt(x*x+y*y+z*z)||1);
  normals[i]=normals[i+3]=normals[i+6]=x*inv;
  normals[i+1]=normals[i+4]=normals[i+7]=y*inv;
  normals[i+2]=normals[i+5]=normals[i+8]=z*inv;
 }
 geo.setAttribute('normal',new T.BufferAttribute(normals,3));
 const mesh=new T.Mesh(geo,vertexMat);mesh.castShadow=cast;mesh.receiveShadow=true;
 mesh.userData.batched=true;return mesh;
}
function matColumn(matrix,i){
 const a=matrix.elements;
 return Math.hypot(a[i],a[i+1],a[i+2]);
}
// Collapse opaque primitives into one vertex-colored draw per moving part.
function bake(group,cast=true,coarse=false){
 const parts=[],v=new V();
 let size=0;
 group.updateWorldMatrix(true,true);
 const inv=group.matrixWorld.clone().invert();
 group.traverse(m=>{
  if(!m.isMesh)return;
  const {index,attributes:{position:a}}=m.geometry,c=m.material.color,mat=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);
  if(coarse){
   if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
   m.geometry.boundingBox.getSize(v);
   const x=v.x*matColumn(mat,0),y=v.y*matColumn(mat,4),z=v.z*matColumn(mat,8);
   if(Math.max(x,y,z)<.42&&x*y+z*(x+y)<.123)return;
  }
  const count=index?index.count:a.count;
  parts.push({index,a,c,mat,count});size+=count*3;
 });
 // Allocate the final GPU attributes once, even on the largest frontier map.
 const pos=new Float32Array(size),colors=new Float32Array(size);
 let offset=0;
 for(const {index,a,c,mat,count} of parts){
  for(let i=0;i<count;i++){
   v.fromBufferAttribute(a,index?index.getX(i):i).applyMatrix4(mat);
   v.toArray(pos,offset);c.toArray(colors,offset);offset+=3;
  }
 }
 return batchMesh(pos,colors,cast);
}
// Baked geometry belongs to a single model, even when several city plots reuse it.
const buildingCache=new Map();
function buildingVariant(b,i){
 if(b.t!=='house')return 0;
 return Number.isInteger(b.facade)&&b.facade>=0&&b.facade<4?b.facade:(i+2)%4;
}
function plannedModel(type,b,index){
 const i=index<0?state.town.length:index;
 return makeBuilding(type,b.l||1,b.paint,0,buildingVariant(b.t===type?b:{t:type},i),b.school,type==='keep'?state.bells:0);
}
function shapeKey(b,i){
 const facet=buildingVariant(b,i),base=[b.t,b.l,b.paint||0].join('/');
 if(b.t==='keep'&&state.bells)return base+'/bells/'+state.bells+'/'+(b.school||'');
 return facet||b.school?base+'/'+facet+'/'+(b.school||''):base;
}

let modelDetail='';
function discardVacantModels(){
 const active=new Set(state.journey?[]:state.town.map(shapeKey));
 for(const [key,template] of buildingCache){
  if(active.has(key)&&template.flexibleFlags===(state.town.length<=36))continue;
  for(const mesh of template.children)mesh.geometry.dispose();
  template.coarse.geometry.dispose();
  buildingCache.delete(key);
 }
}
function addBuilding(b,i){
 // Preserve each cottage's original style when demolition changes plot indices.
 if(b.t==='house')b.facade=buildingVariant(b,i);
 const key=shapeKey(b,i);
 if(!buildingCache.has(key)){
  const model=plannedModel(b.t,b,i),template=new T.Group(),moving=[];
  template.vents=[];
  model.updateMatrixWorld(true);
  model.traverse(o=>{
   if(o.userData.vent)template.vents.push(new V().setFromMatrixPosition(o.matrixWorld));
   if(o.userData.motion&&(o.userData.motion!=='flag'||state.town.length<=36))moving.push(o);
  });
  for(const o of moving){
   model.attach(o);
   const part=bake(o,false);
   part.position.copy(o.position);part.rotation.copy(o.rotation);part.scale.copy(o.scale);
   part.userData.motion=o.userData.motion;template.add(part);o.removeFromParent();
  }
  template.flexibleFlags=state.town.length<=36;
  template.add(bake(model));
  template.coarse=bake(model,true,true);
  template.coarse.userData.batched=false;
  for(const part of template.children){
   part.userData.batched=false;
   part.geometry.computeBoundingSphere();
  }
  buildingCache.set(key,template);
 }
 const template=buildingCache.get(key),g=template.clone();
 const hull=g.children.at(-1);
 // A plot can still rise during construction or take damage. Its baked hull never moves locally.
 hull.updateMatrix();hull.matrixAutoUpdate=false;
 hull.full=hull.geometry;
 hull.coarse=template.coarse.geometry;
 modelDetail='';
 for(const part of g.children){
  if(part.userData.motion)spinners.push({part,motion:part.userData.motion,start:part.rotation.y,y:part.position.y,offset:i*1.923,rank:b.l});
 }
 g.userData.vents=template.vents;
 g.position.set(b.x,0,b.z);g.rotation.y=(b.turn||0)*PI/2;g.userData.build=i;root3.add(g);
 // A pointer can arrive before the first render after an edit.
 g.updateMatrixWorld(true);
}

// Culling whole chunks avoids sending all the valley's foliage to the GPU.
// Foliage vertices already use world coordinates. The meshes never move.
const valleyCells=[],viewFrustum=new T.Frustum(),clipMatrix=new T.Matrix4();
function groveChunks(canopy,name='townTrees',stride=12,cast=false){
 const cells=new Map(),forest=new T.Group();
 forest.name=name;
 for(const obj of canopy.children){
  const id=Math.floor(obj.position.x/stride)+64*Math.floor(obj.position.z/stride);
  if(!cells.has(id))cells.set(id,new T.Group());
  cells.get(id).children.push(obj);
 }
 for(const cell of cells.values()){
  const part=bake(cell,cast);
  part.geometry.computeBoundingBox();
  forest.add(part);
  // Shadow casters outside the main camera can still cast into view.
  if(!cast)valleyCells.push(part);
 }
 return forest;
}
// Keep each pair of floor triangles intact. Group them by location so a
// strip wrapping between rows cannot make distant ground visible.
let floorTiles174=null;
function indexFloor174(geo){
 const p=geo.attributes.position,cells=new Map(),a=new V();
 const indices=p.count<=65535?new Uint16Array(p.count):new Uint32Array(p.count);
 for(let start=0;start<p.count;start+=6){
  const outer=Math.abs(p.getZ(start+1)-p.getZ(start))>2;
  const stride=outer?24:8;
  const key=(outer?2048:0)+Math.floor(p.getX(start)/stride)+64*Math.floor(p.getZ(start)/stride);
  if(!cells.has(key))cells.set(key,{bounds:new T.Box3(),vertices:[],active:true});
  const block=cells.get(key);
  for(let i=start;i<start+6;i++){
   block.bounds.expandByPoint(a.fromBufferAttribute(p,i));
   block.vertices.push(i);indices[i]=i;
  }
 }
 const blocks=Array.from(cells.values());
 for(const b of blocks)b.vertices=new indices.constructor(b.vertices);
 geo.setDrawRange(0,p.count);
 geo.setIndex(new T.BufferAttribute(indices,1).setUsage(T.DynamicDrawUsage));
 floorTiles174={geo,blocks,indices,view:new T.Matrix4()};
}
function cullValley(){
 if(!valleyCells.length)return;
 clipMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 // The floor and vegetation bounds stay fixed until terrain is rebuilt.
 if(floorTiles174){
  if(floorTiles174.view.equals(clipMatrix))return;
  floorTiles174.view.copy(clipMatrix);
 }
 viewFrustum.setFromProjectionMatrix(clipMatrix);
 for(const part of valleyCells)part.visible=viewFrustum.intersectsBox(part.geometry.boundingBox);
 if(floorTiles174){
  const {geo,blocks,indices}=floorTiles174;
  let changed=false;
  for(const b of blocks){
   const visible=viewFrustum.intersectsBox(b.bounds);
   if(b.active!==visible){b.active=visible;changed=true}
  }
  if(changed){
   let n=0;
   for(const b of blocks)if(b.active){indices.set(b.vertices,n);n+=b.vertices.length}
   geo.setDrawRange(0,n);
   // A second input event before drawing supersedes any earlier upload.
   geo.index.clearUpdateRanges();
   if(n){geo.index.addUpdateRange(0,n);geo.index.needsUpdate=true}
  }
 }
}

// The editor shows land, water, the reserved crossing and the player's own work.
let cityEditing=null,walkCity=null;
const cityScenery=[],cityTrees=new Set();
function syncCityEditor(){
 if(zone>=0)return false;
 const mode=placement?1:brush?2:styling>=0||townEditor?3:0,editing=mode!==0;
 if(cityEditing!==mode){
  cityEditing=mode;
  for(const o of cityScenery)o.visible=!editing;
  renderer.shadowMap.needsUpdate=true;
  surfaceCache.ready=false;surfaceCache.stable=0;
 }
 return editing;
}

function chimneySmoke(){
 const vents=[];
 for(const building of root3.children){
  for(const p of building.userData.vents||[]){
   const v=building.localToWorld(p.clone());
   vents.push([v.x,v.y+.08,v.z]);
  }
 }
 if(!vents.length)return null;
 const g=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(vents.length*18),3);
 g.setAttribute('position',a);
 const smoke=new T.Points(g,new T.PointsMaterial({map:hallGlowMap(),color:0xfff8ea,transparent:true,depthWrite:false,opacity:.39}));
 smoke.userData.owned=true;smoke.frustumCulled=false;root3.add(smoke);cityScenery.push(smoke);
 return t=>{
  smoke.material.size=.67*innerHeight/viewH;
  for(let i=0;i<vents.length;i++){
   const [x,y,z]=vents[i];
   for(let k=0;k<6;k++){
    const f=(k/6+t*.452+i*.783)%1;
    a.setXYZ(i*6+k,x+f*(.437+.123*Math.sin(t*2.4+f*7)),y+1.321*f,z-.137*f);
   }
  }
  a.needsUpdate=true;
 };
}
let detailScale=1,frameWindow=0,frameTotal=0,previousFrame=0,slowDevice=false,stableWindows=0;
function adjustResolution(t){
 const dt=t-previousFrame;
 previousFrame=t;
 if(dt<=0||dt>.35)return;
 frameWindow++;frameTotal+=dt;
 if(frameWindow<(slowDevice?48:16))return;
 const average=frameTotal/frameWindow,old=detailScale,capped=slowDevice;
 // The frame loop intentionally skips every second frame while throttled.
 // Restore detail first, then retry full rate after another stable interval.
 stableWindows=average<(state.quality&&!capped ? .019:.0355)?stableWindows+1:0;
 if(average>.042||state.quality&&average>.036&&frameWindow>=16){
  slowDevice=true;
  detailScale=Math.max(.67,detailScale-(average>.058?.255:average>.042?.13:.07));
 }else if(stableWindows>=(state.quality?4:6)){
  stableWindows=0;
  if(old===1&&state.quality)slowDevice=false;
  else detailScale=Math.min(1,detailScale+.059);
 }
 frameWindow=frameTotal=0;
 if(old!==detailScale||capped!==slowDevice)resize();
}
function resize(){
 const w=innerWidth,h=innerHeight;
 // A high-DPI phone can still supersample after throttling. Ease the
 // remaining surplus down to one pixel per CSS pixel at sustained load.
 const requested=detailScale*Math.min(devicePixelRatio,state.quality?1.75:1.1,Math.sqrt((state.quality?1850000:760000)/(w*h)));
 const ratio=slowDevice&&state.quality?Math.min(requested,1+(detailScale-.67)*2.3):requested;
 retireSurface();
 renderer.setDrawingBufferSize(w,h,ratio);
 const size=slowDevice?1024:2048;
 if(!state.quality||sun.shadow.mapSize.width!==size){
  sun.shadow.map?.dispose();sun.shadow.map=null;
  sun.shadow.mapSize.set(size,size);
 }
 renderer.shadowMap.enabled=state.quality;renderer.shadowMap.needsUpdate=true;
 updateCam();
}
function aimShadows(town){
 const x=town?Math.round(focus.x/8)*8:0,z=town?Math.round(focus.z/8)*8:0;
 if(sun.target.position.x===x&&sun.target.position.z===z)return;
 sun.target.position.set(x,0,z);sun.position.set(x-13,23,z+9);
 renderer.shadowMap.needsUpdate=true;
}
function updateModelDetail(){
 const far=(state.town.length>36&&zoom<1.15)||!state.quality||zoom<.85;
 const mode=far?'far':'full';
 if(mode===modelDetail)return;
 for(const group of root3.children){
  if(group.userData.build==null)continue;
  const hull=group.children.at(-1);
  hull.geometry=far?hull.coarse:hull.full;
 }
 modelDetail=mode;renderer.shadowMap.needsUpdate=true;
}
function updateCam(projectOnly=false){
 if(typeof frontView16!=='undefined'&&frontView16)return frontCam16(projectOnly);
 if(!projectOnly){
  aimShadows(!state.journey);if(!state.journey){updateModelDetail();syncCityEditor()}
 }
 const a=innerWidth/innerHeight,j=state.journey;
 if(j?.vale280)return valeCamera280(j,a);
 if(j?.wild)return wildCamera(j,a);
 viewH=(j?.rooms?Math.max(14.6,12.9/a):Math.max(zone<0?14.9:11, (zone<0?14.4:10.8)/a))/zoom;viewW=viewH*a;
 Object.assign(cam,{left:-viewW/2,right:viewW/2,top:viewH/2,bottom:-viewH/2});
 if(j?.rooms){
  const dx=Math.max(0,6.45-viewW*.5),dz=Math.max(0,7.3-viewH*.5);
  const follow=(v,limit)=>Math.abs(v)>limit+4.4?v-4.4*Math.sign(v):clamp(v,-limit,limit);
  const x=follow(j.x,dx),z=follow(j.z,dz);
  // Keep the north arch clear of both the top HUD and the arriving hero.
  const compact=clamp((360-innerHeight)/90,0,1),center=z-compact*1.45/zoom;
  cam.position.set(x,36.41+compact*8,center+32);cam.lookAt(x,.41,center);
 }else{
  const y=zone<0?.48:0.1;
  const editing=zone<0&&(placement||brush||styling>=0||townEditor);
  if(townEditor&&editing){
   if(innerHeight<=560&&a>1){cam.left+=viewW*.238;cam.right+=viewW*.238}
   else{const delta=viewH*(placement?.052:brush?.083:.104);cam.top-=delta;cam.bottom-=delta}
  }
  const dx=editing?4:12,dz=editing?14:38,yaw=j?0:cityYaw;
  const c=Math.cos(yaw),s=Math.sin(yaw);
  // Rise over the valley at wide zoom so near terrain cannot clip the camera.
  const tilt=j||editing?0:clamp((viewH-31)/38,0,1)*.47;
  const radius=Math.hypot(dx,dz),lift=editing?44:27;
  const scale=Math.cos(tilt)-lift/radius*Math.sin(tilt);
  cam.position.set(focus.x+(dx*c+dz*s)*scale,lift*Math.cos(tilt)+radius*Math.sin(tilt)+y,focus.z+(dz*c-dx*s)*scale);
  cam.lookAt(focus.x,y,focus.z);
 }
 cam.updateProjectionMatrix();cam.updateMatrixWorld();if(!projectOnly)cullValley();
}
const ray=new T.Raycaster(),floor=new T.Plane(new V(0,1,0),0);
function ground(x,z){
 ray.setFromCamera({x:x*2/innerWidth-1,y:1-z*2/innerHeight},cam);return ray.ray.intersectPlane(floor,new V());
}
const projected42=new V();
function screenAt(x,y,z){
 const p=projected42.set(x,y,z).project(cam);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
}
let seed=1;
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function pick(a){return a[Math.floor(rnd()*a.length)]}
// A flower only covers a few pixels. Eight faces retain its prismatic silhouette.
const floretGeo=new T.OctahedronGeometry(),bladeGeo=new T.ConeGeometry(1,1,3,1,true);
const boughGeo=new T.ConeGeometry(1,1,6,1,true),trunkGeo=new T.CylinderGeometry(1,1,1,5,1,true);
const bud=(p,c,x,y,z,w,h=w,d=w)=>piece3(p,floretGeo,c,x,y,z,w,h,d);
const boulder=(p,c,x,y,z,w,h=w,d=w)=>piece3(p,roundGeo,c,x,y,z,w,h,d);
function tree(p,x,z,f,broad=false){
 if(zone<0)cityTrees.add(Math.round(x)+128*Math.round(z));
 const snow=zone===2,fall=zone===1,burn=zone===3;
 piece3(p,trunkGeo,0x6a4029,x,.46*f,z,.13*f,1.02*f,.13*f);
 if(broad&&!burn){
  const leaf=pick(fall?[0xe17a26,0xf7ac29,0xd85323]:[0x85b837,0x639935,0xb5c834,0xf3b42b]);
  for(let i=0;i<4;i++)boulder(p,i===3?leaf:leaf-0x121106,x+Math.sin(i*2.09)*f*.41, (i===3?1.85:1.37)*f,z+Math.cos(i*2.09)*f*.37,.74*f,.78*f,.71*f);
 }else{
  const c=pick(burn?[0x663535,0x45293a]:fall?[0xac5322,0xcd7921,0x476738]:[0x146748,0x20734a,0x31814c,0x165e4b,0x4b923b]);
  for(let j=0;j<3;j++)piece3(p,boughGeo,snow&&j?0xe6faff:c+j*0x091206,x,(.93+j*.52)*f,z,(.78-j*.135)*f,1.32*f,(.78-j*.135)*f).rotation.y=j*.68;
 }
}
function terrain(){
 const siege=zone<0&&typeof frontView16!=='undefined'?frontView16:null;
 const frontClear=(x,z)=>siege&&Math.abs((x-siege.keep.x)*siege.dz-(z-siege.keep.z)*siege.dx)<8.2&&Math.abs((x-siege.keep.x)*siege.dx+(z-siege.keep.z)*siege.dz-6)<11;
 const pos=[],col=[],deco=new T.Group(),small=new T.Group(),foam=new T.Group();
 const land=zone===2?0xb7d6df:zone===1?0xc5a34f:zone===3?0x6b4951:siege?0x82a752:0x95c64e;
 const dirt=zone===2?0x98b1bc:zone===3?0x996450:0xe1b569;
 const triangle=(a,b,c,color,k=1)=>{
  const rgb=new T.Color(color).multiplyScalar(k);
  pos.push(...a,...b,...c);for(let i=0;i<3;i++)col.push(rgb.r,rgb.g,rgb.b);
 };
 for(let x=-54;x<54;x+=2)for(let z=zone<0?-54:-52;z<54;z+=2){
  const m=.95+.085*Math.sin(x*1.6+z*.24)+.055*Math.cos(x*.7-z*.52);
  const a=[x,-.01,z],b=[x,-.01,z+2],c=[x+2,-.01,z+2],d=[x+2,-.01,z];
  triangle(a,b,c,land,m+rnd()*.075);triangle(c,d,a,land,m+rnd()*.075);
 }
 function strip(x1,x2,z1,z2,w1,w2,h,c,k=1){
  const a=[x1-w1,h,z1],b=[x2-w2,h,z2],e=[x2+w2,h,z2],d=[x1+w1,h,z1];
  triangle(a,b,e,c,k);triangle(e,d,a,c,k+.024);
 }
 function trail(coords,r=.58,h=.026){
  const curve=new T.CatmullRomCurve3(coords.map(([x,z])=>new V(x,h,z)));
  const pts=curve.getPoints(Math.round(curve.getLength()*2));
  let l,rgt;
  for(let i=0;i<pts.length;i++){
   const a=pts[i],v=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(0,i-1)]).normalize(),w=r*(.93+rnd()*.16);
   const b=[a.x-v.z*w,h,a.z+v.x*w],c=[a.x+v.z*w,h,a.z-v.x*w];
   if(i){triangle(l,b,c,dirt,.98+rnd()*.05);triangle(l,c,rgt,dirt,.99)}
   if(rnd()<.7)bud(small,pick([0xc79154,0xf7d693,0xc4a16f]),a.x+rnd()*w-w/2,h,a.z,.07+rnd()*.09,.018,.068);
   l=b;rgt=c;
  }
 }
 if(zone<0){
  // Only player-laid streets mark the ground.
  // Low-detail land beyond the claimable districts keeps rotated edge views covered.
  for(let row=-10;row<10;row++)for(let col=-10;col<10;col++){
   if(row>=-5&&row<5&&col>=-5&&col<5)continue;
   const x=10.8*(col+.5),z=10.8*row;
   strip(x,x,z,z+10.8,5.4,5.4,-.01,land,.97+.09*Math.sin(row*5+col*3));
  }
  for(let z=-108;z<108;){
   const outer=z<-52||z>=52,step=outer?2:.5,end=z+step;
   const a=river(z),b=river(end),k=outer?1:rnd()*.065+.935;
   strip(a,b,z,end,1.7,1.7,.055,0xa88c58,k);
   strip(a,b,z,end,1.54,1.54,.06,0x83ded2,k);
   strip(a,b,z,end,1.38,1.38,.064,0x32bbbe,k);
   strip(a,b,z,end,1.08,1.08,.068,0x209ab1,k);
   if(!outer)for(let i=0;i<2;i++){
    const x=a+(i?-1:1)*(1.48+rnd()*.25),f=.09+rnd()*.25;
    if(rnd()<.68)boulder(deco,pick([0xbdb298,0x918677,0x6c7e78]),x,.08,z,f,f*.91,f);
    if(rnd()<.55)box3(foam,0xacfff5,a+rnd()*2.47-1.24,.09,z,.025,.015,.15+rnd()*.45).rotation.y=.38*Math.cos(z*.44)+.3;
   }
   z=end;
  }
 }else{
  trail([[0,15],[1,9],[-1,5],[.4,1],[0,-4],[1,-10],[0,-15]],.94);
  trail([[-12,1],[-6,2],[0,1],[5,-1],[12,-1]],.49,.032);
 }
 const canopy=new T.Group();
 const sites=zone<0?state.jobs16?.queue.filter(b=>b.kind==='build'):null;
 const nearTown=(x,z,r=2)=>state.town.some(b=>Math.hypot(x-b.x,z-b.z)<r+(b.t==='keep'?1.57:0))||sites?.some(b=>Math.hypot(x-b.x,z-b.z)<r);
 for(let i=0;i<1700;i++){
  const x=rnd()*76-38,z=rnd()*78-39;
  if(frontClear(x,z))continue;
  const cover=zone<0&&districtAt(x,z)!=='outside'?canopy:deco;
  const edge=zone<0?Math.max(Math.abs(x)/16,Math.abs(z)/15):Math.max(Math.abs(x)/11,Math.abs(z)/13);
  if(zone<0&&(Math.abs(x-river(z))<1.87||nearTown(x,z,2.45)||nearRoad(x,z,1.15)))continue;
  if(zone<0&&state.districts?.includes(districtAt(x,z))&&rnd()<.94)continue;
  if(edge>1.23&&rnd()<.24){
   if(z>0||Math.abs(x)>17||zone>=0&&z>-20)continue;
   const f=1.6+rnd()*3.2;
   blob(cover,zone===3?0x533550:0x768487,x,0,z,f,f*(.75+rnd()),f).rotation.y=x;
   if(z<-19)cone(cover,0xd9e9e3,x,f*1.26,z,f*.55,f*1.28);
   continue;
  }
  if(edge<1&&(zone>=0||!(z<-5.8+.25*x||x>7.6&&z<5||x<river(z)-2||z>9.8&&x<0||z>8&&x>8)))continue;
  if(edge>1.38&&rnd()<.72)continue;
  tree(cover,x,z,.54+rnd()*(edge>1?1.1:.75),rnd()<.25);
 }
 if(zone<0){
  for(const [x,z,f] of [[-5.1,1.5,.83],[-4.6,-4.3,1.25],[6.4,.8,1],[5.6,6.6,1],[-2.8,8.55,.98],[1.6,-5.35,.79],[-1.4,9.8,.88],[7,-2.8,1.23]]){
   if(!frontClear(x,z)&&!nearTown(x,z,1.92)&&!nearRoad(x,z,1))tree(canopy,x,z,f,true);
  }
 }
 if(zone>=0)wilderness(deco,small);
 for(let i=0;i<1200;i++){
  const x=rnd()*38-19,z=rnd()*37-18;
  if(zone<0&&(Math.abs(x-river(z))<1.64||nearTown(x,z,1.66)||nearRoad(x,z,.67)))continue;
  const f=rnd()*.17+.045,c=zone===3?0x9e5143:zone===2?0x8cb1bf:zone===1?0xbf732a:pick([0x639933,0x83ad37,0xccd94d]);
  if(i%9===0){
   for(let j=0;j<5;j++)bud(small,pick([0xfffbcb,0xffbb1d,0xff7633]),x+rnd()*.44,.12,z+rnd()*.44,.06,.066,.06);
  }else if(i%7===0&&Math.abs(x)>3)boulder(small,c,x,.075,z,f*1.75,f*1.2,f*1.4);
  else for(let j=-1;j<2;j++)piece3(small,bladeGeo,c,x+j*.065,f*.3,z,.061,f,.049).rotation.z=-j*.52;
 }
 const groundMesh=batchMesh(pos,col,false);
 groundMesh.name='valleyFloor';root3.add(groundMesh);
 if(zone<0){
  indexFloor174(groundMesh.geometry);
  const trees=groveChunks(canopy,'townTrees',15),meadow=groveChunks(small,'meadows',13),scenery=groveChunks(deco,'banks',15,true);
  root3.add(scenery,meadow,trees);
  root3.traverse(o=>{if(o.isMesh)o.userData.fixed=true});
  waves=bake(foam,false);root3.add(waves);
  cityScenery.push(scenery,meadow,trees,waves);
 }else root3.add(bake(deco),bake(small,false));
}
function wilderness(p,low){
 const snow=zone===2,ash=zone===3;
 const rock=ash?0x553248:snow?0x729ebc:zone===1?0xbc7143:0x86877a;
 for(const [x,z] of [[4,9],[-4.5,10],[-7,4.3],[7,1.8],[-4,-5.5],[5,-4],[9,-8],[-8,9],[-8,-5],[3,-9.5],[-3,-10]]){
  for(let i=0;i<5;i++){
   const s=.32+rnd()*.62;
   blob(p,rock,x+rnd()*1.75-.8,.15,z+rnd()*.9,s,s*.72,s*.73);
  }
  if(!ash)tree(p,x,z,.75+rnd()*.52,zone===1);
  if(snow||ash){
   for(let i=-1;i<=1;i++){
    const m=piece3(p,roundGeo,ash?0xed5432:0x74e3ef,x+i*.35,.65,z+.52,.285,1.34-.54*Math.abs(i),.27);
    m.rotation.z=-.31*i;
   }
  }
 }
 for(const d of [-1,1]){
  for(const z of [11,-9.8]){
   const x=d*2.05;
   for(let i=0;i<6;i++)box3(p,i%2?rock:0x655565,x,i*.5+.25,z,.86,.49,.88);
   box3(p,0xffbd54,x,2.91,z,1,.14,1);
   box3(p,ash?0xaa2e36:0x197474,x,1.93,z+.49,.59,1.48,.08);
   box3(p,0xffc545,x,1.94,z+.55,.258,.258,.07).rotation.z=PI/4;
   if(z<0)cone(p,snow?0xb9eaff:0xed7633,x,3.47,z,.51,1.14);
  }
  for(let i=0;i<4;i++){
   const x=d*(5.25+i*.65),z=-.9;
   box3(p,0x804e32,x,.41,z,.35,.81,.35);cone(p,0xd39a5b,x,.96,z,.25,.36);
  }
 }
 for(let i=0;i<78;i++){
  const x=(rnd()-.5)*20,z=(rnd()-.5)*22;
  if(Math.abs(x)<2)continue;
  for(let j=0;j<4;j++)blob(low,ash?0xcc5128:snow?0xe8faff:zone===1?0xe49b25:0x69922e,x+rnd()*.51,.12,z+rnd()*.5,.21,.165,.18);
 }
}
const legionColors=[0x32674a,0x194970,0xb85625,0x618fd0,0xbb2727,0x8b4f96];
const rankColors=[0xe8f9ff,0x94ff79,0x55ceff,0xdd77ff,0xffbd31];
function heldWeapon(p,weapon,metal,c){
 const x=-.39;
 // Handles meet the hand pivot at -0.39, 0.56, 0.17.
 if(weapon===0||weapon===4){
  for(const d of weapon===4?[-1,1]:[1]){
   const h=weapon===4?.452:.72;
   box3(p,metal,x*d,.57+h*.368,.23,.099,h,.076).rotation.x=.26;
   box3(p,0xffbd37,x*d,.57,.17,.32,.066,.085);
  }
 }else if(weapon===1){
  post(p,0x68412a,x,.773,.17,.05,.957);
  for(const d of [-1,1]){
   const head=piece3(p,roundGeo,metal,x+d*.118,1.066,.17,.171,.262,.113);
   head.rotation.z=-d*.138;
  }
  post(p,0xffb02d,x,1.067,.17,.071,.329);
 }else if(weapon===3){
  for(const d of [-1,1])box3(p,0xe1a047,x,.567+d*.243,.289,.086,.573,.083).rotation.x=-d*.475;
  box3(p,metal,x,.565,.161,.026,.973,.022);
  box3(p,c,x,.569,.422,.099,.177,.085);
 }else{
  post(p,0x895038,x,.735,.173,.045,1.351);
  post(p,0xffbd37,x,1.277,.174,.072,.149);
  if(weapon===2)piece3(p,roundGeo,metal,x,1.521,.175,.138,.337,.088);
  else{
   piece3(p,roundGeo,metal,x,1.472,.173,.157,.189,.157);
   for(const d of [-1,1])cone(p,0xe6b230,x+d*.109,1.454,.173,.062,.416).rotation.z=-d*.496;
  }
 }
}
function pawn(kind,c=0xb82432,n=null,rig=null){
 if(kind==='hero'&&typeof gearedPawn==='function')return gearedPawn(state,rig);
 const role=n?.heroType%6,region=n?.heroBoss,tribe=Math.floor(n?.heroType/6),elite=n?.heroElite;
 const tint=legionColors[tribe];
 if(tint)c=tint;
 if(region!=null)c=sagaStyles[region].cloth;
 if(kind!=='boss'&&Number.isFinite(role))kind=role===0?'wolf':role===1?'boar':'foe';
 const weapon=kind==='hero'&&typeof heroWeapon==='function'?heroWeapon(state):
  kind==='boss'&&region!=null?[2,0,5,1,1,5,2,0,5,2,1,0][region]:[0,1,3,2,5,4][role]??0;
 const metal=kind==='hero'&&typeof heroGrade==='function'?rankColors[heroGrade(state)]:region!=null?sagaStyles[region].glyph:kind==='boss'?0xff6f24:tint?0xffd7a1:0xe7feff;
 const p=new T.Group();
 if(kind==='man'||kind==='hero'||kind==='boss'||kind==='foe'){
  const knight=kind!=='man',boss=kind==='boss',steel=boss?0x56374e:0xdcedff;
  for(const d of [-1,1]){
   box3(p,0x472e25,d*.115,.15,0,.17,.3,.2);blob(p,knight?steel:0xf1c28e,d*.268,.56,0,.12,.13,.14);
  }
  post(p,c,0,.47,0,.24,.44);post(p,0x522929,0,.39,0,.26,.068);
  blob(p,0xffb782,0,.86,0,.218,.229,.207);
  if(knight){
   box3(p,c,0,.44,-.228,.45,.62,.078).rotation.x=.21;
   for(const d of [-1,1]){
    box3(p,boss?0x32192e:0xa40e2c,d*.19,.434,-.247,.181,.681,.113).rotation.x=.29;
    blob(p,boss?0x462033:0x6086a9,d*.312,.666,0,.223,.183,.219);
    blob(p,steel,d*.302,.738,0,.213,.134,.218);
    post(p,0x702e29,d*.126,.126,.037,.121,.143);
   }
   box3(p,0xffc542,0,.49,-.289,.187,.187,.043).rotation.z=PI/4;
   post(p,steel,0,.95,0,.249,.27);post(p,0x2c263a,0,.91,0,.26,.075);
   box3(p,0xffbc3f,0,.91,.252,.057,.28,.035);
   blob(p,c,0,1.176,-.093,.117,.19,.24);
   blob(p,boss?0xff862d:0xff3b31,0,1.231,-.266,.112,.129,.216).rotation.x=-.375;
   if([0,1,2].includes(weapon)){
    const r=role===3?.374:.255;
    post(p,0xf7ac27,.32,.48,.16,r,.095).rotation.x=PI/2;
    post(p,c,.32,.48,.22,r*.824,.04).rotation.x=PI/2;
    box3(p,metal,.32,.48,.25,.05,r*1.1,.04);
   }
   if(rig){
    const weaponParts=new T.Group();
    heldWeapon(weaponParts,weapon,metal,c);
    rig.arm=new T.Group();rig.arm.position.set(-.3,.67,0);
    for(const part of [...weaponParts.children])rig.arm.attach(part);
    rig.arm.attach(p.children[1]);
    box3(rig.arm,steel,-.062,-.072,.074,.14,.2,.23);
   }else heldWeapon(p,weapon,metal,c);
   if(role===4)cone(p,c,0,1.263,-.014,.36,.687).rotation.x=-.19;
   if(role===5||role===2)post(p,c,0,.996,.01,.29,.221);
   if(region!=null){
    const sides=3+region%4;
    for(let i=0;i<sides;i++){
     const a=2*PI*i/sides;
     const h=.278+Math.floor(region/4)*.148;
     cone(p,metal,.325*Math.cos(a),1.112+h/2,.325*Math.sin(a),.089,h);
    }
   }
   if(boss)for(const d of [-1,1]){
    cone(p,0xff862d,d*.22,1.19,0,.12,.56).rotation.z=-d*.37;
    cone(p,0xffba31,d*.435,.891,0,.107,.392).rotation.z=-d*.73;
    box3(p,0xff6e22,d*.098,.918,.243,.118,.048,.047).rotation.z=d*.131;
   }
  }else{
   blob(p,0x643e2e,0,.96,-.016,.24,.15,.236);post(p,0xd99336,0,1,0,.3,.057);cone(p,0xeab24b,0,1.1,0,.21,.21);
  }
 }else{
  const boar=kind==='boar',fur=boar?0x46243a:zone===3?0x9a2221:zone===2?0xdaf7ff:0x2c2534;
  blob(p,c,0,.46,0,boar?.429:.325,.352,.617);
  blob(p,fur,0,.622,.193,.371,.315,.452);
  for(let i=0;i<4;i++)cone(p,fur,0,.817-i*.04,.221-i*.156,.118,.324).rotation.x=-.71;
  for(const d of [-1,1]){
   for(const z of [-.31,.31])box3(p,0x392b30,d*.167,.22,z,.139,.42,.15);
   cone(p,c,d*.165,.94,.39,.131,.392).rotation.z=-d*.264;
   blob(p,0xff9812,d*.118,.751,.694,.074,.053,.06);
   if(boar)cone(p,0xffedc2,d*.21,.618,.778,.074,.384).rotation.z=-d*.282;
   else blob(p,zone===3?0xff4d19:0xd1c5ba,d*.201,.611,.47,.117,.136,.208);
  }
  blob(p,c,0,.695,.45,.305,.265,.27);blob(p,boar?0xd78067:0x211626,0,.618,.732,.161,.105,.15);
  blob(p,c,0,.49,-.667,.124,.107,boar?.163:.379).rotation.x=-.4;
 }
 if(elite!=null){
  const band=[0xff5833,0x54daff,0xffd642][Math.floor(elite/6)];
  for(const d of [-1,1])piece3(p,roundGeo,band,d*.281,.755,.119,.124,.173,.126);
 }
 return bake(p,false);
}
function prop(n){
 const g=new T.Group(),j=state.journey,source=roomSupply(j,n);
 if(source)roomCargo(g,source.kind,j.saga?sagaStyles[j.saga.region]:chamberStyles[j.id]);
 if(n.t==='rune'){
  post(g,0x39273b,0,.133,0,.654,.265);
  post(g,0xf09634,0,.287,0,.596,.093);
  post(g,0x654560,0,.468,0,.411,.291);
  post(g,0xffdf72,0,.638,0,.488,.073);
  const key=new T.Group();key.position.y=1.258;key.rotation.z=-.69;g.add(key);
  for(let i=0;i<8;i++){
   const a=i*PI/4;
   box3(key,0xffdf4e,.259*Math.cos(a),.329+.259*Math.sin(a),0,.224,.116,.152).rotation.z=a+PI/2;
  }
  box3(key,0xffbe33,0,-.283,0,.138,.814,.126);
  for(let i=0;i<2;i++)box3(key,0xffec72,.155,-.451-i*.186,0,.328,.106,.107);
 }
 if(n.t==='camp'){
  for(let i=0;i<8;i++){
   const a=i*PI/4;
   blob(g,i%2?0x5a4854:0x907c72,.731*Math.sin(a),.114,.731*Math.cos(a),.321,.218,.258);
   box3(g,0x733221,.314*Math.sin(a),.24,.314*Math.cos(a),.173,.194,.81).rotation.set(.472,a,0,'YXZ');
   cone(g,i%2?0xffd134:0xff5a11,.242*Math.sin(a),.588,.242*Math.cos(a),.217,.768+.186*Math.sin(a)).rotation.z=.297*Math.sin(a);
  }
  cone(g,0xff9e29,0,.741,0,.384,1.219);
  cone(g,0xffe87d,0,.586,.287,.214,.73);
 }
 if(n.t==='trap'){
  post(g,0x301d35,0,.042,0,1.116,.062);
  post(g,0xa63028,0,.072,0,1.024,.052);
  post(g,0x38233a,0,.106,0,.909,.04);
  for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++)cone(g,0xe8ae83,i*.491,.171,k*.491,.136,.275);
 }
 if(n.t==='wood'&&(!source||source.kind==='tree'))tree(g,0,0,.96);
 if(n.t==='stone'&&(!source||source.kind==='rock'))for(let i=0;i<5;i++)blob(g,i%2?0xbab7ab:0x898b94,.36*Math.sin(i*1.4),.25,.35*Math.cos(i*1.4),.42,.35+i*.08,.45);
 if(n.t==='food'&&(!source||source.kind==='bush')){
  blob(g,0x448537,0,.25,0,.62,.49,.52);
  for(let i=0;i<9;i++)blob(g,0xf13829,.44*Math.cos(i*2.42),.57+.12*Math.sin(i),.375*Math.sin(i*2.42),.103);
 }
 if(n.t==='shrine'){
  for(let i=0;i<3;i++)post(g,0x828395,0,.14+i*.2,0,1.26-i*.19,.27);
  for(let i=-1;i<=1;i++){
   box3(g,0x555573,i*.66,1.15,.3*Math.abs(i),.43,1.22,.42);
   blob(g,zone===2?0xff9321:0x62ffff,i*.66,1.92,.3*Math.abs(i),.17,.39,.17);
  }
 }
 if(n.t==='chest'){
  box3(g,0xa55526,0,.36,0,1,.72,.65);
  post(g,0xe07826,0,.683,0,.325,1).rotation.z=PI/2;
  for(const d of [-1,1])post(g,0xffc441,.35*d,.687,0,.354,.136).rotation.z=PI/2;
  for(let d of [-1,1])box3(g,0xffbf2e,.35*d,.37,0,.13,.77,.7);
  box3(g,0x55273d,0,.511,.325,1,.128,.048);
  box3(g,0xffe273,0,.4,.34,.23,.25,.053);
 }
 if(n.t==='track'){
  for(let i=0;i<4;i++){
   const x=(i%2)*.26-.13,z=i*.35-.6;
   post(g,0xfff0c5,x,.064,z,.128,.05);
   for(let j=-1;j<=1;j++)post(g,0xfff0c5,x+j*.1,.065,z-.144,.048,.05);
  }
 }
 const model=bake(g,false);
 if(source)model.userData.source=source.kind;
 return model;
}
function disposeTerrain42(group){
 const dispose=new Set();
 group.traverse(o=>{
  if(o.isInstancedMesh)dispose.add(o);
  if(o.userData.batched||o.userData.owned&&!o.isSprite)dispose.add(o.geometry);
  if(o.userData.owned){
   dispose.add(o.material);
   if(o.material.map)dispose.add(o.material.map);
  }
 });
 for(const resource of dispose)resource.dispose();
 group.clear();
}
// Three traverses invisible children during scene matrix updates. Fogged
// actors do not contribute shadows, picking or effects until revealed.
function updateActorWorld1810(force){
 if(this.visible)T.Object3D.prototype.updateMatrixWorld.call(this,force);
}
function rebuild(){
 if(typeof resetCompanions270==='function')resetCompanions270();
 if(typeof clearTown240==='function')clearTown240();
 if(typeof clearCrew229==='function')clearCrew229();
 if(typeof finishCross42==='function')finishCross42();
 clearConstruction();discardVacantModels();
 if(typeof frontView16!=='undefined'){frontView16=null;sites16=null}
 disposeTerrain42(root3);
 cityTrees.clear();cityScenery.length=0;cityEditing=null;walkCity=null;valleyCells.length=0;floorTiles174=null;actors=[];spinners=[];folk=[];waves=null;preview=null;roomTick=null;
 zone=state.journey?.id??-1;seed=4123+zone*72;
 const battle=typeof frontRun16==='function'?frontRun16():null;
 if(battle)frontView16=frontSetup16(battle);
 const region=state.journey?.saga?.region;
 sky.color.set(region==null?0xfff6ed:[0xc2e9ff,0xf6fff2,0xffdb8a,0xb7e8ff,0xff9b63,0xc5ebae,0xe1d9ff,0xd59bff,0xffca98,0xe7e6ff,0xff9684,0xf7c7fc][region]);
 sun.color.set(region!=null?[0xc3efe2,0xffeabe,0xffd492,0xc2eaff,0xffaf79,0xe5deaf,0xf2deff,0xffd3ff,0xffe597,0xabcbff,0xffb893,0xffdfa0][region]:zone===3?0xffbd9d:zone===2?0xe2efff:0xffefcc);
 if(state.journey?.vale280)roomTick=valeLandscape280(state.journey);
 else if(state.journey?.wild)roomTick=openLandscape(state.journey);
 else if(state.journey?.rooms)roomTick=createChamber(state.journey);
 else terrain();
 if(zone<0){
  state.town.forEach(addBuilding);
 if(typeof townLanterns219==='function')townLanterns219(state);
  if(battle){
   // The static host and gates give way to a destructible copy. Troops do not
   // cast live shadow maps. Their ground insignia follow the simulation.
   streetLayer=gateLayer=gridLayer=null;cityGates=[];
   updateModelDetail();aimShadows(true);
   stageFront16(frontView16);prepareSurface();renderer.shadowMap.needsUpdate=true;
   return;
  }
  if(typeof mountValeLandmarks280==='function')mountValeLandmarks280(state);
  walkCity=cityWorkers();
  if(state.quality)roomTick=chimneySmoke();
  streetScene();
  walkCity?.(0);
  if(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)walkCity=null;
 }else{
  const j=state.journey;
  for(const n of [j,...j.nodes]){
   if(n.done)continue;
   const obj=n===j?(typeof fieldPawn13==='function'?fieldPawn13():pawn('hero')):j.under43&&n.stash?vaultStash43(j,n):n.beast?bestiaryModel(n):typeof bossKind41==='function'&&bossKind41(j,n)?bossModel41(j,n):n.hp?pawn(n.t,n.legend?0xfff9ea:n.t==='boss'?0xb63225:[0x544550,0x784638,0x718396,0x39233e][zone],n):j.wild&&wildProps[n.t]?n.t==='landing'?landingMarker():wildProp(n):prop(n);
   obj.position.set(n.x,0,n.z);obj.scale.setScalar(n===j?1.34:n.legend?1.84:n.t==='boss'?2:n.elite?1.58:n.hp?1.137:1);
   obj.rotation.y=n===j?PI:0;
   const ring=(n.hp||n.t==='trap')&&n!==j?new T.Mesh(dangerGeo,warnMat):null;
   if(ring){
    ring.rotation.x=-PI/2;ring.visible=false;
    ring.add(new T.Mesh(outlineGeo,warningEdge));root3.add(ring);
   }
   const r=n.t==='boss'?1.07:n.elite?.87:n===j?.617:.53;
   const shadow=piece3(root3,postGeo,0x34333f,n.x,.064,n.z,r,.009,r*.78);
   shadow.material=shadeMat;
   if(n===j){
    obj.add(slash);root3.add(heroRing,shot);
    if(typeof mountWing209==='function')mountWing209(state,obj);
    shot.visible=false;
   }
   let burst;
   if(n.hp&&n!==j){
    const stars=new T.Group();
    for(let i=0;i<8;i++){
     const a=i*PI/4;
     cone(stars,i%2?0xff9735:0xfffe9c,Math.sin(a)*.694,Math.cos(a)*.696,.128*Math.sin(i*4),.077,.619).rotation.z=-a;
    }
    burst=bake(stars,false);burst.visible=false;root3.add(burst);
   }
   obj.visible=shadow.visible=actorVisible(j,n);
   if(j.wild&&n!==j){
    for(const model of [obj,shadow,ring,burst]){
     if(model?.updateMatrixWorld===T.Object3D.prototype.updateMatrixWorld)model.updateMatrixWorld=updateActorWorld1810;
    }
   }
   root3.add(obj);actors.push({obj,n,ring,shadow,burst});
  }
 }
 if(typeof mountStory10==='function')mountStory10(state);
 if(typeof mountInn14==='function')mountInn14(state);
 if(typeof mountMarch13==='function')mountMarch13(state);
 if(typeof mountWorks13==='function')mountWorks13(state);
 if(typeof mountCompanions270==='function')mountCompanions270(state);
 if(typeof mountLamps11==='function')mountLamps11(state);
 prepareSurface();renderer.shadowMap.needsUpdate=true;updateCam();
}
const slash=new T.Mesh(new T.RingGeometry(.95,1.33,24,1,PI*.15,PI*.68),new T.MeshBasicMaterial({color:0xfff7ad,side:T.DoubleSide,transparent:true,opacity:.89,depthWrite:false}));
slash.position.y=.61;slash.rotation.x=PI*.5;
const dangerGeo=new T.CircleGeometry(1,44),outlineGeo=new T.RingGeometry(.959,1.018,44);
const warningEdge=new T.MeshBasicMaterial({color:0xff4431,transparent:true,depthWrite:false});
const heroRing=new T.Mesh(outlineGeo,new T.MeshBasicMaterial({color:0x8cfff9,transparent:true,depthWrite:false}));
heroRing.rotation.x=-PI/2;heroRing.scale.setScalar(.778);
const shot=new T.Mesh(roundGeo,new T.MeshBasicMaterial({color:0xffdd69}));
const shadeMat=new T.MeshBasicMaterial({color:0x231428,transparent:true,opacity:.29,depthWrite:false});
const warnMat=new T.MeshBasicMaterial({color:0xff3427,transparent:true,opacity:.52,depthWrite:false});
function actorVisible(j,n){
 // The journey also carries the hunt flag. Only its quarry needs revealing.
 return n===j||(!n.done&&(!n.legend||!!j.tracked)&&(!j.wild||inSight(j,n)));
}
// Reuse the opaque terrain and its depth in a still camera. Workers, actors,
// weather and water keep animating and depth-test against the cached skyline.
const surfaceCache={
 target:null,objects:[],ready:false,stable:0,stamp:new T.Matrix4(),
 quad:new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{land:{value:null},heightMap:{value:null}},
  vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D land,heightMap;
   varying vec2 st;
   void main(){
    gl_FragDepth=texture2D(heightMap,st).r;
    gl_FragColor=texture2D(land,st);
    #include <colorspace_fragment>
   }`,
  depthTest:true,depthWrite:true,toneMapped:false
 }))
};
surfaceCache.quad.frustumCulled=false;surfaceCache.quad.visible=false;
surfaceCache.quad.renderOrder=-100;
scene.add(surfaceCache.quad);
function retireSurface(){
 const c=surfaceCache;
 if(c.target){
  c.target.dispose();
  const u=c.quad.material.uniforms;
  u.land.value=u.heightMap.value=null;c.target=null;
 }
 c.ready=false;c.stable=0;
}
function prepareSurface(){
 const c=surfaceCache;
 c.ready=false;c.stable=0;c.objects.length=0;
 if(state.journey?.wild||state.journey?.vale280){retireSurface();return}
 // A building's last child is its static hull. Its flags, sails and smoke stay live.
 for(const root of root3.children){
  if(root.userData.build!=null){
   c.objects.push(root.children.at(-1));
  }else root.traverse(part=>{if(part.userData.fixed)c.objects.push(part)});
 }
}
const surfaceProjection=new T.Matrix4();
function drawWorld(){
 const c=surfaceCache;
 const canCache=renderer.capabilities.isWebGL2&&(!state.quality||slowDevice)&&c.objects.length&&
  !brush&&!placement&&styling<0&&!townEditor&&!construction;
 surfaceProjection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 if(!canCache||!c.stamp.equals(surfaceProjection)||renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate){
  c.ready=false;c.stable=0;c.stamp.copy(surfaceProjection);
  renderer.render(scene,cam);return;
 }
 if(++c.stable<3){renderer.render(scene,cam);return}
 const w=renderer.domElement.width,h=renderer.domElement.height;
 if(!c.target){
  c.target=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h),minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
  const u=c.quad.material.uniforms;
  u.land.value=c.target.texture;u.heightMap.value=c.target.depthTexture;
 }
 const mask=cam.layers.mask;
 if(!c.ready){
  // Only the current camera sees this pass. Hit tests retain the ordinary layer.
  for(const part of c.objects)part.layers.enable(1);
  sun.layers.enable(1);sky.layers.enable(1);cam.layers.set(1);
  try{
   renderer.setRenderTarget(c.target);
   renderer.render(scene,cam);
  }finally{
   renderer.setRenderTarget(null);
   sun.layers.disable(1);sky.layers.disable(1);cam.layers.mask=mask;
   for(const part of c.objects)part.layers.disable(1);
  }
  c.ready=true;
 }
 for(const part of c.objects)part.layers.disable(0);
 c.quad.visible=true;
 try{renderer.render(scene,cam)}
 finally{
  c.quad.visible=false;
  for(const part of c.objects)part.layers.enable(0);
 }
}

function animateWorld(t){
 adjustResolution(t);
 if(typeof frontView16!=='undefined'&&frontView16){
  paintFront16(t);drawWorld();return;
 }
 const editing=syncCityEditor();
 if(typeof animateCrew229==='function')animateCrew229(t,editing);
 if(zone<0&&typeof animateSites16==='function')animateSites16(t,editing);
 if(zone<0&&spinners.length&&typeof cullMills250==='function')cullMills250();
 if(zone<0&&typeof townShift240==='function')townShift240(t,editing);
 if(typeof moveLight13==='function')moveLight13(state,t);
 if(typeof animateStory10==='function')animateStory10(t,editing);
 if(typeof moveInn14==='function')moveInn14(t);
 if(roomTick&&!editing)roomTick(t);
 for(const {part,motion,start,y,offset,rank} of spinners){
  if(!part.visible)continue;
  const local=t+offset;
  if(motion==='windmill'||motion==='saw')part.rotation.z=t*(motion==='saw'?3.7:.67);
  else if(motion==='grain'){
   part.position.x=.057*Math.sin(local*2.72);part.scale.y=1+.053*Math.sin(local*2.72+.8);
  }
  else if(motion==='flywheel')part.rotation.z=local*(1.918+rank*.132);
  else if(motion==='hammer'){
   const swing=(local*(.67+rank*.037))%1;
   part.rotation.z=-1.18*Math.sin(PI*Math.min(1,swing*1.237))**2;
  }
  else if(motion==='hoist')part.position.y=y+.326*(1+Math.sin(local*(.943+rank*.063)));
  else if(motion==='lever')part.rotation.z=.085*Math.sin(t*1.32);
  else if(motion==='globe')part.rotation.y=t*.661;
  else part.rotation.y=start+.17*Math.sin(t*3);
 }
 if(!editing&&waves){
  waves.position.z=.27*Math.sin(t*1.7);waves.position.x=.09*Math.sin(t*1.7);
  if(walkCity)walkCity(t);
 }
 for(const {obj,n,ring,shadow,burst} of actors){
  obj.visible=shadow.visible=actorVisible(state.journey,n);
  // Hide warning overlays too. Boss aim marks live outside the actor group.
  if(!obj.visible){
   if(ring){
    ring.visible=false;
    if(ring.userData.aim41)ring.userData.aim41.visible=false;
   }
   if(burst)burst.visible=false;
   continue;
  }
  const rise=state.journey.rooms?hallRise(state.journey,n):typeof landRise42==='function'?landRise42(state.journey,n):0;
  shadow.position.set(n.x,.064+rise,n.z);
  if(ring){
   ring.visible=!!n.wind;
   ring.position.set(n.x,.147+rise,n.z);ring.scale.setScalar(n.t==='trap'?1.3:n.range);
   warnMat.opacity=.456+.184*Math.sin(t*15);
   if((n.duel||ring.userData.aim41)&&typeof bossPose41==='function')bossPose41(n,ring);
  }
  if(burst){
   burst.visible=n.hit>0;
   if(burst.visible){
    burst.position.set(n.x,n.elite?1.654:.995,n.z+.242);
    burst.rotation.set(-.789,0,n.hit*3.284);
    burst.scale.setScalar(1.491-5*n.hit);
   }
  }
  obj.position.set(n.x,rise+(n.walk?.05+Math.abs(Math.sin(t*12))*.126:0),n.z);
  if(n.t==='trap')obj.scale.y=n.cool>2?3.674:n.wind?1.344:n.cool?.47:1;
  if(n.t==='camp')obj.scale.y=1+.077*Math.sin(17*t)+.06*Math.sin(8*t);
  if(n.t==='wisp')obj.position.y=.23+.18*Math.sin(3.2*t+n.x);
  if(n.t==='rune')obj.rotation.y=.502*Math.sin(2.8*t);
  if(n.face!=null)obj.rotation.y=n.face;
  obj.rotation.x=n.hit>0?-.32:n.swing>0?.36:n.wind&&n.hp?-.171:0;
  if(n.duel&&typeof rivalStance10==='function')rivalStance10(obj,n);
  if(n.beast)bestiaryPose(obj,n,t,ring);
  if(n===state.journey){
   if(n.immune>0){
    const leap=Math.sin(Math.PI*Math.min(1,n.immune/.48));
    obj.position.y+=.26*leap;
    if(!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)obj.rotation.x-=leap*.58;
   }
   obj.weaponArm13?.rotation.set(0,0,0);
   const still=n.swing>0&&(state.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches);
   if(n.swing>0&&!n.hit&&!n.immune){
    if(still)obj.rotation.x=0;
    else if(typeof pose13==='function')pose13(obj,n,heroWeapon(state));
   }
   if(obj.wing209)flyWing209(obj,n,t);
   if(typeof animateBattle5==='function')animateBattle5(n,obj,t,rise);
   heroRing.position.set(n.x,.106+rise,n.z);
   heroRing.material.color.set(n.guard>0?0xffda54:n.might>0?0xff6541:n.ward>0?0xa491ff:0x8cfff9);
   heroRing.scale.setScalar(n.guard>0?.927:n.ward>0?.861:.778);
   shot.visible=!!(n.shot>0&&n.mark);
   if(shot.visible){
    const u=clamp(1-n.shot/.22,0,1),dx=n.mark.x-n.x,dz=n.mark.z-n.z,magic=heroWeapon(state)===5;
    shot.material.color.set(typeof awakened13==='function'&&awakened13(state)?gearPaint(state,0,0xffed7b):magic?0x60ffff:0xffed7b);
    shot.scale.set(magic?.157:.061,magic?.157:.061,magic?.288:.534);
    shot.position.set(n.x+u*dx,.88+.213*Math.sin(u*PI),n.z+u*dz);
    shot.rotation.y=Math.atan2(dx,dz);
   }
   heroRing.material.opacity=n.immune>0?1:.756+.115*Math.sin(6*t);
   slash.visible=n.swing>0&&!shot.visible;
   if(slash.visible){
    const family=heroWeapon(state),u=still?.5:clamp(n.swing/.18,0,1);
    slash.rotation.z=family===2?0:family===4?.72-1.56*u:1.26*u-.63;
    slash.scale.set(family===2?.21:family===4?.77:1,family===2?1.85-u*.64:family===1?1.22:family===4?.72:1,1);
    slash.material.color.set(gearPaint(state,0,0xfff7ad,2));slash.material.opacity=.35+3.3*n.swing;
   }
  }
 }
 if(typeof animateCompanions270==='function')animateCompanions270(t);
 animateConstruction(t);drawWorld();
}
