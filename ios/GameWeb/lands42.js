'use strict';
// Routes are part of a journey. A 4.1 save retains its original terrain and rewards.
const landNames42=['river','grotto','ridge','rift','ridge','river','river','grotto','grotto','rampart','rampart','grotto','rampart','river','river','rift','ridge','rampart','ridge','rift'];
const landSecrets42=['The hart’s bell','Foxfire wick','The thawing bird','Glass ember','Sun dial','Pearl of the fen','Pilot’s compass','Prospector’s pick','Splintered lens','The mason’s crest','A raven seal','A final hymn','Brass pennant','Shepherd’s flute','Ivory wheel','The sky chart','The wild rose','A lost standard','A giant’s knot','The forsaken circlet'];
const landBoons42=[
 ['Wind','+15% pace','wolf',0x9ee6db],
 ['Lantern','+2 sight','fire',0xffbe50],
 ['Shelter','Half hazard damage','shield',0x98baff]
];
function routeLand42(i,seed){
 const type=landNames42[i],rand=roll23(seed^((i+11)*739017));
 const drift=rand()*6.28,sign=rand()>.5?1:-1,swing=1+Math.floor(rand()*3);
 const bed=Array.from({length:29},(_,k)=>{
  const x=k-14;
  return Math.round(type==='ridge'?sign*(Math.abs(x)*.43-3):type==='grotto'?Math.sin(x*.55+drift)*1.7:
   type==='rampart'?sign*Math.floor((x+2)/5):type==='rift'?sign*(3-Math.abs(x)*.25):Math.sin(x*.23+drift)*swing);
 });
 const columns=[-10+Math.floor(rand()*4),Math.floor(rand()*5)-2,7+Math.floor(rand()*4)];
 const shift=Math.floor(rand()*3);
 const gates=columns.map((x,m)=>({cell:fieldId(x,bed[x+14]),x,z:bed[x+14],boon:(shift+(sign<0?2*m:m))%3}));
 return {type,bed,gates};
}
function carveLand42(i,seed,grid){
 const {type,bed,gates}=routeLand42(i,seed);
 const lane=(x,z,v=1)=>grid[fieldId(x,z)]=v;
 // A north and south bank connect all three passages. Seal the gap first.
 for(let x=-14;x<=14;x++){
  const low=Math.min(bed[x+14],bed[x+13]??bed[x+14]),high=Math.max(bed[x+14],bed[x+13]??bed[x+14]);
  for(let z=low-1;z<=high+1;z++)lane(x,z,0);
  if(Math.abs(x)>11)continue;
  for(const d of [-1,1])for(let z=low;z<=high;z++)lane(x,z+3*d);
 }
 // Link spawn to both banks without tunneling through the central barrier.
 for(let z=-12;z<=12;z++)if(Math.abs(z-bed[14])>=3)lane(0,z);
 for(const {x,z} of gates){
  const a=Math.min(z,bed[x+13]),b=Math.max(z,bed[x+13]);
  for(let v=a-3;v<=b+3;v++)lane(x,v,Math.abs(v-z)<2&&['river','rift'].includes(type)?2:1);
  if(type==='grotto'||type==='ridge'){
   for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)if(u*u+v*v<=5){
    for(const d of [-1,1])lane(x+u,z+6*d+v);
   }
  }
 }
 // Keep the entrance and exit reachable even where two adjacent banks bend sharply.
 for(const d of [-1,1]){
  let last=bed[3]+4*d;
  for(let x=-11;x<=11;x++){
   const cur=bed[x+14]+4*d;
   for(let z=Math.min(cur,last);z<=Math.max(cur,last);z++)lane(x,z);
   last=cur;
  }
 }
}
function installLand42(j,list){
 const busy=new Set([...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z))]);
 const away=list.filter(k=>k<29*9&&j.grid[k]===1&&!busy.has(k));
 const corners=away.filter(k=>adj23(k).filter(q=>j.grid[q]).length<=2);
 const picks=corners.length?corners:away;
 if(!picks.length)return;
 j.land42={cache:picks[j.seed%picks.length],boon:-1};
 const {gates}=routeLand42(j.expanse,j.seed);
 j.hazards=j.hazards.filter(k=>!gates.some(g=>g.cell===k));
}
function validLands42(s){
 const a=s?.discoveries42;
 if(a!==undefined&&(!Array.isArray(a)||a.length>20||!a.every(n=>Number.isInteger(n)&&n>=0&&n<20)||new Set(a).size!==a.length))return false;
 const j=s?.journey,m=j?.land42;
 if(m===undefined)return true;
 return !!m&&Number.isInteger(j.expanse)&&Number.isInteger(m.cache)&&m.cache>=0&&m.cache<841&&j.grid?.[m.cache]===1&&
  [-1,0,1,2].includes(m.boon);
}
const routeCache42=new WeakMap();
function terrain42(j){
 let info=routeCache42.get(j);
 if(!info){
  info=routeLand42(j.expanse,j.seed);info.cache=fieldPoint(j.land42.cache);
  for(const g of info.gates)g.point=fieldPoint(g.cell);
  routeCache42.set(j,info);
 }
 return info;
}
function landRise42(j,n){
 if(!j?.land42)return 0;
 if(j.deep6?.below)return -.14*(caves6(j).depth[fieldCell(n.x,n.z)]||0);
 if(j.under43)return Math.min(.72,Math.max(0,(-n.z/fieldScale-8)*.24));
 const info=terrain42(j),x=n.x/fieldScale,z=n.z/fieldScale,f=Math.max(0,Math.min(27.999,x+14)),a=Math.floor(f);
 const offset=info.bed[a]+(info.bed[a+1]-info.bed[a])*(f-a),r=Math.min(1,Math.max(0,(Math.abs(z-offset)-2)/8));
 const ridge=info.type==='ridge'||info.type==='rift';
 return r*((ridge ? .67:.35)+.12*Math.sin(x*.59+j.expanse)+.09*Math.sin(z*.4));
}
function chooseCrossing42(j){
 // Supply detours may cross a gate without choosing the expedition's boon.
 if(typeof autoGather!=='undefined'&&autoGather?.j===j&&!autoGather.run)return;
 if(!j.land42||j.land42.boon>=0||j.hp<=0||j.road||j.cleared)return;
 const p=fieldCell(j.x,j.z),gate=terrain42(j).gates.find(g=>g.cell===p);
 if(!gate)return;
 j.land42.boon=gate.boon;
 if(typeof lampCheck11==='function')lampCheck11(state,j);
 if(j.season5?.project===1)j.hp=Math.min(health(state),j.hp+20);
 const [name,skill]=landBoons42[gate.boon];
 soundCue('gear');toast(name+' · '+skill);save();
}
function nearSecret42(j){
 if(j.deep6?.below||!j.land42||state.discoveries42?.includes(j.expanse))return false;
 const p=terrain42(j).cache;
 return dist(p,j)<2.14&&bestiarySight(j,p);
}
function unearth42(j){
 if(j!==state.journey||j.hp<=0||j.road||!nearSecret42(j))return false;
 (state.discoveries42??=[]).push(j.expanse);
 const title=landSecrets42[j.expanse];
 state.domain.ink++;loot(state,cost(),15);
 recordDeed(state,title+' · +1 insight');soundCue('gear');
 toast(title+' · +1 insight · +15 XP');save();fieldHUD();return true;
}
function atlasCrossings42(j){
 if(!j.land42)return '';
 const info=terrain42(j),owned=state.discoveries42?.includes(j.expanse),first=j.land42.boon;
 const cells=info.gates.map(g=>{
  const [name,skill,pic]=landBoons42[g.boon];
  const tint='#'+landBoons42[g.boon][3].toString(16);
  return '<span class="'+(first===g.boon?'kept':'')+'" style="border-top:3px solid '+tint+'">'+icon(pic)+name+'<b>'+skill+'</b></span>';
 }).join('');
 const secret=owned?'✓ '+landSecrets42[j.expanse]:'Look for gold sparks on the far bank';
 return (j.deep6?deepCard6(state,j):'')+(j.season5?seasonCard5(j):'')+(j.front43?frontCard43(j):'')+'<div class="crossings42"><b>'+(first<0?'First crossing grants one blessing':'Crossing · '+landBoons42[first][0])+'</b><div>'+cells+'</div><small>'+secret+'</small></div>';
}

// A shared, slightly irregular edge lattice keeps adjacent slopes watertight.
function reliefMesh42(j,r,info){
 const points=[],colors=[],bank=new T.Color(r.ground),cliff=new T.Color(r.leaf).multiplyScalar(.78);
 const tri=(a,b,c)=>{for(const p of [a,b,c]){points.push(p.x,p.y,p.z);colors.push(p.r,p.g,p.b)}};
 const vertex=(x,y,z,color,k)=>({x,y,z,r:color.r*k,g:color.g*k,b:color.b*k});
 const rand=roll23(j.seed^16345),corners=[];
 for(let z=-14.5;z<15;z++)for(let x=-14.5;x<15;x++){
  const q={x:x*fieldScale,z:z*fieldScale},a=landRise42(j,q);
  let coastX=0,coastZ=0,walk=0;
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const k=fieldCell((x+.5*sx)*fieldScale,(z+.5*sz)*fieldScale);
   if(!j.grid[k])continue;
   coastX+=sx;coastZ+=sz;walk++;
  }
  const lock=info.gates.some(g=>Math.abs(x-g.x)===.5&&Math.abs(z-g.z)<2);
  const bend=lock?0:1;
  const dx=((rand()-.5)*.34+(walk===1 ? .43:walk===3?-.32:0)*coastX)*bend;
  const dz=((rand()-.5)*.34+(walk===1 ? .43:walk===3?-.32:0)*coastZ)*bend;
  const tone=(walk===4 ? .94:.68)+rand()*.2+.1*Math.cos(.55*x+.62*z)+a*.1;
  corners.push(vertex(q.x+dx,a-.026,q.z+dz,bank,tone));
 }
 for(let i=0;i<841;i++){
  if(!j.grid[i])continue;
  const row=Math.floor(i/29),col=i%29,v=row*30+col;
  const a=corners[v],b=corners[v+30],c=corners[v+31],d=corners[v+1];
  const pt=fieldPoint(i),y=landRise42(j,pt);
  const bridge=j.grid[i]===2&&info.gates.some(g=>g.x===col-14&&Math.abs(g.z-row+14)<2);
  if(bridge)continue;
  const mid=vertex(pt.x,y-.012,pt.z,bank,.86+rand()*.18);
  tri(a,b,mid);tri(b,c,mid);tri(c,d,mid);tri(d,a,mid);
  const edge=(p,q)=>{
   const down=(p,y,f)=>vertex(p.x,y,p.z,cliff,f);
   const l=down(p,p.y,.92),m=down(q,q.y,.92),t=down(p,-1,.46),u=down(q,-1,.46);
   tri(l,m,t);tri(m,u,t);
   const edgeColor=info.type==='rift'?0xf99a3b:info.type==='ridge'?0xb2babb:0xc3ab79;
   const trim=new T.Color(edgeColor);
   const inset=(a,b)=>vertex(a.x+(b.x-a.x)*.18,a.y+.007,a.z+(b.z-a.z)*.18,trim,.8+rand()*.19);
   const strip=(a,b)=>vertex(a.x+(b.x-a.x)*.07,Math.max(-.31,a.y+.002),a.z+(b.z-a.z)*.07,trim,.66);
   const pa=inset(l,mid),pb=inset(m,mid),qa=strip(l,m),qb=strip(m,l);
   tri(pa,pb,qa);tri(pb,qb,qa);
  };
  if(!col||!j.grid[i-1])edge(b,a);
  if(!row||!j.grid[i-29])edge(a,d);
  if(col===28||!j.grid[i+1])edge(d,c);
  if(row===28||!j.grid[i+29])edge(c,b);
 }
 return batchMesh(points,colors,false);
}
function crossingModel42(g,info,r,p,x,z){
 const {type}=info,bank=type==='river'||type==='rift',c=landBoons42[p.boon][3];
 if(bank){
  for(let k=-2;k<=2;k++){
   const y=.09-.03*Math.abs(k);
   box3(g,k%2?0x915830:0xb77840,x,y-.12,z+.493*k,2.47,.15,.46);
  }
  for(const d of [-1,1]){
   box3(g,0x573b2d,x+d*1.08,-.13,z,.14,.16,2.48);
   box3(g,0xbb9765,x+d*1.07,.4,z,.065,.065,2.49);
   for(const h of [-1,1])post(g,0x5a3727,x+d*1.07,.08,z+h*.96,.105,.97);
  }
 }
 if(z!==p.point.z)return;
 // Roadside pennants repeat the color and emblem from the chart.
 for(const d of [-1,1]){
  box3(g,c,x+d*1.23,1.34,z+.62,.38,.65,.05);
  box3(g,0x4a3932,x+d*1.23,1.37,z+.67,.16,.17,.05).rotation.z=Math.PI/4;
  post(g,0xd4b575,x+d*1.23,1.7,z+.62,.043,.5).rotation.z=Math.PI/2;
 }
 if(type==='grotto'){
  for(const d of [-1,1]){
   box3(g,0x654226,x+d*1.04,1.18,z,.26,2.42,.31);
   box3(g,0x916440,x+d*.79,2.06,z,.18,.91,.26).rotation.z=d*.84;
  }
  box3(g,0x7e4f33,x,2.44,z,2.86,.26,.44);
  box3(g,0x413229,x,2.35,z,.33,.45,.5);
  for(const d of [-1,1])for(let i=-1;i<=1;i++)box3(g,0x573d2f,x+d*.54,.018,z+i*2.45,.09,.05,2.46);
 }else if(!bank){
  for(const d of [-1,1]){
   box3(g,r.leaf,x+d*1.28,.8,z,.63,1.72,.75);
   box3(g,r.accent,x+d*1.28,1.59,z,.72,.09,.84);
  }
 }
 for(const d of [-1,1]){
  post(g,0x49382e,x+d*1.06,.9,z+.62,.067,1.8);
  piece3(g,floretGeo,c,x+d*1.06,1.89,z+.62,.19,.36,.19);
 }
}
function makeLandscape42(j,r,rand){
 if(j.season5)r=palette5(j,r);
 if(j.under43)r={...r,ground:halls43[j.expanse][1],water:0x171523,leaf:0x4b3955,accent:halls43[j.expanse][2]};
 const camp=j.season5?.project?campCell5(j):-1;
 const info=terrain42(j),cells=new Map(),water=new T.Group(),drift=new T.Group();
 box3(water,r.water,0,-.55,0,100,.36,100);
 root3.add(bake(water,false),reliefMesh42(j,r,info));
 for(let k=0;k<841;k++){
  const {x,z}=fieldPoint(k),a=k%29-14,b=Math.floor(k/29)-14,walk=j.grid[k];
  if(!walk&&!adj23(k).some(i=>j.grid[i]))continue;
  const cell=Math.floor((x+36)/11)+Math.floor((z+36)/11)*7;
  if(!cells.has(cell))cells.set(cell,new T.Group());
  const g=cells.get(cell),low=b-info.bed[a+14];
  if(k===camp)continue;
  if(j.season5&&walk&&fordTile5(j,g,k,x,z))continue;
  if(j.under43){vaultPiece43(j,g,k,x,z,walk,info.gates.find(q=>q.x===a&&Math.abs(q.z-b)<2));continue}
  // Break up the bank at the water line and shade the route into each pass.
  if(!walk&&Math.abs(low)<=2){
   for(const q of adj23(k)){
    if(!j.grid[q]||j.grid[q]===2)continue;
    const f=fieldPoint(q),east=f.x!==x,rock=info.type==='rift'?0x443043:0x867258;
    for(let t=0;t<3;t++){
     const offset=(t-1)*.62+rand()*.16;
     const px=x+(f.x-x)*.38+(east?0:offset),pz=z+(f.z-z)*.38+(east?offset:0);
     const radius=.27+rand()*.34;
     piece3(g,roundGeo,rand()>.6?r.leaf:rock,px,-.16,pz,radius,.26+rand()*.32,radius*.9);
     if(info.type==='river'&&t===0)for(let u=-1;u<=1;u++)
      cone(g,u===1?0xccad51:0x648443,px+u*.12,.19,pz,.067,.5+rand()*.52).rotation.z=-u*.29;
     if(info.type==='river'||info.type==='rift')
      piece3(g,roundGeo,info.type==='river'?0x68b49d:0xfb9b33,px,-.356,pz,.69,.026,.64);
    }
   }
  }
  const gate=info.gates.find(q=>q.x===a&&Math.abs(q.z-b)<2);
  if(!walk){
   if(Math.abs(low)<=1&&(info.type==='river'||info.type==='rift')){
    for(let m=0;m<3;m++)box3(drift,m?0xfff4bf:0xb5e7df,x+rand()*1.5-.75,-.34,z+rand()*1.9-.95,.24+rand()*.76,.018,.035);
    continue;
   }
   if(info.type==='grotto'||info.type==='ridge'){
    const h=.65+.4*rand(),t=info.type==='grotto'?0x4f425a:r.leaf;
    blob(g,t,x,-.07,z,1.54,h,1.48);
    blob(g,r.leaf,x+.29,.28,z,1.09,h*.9,1.03);
    if(r.art==='haunt')fieldLandmark(g,r,x,z,.57,rand);
    else if(k%3===0)fieldLandmark(g,r,x-.31,z,.46,rand);
    if(info.type==='grotto'&&k%3===1)for(let m=0;m<3;m++)piece3(g,floretGeo,m===0?r.accent:0x9793ca,x+(m-1)*.38,1.08,z,.28,.8-rand()*.32,.24).rotation.z=(1-m)*.49;
   }else if(Math.abs(low)<=1&&info.type==='rampart'){
    box3(g,r.leaf,x,.23,z,2.46,1.23,2.45);
    for(let m=-1;m<=1;m++)box3(g,0x85695a,x+m*.82,1,z+.86,.49,.47,.48);
   }else if(['pine','giant','haunt','grass','rose','reed'].includes(r.art)){
    blob(g,r.leaf,x,-.32,z,1.47,.57,1.46);
    fieldLandmark(g,r,x-.41,z+.23,.47,rand);fieldLandmark(g,r,x+.34,z-.45,.77,rand);
   }else if(!['lava','reef','cloud','temple'].includes(r.art)||rand()<.6)fieldLandmark(g,r,x,z,.65+rand()*.23,rand);
   continue;
  }
  if(gate){crossingModel42(g,info,r,gate,x,z);continue}
  const height=landRise42(j,{x,z});
  if(Math.abs(low)===2||Math.abs(low)===3){
   const soil=info.type==='river'?0xb29c61:info.type==='ridge'?0x97a9be:0x965f44;
   for(let m=0;m<3;m++)piece3(g,roundGeo,m?r.leaf:soil,x+(rand()-.5)*1.5,height+.014,z+(rand()-.5)*1.57,.091+rand()*.15,.061,.084);
   if(!info.gates.some(g=>Math.abs(a-g.x)<1)&&Math.abs(low)===2){
    const offset=Math.sign(low)*.88;
    if(info.type==='river')fieldLandmark(g,r,x+.67,z-offset,.55+rand()*.19,rand);
    else blob(g,r.leaf,x+.64,height+.13,z-offset,.4,.23,.31);
   }
  }
  if(rand()>.13){
   const px=x+rand()*1.64-.82,pz=z+rand()*1.64-.82,h=landRise42(j,{x:px,z:pz});
   if(['grotto','rift','ridge'].includes(info.type)){
    for(let l=-1;l<=1;l++)piece3(g,roundGeo,l===1&&k%11===0?r.accent:r.leaf,px+l*.17,h+.028,pz+l*.1,.066+l*.016,.081,.13);
   }else{
    for(let l=-1;l<=1;l++)cone(g,l===1&&k%13===1?r.accent:r.leaf,px+l*.113,h+.069,pz+l*.04,.064,.14+rand()*.26).rotation.z=-l*.53;
   }
  }
  if(walk===2||Math.abs(low)===4){
   for(let l=-1;l<=1;l++)piece3(g,roundGeo,0xbd9157,x+l*.34,height+.024,z+rand()*.36,.2,.035,.12);
  }
 }
 const chunks=Array.from(cells.values()).filter(g=>g.children.length).map(g=>{const m=bake(g,false);root3.add(m);m.geometry.computeBoundingSphere();return m});
 const ripples=drift.children.length?bake(drift,false):null;
 if(ripples)root3.add(ripples);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const glint=new T.Group(),motes=new T.Group();
 for(let i=0;i<8;i++){
  const a=i*.785;
  piece3(glint,floretGeo,i%2?0xf1b547:0xffffc0,.67*Math.cos(a),.51+i%3*.54,.67*Math.sin(a),.094,.22,.094);
 }
 const cold=['ice','cloud','prism','haunt','reef'].includes(r.art);
 const weather=j.season5?.weather,dry=j.season5&&['sand','lava'].includes(r.art),rain=weather===0&&!dry;
 for(let k=0;k<64;k++){
  const tint=weather==null?(cold?0xcaf7ff:r.accent):dry&&weather!==3?0xffc574:climate5[weather][4];
  const mote=piece3(motes,roundGeo,tint,(rand()-.5)*23,.32+rand()*2.5,(rand()-.5)*23,weather===2?.093:.045,rain?.18:.047,.037);
  if(rain)mote.rotation.z=-.42;
 }
 const coins=bake(glint,false),particles=bake(motes,false);
 root3.add(coins,particles);
 const animateTowns=j.deep6?deepModels6(j):null;
 const animateFront=j.front43?frontModels43(j):null;
 const animateSeason=j.season5?seasonModels5(j,camp):null;
 return t=>{
  const active=state.quality&&!reduce.matches;
  if(animateFront)animateFront(t,active);
  if(animateTowns)animateTowns(active?t:0);
  if(animateSeason)animateSeason(t,active);
  if(ripples)ripples.position.x=active ? .46*Math.sin(t*1.6):0;
  particles.visible=active;
  if(active){
   particles.position.set(j.x+Math.sin(t),.15*Math.sin(t*2),j.z);
   particles.rotation.y=t*.08;
   if(rain||weather===3)particles.position.y=1.75-(t*(rain?4.8:1.2))%3;
  }
  coins.visible=!state.discoveries42?.includes(j.expanse)&&dist(j,info.cache)<sight(j)&&bestiarySight(j,info.cache);
  if(coins.visible){
   coins.position.set(info.cache.x,landRise42(j,info.cache)+.28+(active ? .09*Math.sin(t*3):0),info.cache.z);
   coins.rotation.y=active?t*1.44:0;
  }
  for(const c of chunks){const b=c.geometry.boundingSphere;c.visible=Math.hypot(b.center.x-j.x,b.center.z-j.z)<b.radius+13}
 };
}
function drawGateChart42(c,map,j,mini){
 const info=terrain42(j);
 if(j.front43)chartFront43(c,map,j,mini);
 if(j.deep6)plotDeep6(c,map,j,mini);
 if(j.season5)chartSeason5(c,map,j,mini);
 for(const g of info.gates){
  const [x,y]=map.pos(g.point),r=mini?4:6;
  const col='#'+landBoons42[g.boon][3].toString(16);
  chartLine(c,[[x,y-15],[x,y+15]],'#36231d',7);
  chartLine(c,[[x,y-15],[x,y+15]],col,4);
  for(const dy of [-10,0,10])chartLine(c,[[x-3,y+dy],[x+3,y+dy]],'#60362c',1.2);
  chartCircle(c,x,y,r+1,'#271f2a',col,j.land42.boon===g.boon?3:1.4);
  c.fillStyle=col;c.font='bold '+(mini?8:12)+'px Nunito';c.textAlign='center';c.fillText(['»','✦','◆'][g.boon],x,y+r*.53);
 }
 if(j.fog[j.land42.cache]&&!state.discoveries42?.includes(j.expanse)){
  const [x,y]=map.pos(info.cache);
  chartLine(c,[[x-5,y],[x-1,y-1],[x,y-6],[x+1,y-1],[x+5,y],[x+1,y+1],[x,y+6],[x-1,y+1]],'#63391e',1.36,'#ffcd53');
 }
}
