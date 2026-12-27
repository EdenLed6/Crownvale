'use strict';
// Shared livery for the city portrait, dressing mirror, travel, combat and epilogues.
// Main plate, cloak and trim for each family in heroSets.
const gearDyes=[
 [0x378a61,0x194b3f,0xffd47a],[0x4ca4c1,0x25406a,0xffddd2],[0x8192a8,0x493338,0xe2b878],
 [0xeda436,0x7f4034,0xffeeac],[0xbd6045,0x601f2b,0xfed592],[0x458480,0x37234f,0xa8f7bc],
 [0x9adbff,0x355880,0xe2faff],[0x97674d,0x383548,0xffcb5c],[0x8261d8,0x281e49,0xffbc85],
 [0x21649a,0x121c47,0x78f5e6],[0xb55d95,0x4f234f,0xd6f67a],[0xc59158,0x46324f,0xffee87],
 [0xf6bf58,0x8e172b,0xffefc4],[0xde5934,0x491531,0xffb721],[0xb6a1e1,0x19334e,0x69f5e9]
];
function gearPaint(s,slot,fallback,channel=0){
 const p=heroCatalog[heroKit(s)?.wear[slot]];
 if(p&&s.master7&&typeof masterIndex7==='function'){
  const n=masterIndex7(s,p.id);
  if(n!==undefined)return [wardColors7[n>>1],0x233741,0xffdd77][channel];
 }
 return p?gearDyes[p.set][channel]:fallback;
}
const gearHex=n=>'#'+n.toString(16).padStart(6,'0');
const heirColors5=[0xffa514,0xec4331,0x80edff,0x4ddd9d,0xf6ede0,0xffdc4d];
function heirIndex5(s){return typeof callingKit5==='function'?callingKit5(s)?.item??-1:-1}
function heirMark5(s){
 const k=heirIndex5(s);
 if(k<0)return '';
 const d=['M17 8H23L24 15H16ZM18 8V6H22V8','M15 8L20 6L25 8L24 13L20 16L16 13Z','M14 6L20 10L26 6L24 12L20 15L16 12Z','M20 5L25 10L20 16L15 10Z','M13 5L20 11L27 5L25 13L20 15L15 13Z','M13 6L17 9L20 4L23 9L27 6L25 14H15Z'];
 return '<path stroke="#422d21" d="'+d[k]+'" fill="'+gearHex(heirColors5[k])+'"/>';
}
function gearPortrait(s){
 const ids=heroKit(s)?.wear||heroLayout().wear;
 const dye=(i,c,k=0)=>gearHex(gearPaint(s,i,c,k));
 const head=dye(2,0x9ebfd8),trim=dye(2,0xffbb42,2),plume=dye(2,0xd53536,1);
 const mail=dye(3,s.coat?0x768597:0x637f9b),gem=dye(7,0xf8c451);
 const weapon=dye(0,s.blade?0xf6b355:0xe8f6ff),buckler=dye(1,0x7c2534),grip=dye(5,0x4b3a43);
 const silhouette=[
  'M2 8L6 12L10 27L13 27L13 29L5 31L5 29L7 28L2 14Z',
  'M1 10L8 8L11 16L6 15L10 31L7 32L4 16L0 18Z',
  'M2 4L7 11L5 14L10 31L8 32L3 15L.5 13Z',
  'M1 9Q14 19 7 33L5 32Q10 19 1 9ZM1 10L6 32L4 29Z',
  'M2 17L6 20L10 31L7 32L3 22ZM38 17L34 20L30 31L33 32L37 22Z',
  'M2 6L8 10L6 14L10 31L8 32L3 15L.5 13Z'
 ][heroWeapon(s)];
 const relics=typeof relicDye42==='function'?[0,1].map(i=>{
  const col=relicDye42(s,i);
  return col===null?'':'<circle cx="'+(i?30:10)+'" cy="34" r="3.4" fill="'+gearHex(col)+'" stroke="#ffdd87"/>';
 }).join(''):'';
 const accents=[4,6].map((slot,i)=>ids[slot]<0?'':'<path fill="'+dye(slot,0)+'" d="M'+(i?32:5)+' 27l2 3-2 3-2-3Z"/>').join('');
 return '<i class="knight gearFace"><svg viewBox="0 0 40 40" aria-hidden="true">'+
  '<circle cx="20" cy="20" r="20" fill="#18303a"/><path fill="'+plume+'" d="M17 12Q12 2 30 0L27 3Q37 5 36 13Q27 6 22 12Z"/>'+
  '<path fill="'+mail+'" stroke="#111d26" d="M1 40L4 31Q8 25 20 24Q35 25 39 35L38 40Z"/>'+
  '<path fill="'+head+'" stroke="#152133" stroke-width="1.4" d="M8 18Q8 8 19 8Q30 8 30 20L29 26L19 32L9 26Z"/>'+
  '<path fill="#ffffff60" d="M10 18Q11 10 18 10L15 17Z"/><path fill="#131929" d="M8 18L31 17L30 22L20 25L8 22Z"/>'+
  '<path fill="'+trim+'" d="M7 16L18 15L20 8L22 15L31 15V18H22L20 30L18 18L7 19Z"/>'+
  '<path fill="#f8ffff" d="M10 20L16 20V22ZM24 20L29 19L24 22Z"/>'+
  '<path fill="'+weapon+'" stroke="#112133" d="'+silhouette+'"/><circle fill="'+grip+'" cx="9" cy="33" r="4"/>'+
  (ids[1]>=0?'<path d="M26 28L34 25L41 28L35 40H28Z" fill="'+buckler+'" stroke="'+dye(1,0xdab371,2)+'" stroke-width="2"/>':'')+
  '<path fill="'+gem+'" d="M16 33L20 31L24 33L20 39Z"/>' +accents+relics+heirMark5(s)+'</svg></i>';
}

// Mirrors use a single mesh. Field and ending scenes have an articulated arm.
function gearedPawn(s,rig,only=-1){
 const model=new T.Group(),arm=new T.Group(),ids=heroKit(s)?.wear||heroLayout().wear;
 const sample=only<0?null:new T.Group();
 const layer=(slot,target=model)=>slot===only?sample:target;
 const family=i=>heroCatalog[ids[i]]?.set??-1;
 const paint=(i,c,k=0)=>gearPaint(s,i,c,k);
 const blade=heroWeapon(s);
 const cloth=paint(3,0xa21e35,1),plate=paint(3,s.coat?0x6c839e:0x734633),rim=paint(3,0xf5b43c,2);
 const glove=paint(5,0x704138),boot=paint(4,0x493039),cuff=paint(5,0x322328,1);
 const cap=paint(2,0xc3dcea),brass=paint(2,0xffc045,2),crest=paint(2,0xd93240,1);
 const dark=0x222034,leather=0x502b28;
 // Legs, buckled boots, split cape and layered pauldrons.
 for(const d of [-1,1]){
  const x=.117*d;
  box3(model,dark,x,.309,0,.172,.212,.169).rotation.z=d*.075;
  blob(model,plate,x,.251,.062,.102,.097,.079);
  box3(model,rim,x,.256,.131,.103,.019,.017);
  post(layer(4),boot,x,.148,0,.113,.206);
  box3(layer(4),boot,x,.093,.046,.194,.134,.28);
  box3(layer(4),dark,x,.035,.046,.2,.05,.286);
  if(ids[4]>=0){
   const cut=family(4);
   for(let k=0;k<1+cut%3;k++)box3(layer(4),paint(4,0,2),x,.12+k*.037,.1,.151,.018,.04);
   post(layer(4),paint(4,0,2),x,.234+cut*.004,0,.123,.046);
   box3(layer(4),paint(4,0,1),x,.103,.154,.19,.08,.082);
  }
  box3(layer(3),cloth,d*.132,.511,-.245,.268,.679,.061).rotation.x=.22;
  box3(layer(3),rim,d*.245,.514,-.246,.033,.673,.069).rotation.x=.22;
  blob(layer(3),dark,d*.276,.682,0,.158,.178,.17);
  blob(layer(3),plate,d*.278,.75,0,.196,.143,.198);
  if(ids[3]>=0||s.coat){
   blob(layer(3),rim,d*(.292+family(3)*.003),.785,0,.176,.12,.184);
   blob(layer(3),plate,d*.287,.804,.006,.172,.119,.17);
   if(family(3)%3===2)cone(layer(3),rim,d*.363,.888,0,.061,.162).rotation.z=-d*.27;
  }
  const jewel=typeof relicDye42==='function'?relicDye42(s,d<0?0:1):null;
  if(jewel!==null){
   blob(model,0xffd681,d*.285,.8,.155,.088,.088,.038);
   blob(model,jewel,d*.285,.8,.188,.063,.063,.035);
  }
  const limb=layer(5,d<0?arm:model);
  blob(limb,cuff,d*.334,.581,.009,.098,.117,.098);
  box3(limb,cuff,d*.351,.569,.09,.161,.18,.149).rotation.x=-.98;
  blob(limb,glove,d*.367,.545,.159,.108,.114,.114);
  blob(limb,glove,d*.296,.576,.206,.056,.061,.062);
  if(ids[5]>=0){
   for(let k=0;k<2+family(5)%3;k++)box3(limb,paint(5,0,2),d*(.294+k*.045),.54,.248,.028,.056,.037);
   post(limb,paint(5,0,2),d*.337,.602,.093,.119,.047);
   box3(limb,glove,d*.445,.545,.132,.052,.156+family(5)*.007,.148);
  }
 }
 post(layer(3),plate,0,.593,0,.252,.435);
 post(layer(3),leather,0,.436,0,.266,.084);
 box3(layer(3),rim,0,.436,.258,.117,.083,.035);
 box3(layer(3),leather,0,.436,.279,.067,.041,.014);
 for(const d of [-1,1])box3(layer(3),plate,d*.136,.369,.181,.176,.123,.052).rotation.z=d*.17;
 post(layer(3),cloth,0,.808,0,.237,.106);
 for(const d of [-1,1])box3(layer(3),rim,d*.09,.698,.229,.038,.236,.033).rotation.z=-d*.87;

 if(ids[7]>=0){
  const pendant=layer(7),set=family(7);
  for(const d of [-1,1]){
   rail12(pendant,paint(7,0,2),d*.149,.804,0,.654,.024,.262);
   box3(pendant,paint(7,0,2),0,.644,.271*d,.13,.13,.054).rotation.z=PI/4+set%3*.38;
   piece3(pendant,roundGeo,paint(7,0),0,.644,.317*d,.074,.086+set*.004,.074);
  }
 }
 if(ids[6]>=0){
  const band=layer(6,arm),n=8+family(6)%5,r=.115+family(6)*.0009;
  for(let k=0;k<n;k++){
   const a=k*PI*2/n,b=(k+1)*PI*2/n;
   rail12(band,paint(6,0,2),-.371+r*Math.cos(a),.537+r*Math.sin(a),-.371+r*Math.cos(b),.537+r*Math.sin(b),.032,.183);
  }
  jewel12(band,paint(6,0),-.488,.55,.197,.062);
 }
 // Visor, cheek guards and five distinct crest silhouettes.
 post(layer(2),cap,0,1.029,0,.268,.308);
 blob(layer(2),cap,0,1.145,0,.274,.176,.274);
 post(layer(2),dark,0,1.039,0,.28,.088);
 post(layer(2),brass,0,1.098,0,.286,.035);
 box3(layer(2),brass,0,1.028,.27,.044,.255,.041);
 for(const d of [-1,1]){
  box3(layer(2),0xf2ffff,d*.093,1.041,.264,.076,.022,.017).rotation.z=d*.11;
  box3(layer(2),cap,d*.145,.942,.205,.137,.144,.057).rotation.y=d*.49;
  for(let i=0;i<2;i++)box3(layer(2),dark,d*(.093+i*.038),.947,.258-i*.019,.014,.055,.014).rotation.y=d*.49;
 }
 const heir=heirIndex5(s),metal=heirColors5[heir];
 if(heir>=0){
  post(model,metal,0,1.14,0,.294,.055);
  if(heir===0){
   box3(model,brass,.426,.42,.19,.15,.26,.15);
   box3(model,metal,.426,.42,.19,.165,.158,.165);
   cone(model,dark,.426,.56,.19,.136,.112);
  }
  if(heir===1)for(const d of [-1,1])cone(model,metal,d*.348,.915,0,.125,.26).rotation.z=-d*.46;
  if(heir===2)for(const d of [-1,1])for(let n=0;n<3;n++)box3(model,metal,d*.226,.15+n*.047,-n*.036,.09,.046,.25).rotation.x=.47;
  if(heir===3)box3(model,metal,0,.731,.234,.153,.153,.058).rotation.z=.785;
  if(heir===4)for(const d of [-1,1])cone(model,metal,d*.31,1.32,0,.11,.409).rotation.z=-d*.56;
  if(heir===5)for(let i=0;i<9;i++)cone(model,metal,.268*Math.cos(i*.698),1.255,.268*Math.sin(i*.698),.068,.244);
 }
 const helm=family(2);
 if(helm>=0)for(const d of [-1,1])box3(layer(2),brass,d*.184,.98,.222,.029,.103+.005*helm,.045).rotation.z=-d*.13;
 if(helm<0||helm%5===0){
  blob(layer(2),crest,0,1.317,-.099,.091,.143,.236);
  blob(layer(2),helm<0?0xff4530:paint(2,0),0,1.32,-.276,.087,.105,.194).rotation.x=-.4;
 }else if(helm%5===1){
  for(const d of [-1,1])for(let j=0;j<3;j++)cone(layer(2),j===1?crest:brass,d*(.25+.024*j),1.202+j*.044,-j*.069,.061,.263).rotation.z=-d*.581;
 }else if(helm%5===2){
  post(layer(2),crest,0,1.179,0,.292,.086);
  for(let i=0;i<7;i++)cone(layer(2),brass,.231*Math.cos(i*.898),1.276,.231*Math.sin(i*.898),.073,.229);
 }else if(helm%5===3){
  cone(layer(2),crest,0,1.288,0,.362,.406).rotation.x=-.28;
  post(layer(2),brass,0,1.129,0,.328,.046);
 }else{
  for(const d of [-1,1])cone(layer(2),brass,d*.257,1.199,0,.1,.368).rotation.z=-d*.48;
  box3(layer(2),crest,0,1.286,0,.08,.132,.466);
 }
 const shield=family(1);
 if(shield>=0){
  const disc=new T.Group(),stowed=blade>=3;
  shield12(disc,[0,1,2].map(k=>paint(1,0,k)),shield);
  if(!sample){
   disc.position.set(stowed?0:.342,stowed?.552:.547,stowed?-.322:.286);
   disc.rotation.y=stowed?PI:.218;
  }
  layer(1).add(disc);
 }
 if(sample)return bake(sample,false);
 const weapon=heroCatalog[ids[0]]||{id:-2,weapon:0,level:s.blade};
 weaponParts12(s,weapon,arm,true,model);
 if(rig){
  rig.arm=new T.Group();rig.arm.position.set(-.3,.67,0);
  // The pivot owns one batched mesh so resetting the scene releases its geometry.
  const moving=bake(arm,false);
  moving.position.set(.3,-.67,0);rig.arm.add(moving);
 }else model.add(arm);
 return bake(model,false);
}


// A single reusable off-screen target avoids another WebGL context. Draw on demand.
let gearTarget;
function mountMirror(canvas,hero){
 const stage=new T.Scene();let model=gearedPawn(hero);
 const n=256,camera=new T.OrthographicCamera(-.814,.814,.97,-.97,.1,14);
 const h=306,buffer=new Uint8Array(n*h*4),image=new ImageData(n,h);
 const key=new T.DirectionalLight(0xffefd0,2.24),rim=new T.DirectionalLight(0x98d8ff,2);
 key.position.set(-4,6,4);rim.position.set(3,4,-4);
 stage.add(model,key,rim,new T.HemisphereLight(0xfff5e7,0xe4bdad,1.82));
 camera.position.set(0,1.27,5);camera.lookAt(0,.788,0);
 canvas.width=n;canvas.height=h;
 const android=/Android/.test(navigator.userAgent);
 const ctx=canvas.getContext('2d',{willReadFrequently:android});
 const fitting=canvas.classList.contains("fit12");
 let angle=fitting?.29:hrPage.pose??.29,frame=0,grip;
 function visiblePixels(){
  let covered=0;
  for(let i=3;i<buffer.length;i+=4)if(buffer[i]>32&&++covered>1024)return true;
  return false;
 }
 function draw(){
  frame=0;
  if(!canvas.isConnected||graphicsLost)return;
  model.rotation.y=angle;
  if(android){
   paintArmor42(model,camera,image);ctx.putImageData(image,0,0);
   return;
  }
  gearTarget??=new T.WebGLRenderTarget(n,h,{colorSpace:T.SRGBColorSpace,samples:2});
  const prior=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),shadows=renderer.shadowMap.needsUpdate;
  try{
   renderer.shadowMap.needsUpdate=false;
   renderer.setClearAlpha(0);renderer.setRenderTarget(gearTarget);
   renderer.render(stage,camera);renderer.readRenderTargetPixels(gearTarget,0,0,n,h,buffer);
   // Some Android WebViews return an empty first multisample resolve.
   if(!visiblePixels()){
    renderer.setRenderTarget(prior);gearTarget.dispose();
    gearTarget=new T.WebGLRenderTarget(n,h,{colorSpace:T.SRGBColorSpace});
    renderer.setRenderTarget(gearTarget);renderer.render(stage,camera);
    renderer.readRenderTargetPixels(gearTarget,0,0,n,h,buffer);
   }
  }finally{
   renderer.setRenderTarget(prior);renderer.setClearAlpha(alpha);renderer.shadowMap.needsUpdate=shadows;
  }
  if(!visiblePixels())paintArmor42(model,camera,image);
  else for(let y=0;y<h;y++)image.data.set(buffer.subarray(y*n*4,(y+1)*n*4),(h-y-1)*n*4);
  ctx.putImageData(image,0,0);
 }
 draw();
 canvas.refreshHeirloom=()=>{
  const previous=model;
  model=gearedPawn(hero);stage.remove(previous);previous.geometry.dispose();stage.add(model);draw();
 };
 // Present once more after WebView has committed the first composited layer.
 if(android)frame=requestAnimationFrame(draw);
 const surface=renderer.domElement;
 surface.addEventListener('webglcontextrestored',draw);
 canvas.addEventListener('contextrestored',draw);
 const watcher=new MutationObserver(()=>{
  if(canvas.isConnected)return;
  watcher.disconnect();canvas.removeEventListener('contextrestored',draw);surface.removeEventListener('webglcontextrestored',draw);cancelAnimationFrame(frame);model.geometry.dispose();
 });
 watcher.observe(modal,{childList:true,subtree:true});
 function pose(next){
  angle=next;if(!fitting)hrPage.pose=next;
  if(!frame)frame=requestAnimationFrame(draw);
 }
 canvas.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.onpointerdown=e=>{
  if(e.button!==0||grip)return;
  canvas.setPointerCapture(e.pointerId);
  grip={id:e.pointerId,start:e.clientX,angle};
 };
 canvas.onpointermove=e=>{
  if(grip?.id===e.pointerId)pose(grip.angle+(e.clientX-grip.start)*.025);
 };
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(grip?.id===e.pointerId)grip=null};
 canvas.onkeydown=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();pose(angle+(e.key==='ArrowLeft'?-1:1)*.32);
 };
}
function gearBase(s,slot){
 if(slot!==0&&slot!==3)return;
 const sword=slot===0,level=sword?s.blade:s.coat;
 if(!level)return;
 return {id:sword?-2:-3,slot,level,weapon:sword?0:null,tier:Math.min(4,Math.floor(level/3)),
  name:(sword?'Steel sword':'Chain mail')+' '+level};
}
function gearWardrobe(worn,h,kit){
 const pieces=h.bag.map(v=>heroCatalog[v.id]);
 for(const i of [0,3]){
  const p=gearBase(state,i);if(p)pieces.push(p);
 }
 const tips=pieces.length?'Drag to equip · Tap to compare':'Win an expedition for your first weapon';
 const rack=pieces.map(p=>{
  const on=kit.wear[p.slot]===(p.level?-1:p.id);
  const mark=p.level?'Lv '+p.level:state.master7&&masterIndex7(state,p.id)!==undefined?'♛':state.shell9?.favorites.includes('g'+p.id)?'♥':hrRoman[p.tier];
  return '<button type="button" data-gear="'+p.id+'" aria-label="'+p.name+' · '+heroSlots[p.slot]+(on?' worn':'')+'" class="gearTile'+(on?' worn':'')+'">'+
   heroToken(p,p.slot)+'<b>'+(on?'✓':mark)+'</b></button>';
 }).join('');
 return '<div class="gearDesk"><div class="hrSlots gearStage">'+
  '<div class="gearGlass"><canvas id="wearModel" tabindex="0" aria-label="Rotate your hero by dragging or using arrow keys"></canvas><span aria-hidden="true"><svg viewBox="0 0 60 12"><path d="M1 2Q30 18 59 2M7 1L1 2L4 8M53 1L59 2L56 8" stroke="#ffdc8b" stroke-width="1.7" fill="none"/></svg></span></div>'+
  worn+'</div><div class="gearBench">'+
  (pieces.length?'<div class="gearNote" role="status">'+tips+'</div><div class="gearTray">'+
   '<button aria-label="Previous gear" type="button">‹</button><div class="gearRack">'+rack+'</div><button aria-label="Next gear" type="button">›</button></div>':'')+
  (typeof birdPanel209==='function'?birdPanel209(state):'')+'</div></div>';
}
function mountGear(){
 const canvas=$('wearModel');
 mountMirror(canvas,state);
 // Chromium may drop the next synthetic click after a flick. Commit stationary
 // touches once, only when the finger lifts inside the original control.
 const book=canvas.closest('.hrBook');
 let finger;
 book.addEventListener('touchstart',e=>{
  const b=e.target.closest('button'),t=e.touches[0];
  finger=e.touches.length===1&&b?{b,x:t.clientX,y:t.clientY}:null;
 },{passive:true});
 book.addEventListener('touchend',e=>{
  const end=e.changedTouches[0],start=finger;finger=null;
  if(!start||!end||e.defaultPrevented||!e.cancelable||e.touches.length||start.b.disabled)return;
  if(Math.hypot(start.x-end.clientX,start.y-end.clientY)>6||!start.b.contains(document.elementFromPoint(end.clientX,end.clientY)))return;
  e.preventDefault();start.b.click();
 },{passive:false});
 const rack=modal.querySelector('.gearRack');
 if(!rack)return;
 const tray=rack.parentElement,desk=tray.closest('.gearDesk'),note=desk.querySelector('.gearNote');
 const hint=note.textContent,slots=Array.from(desk.querySelectorAll('.hrSlot'));
 const previous=tray.firstElementChild,next=tray.lastElementChild;
 function arrows(){
  previous.disabled=rack.scrollLeft<2;
  next.disabled=rack.scrollLeft+rack.clientWidth>=rack.scrollWidth-2;
  hrPage.offset=rack.scrollLeft;
 }
 function slide(dir){rack.scrollLeft+=dir*Math.max(1,Math.floor(rack.clientWidth/54))*54;arrows()}
 previous.onclick=()=>slide(-1);next.onclick=()=>slide(1);
 rack.onscroll=arrows;
 rack.scrollLeft=hrPage.offset||0;
 arrows();
 const observer=new ResizeObserver(arrows);
 observer.observe(rack);
 const lifetime=new MutationObserver(()=>{
  if(rack.isConnected)return;
  lifetime.disconnect();observer.disconnect();if(grip)clearDrag();
 });
 lifetime.observe(modal,{childList:true,subtree:true});
 const subject=id=>id<0?gearBase(state,id===-2?0:3):heroCatalog[id];
 function commit(p){
  const city=state,wear=heroKit(city)?.wear;
  if(city.journey||!wear||!rack.isConnected||modal.hidden)return;
  const old=wear[p.slot],id=p.level?-1:p.id;
  if(id===old){note.textContent='Worn · '+p.name;return}
  if(!heroChange(city,'equip',p.level?old:id))return;
  const scroll=modal.firstElementChild.scrollTop;
  hrPage.offset=rack.scrollLeft;
  save();screen();heroPanel();
  modal.firstElementChild.scrollTop=scroll;
  modal.querySelector('.gearNote').textContent='Equipped · '+p.name;
 }
 let grip=null,skipTap=false;
 function clearDrag(){
  if(!grip)return;
  grip.ghost?.remove();grip.el.classList.remove('held');
  slots[grip.p.slot].classList.remove('gearMatch','gearOver');
  desk.classList.remove('gearOver');grip=null;
 }
 rack.onpointerdown=e=>{
  const el=e.target.closest('[data-gear]');
  if(grip||!el||e.button!==0||!e.isPrimary)return;
  skipTap=false;
  const p=subject(+el.dataset.gear);
  if(!p)return;
  el.setPointerCapture(e.pointerId);
  grip={x:e.clientX,y:e.clientY,id:e.pointerId,offset:rack.scrollLeft,p,el};
  note.textContent=p.name+' · '+heroSlots[p.slot];
  slots[p.slot].classList.add('gearMatch');
 };
 const target=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.gearGlass,.hrSlot');
 rack.onpointermove=e=>{
  if(grip?.id!==e.pointerId)return;
  const dx=e.clientX-grip.x,dy=e.clientY-grip.y;
  if(!grip.mode&&Math.hypot(dx,dy)>6){
   skipTap=true;
   grip.mode=Math.abs(dx)>Math.abs(dy)*1.6&&rack.scrollWidth>rack.clientWidth?'scroll':'wear';
  }
  if(!grip.mode)return;
  if(grip.mode==='scroll'&&Math.abs(dy)<28&&!target(e)){rack.scrollLeft=grip.offset-dx;return}
  grip.mode='wear';
  if(!grip.ghost){
   const ghost=grip.ghost=document.createElement('div');
   ghost.className='gearGhost';ghost.innerHTML=heroToken(grip.p,grip.p.slot);
   modal.append(ghost);grip.el.classList.add('held');
  }
  grip.ghost.style.transform='translate('+(e.clientX-26)+'px,'+(e.clientY-53)+'px)';
  const drop=target(e);
  slots[grip.p.slot].classList.toggle('gearOver',drop===slots[grip.p.slot]);
  desk.classList.toggle('gearOver',drop?.classList.contains('gearGlass')||false);
 };
 rack.onpointerup=rack.onpointercancel=rack.onlostpointercapture=e=>{
  if(grip?.id!==e.pointerId)return;
  const {p,mode}=grip,drop=e.type==='pointerup'&&mode==='wear'?target(e):null;
  clearDrag();note.textContent=hint;
  if(!drop)return;
  if(drop===slots[p.slot]||drop.classList.contains('gearGlass'))commit(p);
  else note.textContent='Use '+heroSlots[p.slot]+' · '+p.name;
 };
 rack.addEventListener('touchend',e=>{if(skipTap&&e.cancelable)e.preventDefault()},{passive:false});
 rack.onclick=e=>{
  const el=e.target.closest('[data-gear]');
  if(!el||skipTap&&e.detail)return;
  const p=subject(+el.dataset.gear);
  if(!p)return;
  if(p.level){
   note.textContent=p.name+' · All kits +'+(p.slot?18:6)*p.level+(p.slot?' HP':' ATK');
   return;
  }
  hrPage.offset=rack.scrollLeft;hrPage.origin='home';heroInspect(p.id);
 };
}


// Rasterize the equipped mesh into the wardrobe buffer when WebView cannot
// resolve a WebGL target. The same geometry, camera and rotation drive both paths.
function paintArmor42(model,camera,image){
 const {width:w,height:h,data}=image,depth=new Float32Array(w*h).fill(Infinity);
 const {position,color}=model.geometry.attributes;
 camera.updateMatrixWorld();model.updateMatrixWorld();
 const m=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(model.matrixWorld);
 const a=new V(),b=new V(),c=new V(),normal=new V(),edge=new V(),rgb=new T.Color();
 const key=new V(-4,6,4).normalize(),rim=new V(3,4,-4).normalize();
 function project(v){
  v.applyMatrix4(m);v.x=(v.x+1)*w*.5;v.y=(1-v.y)*h*.5;
 }
 data.fill(0);
 for(let i=0;i<position.count;i+=3){
  a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1);c.fromBufferAttribute(position,i+2);
  normal.subVectors(b,a).cross(edge.subVectors(c,a)).normalize().applyQuaternion(model.quaternion);
  project(a);project(b);project(c);
  const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,det=bx*cy-by*cx;
  if(det>=-.00001)continue;
  const left=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),right=Math.min(w-1,Math.ceil(Math.max(a.x,b.x,c.x)));
  const top=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),bottom=Math.min(h-1,Math.ceil(Math.max(a.y,b.y,c.y)));
  const shade=.57+normal.y*.1,l=Math.max(0,normal.dot(key))*.8,r=Math.max(0,normal.dot(rim))*.72;
  rgb.setRGB(color.getX(i)*(shade+l+r*.41),color.getY(i)*(shade+l*.92+r*.78),color.getZ(i)*(shade+l*.79+r)).convertLinearToSRGB();
  for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
   const px=x+.5-a.x,py=y+.5-a.y,u=(px*cy-py*cx)/det,v=(py*bx-px*by)/det;
   if(u<0||v<0||u+v>1)continue;
   const z=a.z+u*(b.z-a.z)+v*(c.z-a.z),k=y*w+x;
   if(depth[k]<=z)continue;
   depth[k]=z;data[4*k]=255*rgb.r;data[4*k+1]=255*rgb.g;data[4*k+2]=255*rgb.b;data[4*k+3]=255;
  }
 }
}
