'use strict';
// Cardinal room faces use local +Z pointing into the hall.
const chamberStyles = [
 {water:0x0a383e,glint:0x268b79,rock:0x274041,stone:0x607070,rim:0x97a68c,cloth:0x138072,glyph:0x75ffe3,floor:'#6b8580',gold:0xe6ad4e},
 {water:0x402036,glint:0xa15743,rock:0x532e39,stone:0x905949,rim:0xd0955f,cloth:0xa9273c,glyph:0xffc761,floor:'#997665',gold:0xffbe52},
 {water:0x102b52,glint:0x398ac7,rock:0x263d62,stone:0x536e98,rim:0xa7d0eb,cloth:0x415ac0,glyph:0x7beeff,floor:'#738eaa',gold:0xf5cd79},
 {water:0x8b1f25,glint:0xff6728,rock:0x361f33,stone:0x5d4356,rim:0x98635d,cloth:0xad1a23,glyph:0xff722a,floor:'#795764',gold:0xff9333}
];
// Compact material palettes keep scene transitions independent of external textures.
const sagaStyles=[
 [0x0d282a,0x306f5b,0x253937,0x517368,0x8aac7e,0x12614e,0x97ffbe,'#546f42',0xebbc60,'leaf'],
 [0x0f566c,0x54e0de,0x325468,0x769ca3,0xf3dcab,0x2372ac,0x68f5ff,'#ac9678',0xfac56e,'rain'],
 [0xa86341,0xfabd52,0x945834,0xc99358,0xffe092,0x85363b,0x64ffec,'#cea473',0xffcd64,'sand'],
 [0x173557,0x45b9dd,0x2e436a,0x5375a1,0xd1ebff,0x36438a,0xa1ffff,'#789db6',0xd2eaff,'snow'],
 [0xaf2416,0xfe8615,0x372530,0x553f46,0x9e6560,0x8e2520,0xffb527,'#663e3a',0xff9954,'fire'],
 [0x31462f,0x769132,0x37412d,0x687542,0xacab6c,0x6b4e80,0xd3ff81,'#7a7653',0xe8b655,'mist'],
 [0x293d63,0xacbfeb,0x4e4967,0x796c8e,0xb4bbc9,0x3b5172,0xe3e6ff,'#8b8290',0xeca46f,'snow'],
 [0x17112f,0x4a1c7c,0x241a47,0x5e4976,0x9f7fb7,0x51217d,0xff81fa,'#544163',0xd78ef1,'mist'],
 [0x142834,0xa9466d,0x38262b,0x665646,0x91af6a,0x951e53,0xffb2d1,'#5d7545',0xfbb534,'leaf'],
 [0x1f5a76,0x36cdfb,0x34435a,0x6e7584,0x99cbd6,0x21627b,0xacf4fc,'#626e80',0xfadb78,'rain'],
 [0x59161c,0xc83529,0x341e28,0x644850,0xa76b59,0xb02935,0xff6631,'#774d4f',0xc4a857,'fire'],
 [0x150e24,0x462b68,0x2e163f,0x573568,0xa4628b,0x711b45,0xffec88,'#715770',0xffc342,'aurora']
].map(([water,glint,rock,stone,rim,cloth,glyph,floor,gold,weather],region)=>({water,glint,rock,stone,rim,cloth,glyph,floor,gold,weather,region}));

function sagaWeather(s){
 if(!state.quality||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const colors={rain:0xcdeaff,leaf:s.region===8?0xff8fa4:0xc5ff75,sand:0xffdb8e,snow:0xebffff,fire:0xff7021,mist:0xd9e0ac,aurora:0xffee83};
 const rain=s.weather==='rain',lift=['fire','aurora','mist'].includes(s.weather),wind=s.weather==='sand';
 const count=rain?152:82,geometry=new T.BufferGeometry(),stride=rain?2:1;
 const a=new T.BufferAttribute(new Float32Array(count*stride*3),3),starts=[];
 geometry.setAttribute('position',a);
 for(let i=0;i<count;i++)starts.push([(rnd()-.5)*17,(rnd()-.5)*17,rnd()]);
 const attr={color:colors[s.weather],transparent:true,opacity:rain?.405:.68,depthWrite:false};
 const particles=rain?new T.LineSegments(geometry,new T.LineBasicMaterial(attr)):
  new T.Points(geometry,new T.PointsMaterial({...attr,size:wind?.046:.073}));
 particles.userData.owned=true;particles.frustumCulled=false;root3.add(particles);
 return t=>{
  for(let i=0;i<count;i++){
   const [x,z,k]=starts[i],u=(k+t*(rain?.98:wind?.38:lift?.177:.216))%1;
   const y=wind?.4+k*3:lift?u*6:(1-u)*6,X=x+(rain?-.48*u:wind?8*u-4:.38*Math.sin(i+t*2.7));
   a.setXYZ(i*stride,X,y,z);
   if(rain)a.setXYZ(i*2+1,X+.072,y+.532,z+.023);
  }
  a.needsUpdate=true;
 };
}

function sagaLandmark(rock,metal,s,x,z,h,i){
 const r=s.region;
 if(r===0||r===8){
  post(rock,0x56392c,x,.12,z,.332,h*.86);
  for(let k=0;k<3;k++){
   if(r===0)cone(rock,[0x173b35,0x225d48,0x448056][k],x,h*.4-.378+k*.673,z,1.264-k*.213,2.152);
   else{
    const u=x+Math.cos(i+k*2)*.741,y=h*.46+k*.209;
    blob(rock,k===2?0x97902a:0x566729,u,y,z,.845,.86,.794);
    cone(rock,0x371826,u,y+.128,z,.266,2.584).rotation.z=k*.75-.691;
    blob(metal,0xd9526d,u,y+.754,z,.211,.231,.217);
   }
  }
 }else if(r===1||r===9){
  if(i%5===0){
   const y=h-.326;
   box3(rock,0x5a3727,x,y*.5-.4,z,.161,y+1.24,.162);
   box3(rock,s.gold,x,y,z,1.483,.127,.097);
   const canvas=box3(rock,i%2?s.cloth:0xffedd5,x,y-.718,z,1.358,1.41,.117);
   canvas.rotation.x=-.216;canvas.rotation.z=.115;
   box3(rock,s.gold,x,y-.66,z+.116,.551,.551,.041).rotation.z=PI/4;
  }else{
   for(let k=0;k<4;k++)box3(rock,0x825535,x+.209*k,h*.704-.327,z,.207,.28,1.364);
  }
 }else if(r===2){
  const y=h-.467;
  box3(rock,s.stone,x,y*.5-.42,z,.839,y+.94,.815);
  cone(rock,s.gold,x,y+.41,z,.614,.772);
  box3(rock,s.cloth,x,y-.367,z+.406,.395,.702,.082);
  box3(metal,s.glyph,x,y-.331,z+.455,.197,.196,.047).rotation.z=PI/4;
 }else if(r===5){
  for(let k=-2;k<=2;k++){
   const y=h*.58-.245+.151*Math.cos(k*2.417);
   post(rock,0x756029,x+k*.212,y,z,.061,1.702);
   post(rock,k%2?s.gold:s.cloth,x+k*.212,y+.87,z,.122,.478);
  }
 }else if(r===10){
  for(let k=-1;k<=1;k++){
   const y=h*.762+.101*k;
   cone(rock,0x563031,x+.325*k,y,z,.217,2.896).rotation.z=-k*.159;
   cone(metal,s.glyph,x+.49*k,y+.9,z,.08,.541);
  }
 }else if(r===11){
  const y=h*.879;
  for(let k=-1;k<=1;k++)piece3(rock,roundGeo,s.gold,x+.332*k,y,z,.218,k===0?.892:.549,.212).rotation.z=-k*.38;
  piece3(metal,roundGeo,s.glyph,x,y+.856,z,.137,.184,.169);
 }else{
  for(let k=-1;k<=1;k++)piece3(rock,roundGeo,k?(r===6?s.rim:s.glint):s.glyph,x+.28*k,h*.753-.771,z,.199,h*.447,.247).rotation.z=-k*.31;
 }
}

function sagaOutdoor(room,style){
 return style.region!=null&&![7,10,11].includes(style.region)&&!['vault','lair','shrine'].includes(room.kind);
}
// Old saves keep their stock keys. Each room determines what actually supplies that stock.
const roomSources={
 tree:['Pine','Chop',2.64],bush:['Berries','Pick',.92],rock:['Outcrop','Mine',1],
 timber:['Salvaged planks','Salvage',.83],firewood:['Split logs','Gather',.83],crate:['Packing crate','Salvage',1.17],
 masonry:['Cut stone','Collect',.91],ore:['Mineral vein','Mine',1.12],tablet:['Broken tablets','Collect',.83],
 bread:['Bread basket','Take',.85],grain:['Grain sacks','Take',1],fish:['Salt fish','Take',.93],
 coffer:['Supply chest','Open',1.17],armory:['Armory · Short sword','Open',1.42],archive:['Archive · Field manual','Open',1.33]
};
function roomSupply(j,n){
 if(!j?.rooms||!n||!['food','wood','stone','chest'].includes(n.t))return null;
 const local=typeof siteSupply==='function'&&siteSupply(j,n);
 if(local)return local;
 const room=current(j),region=j.saga?.region;
 const outdoor=region!=null&&sagaOutdoor(room,sagaStyles[region]);
 const forest=outdoor&&[0,5,8].includes(region);
 const dock=[1,9].includes(region);
 const mine=region==null?j.id>=2:[3,4,6,7,10].includes(region);
 const archive=region==null?j.id===1:region===11;
 const kind=n.t==='wood'?(room.kind==='camp'?'firewood':room.kind==='cache'||dock?'crate':forest?'tree':'timber'):
  n.t==='food'?(forest?'bush':dock?'fish':room.kind==='entry'&&!mine?'bread':'grain'):
  n.t==='stone'?(mine?'ore':room.kind==='trial'||archive?'tablet':outdoor?'rock':'masonry'):
  chestSite(j);
 const [name,action,height]=roomSources[kind];
 return {kind,name,action,height:height+.54};
}
function roomCargo(g,kind,s){
 if(typeof siteCargo==='function'&&siteCargo(g,kind,s))return;
 const planks=0xce8345,oak=0x8c4926,end=0xf2b86a,iron=0x394352;
 if(kind==='timber'){
  for(let i=0;i<3;i++)for(let k=-1;k<=1;k++)box3(g,(k+i)%2?planks:oak,0,.14+i*.19,.29*k,1.57-.08*((i+k+1)%3),.164,.267);
  for(const d of [-1,1])box3(g,iron,.49*d,.33,0,.09,.599,.88);
 }else if(kind==='firewood'){
  for(let k=0;k<3;k++)for(let i=0;i<3-k;i++){
   const x=(i-1+k*.5)*.36,y=.21+k*.3;
   post(g,oak,x,y,0,.179,1.16).rotation.x=PI/2;
   post(g,end,x,y,.586,.14,.024).rotation.x=PI/2;
  }
 }else if(kind==='crate'){
  box3(g,oak,0,.52,0,1.18,1,.91);
  for(const d of [-1,1]){
   box3(g,planks,d*.509,.52,0,.143,1.03,.991);
   box3(g,end,0,.52+d*.42,0,1.24,.119,1);
  }
  box3(g,planks,0,.52,.49,.129,1.187,.091).rotation.z=.82;
  box3(g,iron,0,1.073,0,.158,.052,.97);
 }else if(kind==='masonry'||kind==='tablet'){
  for(let i=0;i<3;i++)for(let d=0;d<2;d++){
   const x=(d-.5)*.67+(i%2?.094:0);
   box3(g,(i+d)%2?s.rim:s.stone,x,.184+i*.287,0,.632,.256,.92);
   if(kind==='tablet')box3(g,s.gold,x,.184+i*.287,.469,.103,.103,.03).rotation.z=PI/4;
  }
 }else if(kind==='ore'){
  for(let i=-1;i<=1;i++){
   blob(g,s.rock,.412*i,.255,.12*i,.51,.5,.397);
   const h=i?.59:.914;
   const prism=new T.Group();g.add(prism);prism.position.set(i*.311,.415,0);prism.rotation.z=-i*.38;
   post(prism,i?s.glint:s.glyph,0,h*.36,0,.182,h*.72);
   cone(prism,s.glyph,0,h*.86,0,.182,h*.29);
  }
 }else if(kind==='grain'){
  for(let i=-1;i<=1;i++){
   const x=i*.422,z=i?.18:-.216;
   blob(g,i?0xb78053:0xe1b374,x,.387,z,.368,.453,.372);
   post(g,oak,x,.77,z,.164,.105);
   cone(g,0xffd6a0,x,.874,z,.198,.15).rotation.x=PI;
  }
 }else if(kind==='bread'||kind==='fish'){
  for(let i=0;i<5;i++)post(g,i%2?planks:oak,0,.097+i*.084,0,.536+.029*i,.093);
  for(let k=-1;k<=1;k++){
   if(kind==='bread'){
    blob(g,0xee9a33,k*.333,.535,0,.193,.187,.456);
    for(let i=-1;i<=1;i++)box3(g,0xffdc83,k*.333,.703-Math.abs(i)*.018,i*.157,.183,.033,.054).rotation.y=.31;
   }else{
    blob(g,0xa2d8d0,0,.562,k*.292,.426,.142,.128);
    cone(g,0x4c8a94,-.446,.562,k*.292,.153,.272).rotation.z=-PI/2;
    blob(g,iron,.273,.663,k*.292,.041);
   }
  }
 }else if(kind==='armory'){
  for(const x of [-.3,.3]){
   box3(g,0xc8dbe4,x,1.048,0,.109,.746,.144);
   box3(g,s.gold,x,1.41,0,.13,.067,.53);
   post(g,oak,x,1.571,0,.071,.311);
   blob(g,s.gold,x,1.733,0,.087);
  }
 }else if(kind==='archive'){
  for(let i=0;i<3;i++){
   const y=1.084+i*.139;
   box3(g,i%2?0x226052:0x923540,0,y,0,.822,.135,.546);
   box3(g,0xffebb9,0,y,.054,.794,.085,.463);
   box3(g,s.gold,.095,y,.282,.097,.14,.016);
  }
 }
}
function hallFloor(room,style){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=state.quality?1024:512;
 const c=canvas.getContext('2d');
 c.scale(canvas.width/1024,canvas.width/1024);
 c.fillStyle='#181929';c.fillRect(0,0,1024,1024);
 const pitch=1024/14;
 if(!sagaOutdoor(room,style))for(let i=0;i<15;i++)for(let j=0;j<14;j++){
  const w=pitch-2.4,h=pitch-2.4,x=(i-(j%2)*.5)*pitch,y=j*pitch,b=2+rnd()*7;
  c.save();c.translate(x,y);
  c.beginPath();c.moveTo(b,0);c.lineTo(w-b,0);c.lineTo(w,b);
  c.lineTo(w,h-b);c.lineTo(w-b,h);c.lineTo(b,h);c.lineTo(0,h-b);c.lineTo(0,b);c.closePath();
  c.fillStyle=style.floor;c.fill();c.clip();
  c.fillStyle='rgba(8,9,27,'+(.03+rnd()*.235)+')';c.fillRect(0,0,w,h);
  c.fillStyle='#badcc94a';c.fillRect(0,0,w,2.8);c.fillRect(0,0,2.4,h);
  c.fillStyle='#15192e4d';c.fillRect(w-4,0,4,h);c.fillRect(0,h-5,w,5);
  for(let k=0;k<16;k++){
   c.fillStyle=k%2?'#ecffdc14':'#13193524';
   c.fillRect(rnd()*w,rnd()*h,1+rnd()*9,1+rnd()*4);
  }
  if(rnd()<.24){
   const u=rnd()*w;c.lineWidth=2;c.strokeStyle='#10132455';c.beginPath();
   c.moveTo(u,0);c.lineTo(u+8,15);c.lineTo(u,21);c.lineTo(u+15,30+rnd()*23);c.stroke();
  }
  c.restore();
 }
 // Open rooms inherit the region's substrate. The perimeter stays clear of doors and combat.
 const outdoor=sagaOutdoor(room,style);
 if(outdoor){
  c.fillStyle=style.floor;c.fillRect(0,0,1024,1024);
  const sea=style.region===1||style.region===9;
  for(let i=0;i<620;i++){
   const x=rnd()*1024,y=rnd()*1024;
   if(sea){
    const w=1024/26;
    c.fillStyle=i%2?'#3415121f':'#ffefc618';
    c.fillRect(x,Math.floor(y/w)*w,186,w-3);
   }else{
    c.fillStyle=i%3?'#29171917':'#fffbd11b';
    c.beginPath();c.ellipse(x,y,rnd()*96,rnd()*53,.228,0,2*PI);c.fill();
   }
  }
  if(sea){
   c.fillStyle='#2414269a';
   for(let i=0;i<26;i++)c.fillRect(0,1024*i/26,1024,3);
  }
 }
 function band(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const gild='#ffd2749a',dark='#1d1b32a8';
 c.save();c.translate(512,512);
 const royal=['lair','shrine','vault'].includes(room.kind);
 for(let i=0;i<4;i++){
  c.rotate(Math.PI/2);
  band(-464,-465,928,14,dark);band(-454,-460,906,4,gild);
  for(const d of [-1,1]){
   band(d*443-4,-443,8,73,gild);band(d*409-34,-447,68,8,gild);
   band(d*413-8,-421,16,16,dark);
  }
 }
 if(royal){
  band(-108,-512,216,1024,'#30193290');
  band(-99,-512,198,1024,room.kind==='lair'?'#8c192bec':room.kind==='vault'?'#382460d9':'#10455fea');
  for(const d of [-1,1])for(const x of [79,89])band(d*x,-512,3,1024,gild);
 }
 const ring=(r,w,color)=>{
  c.lineWidth=w;c.strokeStyle=color;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();
 };
 c.globalAlpha=royal?.94:.62;
 if(!outdoor&&room.kind!=='hunt'&&room.kind!=='camp'){
  const r=royal?213:156;
  ring(r,32,dark);ring(r+15,4,gild);ring(r-15,4,gild);ring(r*.64,5,dark);
  for(let i=0;i<32;i++){
   c.rotate(Math.PI/16);
   band(-3,r-7,6,14,gild);
   if(i%4)continue;
   c.fillStyle=dark;c.beginPath();c.moveTo(-18,r*.66);c.lineTo(0,r*.86);
   c.lineTo(18,r*.66);c.lineTo(0,r*.23);c.fill();
  }
 }
 c.restore();
 if(room.kind==='trial'){
  // Brass and charcoal stripes mark the edges of the spike corridor.
  for(const x of [76,900])for(let y=117;y<909;y+=48){
   c.save();c.translate(x,y);c.rotate(.65);band(0,0,46,17,dark);band(1,3,44,7,gild);c.restore();
  }
 }
 if(room.kind==='hunt'){
  for(const x of [234,701]){
   c.save();c.translate(x,214);c.rotate(.292);
   for(let i=0;i<3;i++){
    c.fillStyle='#411a20a1';c.beginPath();c.moveTo(i*31,0);c.lineTo(i*31+9,38);
    c.lineTo(i*31-5,161-i*7);c.lineTo(i*31-6,56);c.fill();
   }
   c.restore();
  }
 }
 for(let i=0;i<4;i++){
  const g=c.createLinearGradient(0,0,0,91);
  g.addColorStop(0,'#0b0814b3');g.addColorStop(1,'#11132200');
  c.fillStyle=g;c.fillRect(0,0,1024,91);c.translate(1024,0);c.rotate(Math.PI/2);
 }
 for(const x of [119,905])for(const y of [95,929]){
  const g=c.createRadialGradient(x,y,5,x,y,255);
  g.addColorStop(0,'#ffbb57db');g.addColorStop(.41,'#fa8a254a');g.addColorStop(1,'#fc5e1300');
  c.fillStyle=g;c.fillRect(x-255,y-255,510,510);
 }
 if(typeof siteFloor==='function')siteFloor(c,siteOf(state.journey,room));
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const footprint=new T.Shape(floorPlan(state.journey,room).outline.map(([x,z])=>new T.Vector2(x,-z)));
 const surface=new T.ShapeGeometry(footprint),p=surface.attributes.position;
 for(let i=0;i<p.count;i++)surface.attributes.uv.setXY(i,.5+p.getX(i)/11.5,.5+p.getY(i)/11.5);
 const tile=new T.Mesh(surface,new T.MeshLambertMaterial({map}));
 tile.rotation.x=-PI/2;tile.position.y=.002;tile.receiveShadow=true;
 tile.userData.owned=true;tile.userData.fixed=true;
 root3.add(tile);
}

function hallGlowMap(){
 const tex=document.createElement('canvas');
 tex.width=tex.height=96;
 const c=tex.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);
 for(const [k,v] of [[0,1],[.14,.65],[.42,.25],[.76,.064],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+v+')');
 c.fillStyle=g;c.fillRect(0,0,96,96);
 return new T.CanvasTexture(tex);
}

function createChamber(j){
 const room=j.rooms[j.room],s=j.saga?sagaStyles[j.saga.region]:chamberStyles[zone];
 seed=2039+zone*419+(j.saga?j.saga.region*401+(j.saga.index||0)*151:0)+(room.gx||0)*163+(room.gy||0)*239;
 if(j.saga)seed=Math.abs(seed)||1;
 const rock=new T.Group(),metal=new T.Group(),glints=new T.Group(),lights=[],embers=[];
 const black=0x171427,shadow=0x252336,brass=s.gold,ash=j.saga?s.weather==='fire':zone===3,frost=j.saga?s.weather==='snow':zone===2;
 const plan=floorPlan(j,room),outside=sagaOutdoor(room,s),secret=reliefDoor(room);
 const site=typeof siteOf==='function'?siteOf(j,room):'';
 const block=[s.stone,s.stone+0x07090a,s.stone-0x08090c,s.stone-0x121515];
 const glowMap=hallGlowMap();
 const place=(parent,x,z,a=0)=>{
  const part=new T.Group();parent.add(part);part.position.set(x,0,z);part.rotation.y=a;return part;
 };
 function glow(x,y,z,color,size,flame=false,node=null){
  const aura=new T.Sprite(new T.SpriteMaterial({map:glowMap,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
  aura.position.set(x,y,z);aura.userData.owned=true;root3.add(aura);
  lights.push({aura,size,flame,node});
  if(flame)for(let i=0;i<6;i++)embers.push([x,y,z,rnd()*9,node]);
  return aura;
 }
 function brazier(x,z,y){
  post(rock,black,x,y*.5,z,.154,y);
  for(const d of [.2,.75])post(rock,brass,x,y*d,z,.194,.089);
  post(rock,shadow,x,y,z,.35,.205);
  post(rock,brass,x,y+.101,z,.374,.085);
  for(let k=0;k<3;k++){
   const a=k*2.094;
   cone(metal,0xff6814,x+.106*Math.sin(a),y+.38,z+.107*Math.cos(a),.214,.58+.27*rnd()).rotation.z=.39*Math.sin(a);
  }
  cone(metal,0xffe464,x,y+.326,z+.112,.175,.437);
  glow(x,y+.5,z+.27,0xff8528,3.62,true);
 }
 function column(g,x,z,h,w=1){
  box3(g,shadow,x,h*.5,z,w*.67,h,w*.66);
  for(let i=0;i<4;i++)box3(g,pick(block),x,h*(i+.5)/4,z,w*.71,h/4-.025,w*.72);
  for(const y of [.082,h-.075]){
   box3(g,s.rim,x,y,z,w*.934,.18,w*.912);
   box3(g,brass,x,y+(y>h*.5?-.145:.145),z,w*.784,.088,w*.81);
  }
 }
 // Local +Z faces the walkable side, including along each angled return.
 function stretch(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  if(len<.08)return;
  const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5;
  const g=place(rock,x,z,Math.atan2(-dz,dx));
  const back=z<-2,near=z>2.5,rows=near?1:back?4:2,unit=near?.29:back?.512:.41;
  const h=rows*unit,count=Math.max(1,Math.round(len/.99));
  if(outside){
   const wood=[1,9].includes(s.region),leaf=[0,5,8].includes(s.region);
   for(let i=0;i<count*2;i++){
    const u=len*((i+.5)/(count*2)-.5);
    if(wood)post(g,0x4b2724,u,h*.25,-.2,.25,h*.74);
    else blob(g,leaf?0x385031:pick(block),u,-.2,-.32,.55,h*.3+rnd()*.46,.49);
    if(leaf)blob(g,i%2?0x578447:0x376140,u,h*.22,-.43,.37,.41,.44);
   }
   return;
  }
  box3(g,shadow,0,h*.5-.18,-.31,len+.058,h+.5,.48);
  for(let row=0;row<rows;row++){
   const n=count+(row%2);
   for(let i=0;i<n;i++){
    const u=len*((i+.5)/n-.5);
    box3(g,pick(block),u,unit*(row+.5),-.194,len/n-.022,unit-.026,.384+.033*rnd());
   }
  }
  for(let i=0;i<count;i++){
   const u=len*((i+.5)/count-.5);
   box3(g,i%2?s.rim:s.stone,u,h+.05,-.275,len/count-.016,.137,.66);
  }
  if(back&&len>1.6){
   const banner=place(g,0,0,.001);
   box3(banner,brass,0,h-.11,.079,.899,.082,.104);
   box3(banner,s.cloth,0,h-.738,.068,.668,1.21,.061);
   box3(banner,s.cloth,0,h-1.343,.068,.471,.471,.061).rotation.z=PI/4;
   box3(banner,brass,0,h-.739,.106,.409,.409,.063).rotation.z=PI/4;
   box3(banner,shadow,0,h-.739,.148,.196,.196,.042).rotation.z=PI/4;
  }
 }
 function passageStones(d,gate){
  const {x,z,a}=plan.edges[d],north=d==='N',south=d==='S';
  const delta=stairDelta(j,d),last=gate?7:54;
  const g=place(rock,x*a,z*a,Math.atan2(-x,-z));
  for(let i=0;i<last;i++){
   const y=.086*delta*Math.min(i+1,7),u=-(i+.5)*.24;
   box3(g,shadow,0,y-.185,u,2.21,.296,.243);
   box3(g,i%2?s.stone:pick(block),0,y-.049,u,2.12,.098,.233);
   if(delta&&i<7)box3(g,brass,0,y+.006,u+.088,1.99,.014,.044);
   if(i%3===0)for(const f of [-1,1]){
    const h=north?.91:south?.19:.43;
    box3(g,pick(block),f*1.292,y+h*.5-.354,u-.24,.489,h+.726,.728);
    box3(g,s.rim,f*1.292,y+h+.042,u-.24,.577,.116,.707);
   }
  }
  for(const f of [-1,1]){
   const h=north?2:south?.54:1.26;
   column(g,1.253*f,-.025,h,.799);
   piece3(g,roundGeo,gate?brass:s.glyph,f*1.253,h+.228,-.025,.149,.215,.163);
   if(north)box3(g,brass,1.025*f,.96,.302,.056,1.886,.077);
  }
  if(north){
   for(let i=0;i<11;i++){
    const q=(i+.5)*PI/11;
    box3(g,i===5?brass:i%2?s.rim:s.stone,1.26*Math.cos(q),1.937+1.176*Math.sin(q),-.055,.381,i===5?.71:.436,.599).rotation.z=q-PI/2;
   }
  }
  if(!gate){
   const h=.602*delta;
   for(const f of [-1,1]){
    for(const u of [2.28,4.44,6.79,9.13])column(g,1.27*f,-u,north?2.41:.864,.78);
    const u=a+3.215,bx=x*u-z*f*1.25,bz=z*u+x*f*1.25;
    post(rock,brass,bx,.73+h,bz,.154,.531);
    cone(metal,0xffb241,bx,1.208+h,bz,.156,.54);
    glow(bx,1.12+h,bz,0xff832b,1.95,true);
   }
   glow(x*(a+.84),.67+h*.48,z*(a+.84),s.glyph,1.96);
   if(room.exits[d]==='lair'&&barred(j,d)&&!threat(j)){
    for(let k=-2;k<=2;k++)box3(g,black,k*.41,.96,-1.49,.075,2.67,.087);
    for(const v of [.34,1.64])box3(g,brass,0,v,-1.44,1.97,.082,.083);
   }
  }else if(room.relief===3){
   const p=gateAt(d,4.87);
   const u=-(4.87-a),y=hallRise(j,p);
   blob(g,0xa45728,0,y+.19,u,.283,.279,.251);
   post(g,brass,0,y+.392,u,.16,.099);
   glow(p.x,y+.318,p.z,brass,2.11);
  }
 }
 function relief(){
  const plates=reliefTargets(j);
  for(let i=0;i<3;i++){
   const {x,z}=plates[i],lit=i<(room.relief||0);
   post(rock,shadow,x,.044,z,.597,.08);
   post(rock,brass,x,.083,z,.548,.064);
   post(rock,black,x,.117,z,.461,.022);
   for(let n=0;n<=i;n++)box3(metal,lit?s.glyph:brass,x+.175*(n-i*.5),.149,z,.079,.06,.536);
   if(lit)glow(x,.23,z,s.glyph,1.39);
  }
 }
 if(plan.site)siteLandscape(j,plan,s,rock,metal,place,glow);
 else{
 hallFloor(room,s);
 for(let i=0;i<4;i++){
  const d=hallFaces[i],{a,x,z,start,end,bend}=plan.edges[d];
  if(visiblePassage(j,d)||secret===d){
   stretch(start,[a*x+z*1.1,a*z-x*1.1]);
   stretch([a*x-z*1.1,a*z+x*1.1],end);
   passageStones(d,secret===d);
  }else stretch(start,end);
  for(let n=1;n<bend.length;n++)stretch(bend[n-1],bend[n]);
  const [tx,tz]=bend.length===2?[(end[0]+bend[1][0])*.5,(end[1]+bend[1][1])*.5]:bend[Math.floor(bend.length/2)];
  if(tz<0||i===2)brazier(tx*.927,tz*.927,tz<0?.955:.51);
 }
 }
 if(typeof branchTerrain10==='function')branchTerrain10(j,rock,metal,place);
 if(site)siteFurniture(j,site,plan,s,rock,metal,place,glow);
 if(!j.saga&&j.room==='camp')relief();
 for(const n of j.nodes){
  if(n.done)continue;
  if(n.t==='camp')glow(n.x,.846,n.z+.349,0xff7c23,4.414,true,n);
  if(n.t==='rune')glow(n.x,1.376,n.z+.26,0xffab1a,2.418,false,n);
  if(n.t==='shrine')glow(n.x,1.87,n.z+.438,frost?0xff8817:0x47e3fa,3.619,false,n);
  if(n.t==='chest')glow(n.x,.774,n.z+.357,0xffc344,1.755,false,n);
 }
 function crate(x,z,y){
  box3(rock,0x703328,x,y+.411,z,.835,.811,.847);
  for(const d of [-1,1]){
   box3(rock,0xbb7438,x+d*.352,y+.414,z,.104,.847,.919);
   box3(rock,0xd78b42,x,y+.414+d*.338,z,.873,.099,.885);
  }
  box3(rock,0xc77e40,x,y+.414,z+.438,.102,.925,.053).rotation.z=.756;
  box3(rock,0xc77e40,x,y+.816,z,.911,.044,.121).rotation.y=.785;
 }
 if(!plan.site)for(const d of [-1,1]){
  if(room.kind==='cache'&&(!site||site==='archive')){
   const broad=plan.depth[1]>plan.depth[0];
   for(let k=0;k<2;k++)crate(d*(broad?4.58:2.61),(broad?1.69+k*.85:3.37+k*.85)*d,0);
   crate(d*(broad?4.58:2.61),(broad?2.42:4.17)*d,.854);
  }
  if(room.kind==='vault'&&(!site||site==='cellar'||site==='archive')){
   for(let i=0;i<73;i++){
    const z=(i%2?1:-1)*(2.13+rnd()*.716),x=(3.046+rnd()*.399)*d;
    const h=.052+rnd()*.373;
    post(rock,i%3?brass:0xffdb6b,x,h/2,z,.118,h);
   }
  }
  if(room.kind==='camp'){
   const bed=place(rock,d*2.18,3.34,d*.462);
   box3(bed,0x432a39,0,.097,0,1.939,.184,.872);
   box3(bed,s.cloth,.212,.203,0,1.472,.19,.867);
   post(bed,0xd49c6a,-.747,.254,0,.224,.887).rotation.x=PI/2;
   for(let i=0;i<3;i++)post(rock,0x6e3722,d*3.682,.149+i*.274,-1.926,.172,1.254).rotation.x=PI/2;
  }
  if(room.kind==='shrine'||room.kind==='lair'){
   const royal=room.kind==='lair';
   for(const z of [-2.814,2.805]){
    const x=d*3.404;
    const y=z<0?2.827:1.396;
    column(rock,x,z,y,.917);
    piece3(metal,roundGeo,royal?brass:s.glyph,x,y+.537,z,.325,.58,.332);
    glow(x,y+.575,z+.237,royal?0xff711a:s.glyph,2.392);
   }
   if(royal&&!room.exits.N){
    const z=-plan.edges.N.a-.25;
    box3(rock,shadow,d*1.14,2.269,z,2.276,.454,.48);
    box3(rock,brass,d*1.14,2.509,z,2.298,.105,.588);
    for(let k=0;k<5;k++){
     const x=d*(.34+k*.406),h=1.456-.195*k;
     cone(rock,brass,x,2.52+h*.5,z,.231,h);
    }
   }
  }
 }
 if(!plan.site){
 // Continuous dark bedrock surrounds the cutaway, without water between rooms.
 box3(rock,outside?s.rock:0x211e29,0,-1.183,0,68,.282,68);
 for(let v=-8;v<=8;v++)for(let u=-7;u<=7;u++){
  const x=u*1.83+(v%2)*.823,z=v*1.74;
  const depth=Math.max(Math.abs(x),Math.abs(z)),side=Math.min(Math.abs(x),Math.abs(z));
  const d=Math.abs(x)>Math.abs(z)?x>0?'E':'W':z>0?'S':'N';
  if(depth<plan.edges[d].a+1.46||side<2.67&&(visiblePassage(j,d)||secret===d))continue;
  const h=.28+rnd()*.544;
  blob(rock,rnd()<.39?0x292833:s.rock,x,-.796,z,1.45,h,1.36).rotation.y=rnd()*1.68;
  if(rnd()<.62){
   const px=x+.6*rnd(),pz=z+.6*rnd(),height=(z<0?2.15:.84)*rnd();
   blob(rock,s.rock,px,h-1.094,pz,.68,height,.54);
   if(outside)sagaLandmark(rock,metal,s,px,pz,height+.83,v+u);
   else if(frost||ash)piece3(rock,roundGeo,s.glint,px,h-.645,pz,.2,height*.57,.181);
  }
 }
 }
 for(let i=0;i<84;i++){
  const x=(rnd()-.5)*16,z=(rnd()-.5)*21;
  if(Math.min(Math.abs(x),Math.abs(z))<2.3||Math.max(Math.abs(x),Math.abs(z))<5.6)continue;
  box3(glints,s.glint,x,-.076,z,.028,.051,.058);
 }
 const geom=bake(rock),lit=bake(metal,false),pool=bake(glints,false);
 // Bake torch falloff and distance haze once instead of evaluating dynamic lights per pixel.
 const p=geom.geometry.attributes.position,c=geom.geometry.attributes.color;
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),z=Math.abs(p.getZ(i)),h=p.getY(i);
  const light=plan.site?0:1.17*Math.max(0,1-((x-3.69)**2+(z-3.85)**2+(h-1.5)**2)/6)**2;
  const dim=plan.site?clamp(1.03-(Math.max(x,z)-5.45)*.182,0,1.08):clamp(1.03-(Math.max(x,z)-5.45)*.13,.078,1.08);
  c.setXYZ(i,c.getX(i)*dim+light*.694,c.getY(i)*dim+light*.23,c.getZ(i)*dim+light*.041);
 }
 const flame=new T.MeshBasicMaterial({vertexColors:true});lit.material=flame;lit.userData.owned=true;
 geom.userData.fixed=lit.userData.fixed=true;root3.add(geom,lit,pool);
 const sparks=new T.BufferGeometry(),pts=new T.BufferAttribute(new Float32Array(embers.length*3),3);
 sparks.setAttribute('position',pts);
 const flicker=new T.Points(sparks,new T.PointsMaterial({size:.081,color:0xffc656,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 flicker.frustumCulled=false;flicker.userData.owned=true;root3.add(flicker);
 const weather=j.saga?sagaWeather(s):null;
 return t=>{
  if(weather)weather(t);
  pool.position.z=.135*Math.sin(.984*t);pool.position.x=.221*Math.sin(.64*t);
  for(let i=0;i<lights.length;i++){
   const {aura,size,flame,node}=lights[i],f=1+.067*Math.sin(t*8.94+i*49)+.044*Math.sin(t*17.72+i);
   aura.visible=!node?.done;
   aura.scale.setScalar(size*f);aura.material.opacity=(flame?.815:.604)*f;
  }
  for(let i=0;i<embers.length;i++){
   const [x,y,z,r,node]=embers[i],a=(t*.556+r)%1;
   pts.setXYZ(i,x+Math.sin(r*12+t*3)*(.088+a*.212),node?.done?-3:y+a*1.514,z+.123);
  }
  pts.needsUpdate=true;
 };
}
