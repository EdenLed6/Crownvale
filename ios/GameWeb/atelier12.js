'use strict';
// Ridges are rows of [height, centre, half-width]. Each bevel has a separate light-facing plane.
function ridge12(root,rows,depth,base,light){
 const faces=[[],[]];
 for(let i=1;i<rows.length;i++){
  const [a,x,w]=rows[i-1],[b,y,u]=rows[i];
  for(const d of [-1,1]){
   const point=(s,t,h)=>[s,t,h],z=d*depth;
   const l=point(x-w,a,0),m=point(x,a,w?z:0),r=point(x+w,a,0);
   const L=point(y-u,b,0),M=point(y,b,u?z:0),R=point(y+u,b,0);
   const tri=(f,p,q,r)=>faces[f].push(...p,...(d>0?q:r),...(d>0?r:q));
   tri(1,l,m,L);tri(1,m,M,L);tri(0,m,r,M);tri(0,r,R,M);
   if(i===1)tri(0,l,r,m);
   if(i===rows.length-1)tri(1,L,M,R);
  }
 }
 for(const [i,c] of [base,light].entries()){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(faces[i],3));geo.computeVertexNormals();
  piece3(root,geo,c,0,0,0,1,1,1);
 }
}
function rail12(g,c,x,y,X,Y,w,z=0){
 const part=box3(g,c,(x+X)/2,(y+Y)/2,z,w,Math.hypot(Y-y,X-x)+w*.28,w);
 part.rotation.z=-Math.atan2(X-x,Y-y);return part;
}
function jewel12(g,c,x,y,z,r){return piece3(g,roundGeo,c,x,y,z,r,r*1.18,r*.72)}
const cuts12=[
 [[0,0,1],[.74,0,.78],[1,0,0]],
 [[0,0,.74],[.46,.15,.88],[.73,.66,1.25],[.96,1.5,.52],[1,1.88,0]],
 [[0,0,1],[.24,0,.63],[.71,0,1.32],[.88,0,.88],[1,0,0]],
 [[0,0,.91],[.15,0,1.52],[.24,0,.84],[.69,0,.7],[.79,0,1.14],[1,0,0]],
 [[0,0,1.42],[.45,0,1.19],[.86,0,1.33],[.93,.58,.75],[1,1.33,0]],
 [[0,0,.9],[.25,-.27,1.35],[.55,.26,.79],[.79,.44,1.07],[1,.2,0]],
 [[0,0,1.17],[.22,0,1.17],[.25,0,.82],[.76,0,.68],[1,0,0]],
 [[0,0,.86],[.34,0,1.2],[.43,0,.65],[.72,0,.73],[.82,0,1.17],[1,0,0]]
];
const limbs12=[
 [[0,0],[.14,.012],[.38,.121],[.54,.212]],
 [[0,0],[.16,-.045],[.34,.107],[.5,.174],[.6,.094]],
 [[0,0],[.12,.046],[.23,.02],[.47,.23],[.56,.216]],
 [[0,0],[.19,-.06],[.29,-.025],[.53,.22],[.63,.146]],
 [[0,0],[.1,.045],[.3,.071],[.4,.23],[.61,.2]],
 [[0,0],[.12,-.055],[.26,.063],[.4,.16],[.49,.13],[.57,.215]],
 [[0,0],[.19,.033],[.35,.181],[.54,.228],[.68,.08]],
 [[0,0],[.17,.052],[.32,.166],[.47,.12],[.58,.246]]
];
function armament12(p,colors,awake=0){
 const [metal,wood,gold]=colors,g=new T.Group(),type=p.weapon;
 const cut=p.id<0?0:heroCatalog.slice(0,p.id).filter(v=>v.weapon===type).length;
 const bright=0xfff3cd,dark=0x351c23,silver=0xc7def2;
 const scale=p.id<0?1+(p.level||0)*.007:1+p.tier*.025;
 const grip=(r=.037,h=.27)=>{
  post(g,dark,0,0,0,r,h);
  for(let i=-2;i<=2;i++)post(g,i===-2||i===2?gold:wood,0,i*.048,0,r+.005,.026);
 };
 if(type===0||type===4){
  const dagger=type===4;
  const height=(dagger?.37:.64)*scale,width=dagger?.057:.069;
  grip();jewel12(g,gold,0,-.15,0,.057);
  const style=cuts12[cut%cuts12.length];
  ridge12(g,style.map(([h,x,w])=>[.135+height*h,width*x,width*w]),.039,metal,silver);
  const cross=.148+.016*(cut%4);
  for(const d of [-1,1]){
   const angle=[0,.066,-.062,.1,-.049,.036,.083,-.068][cut%8];
   rail12(g,gold,0,.123,cross*d,.123+angle,.046);
   if(cut%3!==0)jewel12(g,bright,cross*d,.123+angle,0,.035);
   if(cut>=3)rail12(g,gold,.046*d,.123,.09*d,.211,.022);
  }
  if(cut===1||cut===5)rail12(g,gold,-.15,.157,-.039,-.106,.024);
  for(const d of [-1,1]){
   box3(g,gold,0,.22,.041*d,.014,.153,.011);
   jewel12(g,metal,0,.126,.05*d,.047);
  }
 }else if(type===3&&typeof style189==='function'&&style189(p)===6){
  arbalest189(g,wood,metal,gold,cut);
 }else if(type===3){
  const limb=limbs12[cut],tip=limb.at(-1);
  for(const d of [-1,1]){
   for(let i=1;i<limb.length;i++){
    const [a,x]=limb[i-1],[b,y]=limb[i],r=i===1?.075:i===limb.length-1?.042:.063;
    rail12(g,i===1?wood:metal,x,a*d,y,b*d,r);
    rail12(g,i===1?gold:bright,x,a*d,y,b*d,.012,r*.52);
    if(i>1)jewel12(g,gold,x,a*d,0,.034);
   }
   jewel12(g,gold,tip[1],tip[0]*d,0,.029);
   rail12(g,bright,tip[1],tip[0]*d,tip[1]+.051,0,.012);
   if(cut>=2){
    const [y,x]=limb[2];
    rail12(g,gold,x,d*y,x-.103,d*(y+.127),.025);
    if(cut>=4)rail12(g,metal,x,d*y,x-.121,d*(y+.05),.022);
   }
  }
  grip();
  rail12(g,0xe6b778,tip[1]+.12,.025,-.215,.025,.016,.054);
  for(const d of [-1,1])rail12(g,silver,-.235,.025,-.16,.025+d*.043,.027,.054);
  for(let i=0;i<3;i++)rail12(g,metal,tip[1]+.03*i,.025,tip[1]+.03*i+.046,.062,.026,.054);
 }else if(type===1){
  post(g,wood,0,.153,0,.041,.923);grip();
  for(const d of cut%2?[1,-1]:[1]){
   const side=new T.Group();g.add(side);if(d<0)side.rotation.y=PI;
   const h=.32-.032*(cut%3),w=.22+.013*cut;
   ridge12(side,[[h,w,0],[.46,w*.52,w*.5],[.57,w*.55,w*.59],[.648,w,cut%3?.037:0]],.055,metal,silver);
   rail12(side,bright,w,h,w*1.12,.565,.026);
   rail12(side,gold,0,.495,w*.8,.542,.039,.05);
  }
  if(cut%2===0)cone(g,silver,-.102,.515,0,.079,.19).rotation.z=PI/2;
  post(g,gold,0,.526,0,.073,.207);jewel12(g,metal,0,.53,.066,.044);
 }else{
  post(g,wood,0,.19,0,.031,1.31);grip();
  for(const y of [-.44,.5,.63,.69])post(g,gold,0,y,0,.048,.041);
  if(type===2){
   ridge12(g,cuts12[(cut+2)%8].map(([h,x,w])=>[.694+h*(.329+.01*cut),x*.057,w*.069]),.041,metal,silver);
   if(cut%3)for(const d of [-1,1])rail12(g,gold,0,.701,.133*d,cut%3===2?.88:.747,.031);
   if(cut>=3)for(let i=0;i<2;i++)box3(g,metal,.116,.621-i*.058,0,.24-i*.072,.055,.018).rotation.z=-.23;
  }else{
   const n=4+(cut%4)*2,r=.132+cut*.006;
   for(let i=0;i<n;i++){
    if(cut%2&&i<n/2-1)continue;
    const a=i*2*PI/n,b=(i+1)*2*PI/n;
    rail12(g,i%2?gold:metal,r*Math.cos(a),.836+r*Math.sin(a),r*Math.cos(b),.836+r*Math.sin(b),.035);
   }
   if(typeof style189==='function'&&style189(p)===7)for(const side of [-1,1]){
    rail12(g,wood,0,.83,.184*side,1.07,.044);
    rail12(g,gold,.09*side,.957,.075*side,1.11,.031);
   }
   jewel12(g,metal,0,.836,0,.089);jewel12(g,bright,-.022,.859,.058,.021);
  }
 }
 if(awake){
  const flame=p.set===12?0xc72242:p.set===13?0xffb02b:0x40ffff;
  // Crown guard, phoenix feathers and tuning forks read in silhouette at rack size.
  for(const d of [-1,1]){
   if(awake===120){
    rail12(g,gold,.04*d,.148,.18*d,.34,.04);
    rail12(g,gold,.18*d,.34,.18*d,.12,.03);
    jewel12(g,flame,.18*d,.34,0,.048);
   }else if(awake===121||awake===140){
    const wide=awake===121?.24:.134;
    rail12(g,gold,0,.61,wide*d,.78,.044);
    if(awake===140)rail12(g,metal,wide*d,.78,wide*d,.93,.047);
    jewel12(g,flame,wide*d,.78,0,.049);
   }else if(awake===122||awake===141){
    const tip=awake===122?.84:.76;
    rail12(g,gold,0,.67,.178*d,tip,.034);
    cone(g,flame,.178*d,tip+.062,0,.054,.18).rotation.z=awake===122?-.29*d:PI;
   }else if(awake===130||awake===142){
    const [y,x]=limbs12[cut][2];
    for(let i=0;i<3;i++){
     const dx=awake===130?-.26+i*.043:-.18;
     rail12(g,i===1?gold:flame,x,d*(y+i*.02),x+dx,d*(y+i*.084),.032);
    }
   }else if(awake===131){
    rail12(g,gold,.05*d,.146,.127*d,.278,.033);
    cone(g,flame,.134*d,.309,0,.037,.165).rotation.z=-.25*d;
   }else if(awake===132){
    for(let i=0;i<3;i++)rail12(g,i===1?gold:flame,0,.659,.29*d,.81+i*.09,.042);
   }
  }
  jewel12(g,flame,0,.127,.068,.054);
 }
 return g;
}

function shield12(g,[face,cloth,gold],set){
 const t=set%5,scale=1+.035*Math.floor(set/5);
 g.scale.setScalar(scale);
 if(t===0||t===3){
  post(g,gold,0,0,0,.295,.074).rotation.x=PI/2;
  post(g,face,0,0,.048,.254,.05).rotation.x=PI/2;
  const n=6+Math.floor(set/5)*2;
  for(let k=0;k<n;k++)jewel12(g,t===3?cloth:gold,.219*Math.cos(2*k*PI/n),.219*Math.sin(2*k*PI/n),.09,t===3?.044:.019);
 }else{
  const w=t===1?.222:t===2?.205:.249;
  const shape=t===2?[[-.31,0,.14],[-.245,0,w],[.24,0,w],[.32,0,.11]]:
   [[t===1?-.342:-.292,0,0],[-.12,0,w*.87],[.198,0,w],[.25,0,w*.57],[.28,0,0]];
  ridge12(g,shape,.09,face,face);
  for(let k=1;k<shape.length;k++)for(const d of [-1,1]){
   const [y,,a]=shape[k-1],[Y,,b]=shape[k];rail12(g,gold,d*a,y,d*b,Y,.033,.024);
  }
  for(const d of [-1,1])rail12(g,cloth,0,-.152,.17*d,.113,.056,.084);
 }
 for(const d of [-1,1])rail12(g,gold,0,.021,.126*d,.13-.04*(set%3),.028,.115);
 box3(g,gold,0,.012,.125,.132,.132,.046).rotation.z=PI/4;
 jewel12(g,cloth,0,.014,.16,.069);
}
function dress12(s,p){
 const wear=heroKit(s).wear.slice();wear[p.slot]=p.id<0?-1:p.id;
 const preview={...s,hero:{...s.hero,active:0,kits:[{wear}]}};
 if(p.id===-2)preview.blade=p.level;
 if(p.id===-3)preview.coat=p.level;
 return preview;
}
function weaponParts12(s,p,arm,held,offHand){
 const group=new T.Group();
 const colors=[0,1,2].map(k=>gearPaint(s,0,[s.blade?0x9acced:0x829cb3,0x58312e,0xffbf56][k],k));
 for(const d of p.weapon===4?[-1,1]:[1]){
  const item=armament12(p,colors,typeof awakened13==='function'?awakened13(s,p.id):0);
  if(typeof growArm189==='function')growArm189(s,p,item,held);
  item.position.set(held?-.39*d:-.118*d,held?.55:0,held?.178:0);
  if(held){
   item.rotation.x=p.weapon===3?.06:.246;
   item.rotation.z=(p.weapon===3?.228:p.weapon===1?.072:.145)*d;
  }else if(p.weapon===4)item.rotation.z=d*.24;
  if(p.weapon===3&&held){item.rotation.y=-.61;item.scale.setScalar(.88);if(typeof style189==='function'&&style189(p)===6){item.rotation.x=1.12;item.rotation.z=-.04;item.rotation.y=.33}}
  if(p.weapon===1&&held)item.scale.setScalar(.88);
  (offHand&&d<0?offHand:group).add(item);
 }
 arm.add(group);
}
// A preview uses the same pieces as the rig. Only the selected slot goes into the item camera.
function sample12(p,s){
 const dressed=dress12(s,p);
 if(!p.slot){
  const group=new T.Group();weaponParts12(dressed,p,group,false);
  return bake(group,false);
 }
 return gearedPawn(dressed,null,p.slot);
}
function baseItem12(id,s){
 const sword=id===-2,level=Math.min(12,s[sword?'blade':'coat']+1);
 return {id,level,tier:Math.min(4,Math.floor(level/3)),name:sword?'Steel sword':'Chain mail',slot:sword?0:3,weapon:sword?0:null};
}
function fitted12(r){
 return r.pattern||(r.id==='blade'?baseItem12(-2,state):r.id==='coat'?baseItem12(-3,state):null);
}

// The preview and the rack share the Android software rasterizer. No extra WebGL context.
function studio12(mesh,canvas,p){
 const geo=mesh.geometry;geo.computeBoundingBox();
 const middle=geo.boundingBox.getCenter(new V()),extent=geo.boundingBox.getSize(new V());
 geo.translate(-middle.x,-middle.y,-middle.z);
 const r=Math.hypot(extent.x,extent.z),w=canvas.width,h=canvas.height;
 const tilt=!p.slot?[.56,.49,.58,-.52,.35,.57][p.weapon]:0;
 const a=Math.abs(Math.cos(tilt)),b=Math.abs(Math.sin(tilt));
 const half=.55*Math.max(a*extent.y+b*r,(b*extent.y+a*r)*h/w);
 const camera=new T.OrthographicCamera(-half*w/h,half*w/h,half,-half,.1,15);
 camera.position.set(0,0,6);camera.lookAt(0,0,0);
 const ctx=canvas.getContext('2d',{willReadFrequently:/Android/.test(navigator.userAgent)}),image=new ImageData(w,h);
 return angle=>{
  mesh.rotation.set(p.slot?.16:0,angle,tilt,'ZXY');
  paintArmor42(mesh,camera,image);ctx.putImageData(image,0,0);
 };
}
function token12(p){
 return '<i class="hrSeal model12" style="--hue:'+heroColors[p.tier]+'"><canvas width="1" height="1" data-item12="'+p.id+'" data-grade="'+(p.level||0)+'" aria-hidden="true"></canvas></i>';
}
const prints12=new Map();
function print12(c){
 const id=Number(c.dataset.item12),p=heroCatalog[id]||{...baseItem12(id,state),level:Number(c.dataset.grade)};
 const key=[id,p.level,typeof vow189==='function'&&vow189(state,p)?.vow189?.length,p.set==null?'':gearPaint(dress12(state,p),p.slot,0),typeof awakened13==='function'?awakened13(state,id):0].join(':');
 let source=prints12.get(key);
 if(!source){
  const model=sample12(p,state);
  source=document.createElement('canvas');source.width=source.height=148;
  studio12(model,source,p)(p.slot?-.34:.23);
  model.geometry.dispose();
  prints12.set(key,source);
  if(prints12.size>64)prints12.delete(prints12.keys().next().value);
 }
 c.width=c.height=148;c.getContext('2d').drawImage(source,0,0);c.dataset.ready='1';
}
function observeRack12(){
 const pending=new Set();let frame=0;
 function consume(){
  frame=0;const begin=performance.now();
  for(const c of pending){
   pending.delete(c);
   if(!c.isConnected)continue;
   print12(c);visible.unobserve(c);
   if(performance.now()-begin>5)break;
  }
  if(pending.size)frame=requestAnimationFrame(consume);
 }
 const visible=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(e.isIntersecting&&e.target.isConnected)pending.add(e.target);else pending.delete(e.target);
  }
  if(pending.size&&!frame)frame=requestAnimationFrame(consume);
 },{rootMargin:'45px'});
 const watch=(nodes,added)=>{
  for(const node of nodes)if(node.nodeType===1){
   const process=c=>{
    if(added)visible.observe(c);else{visible.unobserve(c);pending.delete(c)}
   };
   if(node.matches('canvas[data-item12]'))process(node);
   node.querySelectorAll('canvas[data-item12]').forEach(process);
  }
 };
 new MutationObserver(records=>{
  for(const r of records){watch(r.removedNodes,false);watch(r.addedNodes,true)}
 }).observe(document.getElementById('modal'),{subtree:true,childList:true});
}
observeRack12();
function bench12(p,inspect=false){
 const label=p.slot?heroSlots[p.slot]:typeof style189==='function'&&style189(p)===6?'Crossbow':heroWeapons[p.weapon][0];
 return '<div class="atelier12"><div class="stand12"><canvas width="328" height="258" tabindex="0" class="piece12" aria-label="Rotate '+p.name+'"></canvas><small>'+label+'</small></div>'+
 '<div class="stand12"><canvas tabindex="0" '+(inspect?'id="gearTry" ':'')+'class="fit12" aria-label="Rotate fitted hero"></canvas><small>Try-on</small></div><span aria-hidden="true">↔</span></div>'+
 (!inspect&&typeof regaliaBadge13==='function'?regaliaBadge13(state,p):'');
}
function mountBench12(p,root){
 const canvas=root.querySelector('.piece12');
 if(!canvas)return;
 const item=sample12(p,state),draw=studio12(item,canvas,p);
 let angle=p.slot?-.34:.23,grip,frame;
 const render=()=>{frame=0;if(canvas.isConnected)draw(angle)};
 const turn=a=>{angle=a;if(!frame)frame=requestAnimationFrame(render)};
 canvas.addEventListener('contextrestored',render);
 render();
 if(/Android/.test(navigator.userAgent))frame=requestAnimationFrame(render);
 canvas.onpointerdown=e=>{
  if(e.button!==0||grip)return;
  canvas.setPointerCapture(e.pointerId);grip={id:e.pointerId,x:e.clientX,a:angle};
 };
 canvas.onpointermove=e=>{if(grip?.id===e.pointerId)turn(grip.a+(e.clientX-grip.x)*.031)};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(grip?.id===e.pointerId)grip=null};
 canvas.onkeydown=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();turn(angle+(e.key==='ArrowLeft'?-1:1)*.34);
 };
 mountMirror(root.querySelector('.fit12'),dress12(state,p));
 const watcher=new MutationObserver(()=>{
  if(canvas.isConnected)return;
  watcher.disconnect();canvas.removeEventListener('contextrestored',render);cancelAnimationFrame(frame);item.geometry.dispose();
 });
 watcher.observe(modal,{subtree:true,childList:true});
}

