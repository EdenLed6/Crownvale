'use strict';
// One orthographic battlefield in the live town. Attackers enter above the town in portrait or from the left in landscape.
let frontView16=null,sites16=null;
function frontRun16(){
 return !state.journey&&typeof liveAssault16==='function'?liveAssault16():null;
}
function viewInsets16(){
 const probe=document.createElement('div');
 probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:var(--top) var(--right) var(--bottom) var(--left)';
 document.body.appendChild(probe);
 const style=getComputedStyle(probe),read=k=>parseFloat(style[k])||0;
 const b={t:read('paddingTop'),b:read('paddingBottom'),l:read('paddingLeft'),r:read('paddingRight')};
 probe.remove();
 return b;
}
function frontCam16(projectOnly=false){
 const v=frontView16;
 if(!v)return;
 if(v.w!==innerWidth||v.h!==innerHeight){
  v.w=innerWidth;v.h=innerHeight;v.safe=viewInsets16();
 }
 const {w,h,safe,dx,dz}=v,wide=w>h;
 const top=safe.t+(wide?55:90),bottom=safe.b+(wide?68:118);
 const ww=Math.max(64,w-safe.l-safe.r),hh=Math.max(80,h-top-bottom);
 const span=wide?v.ahead+v.behind:v.side*2,length=wide?v.side*2:v.ahead+v.behind;
 v.faceX=wide?-dz:dx;v.faceZ=wide?dx:dz;v.cameraAngle=Math.atan2(-v.faceX,-v.faceZ);
 // Project the full ground area plus room for a plume or raised weapon.
 const px=Math.min(ww/span,hh/(.87*length+1.2))*v.magnify;
 viewW=w/px;viewH=h/px;v.px=px;
 const forward=(v.ahead-v.behind)*.5+(wide?-v.u:v.v),side=wide?v.v:v.u;
 const x=v.keep.x+forward*dx-side*dz,z=v.keep.z+forward*dz+side*dx;
 const sx=(safe.r-safe.l)/2/px,sy=(top-bottom)/2/px;
 Object.assign(cam,{left:-viewW/2+sx,right:viewW/2+sx,top:viewH/2+sy,bottom:-viewH/2+sy});
 cam.position.set(x-v.faceX*25,44.7,z-v.faceZ*25);
 cam.lookAt(x,.7,z);
 cam.updateProjectionMatrix();cam.updateMatrixWorld();
 if(!projectOnly)cullValley();
 if(typeof paintGuard229==='function')paintGuard229(v.run);
}
function panFront16(dx,dy){
 const v=frontView16;
 if(!v||!v.px||!Number.isFinite(dx+dy))return;
 v.u=clamp(v.u-dx/v.px,-22,22);
 v.v=clamp(v.v+dy/(.87*v.px),-26,18);
 frontCam16();
}
function zoomFront16(factor){
 const v=frontView16;
 if(!v||!Number.isFinite(factor)||factor<=0)return;
 v.magnify=clamp(v.magnify*factor,.78,2.6);frontCam16();
}
function resetFront16(){
 const v=frontView16;if(!v)return;
 v.magnify=1;v.u=v.v=0;fitFront16(v,true);
}
function fitFront16(v,force=false){
 let resized=force;
 for(const list of [v.run.enemies,v.run.next,v.run.allies])for(const n of list){
  const x=n.x-v.keep.x,z=n.z-v.keep.z;
  const side=Math.abs(z*v.dx-x*v.dz),a=x*v.dx+z*v.dz;
  if(side>v.side-.8){v.side=side+1.6;resized=true}
  if(a>v.ahead-1.2){v.ahead=a+2.3;resized=true}
  if(a<1-v.behind){v.behind=2-a;resized=true}
 }
 if(resized)frontCam16();
}
function frontModel16(key){
 const g=new T.Group(),red=0xba213a,gold=0xffc351,steel=0xd7e7f7,ink=0x282438,blue=0x0876ad;
 const log=(...args)=>box3(g,...args),orb=(...args)=>boulder(g,...args);
 if(key==='leg'||key==='hoof'){
  const horse=key==='hoof';
  log(horse?0x573127:0x503848,0,-.15,0,.145,.36,.147);
  log(ink,0,-.33,.032,.164,.133,.2);
 }else if(key==='crest'||key==='fang'||key==='spark'){
  const color=key==='crest'?0x40ffff:key==='fang'?0xff5131:0xffec82;
  for(const x of [-1,1])log(color,x*.1,0,0,.29,.105,.09).rotation.z=x*.59;
 }else if(key==='banner'){
  post(g,0x6e421f,0,1.22,0,.054,2.44);
  cone(g,gold,0,2.56,0,.12,.28);
  log(blue,.39,2.02,0,.78,.56,.06);
  log(gold,.4,2.03,0,.25,.25,.089).rotation.z=.785;
  log(gold,.74,2.02,0,.08,.56,.079);
 }else if(key==='shot'){
  log(0xfff9be,0,0,0,.075,.075,.95);
  cone(g,0xffc020,0,0,.56,.137,.35).rotation.x=PI/2;
  log(0x804122,0,0,-.39,.2,.09,.28);
 }else if(key==='rubble'){
  for(let i=0;i<8;i++){
   const a=i*2.4;
   log(i%2?0x6c5450:0x917867,Math.sin(a)*.33,.12+(i%3)*.06,Math.cos(a)*.31,.34,.23,.34).rotation.set(.2*i,a,.19);
  }
  log(0x61331d,0,.32,0,.13,.14,1.24).rotation.set(.34,.8,.04);
 }else if(key==='gate'){
  for(let i=-2;i<=2;i++)log(i%2?0x9e5b2c:0x7a3a1e,i*.128,.53,0,.121,1.02,.115);
  for(const y of [.28,.81])log(0x36303c,0,y,0,.66,.085,.15);
  log(gold,0,.59,0,.115,.12,.185);
 }else if(key==='fire'){
  cone(g,0xff5720,0,.36,0,.28,.89).rotation.z=.15;
  cone(g,0xffcf46,0,.23,.08,.25,.64).rotation.z=-.15;
 }else if(key==='ash')orb(0x65535c,0,0,0,.3,.37,.3);
 else if(key==='hammer'){
  log(0xc18343,0,0,.18,.088,.08,.58);
  log(steel,0,0,.46,.2,.35,.18);
 }else if(key.startsWith('arm:')){
  const type=key.slice(4);
  log(0x744322,0,-.12,.12,.18,.23,.28);
  log(0xd68d59,0,-.12,.31,.15,.15,.19);
  if(type==='pike'||type==='horse'){
   log(0x7f4125,0,.05,.34,.068,1.51,.068);
   cone(g,steel,0,.97,.34,.136,.4);
   log(0xffc040,.12,.71,.34,.25,.17,.05);
  }else if(type==='bow'||type==='archer'){
   for(const i of [-1,1]){
    log(0xdf9443,0,-.09+i*.273,.41,.08,.57,.092).rotation.x=-i*.4;
   }
   log(0xfdf5ba,0,-.09,.28,.028,1.04,.035);
   log(0xfdf5ba,0,-.09,.55,.045,.047,.84);
  }else if(type==='sapper'){
   orb(ink,0,.15,.37,.29,.3,.29);
   cone(g,0xff822c,0,.55,.37,.115,.3);
   log(gold,0,.39,.37,.16,.1,.16);
  }else if(type==='worker'){
   log(0xb46b30,0,.11,.31,.086,.76,.089);
   log(ink,0,.49,.31,.19,.2,.48);
  }else{
   log(0x5f3018,0,.22,.34,.093,.91,.09);
   log(steel,0,.61,.47,.13,.35,.38).rotation.x=-.3;
   log(0xffcf95,0,.61,.66,.1,.42,.055).rotation.x=-.3;
  }
 }else if(key.startsWith('body:')){
  const t=key.slice(5),friend=['horse','pike','bow','worker'].includes(t),color=friend?blue:red;
  const mounted=t==='horse'||t==='rider',bow=t==='bow'||t==='archer',skin=friend?0xe4a575:0xbf7455;
  if(mounted){
   const coat=friend?0xe6d4b2:0x603225;
   orb(coat,0,.22,0,.43,.39,.72);
   orb(coat,0,.6,.51,.27,.5,.24).rotation.x=.28;
   log(coat,0,.91,.73,.38,.33,.55).rotation.x=.28;
   log(ink,0,.7,.37,.21,.72,.16).rotation.x=.35;
   for(const side of [-1,1]){
    cone(g,coat,.115*side,1.15,.59,.073,.19);
    log(ink,.18*side,.93,.77,.07,.082,.083);
    log(color,.34*side,.23,-.09,.097,.46,.67);
    log(gold,.34*side,.08,-.09,.116,.07,.67);
   }
   log(ink,0,.81,.9,.41,.09,.063);
   log(ink,0,.12,-.66,.16,.64,.13).rotation.x=.44;
  }
  const y=mounted?.34:0;
  log(color,0,.25+y,0,.47,.55,.39);
  log(ink,0,.13+y,0,.49,.099,.41);
  log(gold,0,.13+y,.2,.12,.09,.05);
  log(color,0,.3+y,-.25,.53,.63,.07).rotation.x=.21;
  orb(skin,0,.74+y,.06,.271,.26,.259);
  log(ink,0,.77+y,.256,.38,.104,.068);
  if(t==='worker'){
   post(g,0xe09532,0,.93+y,0,.36,.11);
   cone(g,gold,0,1.05+y,0,.29,.23);
  }else if(bow){
   orb(color,0,.84+y,-.06,.37,.31,.31);
   cone(g,color,0,1.08+y,-.14,.21,.36).rotation.x=-.65;
   for(let i=0;i<3;i++)log(gold,.242+i*.065,.73+y,-.24,.045,.68,.047).rotation.z=-.3;
  }else{
   const cap=friend?0xadc9d9:0x554257;
   orb(cap,0,.92+y,0,.34,.29,.32);
   post(g,friend?gold:0xff6844,0,.88+y,0,.341,.09);
   log(cap,0,.79+y,.312,.051,.19,.059);
   if(friend)log(0x19ccd6,0,1.19+y,-.02,.1,.21,.58).rotation.x=.33;
   else for(const s of [-1,1])cone(g,0xf2d194,s*.29,1.102+y,0,.097,.33).rotation.z=-.67*s;
  }
  log(color,.29,.33+y,.11,.19,.23,.32);
  if(!bow&&t!=='worker'&&t!=='sapper'){
   post(g,ink,.34,.32+y,.305,.351,.156).rotation.x=PI/2;
   post(g,friend?0x0baabb:0xfc462a,.34,.32+y,.374,.289,.113).rotation.x=PI/2;
   log(gold,.34,.32+y,.44,.16,.16,.063).rotation.z=.79;
  }
 }
 return bake(g,false).geometry;
}
// Reuse one instanced mesh per unit part. Only changed groups are sent to the GPU.
function frontSetup16(run){
 const [dx,dz]=({North:[0,-1],East:[1,0],South:[0,1],West:[-1,0]})[run.bearing]||[0,-1];
 const layer=new T.Group();layer.name='Siege';
 const cameraAngle=Math.atan2(-dx,-dz);
 return {run,dx,dz,keep:run.keep,side:6.99,ahead:15.84,behind:3.85,u:0,v:0,magnify:1,
  layer,cameraAngle,batches:new Map(),gates:[],pose:new T.Object3D(),unit:new T.Object3D(),look:new V(),
  street:null,broken:-1,quiet:matchMedia('(prefers-reduced-motion: reduce)')};
}
function stageFront16(v){
 const run=v.run;
 root3.add(v.layer);
 // Two invasion standards frame the approach, leaving occupied tiles intact.
 const flank=new T.Group();
 for(const side of [-1,1]){
  const x=run.keep.x+15.1*v.dx-side*5.33*v.dz,z=run.keep.z+15.1*v.dz+side*5.33*v.dx;
  if(Math.abs(x-river(z))<1.92||run.forts.some(b=>Math.hypot(x-b.x,z-b.z)<1.92)||run.roads.some(b=>Math.hypot(x-b.x,z-b.z)<1.21))continue;
  const pole=new T.Group();flank.add(pole);
  pole.position.set(x,0,z);pole.rotation.y=Math.atan2(-v.dx,-v.dz);
  post(pole,0x5e3323,0,1.23,0,.082,2.46);
  cone(pole,0xffc351,0,2.65,0,.15,.45);
  box3(pole,0x483037,0,2.3,0,1.38,.13,.12);
  box3(pole,0xb52336,0,1.76,.11,1.07,1.04,.08);
  for(const d of [-1,1]){
   box3(pole,0xffc351,d*.16,1.81,.17,.45,.11,.06).rotation.z=d*.84;
   box3(pole,0x8e1e30,d*.32,1.19,.11,.42,.24,.08);
   boulder(pole,0x816b55,d*.17,.067,0,.33,.26,.35);
  }
 }
 if(flank.children.length)v.layer.add(bake(flank,false));
 const mapKey=(x,z)=>x+','+z;
 const forts=new Map(run.forts.map(n=>[mapKey(n.x,n.z),n]));
 v.hulls=root3.children.filter(o=>o.userData.build!=null).map(o=>{
  const b=state.town[o.userData.build];
  return [o,b.t==='keep'?run.keep:forts.get(mapKey(b.x,b.z))];
 });
 fitFront16(v,true);siegeRoads16(v);
}
function siegeRoads16(v){
 const dead=v.run.forts.filter(n=>n.dead&&(n.t==='wall'||n.t==='gate'));
 if(v.broken===dead.length)return;
 v.broken=dead.length;
 if(v.street){v.street.removeFromParent();v.street.geometry.dispose();v.street=null}
 const g=new T.Group(),holes=new Set(dead.map(p=>p.x*100+p.z));
 const list=state.trim.filter(p=>!holes.has(p.x*100+p.z)),lookup=new Map(list.map(p=>[p.x*100+p.z,p.t]));
 const gates=new Map(v.gates.map(o=>[o.node,o.lift]));v.gates=[];
 for(const {t,x,z,banner} of list){
  const join=(a,b)=>{
   const f=lookup.get((x+a)*100+z+b);
   return f===t||t==='wall'&&f==='gate';
  };
  if(t==='gate'){
   const vertical=verticalGate(x,z,lookup);
   const arch=new T.Group(),node=v.run.forts.find(n=>n.x===x&&n.z===z&&n.t==='gate');
   streetPiece(arch,0,0,t,join);
   arch.rotation.y=vertical?PI/2:0;arch.position.set(x,0,z);g.add(arch);
   v.gates.push({x,z,node,vertical,lift:gates.get(node)||0});
  }else streetPiece(g,x,z,t,join);
  if(banner&&(t==='gate'||t==='wall'))wallBanner(g,x,z,t==='gate'?2.35:1.92);
 }
 if(g.children.length){v.street=bake(g,false);v.layer.add(v.street)}
}
function frontBatch16(v,key,count=64){
 const old=v.batches.get(key);
 if(old)return old;
 let geo,mat=vertexMat;
 if(key==='enemy'){
  geo=new T.RingGeometry(.63,1.18,24,5);
  const rgb=[];
  for(const color of [0xfffbc0,0xffefac,0xff2910,0xf81209,0x720a13,0x360c18]){
   const shade=new T.Color(color);
   for(let i=0;i<=24;i++)rgb.push(shade.r,shade.g,shade.b);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  mat=new T.MeshBasicMaterial({vertexColors:true});
 }else if(key==='gold'||key==='ally'||key==='warn'){
  geo=new T.RingGeometry(key==='warn'?.81:.73,1,24);
  mat=new T.MeshBasicMaterial({color:({gold:0xffdb3d,ally:0x68fff8,warn:0xffe77e})[key]});
 }else if(key.startsWith('#')){
  geo=new T.BoxGeometry(1,1,1);
  mat=new T.MeshBasicMaterial({color:key});
 }else geo=frontModel16(key);
 const mesh=new T.InstancedMesh(geo,mat,count);
 // Roofs may cover a whole unit. Keep its tappable ground position visible.
 if(key==='enemy'||key==='ally'){
  mat.transparent=true;mat.depthTest=false;mat.depthWrite=false;
  mesh.renderOrder=key==='enemy'?12:11;
 }
 mesh.name='siege:'+key;mesh.frustumCulled=false;mesh.count=0;
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 mesh.userData.batched=true;mesh.userData.owned=mat!==vertexMat;
 v.layer.add(mesh);v.batches.set(key,mesh);return mesh;
}
function stampFront16(v,key,x,y,z,ry=0,rx=0,rz=0,w=1,h=w,d=w,parent=null,capacity=64){
 const mesh=frontBatch16(v,key,capacity);
 if(mesh.count>=mesh.instanceMatrix.count)return;
 const o=v.pose;
 o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix();
 if(parent)o.matrix.premultiply(parent);
 mesh.setMatrixAt(mesh.count++,o.matrix);
}
function siegeUnit16(v,n,ally,t){
 const {x,z,yaw,t:type}=n;
 const ride=type==='horse'||type==='rider',archer=type==='bow'||type==='archer';
 const f=ride||type==='sapper'?1.09:1;
 const gait=n.moving&&!v.still?Math.sin(10.8*t+n.id*2.73):0;
 const action=n.attack>0&&!v.still?Math.sin(clamp(n.attack/.4,0,1)*PI):0;
 const hit=n.hit>0?clamp(n.hit/.24,0,1):0;
 const body=v.unit,dy=ride?.34:0;
 body.position.set(x,.56+Math.abs(gait)*.078+(ride?.09:0),z);
 body.scale.setScalar(f);
 body.rotation.set(v.still?0:.19*action-.22*hit,yaw||0,0,'YXZ');
 body.updateMatrix();
 const part=(k,a,b,c,rx=0,rz=0)=>stampFront16(v,k,a,b,c,0,rx,rz,1,1,1,body.matrix,ride?128:96);
 part('body:'+type,0,0,0);
 part('arm:'+type,-.295,.38+dy,0,archer?.4*action:1.29*action-.16*gait,archer?-.2*action:0);
 for(const side of [-1,1]){
  if(ride){
   part('hoof',side*.217,.015,.372,-side*gait*.67);
   part('hoof',side*.217,.015,-.367,side*gait*.57);
  }else part('leg',side*.134,.01,0,side*gait*.72);
 }
 stampFront16(v,ally?'ally':'enemy',x,.167,z,0,-PI/2,0,f*(ride?.68:.54));
 if(hit){
  stampFront16(v,'spark',x,1.9+dy,z,v.cameraAngle,-.73,t*3,1.7);
  if(n.hp<n.max){
   const u=n.hp/n.max;
   stampFront16(v,'#341c2a',x,2.21+dy,z,v.cameraAngle,-.78,0,1,.17,.07);
   stampFront16(v,ally?'#58efbe':'#ff7154',x+(1-u)*v.faceZ*.46,2.28+dy,z-(1-u)*v.faceX*.46,v.cameraAngle,-.78,0,.92*u,.116,.094);
  }
 }
}
function siegeDamage16(v,p,t){
 const {x,z}=p,thin=p.t==='wall'||p.t==='gate',size=thin?1:p.t==='keep'?3:2;
 if(p.dead){stampFront16(v,'rubble',x,.09,z,(x+z)*2,0,0,size,1,size,null,512);return}
 if(p.hp>=p.max&&!(p.repair>0)&&!(p.hit>0))return;
 const ratio=p.hp/p.max;
 const y=thin?1.81:p.t==='keep'?4.54:2.88;
 if(p.repair>0){
  stampFront16(v,'gold',x,.15,z,0,-PI/2,0,size*.89);
  stampFront16(v,'hammer',x,y+.56,z,v.cameraAngle+1.46,v.still?0:.8*Math.sin(t*12),0,1.8);
 }
 const eligible=typeof command16!=='undefined'&&command16==='repair'&&v.run.repairs>0&&ratio<1&&!p.repair;
 if(eligible){
  stampFront16(v,'gold',x,.15,z,0,-PI/2,0,size*(.93+.038*Math.sin(t*4)));
  stampFront16(v,'hammer',x,y+.56,z,v.cameraAngle+1.46,-.2,0,1.8);
 }
 if(p.hit>0||p.repair>0||eligible){
  stampFront16(v,'#341c2a',x,y,z,v.cameraAngle,-.78,0,1.55,.24,.07);
  stampFront16(v,p.repair>0?'#58efbe':'#ff7154',x+(1-ratio)*v.faceZ*.7,y+.078,z-(1-ratio)*v.faceX*.7,v.cameraAngle,-.78,0,1.4*ratio,.169,.094);
 }
 if(ratio<.62){
  const beat=v.still?1:.93+.25*Math.sin(t*9+z);
  const fx=x+size*.37*v.dz,fz=z-size*.37*v.dx;
  stampFront16(v,'fire',fx,y*.58,fz,v.cameraAngle,0,0,1.08,beat*1.47,1);
  if(!v.still&&!slowDevice&&state.quality){
   const h=(t*.88+Math.abs(z))%1;
   stampFront16(v,'ash',fx+h*.29,y*.6+1.04+h,fz+h*.12,h,0,0,1.21-h);
  }
 }
}
function paintFront16(t){
 const v=frontView16,r=v.run;
 v.still=state.motion6||v.quiet.matches;
 if(v.still)t=0;
 const dt=v.lastTime===undefined?0:Math.min(.12,r.time-v.lastTime);v.lastTime=r.time;
 fitFront16(v);
 for(const batch of v.batches.values())batch.count=0;
 siegeRoads16(v);
 for(const gate of v.gates){
  const to=gate.node?.open?1:0;
  gate.lift=v.still?to:gate.lift+clamp(to-gate.lift,-dt*3.6,dt*3.6);
  stampFront16(v,'gate',gate.x,.11+.98*gate.lift,gate.z,gate.vertical?PI/2:0,0,0,1,1,1,null,512);
 }
 for(const [o,b] of v.hulls){
  if(!b)continue;
  if(b.t!=='keep')o.scale.y=.87;
  if(o.visible===!!b.dead){
   o.visible=!b.dead;renderer.shadowMap.needsUpdate=true;surfaceCache.ready=false;
  }
  if(!v.still&&b.hit>0)o.position.x=b.x+.061*Math.sin(38*b.hit);
  else o.position.x=b.x;
 }
 siegeDamage16(v,r.keep,t);
 for(const p of r.forts)siegeDamage16(v,p,t);
 for(const n of r.allies)siegeUnit16(v,n,true,t);
 for(const n of r.enemies)siegeUnit16(v,n,false,t);
 if(typeof turretGuard239==='function'){
  v.towers239??=r.forts.filter(n=>n.t==='tower'||n.t==='fortress').slice(0,16);
  for(const b of v.towers239)turretGuard239(v,b);
 }
 if(r.rally){
  const {x,z}=r.rally;
  stampFront16(v,'banner',x,.06,z,v.cameraAngle);
  stampFront16(v,'gold',x,.142,z,0,-PI/2,0,.96+.087*Math.sin(4*t));
 }
 for(const n of r.next){
  const a=Math.sin(t*4)*.123;
  stampFront16(v,'warn',n.x,.149,n.z,0,-PI/2,0,.8+a);
  stampFront16(v,'fang',n.x,1.03+a,n.z,Math.atan2(-v.dx,-v.dz),-1,0,2.38);
  stampFront16(v,'fang',n.x-v.dx*.38,1.28+a,n.z-v.dz*.38,Math.atan2(-v.dx,-v.dz),-1,0,1.73);
 }
 for(const shot of r.shots){
  const f=shot.f,dx=shot.tx-shot.x,dz=shot.tz-shot.z,dy=(shot.y1??.83)-(shot.y0??1.18);
  const rise=shot.t==='volley'?3.7:1.27;
  const y=(shot.y0??1.18)+f*dy+rise*4*f*(1-f);
  const pitch=-Math.atan2(dy+rise*4*(1-2*f),Math.hypot(dx,dz));
  stampFront16(v,'shot',shot.x+f*dx,y,shot.z+f*dz,Math.atan2(dx,dz),pitch);
 }
 for(const batch of v.batches.values()){
  batch.visible=batch.count>0;
  if(batch.visible)batch.instanceMatrix.needsUpdate=true;
 }
}
// Keep the footprint visible in Build. Only active crews animate outside the editor.
function frameSite16(job){
 const g=new T.Group(),frame=new T.Group(),floor=new T.Group(),up=job.kind==='upgrade';
 const a=job.t==='keep'?2.48:1.36;
 const wood=0xab5e2d,end=0xffc07a,rope=0x633821;
 const plank=(c,x,y,z,w,h,d)=>box3(frame,c,x,y,z,w,h,d);
 if(!up){
  box3(floor,0x734333,0,.102,0,a*2,.18,a*2);
  for(let i=0;i<9;i++)box3(floor,i%2?0x9b6340:0xd0884d,(i-4)*.28,.205,0,.26,.042,a*2);
 }
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   plank(wood,a*i,.96,a*j,.116,1.92,.116);
   plank(end,a*i,1.92,a*j,.145,.091,.145);
   for(const y of [.34,1.57])plank(rope,a*i,y,a*j,.174,.139,.174);
  }
  for(const y of [.35,1.56]){
   plank(wood,0,y,a*i,2*a,.093,.082);
   plank(wood,a*i,y,0,.082,.093,2*a);
  }
  for(const j of [-1,1]){
   plank(end,0,.966,a*i,Math.hypot(2*a,1.15),.075,.057).rotation.z=j*Math.atan2(1.15,2*a);
   plank(end,a*i,.966,0,.057,.075,Math.hypot(2*a,1.15)).rotation.x=j*Math.atan2(1.15,2*a);
  }
  plank(end,a*i,1.643,0,.41,.089,a*2);
  plank(rope,i*.196-a+.62,.951,a+.182,.071,1.96,.094).rotation.x=-.17;
 }
 for(let i=0;i<7;i++)plank(0xd49c65,-a+.62,.237+i*.223,a+.317-i*.039,.47,.091,.087);
 const stage=bake(frame,false);
 g.add(stage);
 const shell=new T.Group();
 if(!up){
  const plan=plannedModel(job.t,{t:job.t,l:1,x:job.x,z:job.z,turn:job.turn||0},state.town.length);
  const building=bake(plan,false,true);
  building.rotation.y=(job.turn||0)*PI/2;
  shell.add(building);g.add(shell,bake(floor,false));
 }
 const worker=new T.Group(),hammer=new T.Mesh(frontModel16('hammer'),vertexMat);
 hammer.userData.batched=true;hammer.position.set(.27,.68,.14);
 worker.add(bake(townsfolkModel(1),false),hammer);
 worker.position.set(a,1.69,-a*.45);worker.rotation.y=-PI/2;
 worker.scale.setScalar(.81);g.add(worker);
 const progress=new T.Group();
 box3(progress,0x3d2737,0,0,0,1.96,.16,.115);
 const base=bake(progress,false),meter=new T.Group();
 const block=box3(meter,0x60ffd3,0,0,0,1.831,.096,.12);
 block.position.x=.916;
 const fill=bake(meter,false),bar=new T.Group();
 fill.position.set(-.916,.004,.042);bar.add(base,fill);
 bar.position.set(0,up?(job.t==='keep'?4.2:3.32):3.18,0);g.add(bar);
 g.position.set(job.x,0,job.z);
 g.name='Worksite '+job.id;root3.add(g);
 return {g,stage,worker,hammer,shell,bar,fill,a};
}
const reducedSiteMotion16=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')||{matches:false};
function animateSites16(t,editing){
 const queue=state.jobs16?.queue;
 if(!queue?.length&&!sites16)return;
 if(!sites16)sites16=new Map();
 const moving=!state.motion6&&!reducedSiteMotion16.matches;
 for(const [id,site] of sites16){
  if(queue?.some(j=>j.id===id&&j.x===site.g.position.x&&j.z===site.g.position.z&&j.kind!=='study'))continue;
  site.g.removeFromParent();disposeTerrain42(site.g);sites16.delete(id);
 }
 for(const job of queue||[]){
  if(job.kind==='study'||!Number.isFinite(job.x+job.z)||!(job.total>0))continue;
  if(!sites16.has(job.id))sites16.set(job.id,frameSite16(job));
  const {stage,worker,hammer,shell,fill,bar,a}=sites16.get(job.id);
  const f=clamp(1-job.work/job.total,0,1),working=job.hands>0&&!editing;
  shell.scale.y=.09+.91*f;stage.scale.y=.66+.62*f;
  bar.quaternion.copy(cam.quaternion);bar.visible=!editing;
  fill.scale.x=Math.max(.022,f);
  worker.visible=working;
  if(working){
   const phase=moving?t*3:0;
   worker.position.z=a*.62*Math.sin(phase*.36);worker.position.y=1.69*stage.scale.y;
   hammer.rotation.x=-.76+.89*Math.sin(phase*3);
   worker.rotation.x=.115*(1+Math.sin(phase*3));
  }
 }
 if(!sites16.size)sites16=null;
}
