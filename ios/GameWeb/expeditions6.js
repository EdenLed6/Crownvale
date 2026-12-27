'use strict';
// Each district has three physical doors. Tunnel routes share their positions with the surface,
// but rock, depth, hazards, occupants, visibility and movement are local to this layer.
const settlements6=[
 ['Oakstep','The hollow','Cedar mill'],['Wickmere','Ghost inn','Star tower'],
 ['Pinefoot','Frostwall','Ice chapel'],['The vents','Ash kiln','Old forge'],
 ['Salt gate','Amber well','Dune camp'],['Fenwick','Rush town','The sluice'],
 ['Low tide','Gull pier','Pearl beach'],['Lantern row','The dig','Silver hall'],
 ['Sunken star','Lapis den','Mirror bay'],['Tileworks','The baths','Blue port'],
 ['Fox lodge','Hide camp','West rook'],['Old bones','Chant hall','Violet pit'],
 ['Banner hill','Lion keep','Last post'],['South pen','Horse fair','Shearers'],
 ['Reed house','Lake shrine','Lily bank'],['Mist perch','Windmill','The aerie'],
 ['The thorn','Rose bower','Briar den'],['East ditch','Old camp','Red tent'],
 ['Oakfall','Giant steps','Root court'],['Moth gate','Night market','Lost throne']
];
const cargos6=[['Medicine','heart','Heal 30 HP'],['Black powder','fire','+24% vs boss'],['Survey kit','map','+2 sight']];
const caveModes6=['Steam jet · dodge red','Tide · cross on blue','Bats · walk on green','Fault · keep moving'];
const caveCache6=new WeakMap();
function installDeep6(s,j,list){
 const source=fieldId(0,12),near=fieldFlood(j.grid,source).dist,sites=[];
 const busy=[source,j.land42.cache,j.season5?.ford,...j.nodes.map(n=>fieldCell(n.x,n.z)),...j.hazards,
  ...j.front43?.sites||[],...j.season5?.sites||[],...terrain42(j).gates.map(g=>g.cell)];
 if(j.season5?.project)busy.push(campCell5(j));
 const free=list.filter(k=>j.grid[k]===1&&!busy.includes(k)&&near[k]>=3);
 const far=Math.max(...free.map(k=>near[k]));
 const rng=roll23(j.seed^0x499f73);
 const gap=(a,b)=>Math.hypot(a%29-b%29,Math.floor(a/29)-Math.floor(b/29));
 for(const target of [5,Math.max(12,far*.56),far*.91]){
  let best=Infinity,place=-1;
  for(const k of free){
   if(sites.some(q=>gap(q,k)<5))continue;
   const value=Math.abs(near[k]-target)+Number(busy.some(q=>gap(q,k)<2))*4+rng()*3;
   if(value<best){place=k;best=value}
  }
  if(place<0)return;
  sites.push(place);
 }
 j.deep6={sites,below:false,seen:[],entry:-1,cargo:-1,delivered:-1,paid:false,damage:0,beat:0,cells:[],ward:0,
  age:typeof era5==='function'?era5(s):0};
}
function caves6(j){
 const d=j.deep6;
 if(caveCache6.has(d))return caveCache6.get(d);
 const grid=Array(841).fill(0),rng=roll23(j.seed^Math.imul(j.run+1,1723)),sites=d.sites;
 for(let i=0;i<3;i++){
  let k=sites[i];
  const route=fieldFlood(j.grid,sites[(i+1)%3]);
  grid[k]=1;
  while(route.dist[k]>0){
   const options=adj23(k).filter(v=>route.dist[v]===route.dist[k]-1);
   k=options[Math.floor(rng()*options.length)];
   grid[k]=1;
  }
 }
 const adjacent=k=>adj23(k).filter(v=>j.grid[v]&&grid[v]);
 for(let k=0;k<841;k++)if(j.grid[k]&&!grid[k]&&adjacent(k).length>=2&&rng()<.32)grid[k]=1;
 const paths=sites.map(k=>fieldFlood(grid,k).dist);
 const mode=(j.expanse+j.run+(j.season5?.weather||0))%4;
 const traps=[],depth=grid.map((v,k)=>v?Math.min(8,...paths.map(route=>route[k])):0);
 for(let k=0;k<841;k++)if(depth[k]>=3&&!adjacent(k).some(q=>traps.includes(q))&&rng()<.16+.025*j.tier)traps.push(k);
 const safe=grid.map((v,k)=>v&&depth[k]>=3&&!traps.includes(k)?k:-1).filter(k=>k>=0);
 if(!traps.length&&safe.length)traps.push(safe[Math.floor(safe.length/2)]);
 const result={grid,paths,depth,traps,mode};
 caveCache6.set(d,result);return result;
}
function validExpeditions6(s){
 const a=s?.guilds6;
 if(a!==undefined&&(!Array.isArray(a)||a.length!==20||a.some((v,i)=>!Number.isInteger(v)||v<0||v>7||v&&!(s.outlands?.[i]>0))))return false;
 const j=s?.journey,d=j?.deep6;
 if(d===undefined)return true;
 const id=n=>Number.isInteger(n)&&n>=0&&n<841&&j.grid[n]>0;
 if(!d||d.below&&!j.land42||!Number.isInteger(j.expanse)||!regions23[j.expanse]||!Array.isArray(j.grid)||j.grid.length!==841||
   !Array.isArray(d.sites)||d.sites.length!==3||new Set(d.sites).size!==3||!d.sites.every(id)||
   !Array.isArray(d.seen)||d.seen.length>841||new Set(d.seen).size!==d.seen.length||!d.seen.every(id)||
   !Array.isArray(d.cells)||d.cells.length>841||new Set(d.cells).size!==d.cells.length||!d.cells.every(id)||
   ![d.cargo,d.entry,d.delivered].every(k=>[-1,0,1,2].includes(k))||
   !Number.isInteger(d.age)||d.age<0||d.age>7||typeof d.below!=='boolean'||typeof d.paid!=='boolean'||
   !Number.isFinite(d.beat)||d.beat<0||d.beat>=4||!Number.isFinite(d.ward)||d.ward<0||d.ward>4||
   d.current!==undefined&&!id(d.current)||
   !Number.isInteger(d.damage)||d.damage<0||d.damage>3||d.damage!==Math.min(3,d.cells.length))return false;
 if(d.below!==(d.entry>=0)||d.below&&(j.road||j.escort)||d.delivered>=0&&d.cargo<0||
  d.paid!==(d.delivered>=0&&!!j.cleared)||d.paid&&!(a?.[j.expanse]&(1<<d.delivered)))return false;
 const {grid,traps}=caves6(j);
 if(d.below&&!grid[fieldCell(j.x,j.z)]||!d.seen.every(k=>grid[k])||!d.cells.every(k=>traps.includes(k)))return false;
 const storm=d.storm;
 return storm===undefined||!!storm&&Number.isFinite(storm.time)&&storm.time>=0&&storm.time<=3&&
  [0,1,2].includes(storm.kind)&&[2,3].includes(storm.phase)&&id(storm.center);
}
function deepDoor6(j){
 const d=j.deep6;
 if(!d||!j.land42||j.road||j.hp<=0)return -1;
 return d.sites.findIndex(k=>dist(j,fieldPoint(k))<=1.72&&(d.below||bestiarySight(j,fieldPoint(k))));
}
function supplyLine6(s,j){
 const d=j.deep6;
 if(!d||d.paid||!j.cleared||d.delivered<0||s.journey!==j||j.hp<=0)return;
 const a=s.guilds6??=Array(20).fill(0),bit=1<<d.delivered,i=j.expanse,fresh=!(a[i]&bit);
 d.paid=true;a[i]|=bit;
 const next=(i+1)%20,linked=!!a[next]||!!a[(i+19)%20];
 const xp=(fresh?40:10)+10*(3-d.damage);
 loot(s,cost(),xp);
 if(linked&&d.damage<3){s.domain.ore++;j.ore=(j.ore||0)+1}
 if(fresh){s.domain.ink++;j.insight=(j.insight||0)+1}
 recordDeed(s,settlements6[i][d.delivered]+' · '+xp+' XP'+(fresh?' · +1 insight':'')+(linked&&d.damage<3?' · +1 ore':''));
}
function dive6(s,j,n){
 const d=j.deep6,where=deepDoor6(j);
 if(!d||j!==s.journey||d.below||where<0||j.escort||j.mission8?.fuse||![0,1,2].includes(n)||d.cargo>=0&&d.cargo!==n||d.storm?.time>0)return false;
 d.entry=where;d.below=true;d.cargo=n;d.ward=0;
 if(j.formation7)clearVolley7(j.formation7);
 delete j.battle5;
 Object.assign(j,fieldPoint(d.sites[where]));j.walk=false;
 for(const q of j.nodes)if(q.beast){q.wind=0;delete q.beast.form43;delete q.beast.pulse190;delete q.beast.reply190}
 surveyDeep6(j);return true;
}
function surface6(s,j,back=false){
 const d=j.deep6;
 if(!d?.below||j!==s.journey||j.hp<=0)return false;
 const where=back?d.entry:deepDoor6(j);
 if(where<0)return false;
 const first=where!==d.entry&&d.delivered<0;
 if(first){
  d.delivered=where;
  if(d.cargo===0)j.hp=Math.min(health(s),j.hp+30);
  supplyLine6(s,j);
 }
 d.entry=-1;d.below=false;j.walk=false;
 Object.assign(j,fieldPoint(d.sites[where]));
 if(first)j.immune=Math.max(j.immune||0,1.5);
 surveyField(j);return true;
}
function surveyDeep6(j){
 const d=j.deep6,{grid}=caves6(j),cell=fieldCell(j.x,j.z);
 if(d.current===cell)return;
 d.current=cell;
 for(const k of [cell,...adj23(cell),...adj23(cell).flatMap(adj23)])if(grid[k]&&!d.seen.includes(k))d.seen.push(k);
}
function trapPhase6(j,k){
 const d=j.deep6,{mode}=caves6(j),t=(d.beat+(k%4)*.5)%4;
 return mode===0?t>=2.3:mode===1?t<1.7:mode===2?t>=2:d.ward>.42;
}
function stepDeep6(j,dt){
 const d=j.deep6;
 d.beat=(d.beat+dt)%4;
 const cell=fieldCell(j.x,j.z),{traps,mode}=caves6(j);
 d.ward=d.current===cell&&traps.includes(cell)?Math.min(4,d.ward+dt):0;
 if(traps.includes(cell)&&!d.cells.includes(cell)&&trapPhase6(j,cell)&&(mode!==2||j.walk)&&!(j.immune>0)){
  d.cells.push(cell);d.damage=Math.min(3,d.damage+1);
  const loss=Math.min(j.hp-1,2+j.tier);
  if(loss>0)j.hp-=loss;
  if(mode===1)j.roll=Math.max(j.roll||0,1.22);
  if(mode===2)j.stamina=Math.max(0,(j.stamina||0)-5);
  toast('Cargo · '+(3-d.damage)+'/3');soundCue('hurt');
 }
 surveyDeep6(j);
}


function deepSwitch6(j){
 stopGather();goal=null;stick=null;buttonHeld=false;
 recenter(j.x,j.z);soundCue('gear');refresh();fieldHUD();
}
function useDeep6(j){
 const d=j.deep6,k=deepDoor6(j);
 if(!d||j!==state.journey||j.road||j.hp<=0)return false;
 if(d.below){
  if(k<0){deepMap6(j);return true}
  const delivering=k!==d.entry&&d.delivered<0;
  if(surface6(state,j)){
   deepSwitch6(j);
   toast(settlements6[j.expanse][k]+(delivering?' · '+cargos6[d.cargo][2]:''));
  }
  return true;
 }
 if(k<0)return false;
 if(j.mission8?.fuse){toast('Leave the blast ring!');return true}
 if(j.escort||d.storm?.time>0){toast(j.escort?'Bring your escort home first':'Weather the attack first');return true}
 const names=settlements6[j.expanse];
 const cargo=cargos6.map(([name,pic,skill],n)=>{
  if(d.cargo>=0&&d.cargo!==n)return '';
  return '<button data-dive6="'+n+'">'+icon(pic)+'<span>'+(d.cargo>=0?'Descend':name)+'<small>'+skill+'</small></span>↓</button>';
 }).join('');
 const exits=names.filter((_,i)=>i!==k).join(' or ');
 panel(names[k],'map','<section class="depth6"><p>'+exits+'</p><div class="cut6"><i></i><i></i><i></i></div><p>'+
  (d.delivered>=0?'Passage open':d.cargo>=0?'Delivery pending':'Choose cargo → Other exit → Win for XP')+'</p>'+cargo+
  '<small>'+caveModes6[caves6(j).mode]+'</small></section>',false);
 const el=modal.querySelector('.depth6');
 if(typeof witness9==='function')witness9(state,j,k,el);
 el.onclick=e=>{
  const btn=e.target.closest('[data-dive6]');
  if(el.isConnected&&btn&&dive6(state,j,+btn.dataset.dive6)){
   deepSwitch6(j);toast('Climb a different shaft · map for rope');
  }
 };
 return true;
}
function caveRadar6(canvas,j,local=false){
 const d=j.deep6,c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,{traps}=caves6(j);
 const zoom=local?w/13:Math.min(w,h)/31,baseX=w/2,baseY=h/2;
 const xy=k=>[baseX+(k%29-14-(local?j.x/fieldScale:0))*zoom,baseY+(Math.floor(k/29)-14-(local?j.z/fieldScale:0))*zoom];
 c.fillStyle='#171729';c.fillRect(0,0,w,h);
 for(const k of d.seen){
  const [x,y]=xy(k);
  c.fillStyle=traps.includes(k)&&!d.cells.includes(k)?trapPhase6(j,k)?'#ff7046':'#6ebfa4':'#77668a';
  c.fillRect(x-zoom*.51,y-zoom*.51,zoom*1.03,zoom*1.03);
 }
 for(const [idx,k] of d.sites.entries()){
  const [x,y]=xy(k);
  c.fillStyle=idx===d.entry?'#bdc8ed':'#ffc553';
  const r=zoom*.9;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  c.fillStyle='#2c1f28';c.textAlign='center';c.font='bold '+Math.round(zoom*1.27)+'px Nunito';c.fillText(String(idx+1),x,y+.43*zoom);
 }
 const x=baseX+(local?0:j.x/fieldScale*zoom),y=baseY+(local?0:j.z/fieldScale*zoom);
 c.beginPath();c.arc(x,y,zoom*.48,0,Math.PI*2);c.fillStyle='#fcffff';c.fill();c.strokeStyle='#042e31';c.lineWidth=2;c.stroke();
}
function deepMap6(j){
 const d=j.deep6,names=settlements6[j.expanse];
 panel('Underways','map','<section class="depth6"><canvas width="434" height="434"></canvas><p>'+caveModes6[caves6(j).mode]+'</p><b>Cargo '+(3-d.damage)+'/3 · Use another exit</b><small>'+names.map((n,k)=>(k+1)+' '+n+(k===d.entry?' ↓':' ↑')).join(' · ')+'</small><button data-escape6="1">'+icon('map')+'Rope to '+names[d.entry]+' · No delivery'+'</button></section>'+cta('close','Resume'),false);
 caveRadar6(modal.querySelector('.depth6 canvas'),j);
 const b=modal.querySelector('[data-escape6]');
 b.onclick=()=>{if(b.isConnected&&surface6(state,j,true))deepSwitch6(j)};
}
function underControls6(j,act){
 const d=j.deep6,site=deepDoor6(j),label=site<0?'Map':'Climb';
 const count=$('load6');
 if(count&&count.textContent!==String(3-d.damage))count.textContent=3-d.damage;
 const msg=site>=0?settlements6[j.expanse][site]+' ↑':caveModes6[caves6(j).mode];
 if($('taskLine').textContent!==msg)$('taskLine').textContent=msg;
 if(act.dataset.mode!==label){
  act.dataset.mode=label;act.innerHTML=icon(site<0?'map':'fire')+label;act.setAttribute('aria-label',label);
 }
 const t=String(Math.floor(j.clock*6)),radar=$('radar');
 if(radar.dataset.stamp!==t){radar.dataset.stamp=t;caveRadar6(radar,j,true)}
 captureVitals(j);
}
function deepCard6(s,j){
 const d=j.deep6,i=j.expanse,mask=s.guilds6?.[i]||0;
 const nearby=d.sites.map((k,n)=>({n,p:fieldPoint(k)})).sort((a,b)=>dist(j,a.p)-dist(j,b.p))[0];
 const link=s.guilds6?.[(i+1)%20]||s.guilds6?.[(i+19)%20];
 const note=d.paid?'✓ Delivered':d.delivered>=0?'Win for charter':heading(j,nearby.p)+' '+Math.round(dist(j,nearby.p))+' m · Descend';
 return '<div class="deepCard6">'+icon('map')+'<span>'+settlements6[i][nearby.n]+' · '+note+'<small>Allies '+[1,2,4].filter(bit=>mask&bit).length+
  '/3 · '+(link?'Intact cargo · +1 ore':'Next link · '+regions23[(i+1)%20].name)+'</small></span></div>';
}
function plotDeep6(c,map,j,mini){
 if(j.mission8&&j.mission8.step<3&&!j.cleared&&!j.deep6.below&&j.fog[j.deep6.sites[missionSite8(j)]]){
  const [x,y]=map.pos(missionPoint8(j));
  chartCircle(c,x,y,mini?6:11,'#074039','#92ffee',2);
 }
 for(const [i,k] of j.deep6.sites.entries()){
  if(!j.fog[k])continue;
  const [x,y]=map.pos(fieldPoint(k)),r=mini?4:7;
  chartCircle(c,x,y,r,'#22313c','#ffc778',1.4);
  c.fillStyle='#fff5c9';c.textAlign='center';c.font='bold '+(mini?8:12)+'px Nunito';c.fillText(String(i+1),x,y+r*.53);
 }
}
function headframe6(i,roof){
 const g=new T.Group();
 const wood=0x563e39,stone=0xd5bfa2;
 post(g,0x292633,0,.04,0,.76,.09);
 for(const sign of [-1,1]){
  box3(g,stone,sign*.79,.28,-.09,.39,.54,.49);
  box3(g,wood,sign*.79,1.05,-.09,.23,1.6,.24);
  box3(g,wood,sign*.63,1.48,-.09,.14,.58,.17).rotation.z=sign*.65;
  box3(g,0xffbc51,sign*.78,1.32,.08,.17,.28,.18);
 }
 box3(g,wood,0,1.86,-.09,1.92,.23,.29);
 for(let n=0;n<4;n++)box3(g,0xb88850,0,.12+n*.08,.5+n*.19,.93,.13,.17);
 if(roof){
  for(const sign of [-1,1]){
   const x=sign*.95,z=-.77-sign*.23;
   box3(g,stone,x,.68,z,.83,1.39,.88);
   box3(g,wood,x,1.07,z+.45,.45,.42,.05);box3(g,0xffde85,x,1.07,z+.48,.31,.26,.04);
   if(i===2)post(g,roof,x,1.52,z,.71,.37);
   else cone(g,roof,x,1.87,z,.91,1.29);
  }
  post(g,wood,0,2.19,-.09,.041,.71);
  box3(g,roof,.24,2.34,-.09,.48,.32,.064);
 }
 return bake(g,false);
}
function deepModels6(j){
 const d=j.deep6,colors=[0xc4523d,0x318781,0x9341a3];
 const sites=d.sites.map((k,i)=>{
  const p=fieldPoint(k),obj=headframe6(i,d.below?0:state.guilds6?.[j.expanse]&(1<<i)?0xffb22f:colors[i]);
  obj.position.set(p.x,landRise42(j,p),p.z);root3.add(obj);
  return {p,obj};
 });
 const warning=new T.Group();
 for(let k=0;k<28;k++){
  const a=Math.PI*k/14;
  cone(warning,k%2?0xf26538:0xffca66,Math.cos(a),.19,Math.sin(a),.072,.52);
 }
 const rim=bake(warning,false);root3.add(rim);
 const showMission=typeof missionModels8==='function'&&!d.below?missionModels8(j):null;
 return t=>{
  if(showMission)showMission(t);
  for(const {obj,p} of sites){
   obj.visible=dist(j,p)<=sight(j)&&bestiarySight(j,p);
   if(obj.visible)obj.scale.setScalar(dist(j,p)<1.44?.76:1);
  }
  const b=d.storm;
  rim.visible=!!b?.time;
  if(rim.visible){
   const p=fieldPoint(b.center),r=stormRadius6(b);
   rim.position.set(p.x,landRise42(j,p)+.08,p.z);
   rim.scale.set(r,1.21-b.time*.25,r);
   rim.rotation.y=t*.74;
  }
 };
}


function caveScene6(j){
 const d=j.deep6,{grid,depth,traps,mode}=caves6(j),r=regions23[j.expanse],rand=roll23(j.seed^j.run);
 const base=new T.Group(),crystal=new T.Group(),flame=new T.Group(),doors=deepModels6(j),hazards=[];
 const u=veilMat.uniforms;
 u.base.value.set(0x100e1b);u.light.value.set(0x30263f);sun.color.set(0xffc09d);root3.add(veil);
 box3(base,0x121326,0,-1.9,0,99,.26,99);
 const metal=[0xd48351,0x4ba6c0,0x91ab5c,0xb47cdf][mode];
 for(let k=0;k<841;k++){
  const p=fieldPoint(k),{x,z}=p;
  if(!grid[k]){
   if(!adj23(k).some(v=>grid[v]))continue;
   const h=.36+rand()*.9;
   blob(base,0x3d354b,x,-.73,z,1.49,1.47+h,1.48);
   if(k%3===0)for(let b=0;b<3;b++)piece3(crystal,floretGeo,b?metal:r.accent,x+b*.35,h+.41,z,.27,rand()*.8+.65,.24).rotation.z=.4-b*.43;
   continue;
  }
  const floor=-.14*depth[k],lamp=k%4===0;
  box3(base,k%2?0x605563:0x685b69,x,floor-.89,z,fieldScale,1.78,fieldScale);
  for(const v of adj23(k)){
   if(!grid[v])continue;
   const q=fieldPoint(v),dx=q.x-x,dz=q.z-z;
   for(let b=1;b<=3;b++)box3(base,0x98775e,x+dx*b*.15,floor+.018,z+dz*b*.15,dx?.188:.85,.06,dz?.188:.85);
  }
  if(lamp){
   post(base,0x412228,x+.86,floor+.48,z-.76,.08,.95);
   cone(flame,0xffc84f,x+.86,floor+1.1,z-.76,.17,.51);
  }
  for(let t=0;t<3;t++)blob(base,0x473d51,x-.87,floor+.06,z+rand()-.3,.22,.12,.17);
  if(traps.includes(k)){
   const hot=new T.Group(),safe=new T.Group();
   for(let t=0;t<9;t++){
    const a=t*Math.PI*2/9,u=x+Math.sin(a),v=z+Math.cos(a);
    cone(hot,0xff613d,u,floor+.25,v,.17,.7);
    blob(safe,mode===1?0x71b6fa:0x94e1bc,u,floor+.08,v,.15,.08,.15);
   }
   const warn=bake(hot,false),ok=bake(safe,false);
   root3.add(warn,ok);hazards.push({warn,ok,k,p});
  }
 }
 root3.add(bake(base,false));
 if(crystal.children.length)root3.add(bake(crystal,false));
 const fire=flame.children.length?bake(flame,false):null;
 if(fire)root3.add(fire);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 return t=>{
  doors(t);
  if(fire&&state.quality&&!reduced.matches)fire.position.y=.052*Math.sin(t*8);
  for(const {warn,ok,k,p} of hazards){
   const visible=dist(j,p)<sight(j)&&!d.cells.includes(k);
   warn.visible=visible&&trapPhase6(j,k);ok.visible=visible&&!warn.visible;
   if(warn.visible)warn.position.y=reduced.matches?0:.09*Math.sin(t*9);
  }
  veilTick(j,t);
 };
}
// A phase break triggers one strike. Its center is fixed. The safe zone is always reachable.
const stormRadius6=b=>b.kind===1?2.35:b.kind===2?1.81:1.48;
const storms6=['Embers · step out','Tempest · stay in','Crush · dodge out'];
function awaken6(s,n,phase){
 const j=s.journey,d=j.deep6;
 if(!d||d.below||j.tier<2||!inSight(j,n))return;
 delete j.trial9;
 if(d.age<3||phase===2&&j.mission8?.step===3&&typeof beginTrial9==='function'){
  if(typeof beginTrial9==='function')beginTrial9(s,n,phase);
  return;
 }
 const kind=(j.expanse+phase+n.beast.boss)%3;
 d.storm={center:fieldCell(j.x,j.z),time:d.age>=6?1.72:2.34,phase,kind};
 n.rest=2.8;
 if(s===state){toast(storms6[kind]);soundCue('gear')}
}
function tickStorm6(s,j,dt){
 const d=j.deep6,b=d.storm;
 if(!b?.time||j.hp<=0)return;
 const boss=j.nodes.find(n=>n.role==='lord');
 if(!boss||boss.done||!inSight(j,boss)){b.time=0;return}
 b.time=Math.max(0,b.time-dt);
 if(b.time)return;
 const within=dist(j,fieldPoint(b.center))<=stormRadius6(b);
 const survived=j.immune>0||within===(b.kind===1);
 if(survived){
  boss.open=2.8;j.counter=2.8;
  if(s===state)pop(j,'★ Counter');
 }else{
  const loss=Math.min(j.hp,Math.ceil(health(s)*(.055+.01*d.age)));
  j.hp-=loss;
  if(!j.hp)j.lastBlow={name:storms6[b.kind].split(' · ')[0],icon:'fire',damage:loss};
  if(s===state){pop(j,'-'+loss);soundCue('hurt')}
 }
}

