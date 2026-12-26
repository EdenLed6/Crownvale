'use strict';
// Local inventory goes through the existing stock ledger. No persistent site data.
const provinceSites=[
 ['glade','thicket','bakery','inn','ridge','cellar','den'],
 ['mesa','ravine','apothecary','inn','chapel','apothecary','abbey'],
 ['pass','glacier','quarry','inn','ridge','quarry','abbey'],
 ['caldera','bastion','forge','inn','bastion','forge','throne']
];
const siteCaches=['bakery','wharf','apothecary','quarry','forge','apothecary','quarry','archive','bakery','wharf','forge','archive'];
function placeSiteStock(id,rooms,visits){
 // Preserve ledger indices and keep the centre lanes free. New journeys
 // follow the long axis of each workshop and rotate the workstations.
 const {cache,entry}=rooms,plan=hallPlan(cache,id);
 const stations=[
  [[-2.95,-1.58],[2.38,-1.46],[1.47,2.04],[-2.42,1.79]],
  [[-3.25,1.59],[2.84,-1.22],[2.36,1.82],[-1.56,-1.41]],
  [[-3.11,-1.68],[2.42,-2.33],[3.01,1.41],[-1.58,2.64]],
  [[3.13,-1.32],[-1.63,-1.48],[-3.21,1.39],[1.72,1.94]]
 ][id];
 cache.nodes.forEach((node,i)=>{
  const [a,b]=stations[(i+Math.floor(visits/2))%4];
  const [x,z]=plan.depth[0]>plan.depth[1]&&id!==2?[b,a]:[a,b];
  node.x=visits%2?-x:x;node.z=z;
 });
 const trail=[
  [[-3,1],[3,1],[-3,-2.9]],
  [[2.69,2.01],[-2.1,-2.7],[3.3,-1.6]],
  [[-1.81,-3.34],[3.5,-1.72],[-3,1.5]],
  [[2.09,-2.81],[-3.31,1.52],[-2.97,-1.43]]
 ][id];
 trail.forEach(([x,z],i)=>Object.assign(entry.nodes[i],{x:visits%2?-x:x,z:visits%4>1?-z:z}));
}
function siteOf(j,r=current(j)){
 if(!j.saga)return provinceSites[j.id]?.[sceneKinds.indexOf(r.kind)]||'abbey';
 const i=j.saga.region;
 if(r.kind==='cache'||r.kind==='vault')return siteCaches[i];
 if(r.kind==='camp')return 'inn';
 return sagaOutdoor(r,sagaStyles[i])?['thicket','wharf','mesa','pass','caldera','bog','glacier','','glade','wharf'][i]:'abbey';
}
const openSites=new Set(['glade','thicket','ridge','den','ravine','mesa','pass','glacier','caldera','bog','wharf','quarry']);
const fieldHulls=new WeakMap();
function sitePlan(j,r,plan){
 const site=siteOf(j,r);
 if(!openSites.has(site))return plan;
 let hull=fieldHulls.get(r);
 if(hull?.source===plan&&hull.site===site)return hull;
 // A broad clearing, a narrow waist or a scalloped escarpment. All keep
 // the central radius clear for stock and the four approaches unobstructed.
 const phase=1.37*plan.province+.83*r.gx-.68*r.gy,outline=[];
 const pinch=['ravine','pass','ridge','wharf'].includes(site),lobes=['quarry','caldera','den'].includes(site)?6:3;
 for(let i=0;i<64;i++){
  const a=i*Math.PI/32,x=Math.cos(a),z=Math.sin(a);
  const w=5+.46*Math.sin(a*lobes+phase)+.19*Math.sin(a*7-phase)+(pinch?-.61*Math.cos(2*a):0);
  const radius=Math.max(4.49,Math.min(w,5/Math.max(Math.abs(x),Math.abs(z))));
  outline.push([radius*x,radius*z]);
 }
 hull={...plan,source:plan,site,outline};fieldHulls.set(r,hull);return hull;
}
function siteClip(hull,n){
 const angle=Math.atan2(n.z,n.x)*32/Math.PI+64,index=Math.floor(angle);
 const [x,z]=hull.outline[index%64],[u,v]=hull.outline[(index+1)%64];
 const ratio=(n.x*(v-z)-n.z*(u-x))/(x*v-z*u);
 if(ratio>1){n.x/=ratio;n.z/=ratio}
}
const siteProduce={
 bakery:{wood:'firewood',stone:'millstone',food:'flour'},
 inn:{wood:'firewood',food:'bread'},
 apothecary:{wood:'crate',stone:'tablet',food:'elixir'},
 quarry:{wood:'timber',stone:'silver',food:'bread'},
 forge:{wood:'firewood',stone:'slag',food:'fish'},
 den:{stone:'rock'},glacier:{food:'fish'},ravine:{food:'grain'}
};
const siteGoods={
 millstone:['Cracked millstone','Salvage',1.28],
 flour:['Rye loaves','Pack',1.55],
 elixir:['Tonic still','Decant',1.65],
 silver:['Silver vein','Mine',1.72],
 slag:['Banked coals','Rake',1.47]
};
function siteSupply(j,n){
 const kind=siteProduce[siteOf(j)]?.[n.t];
 if(!kind)return;
 const [name,action,height]=siteGoods[kind]||roomSources[kind];
 return {kind,name,action,height:height+(siteGoods[kind]?0:.54)};
}
const siteReceipts=new WeakMap();
function siteBonusLabel(n){return siteReceipts.get(n)||''}
function siteYield(s,j,n,c){
 if(!j.rooms||!n.stock)return;
 if(j.saga&&n.t==='chest'&&!n.reserve){
  const local={bakery:'food',quarry:'stone',apothecary:'gold',forge:'wood',wharf:'food',archive:'gold'}[siteOf(j)];
  if(local)c[local]+=2;
 }
 const kind=siteSupply(j,n)?.kind;
 let label;
 if(kind==='flour'){c.food+=3;label='Rye'}
 if(kind==='elixir'){s.potion++;label='+1 tonic'}
 if(kind==='silver'){c.gold+=2;label='Silver +2 gold'}
 if(kind==='slag'){c.wood+=3;label='Fuel +3 wood'}
 if(label)siteReceipts.set(n,' · '+label);
}
function siteBottle(g,x,y,z,col,r){
 blob(g,col,x,y+r,z,r,r*1.12,r);
 post(g,col,x,y+r*2.16,z,r*.42,r);
 post(g,0xffda89,x,y+r*2.69,z,r*.46,r*.24);
 blob(g,0xe0fff2,x-r*.51,y+r*1.44,z+r*.7,r*.15,r*.28,r*.18);
}
function siteLoaf(g,x,y,z){
 blob(g,0xe59036,x,y,z,.216,.164,.408);
 for(let k=-1;k<=1;k++)box3(g,0xffdc76,x,y+.134,z+k*.147,.22,.045,.048).rotation.y=.31;
}
function siteCargo(g,kind,s){
 if(!siteGoods[kind])return false;
 if(kind==='millstone'){
  post(g,0x807572,0,.224,0,.647,.387);
  post(g,0xd7bc98,0,.478,0,.606,.134);
  post(g,0x513c41,0,.558,0,.136,.086);
  for(let i=0;i<8;i++){
   const a=i*PI/4;
   box3(g,0x998174,.367*Math.sin(a),.551,.367*Math.cos(a),.045,.023,.41).rotation.y=a+.3;
  }
 }else if(kind==='elixir'){
  post(g,0x764128,0,.254,0,.54,.492);
  for(const y of [.106,.397])post(g,0xe79c3c,0,y,0,.568,.074);
  siteBottle(g,-.22,.51,0,0x51e3bd,.253);
  siteBottle(g,.25,.51,.13,0xcf51de,.197);
 }else if(kind==='flour'){
  box3(g,0x944824,0,.29,0,1.34,.55,.91);
  box3(g,0xc78b41,0,.581,0,1.41,.082,.985);
  box3(g,0xedcb9e,0,.632,0,1.04,.035,.99);
  for(let k=-1;k<=1;k++)siteLoaf(g,k*.414,.796,0);
  siteLoaf(g,.173,1.026,.067);
 }else if(kind==='silver'){
  blob(g,s.rock,0,.29,0,.727,.47,.599);
  for(let i=-2;i<=2;i++)piece3(g,roundGeo,i%2?0xcbe5ff:0x93cafb,.258*i,.62,.18*Math.cos(i*4),.228,.592-.092*Math.abs(i),.207).rotation.z=-.235*i;
 }else{
  post(g,0x433642,0,.253,0,.58,.45);
  post(g,0xb86a37,0,.454,0,.596,.092);
  for(let k=0;k<11;k++)blob(g,k%3?0x352535:0xfd5912,.31*Math.sin(k*2),.57+(k%2)*.129,.297*Math.cos(k*2),.222,.209,.225);
 }
 return true;
}

// Paint continuous contour, worn trails and approach marks once per visit.
const sitePalette={
 glade:['#648748','#e5bf7a',0],thicket:['#396452','#cc9556',0],den:['#36514e','#8c7973',0],
 mesa:['#b97643','#f6cb80',2],ravine:['#954f37','#edab61',2],pass:['#95bccf','#617b9b',3],
 glacier:['#5e9ab8','#b1ddef',3],quarry:['#6c8295','#c0b19e',3],ridge:['#627a49','#ccb576',0],
 bog:['#49745a','#ad9563',5],caldera:['#5a3640','#bf6849',4],wharf:['#307589','#dbaf72',1]
};
function siteLandscape(j,plan,s,rock,metal,place,glow){
 const {site}=plan;
 const [earth,dust,r]=sitePalette[site==='ridge'&&j.id===2?'pass':site],climate=s.region==null?sagaStyles[r]:s;
 box3(rock,0x000000,0,-1.32,0,90,.25,90);
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=state.quality?1024:512;
 const c=canvas.getContext('2d'),scale=canvas.width/24;
 c.translate(canvas.width*.5,canvas.width*.5);c.scale(scale,scale);
 const gradient=c.createRadialGradient(0,0,.6,0,0,11.5);
 gradient.addColorStop(0,earth);gradient.addColorStop(.52,earth);gradient.addColorStop(1,'#13202a');
 c.fillStyle=gradient;c.fillRect(-12,-12,24,24);
 const oval=(x,z,w,d,a,hue)=>{
  c.beginPath();c.ellipse(x,z,w,d,a,0,2*PI);c.fillStyle=hue;c.fill();
 };
 for(let i=0;i<380;i++){
  const x=(rnd()-.5)*16,z=(rnd()-.5)*19;
  oval(x,z,.17+rnd()*.96,.12+rnd()*.49,Math.sin(x+z),i%3?'#ffe8920e':'#0c10271b');
 }
 if(site==='wharf'){
  for(let i=-13;i<=13;i++){
   c.fillStyle=i%3?'#9a663c':'#af7441';
   c.fillRect(-4.8,i*.365,9.6,.346);
   for(const x of [-4.49,4.49])oval(x,i*.365+.19,.073,.073,0,'#3c272d');
  }
 }
 c.lineCap='round';
 for(const d of hallFaces){
  if(!visiblePassage(j,d))continue;
  const [x,z]=cardinal[d],a=plan.edges[d].a,delta=stairDelta(j,d),yaw=Math.atan2(x,z);
  c.save();c.rotate(-yaw);
  const bow=(rnd()-.5)*2.46;
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(bow,1.36,-bow*.86,2.93,0,5.4);c.quadraticCurveTo(.46*bow,7.8,2*bow,12);
  for(const [width,tint] of [[2.39,'21'],[1.85,'5a'],[1.49,'c5'],[.77,'64']]){
   c.strokeStyle=dust+tint;c.lineWidth=width;c.stroke();
  }
  if(delta<0)c.clearRect(-1.03,a,2.06,12);
  c.restore();
  const g=place(rock,0,0,yaw);
  for(let i=0;i<delta*delta*34;i++){
   const y=.086*delta*Math.min(i+1,7);
   box3(g,i%2?s.rim:s.stone,0,y-.108,a+.12+i*.24,2.18,.216,.244);
  }
  for(const sign of [-1,1]){
   const h=d==='N'?1.56:d==='S'?.59:1.12;
   const px=x*5.05+sign*z*1.27,pz=z*5.05-sign*x*1.27;
   post(rock,0x644131,px,h*.5,pz,.135,h);
   for(const y of [.19,.93])post(rock,s.gold,px,h*y,pz,.163,.096);
   box3(rock,s.cloth,px,h*.73,pz,.39,h*.37,.061).rotation.y=yaw;
   blob(metal,0xffce65,px,h+.123,pz,.127,.179,.13);
   glow(px,h+.159,pz,0xffbe53,1.35);
  }
 }
 for(let i=0;i<1750;i++){
  const x=(rnd()-.5)*14,z=(rnd()-.5)*17;
  oval(x,z,.027+rnd()*.088,.021+rnd()*.034,x+z,i%3?'#f9eaa936':'#1610233a');
 }
 for(let level=0;level<3;level++){
  for(let i=0;i<64;i++){
   const [x,z]=plan.outline[i],m=1.083+level*.36+rnd()*.067,u=x*m,v=z*m;
   const d=Math.abs(x)>Math.abs(z)?x>0?'E':'W':z>0?'S':'N';
   if(Math.min(Math.abs(u),Math.abs(v))<1.73&&visiblePassage(j,d))continue;
   if(site==='den'&&v<0&&Math.abs(u)<3.88&&v>-6.85)continue;
   const h=(z>0?.39:.96)*(1+rnd()+level*.57);
   const shadow=c.createRadialGradient(u,v,.18,u,v,1.56);
   shadow.addColorStop(0,'#172130bf');shadow.addColorStop(1,'#17213000');
   oval(u,v,1.61,1.61,0,shadow);
   if(r===0||r===5){
    const hue=i%2?0x456738:0x29503a;
    blob(rock,hue,u,.097,v,.49,.27+rnd()*.214,.49);
    if((i+level)%3===0&&(z<=1||level))sagaLandmark(rock,metal,climate,u,v,h+.64,i);
    if(!level&&i%2===0)for(let k=0;k<4;k++)blob(rock,k%2?0xfcb634:0xf8eac1,u*.94+rnd()*.33,.206,v*.94+rnd()*.3,.088);
   }else if(site==='wharf'){
    if(!level)post(rock,0x633621,u,.31,v,.164,.664);
    if(i%5===0&&level)sagaLandmark(rock,metal,climate,u,v,h+.91,i);
   }else if(site==='quarry'||r===2){
    const color=site==='quarry'?(i%2?0x778291:0x56647a):(i%2?0xbb673b:0xa95539);
    const w=level?1.57:.856,y=h*(level?.84:.414);
    const b=box3(rock,color,u,y*.45,v,w,y,w);b.rotation.y=i*.53;
    box3(rock,site==='quarry'?0xbac8d5:0xf5a359,u,y*.95,v,w+.041,.13,w+.04).rotation.y=b.rotation.y;
    if(i%7===0&&r===2&&level)sagaLandmark(rock,metal,climate,u,v,h+.935,i);
   }else{
    const k=level?1.1:.573;
    blob(rock,s.rock,u,.01,v,k,h*.59,k);
    if(r===3)blob(rock,0xe1f3fc,u,h*.451,v,k*.751,h*.192,k*.829);
    if(r===4&&i%3===0)piece3(metal,roundGeo,0xff5b19,u,.19,v,.154,h*.46,.24);
    if(i%4===0)sagaLandmark(rock,metal,climate,u,v,h+.456,i);
   }
  }
 }
 if(site==='quarry'){
  for(let k=0;k<16;k++)box3(rock,0x694231,-3.124,.024,-4.4+k*.585,1.5,.041,.182);
  for(const x of [-3.63,-2.62])box3(rock,0x394457,x,.061,0,.096,.06,9.21);
 }
 if(site==='den'){
  if(!visiblePassage(j,'N')){
   blob(rock,0x151422,0,.306,-6.67,2.43,2.285,.42);
   for(let k=0;k<11;k++){
    const a=PI*k/10;
    blob(rock,k%2?0x4d5264:0x626577,2.17*Math.cos(a),1.926*Math.sin(a),-6.047,.727,.72,.712);
   }
   for(const sign of [-1,1])blob(metal,0xf88413,sign*.184,.84,-6.137,.075,.046,.053);
  }
  for(const d of [-1,1])for(let k=0;k<3;k++){
   const x=d*(2.98+k*.48),z=-4.27+k*.45;
   cone(rock,0xead8af,x,.72,z,.29,1.64).rotation.z=-d*.39;
   blob(rock,s.rock,x,.118,z,.579,.403,.471);
  }
 }
 const mist=c.createRadialGradient(0,0,5.4,0,0,11.45);
 mist.addColorStop(0,'#00000000');mist.addColorStop(.72,'#0000009f');mist.addColorStop(1,'#000000');
 c.globalCompositeOperation='source-atop';c.fillStyle=mist;c.fillRect(-12,-12,24,24);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 // Clamp the dark rim well past the longest portrait viewport.
 map.repeat.set(3,3);map.offset.set(-1,-1);
 const tile=new T.Mesh(new T.PlaneGeometry(72,72),new T.MeshLambertMaterial({map,alphaTest:.5}));
 tile.rotation.x=-PI/2;tile.receiveShadow=true;tile.userData.owned=tile.userData.fixed=true;root3.add(tile);
}

function siteFloor(c,site){
 if(!['bakery','inn','apothecary','forge'].includes(site))return;
 c.save();
 if(site==='bakery'||site==='inn'){
  c.fillStyle='#482635';c.fillRect(0,0,1024,1024);
  for(let v=0;v<22;v++)for(let u=0;u<6;u++){
   const x=u*234-(v%2)*116,y=v*48;
   c.fillStyle=['#a7603c','#945032','#aa6742','#b17247'][Math.floor(rnd()*4)];
   c.fillRect(x,y,232,46);
   for(let i=0;i<8;i++){
    c.fillStyle=i%2?'#df975d62':'#51292437';c.fillRect(x+45*rnd(),y+rnd()*42,95+rnd()*86,2);
   }
   c.fillStyle='#4c3133';c.fillRect(x+7,y+11,4,4);c.fillRect(x+7,y+33,4,4);
  }
  c.fillStyle=site==='inn'?'#872f37':'#4c5d54';c.fillRect(384,0,256,1024);
  for(const x of [394,407,616,629]){
   c.fillStyle='#d7a766';c.fillRect(x,0,3,1024);
  }
  for(let k=0;k<16;k++)for(const x of [431,592]){
   c.save();c.translate(x,5+68*k);c.rotate(PI/4);c.strokeStyle='#eac175';c.lineWidth=3;c.strokeRect(-8,-8,16,16);c.restore();
  }
  if(site==='bakery')for(let i=0;i<140;i++){
   c.fillStyle='#fff7d764';c.beginPath();c.arc(332+152*rnd(),251+115*rnd(),2+rnd()*6,0,2*PI);c.fill();
  }
 }else if(site==='apothecary'){
  c.fillStyle='#2518486b';c.fillRect(0,0,1024,1024);
  c.translate(512,512);
  for(let i=0;i<3;i++){
   c.lineWidth=i===0?8:3;c.strokeStyle=i===1?'#ece3b9':'#52eee1';c.beginPath();c.arc(0,0,[193,183,127][i],0,2*PI);c.stroke();
  }
  for(let k=0;k<12;k++){
   c.rotate(PI/6);c.fillStyle='#ffe8b2';c.fillRect(-4,-179,8,k%2?13:42);
   if(!(k%2)){c.strokeStyle='#f4c566';c.beginPath();c.moveTo(0,-125);c.lineTo(108,62);c.stroke()}
  }
 }else{
  for(let k=0;k<8;k++){
   c.fillStyle=k%2?'#59233977':'#371d3469';c.fillRect(0,k*128,1024,128);
   c.fillStyle='#ea923843';c.fillRect(0,k*128,1024,4);
  }
 }
 const shade=c.createRadialGradient(512,512,158,512,512,536);
 shade.addColorStop(0,'#32203500');shade.addColorStop(1,'#180f2899');
 c.fillStyle=shade;c.fillRect(0,0,1024,1024);c.restore();
}
// Set dressing occupies exterior wall bays. Stock meshes are the only pickups.
function siteFurniture(j,site,plan,s,rock,metal,place,glow){
 if(!['bakery','apothecary','quarry','inn','forge','bastion'].includes(site))return;
 const gates=visiblePassage(j,'N'),x=gates?-2.19:0,z=site==='quarry'?-5.39:-plan.depth[0]-.063;
 const g=place(rock,x,z),light=place(metal,x,z);
 const timber=0x673820,skirt=0xa45b32,gold=0xffb542,iron=0x392d3c;
 function shelves(width,h){
  box3(g,0x462332,0,h/2,-.198,width,h,.162);
  for(const d of [-1,1])box3(g,skirt,d*width*.492,h/2,.164,.169,h,.544);
  for(const y of [.79,1.51,2.23,2.95])box3(g,0xbc7135,0,y,.181,width,.133,.616);
 }
 if(site==='bakery'||site==='forge'){
  const forge=site==='forge',brick=forge?0x594556:0xb75f31;
  box3(g,iron,0,.942,0,2.85,1.84,1.03);
  for(let k=0;k<3;k++)for(let i=0;i<5;i++)box3(g,(k+i)%2?brick:skirt,(i-2)*.56,.116+k*.229,.483,.543,.216,.294);
  box3(g,s.rim,0,.739,.489,3.026,.13,.802);
  blob(g,brick,0,1.93,-.015,1.538,.785,.741);
  box3(g,brick,.48,2.514,-.155,.762,1.141,.62);
  box3(g,iron,.48,3.075,-.155,.868,.162,.751);
  for(let k=0;k<11;k++){
   const a=PI*k/10;
   box3(g,k%2?brick:0xe49b60,1.134*Math.cos(a),.847+1.103*Math.sin(a),.592,.486,.33,.337).rotation.z=a;
  }
  for(let i=-2;i<=2;i++){
   const h=1-.206*Math.abs(i);
   cone(light,0xff5512,.329*i,.842+h*.5,.561,.223,h);
   cone(light,0xffe250,.329*i,.853+h*.343,.735,.133,h*.58);
  }
  glow(x,1.12,z+.836,0xff7e28,3.75,true);
  if(!forge){
   for(let i=-2;i<=2;i++)siteLoaf(g,i*.435,.946,.84);
   for(const d of [-1,1])box3(g,0xefb857,d*1.151,1.37,.878,.173,1.292,.152).rotation.z=-.24*d;
  }else{
   for(const y of [.65,1.21,1.92,2.563])box3(g,iron,0,y,-.031,2.767,.193,1.15);
   box3(g,iron,0,1.01,.718,.588,.488,.355);
   box3(g,s.rim,0,1.28,.715,1.296,.204,.421);
   cone(g,iron,.838,1.266,.719,.198,.609).rotation.z=-PI/2;
  }
 }else if(site==='inn'||site==='apothecary'){
  const inn=site==='inn',width=gates?2.125:4.378;
  shelves(width,3.12);
  for(let i=0;i<3;i++)for(let k=0;k<Math.floor(width*2);k++){
   const u=k*.447-width*.44+.185;
   if(inn&&k%3===0){
    post(g,0xd99344,u,.99+.72*i,.25,.128,.32);
    post(g,0xffe9bc,u,1.177+.72*i,.25,.136,.085);
   }else siteBottle(g,u,.856+i*.72,.226,inn?(k%2?0x6f9548:0x8b3945):[0x37e1db,0xb065d2,0xf4a92e,0x93d33d][(k+3*i)%4],.135+rnd()*.054);
  }
  if(inn){
   box3(g,timber,0,.528,.56,width,.991,.439);
   box3(g,0xd48037,0,1.058,.704,width+.086,.145,.888);
   for(const d of [-1,1]){
    post(g,0xdb842e,d*.67,1.319,.817,.162,.382);
    post(g,0xffe9ad,d*.67,1.517,.817,.17,.082);
   }
   box3(g,gold,0,.838,.79,width,.055,.035);
   siteLoaf(g,0,1.28,.764);
  }else{
   blob(g,iron,0,.775,.577,.777,.542,.644);
   post(g,0xba753d,0,1.138,.58,.766,.142);
   post(light,0x5bffcd,0,1.218,.58,.674,.062);
   for(let i=0;i<6;i++)blob(light,i%2?0xbaffef:0x38e7bc,.406*Math.sin(i*13),1.296+.174*i,.764,.073+.042*(i%2));
   glow(x,1.44,z+.846,0x2cffd0,3.965);
  }
 }else if(site==='quarry'){
  for(const d of [-1,1]){
   box3(g,timber,d*1.267,1.714,0,.317,3.428,.37);
   box3(g,skirt,d*.931,2.684,0,.194,1.401,.278).rotation.z=d*.746;
   for(const y of [.644,2.37])box3(g,iron,d*1.267,y,0,.358,.163,.401);
  }
  box3(g,skirt,0,3.312,0,3.542,.362,.528);
  post(g,iron,0,2.998,.199,.431,.298).rotation.x=PI/2;
  post(g,gold,0,2.998,.384,.188,.168).rotation.x=PI/2;
  for(const d of [-1,1])post(g,0xe7a552,d*.344,2.382,.251,.042,1.371);
  post(g,skirt,0,1.393,.231,.521,.789);
  for(const y of [1.144,1.659])post(g,iron,0,y,.231,.534,.106);
  for(let k=-1;k<=1;k++)piece3(g,roundGeo,0xa5eaff,k*.258,1.847,.222,.149,.391,.211);
  glow(x,1.919,z+.4,0x56d6ff,1.637);
 }else{
  for(const d of [-1,1]){
   const u=d*.726;
   box3(g,iron,u,1.74,0,1.284,3.438,.614);
   box3(g,0xb53029,u,2.13,.391,.876,2.48,.116);
   box3(g,gold,u,2.217,.481,.38,.38,.091).rotation.z=PI/4;
   for(let i=-1;i<=1;i++)box3(g,s.stone,u+.421*i,3.674,0,.297,.448,.58);
  }
 }
}

// Draw adjoining reaches as a single atlas. Only surveyed ground is painted.
function siteAtlas(c,j,map,pine,mountain,pigment){
 const {rooms,points,unit,gap}=map;
 const fields=rooms.filter(([,r])=>r.seen&&floorPlan(j,r).site);
 if(!fields.length)return;
 const rand=roll23(1652+j.id*51),bands=new Path2D(),links=[];
 for(const [k,r] of fields){
  const [x,y]=points[k],plan=floorPlan(j,r);
  for(const [i,[a,b]] of plan.outline.entries()){
   const widen=1.035+rand()*.134;
   const u=x+unit*a*widen,v=y+unit*b*widen;
   if(!i)bands.moveTo(u,v);else bands.lineTo(u,v);
  }
  bands.closePath();
  for(const [dir,key] of Object.entries(r.exits)){
   const target=j.rooms[key];
   if(!target?.seen||!points[key]||key==='hollow'&&!j.tracked)continue;
   const outdoor=!!floorPlan(j,target).site;
   if(outdoor&&k>key)continue;
   const [a,b]=cardinal[dir],len=outdoor?gap:gap-floorPlan(j,target).edges[opposite[dir]].a*unit;
   const trail=new Path2D(),wobble=(rand()-.5)*unit*3;
   trail.moveTo(x,y);
   trail.bezierCurveTo(x+a*len*.34-b*wobble,y+b*len*.34+a*wobble,x+a*len*.66+b*wobble,y+b*len*.66-a*wobble,x+a*len,y+b*len);
   links.push({trail,rise:hallLevel(r)!==hallLevel(target),x,y,a,b,len,site:plan.site});
  }
 }
 c.save();
 for(const {x,y,a,b,len} of links){
  for(let i=0;i<18;i++){
   const d=len*(.22+.78*i/17),w=unit*(2.66+rand()*1.19);
   chartCircle(c,x+d*a,y+d*b,w,pigment);
  }
 }
 c.strokeStyle=pigment;c.lineWidth=unit*.72;c.stroke(bands);
 c.strokeStyle=pigment;c.lineWidth=unit*.44;c.stroke(bands);
 c.fillStyle=pigment;c.fill(bands);
 for(const [k,r] of fields){
  const [x,y]=points[k],plan=floorPlan(j,r),tone=sitePalette[plan.site][0];
  const wash=c.createRadialGradient(x,y,0,x,y,gap*.48);
  wash.addColorStop(0,k===j.room?'#ffeeae':'#d6cb8e');wash.addColorStop(.59,tone+'60');wash.addColorStop(1,tone+'00');
  c.fillStyle=wash;c.fillRect(x-gap*.5,y-gap*.5,gap,gap);
  for(let i=0;i<180;i++){
   const a=rand()*PI*2,h=rand()*unit*4.7,u=x+Math.cos(a)*h,v=y+Math.sin(a)*h;
   chartLine(c,[[u,v],[u+unit*.16,v-unit*.06]],i%2?'#4936183c':'#ffdf8f65',unit*.052);
  }
  for(let i=0;i<64;i+=2){
   const [u,v]=plan.outline[i];
   const d=Math.abs(u)>Math.abs(v)?u>0?'E':'W':v>0?'S':'N';
   if(Math.min(Math.abs(u),Math.abs(v))<1.36&&points[r.exits[d]])continue;
   const f=.86+.14*rand(),h=(.47+rand()*.58)*unit;
   if(['den','glade','thicket','bog'].includes(plan.site))pine(x+f*u*unit,y+f*v*unit,h);
   else if(i%4===0)mountain(x+f*u*unit,y+f*v*unit,h,plan.site==='mesa'?'#9a573c':'#51616e');
  }
 }
 for(const {trail,x,y,a,b,len,rise,site} of links){
  for(let i=0;i<30;i++){
   const d=len*(.43+rand()*.52),h=(i%2?1:-1)*unit*(1.39+rand()*1.327),u=x+a*d-b*h,v=y+b*d+a*h;
   if(i%6===0){
    if(['den','glade','thicket','bog'].includes(site))pine(u,v,unit*(.48+rand()*.412));
    else mountain(u,v,unit*.56,'#6c6152');
   }else chartLine(c,[[u,v],[u+.21*unit,v-.07*unit]],'#3b283a66',unit*.057);
  }
  for(const [hue,w] of [['#403126',.84],['#e8ba78',.56],['#ffe1a7',.27]]){
   c.lineWidth=unit*w;c.strokeStyle=hue;c.stroke(trail);
  }
  if(rise)for(let i=-2;i<=2;i++){
   const u=x+a*(len*.62+i*unit*.25),v=y+b*(len*.62+i*unit*.25);
   chartLine(c,[[u-b*unit*.39,v+a*unit*.39],[u+b*unit*.39,v-a*unit*.39]],'#673a27',unit*.115);
  }
 }
 c.restore();
}
