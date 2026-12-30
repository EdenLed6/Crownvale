'use strict';
const cardinal={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
const opposite={N:'S',E:'W',S:'N',W:'E'};
const compass={N:'North',E:'East',S:'South',W:'West'};
const namesByZone=[
 ['Root cellar','Wolf run','The hollow oak','Foxfire lodge','Thorn gallery','Widow’s hoard','Den of bells'],
 ['Pilgrim’s step','Copper ward','Forgotten stores','Abbey hearth','Pendulum hall','Mint of the monks','Stone choir'],
 ['Icebound stair','Snowblind pit','Driftwood hold','Last warm light','Shard crossing','Glass vault','Frozen watch'],
 ['Scorched arch','Ember court','Charcoal store','Rebel refuge','Ash causeway','King’s treasury','Orrek’s throne']
];
const sceneKinds=['entry','hunt','cache','camp','trial','vault','lair'];
const chestAt=(t,x,z)=>({t,x,z});
function chestSite(j){
 if(!j?.rooms)return 'coffer';
 const region=j.saga?.region;
 if(region==null?j.id===3:[4,7,10].includes(region))return 'armory';
 return (region==null?j.id===1:region===11)?'archive':'coffer';
}
function validFieldFind(j){
 return j.fieldFind===undefined||j.fieldFind!=='coffer'&&j.fieldFind===chestSite(j);
}
function monster(id,x,z,rank,legend){
 const boss=rank&&id===3;
 const hp=legend?384+Math.min(750,60*(legend-1)):boss?608:rank?300+id*38:[68,104,136,174][id];
 const damage=legend?39+Math.min(32,(legend-1)*3):boss?48:rank?36:[14,26,24,29][id];
 return {t:boss?'boss':id===1?'boar':'wolf',x,z,hp,max:hp,elite:!!rank,legend:!!legend,
  range:boss?3.1:rank?2.72:id===1?2.55:2.08,rest:.25,damage};
}
function layout161(s,id,legend=false){
 const rooms={},seed=(s.visits+id*3)%8,side=seed%2?-1:1;
 function add(i,gx,gy,...nodes){
  const key=sceneKinds[i],kind=i===6&&(id===1||id===2)?'shrine':key;
  rooms[key]={gx,gy,name:legend&&i===6?'Pale court':namesByZone[id][i],kind,exits:{},nodes,seen:i===0};
 }
 const p=chestAt;
 add(0,0,0,p('wood',-3,1),p('stone',3,1),p('food',-3,-2.9));
 if(id===0)rooms.entry.nodes.push(p('track',.1,-1.1));
 add(1,0,-1,monster(id,-.5,-.8,false),p('food',3,2.25));
 add(2,-side,0,p('wood',-2,-2),p('stone',2,-2),p('food',2,2),p('chest',-2,2));
 add(3,side,0,p('camp',0,0),p('wood',3,-2.2));
 add(4,side,-1,p('rune',2.85*side,-2.7),p('trap',.7*side,-.3),p('trap',2.65*side,1.5),p('stone',-2.7*side,2.6));
 add(5,-side,-1,p('chest',-2.6*side,-2.6),monster(id,.3,.4,false),p('stone',2.8*side,-2.3));
 if(typeof vaultHealth41==='function')vaultHealth41(id,rooms.vault.nodes.find(enemy));
 add(6,0,-2,...(id===1||id===2?[p('shrine',0,-1.2)]:[monster(id,0,-1.4,true,legend?s.hunts+1:0)]));
 if(seed&2)Object.assign(rooms.camp,{gx:0,gy:1});
 if(seed&4)Object.assign(rooms.vault,{gx:-side*2,gy:0});
 const spin=s.visits?Math.floor(s.visits/2+id)%4:0;
 for(const room of Object.values(rooms)){
  for(let step=0;step<spin;step++)[room.gx,room.gy]=[-room.gy,room.gx];
  // The cache carries the local trade. A deeper vault has the region's exports.
  for(const node of room.nodes)if(node.t==='chest')node.reserve=(room===rooms.vault?
   ['wood','gold','stone','gold']:['food','gold','stone','wood'])[id];
 }
 function link(a,b){
  const u=rooms[a],v=rooms[b];
  const d=Object.keys(cardinal).find(k=>cardinal[k][0]===v.gx-u.gx&&cardinal[k][1]===v.gy-u.gy);
  u.exits[d]=b;v.exits[opposite[d]]=a;
 }
 link('entry','hunt');link('hunt','trial');link('hunt','lair');link('entry','cache');
 link('entry','camp');link('cache','vault');
 if(!(seed&2))link('camp','trial');
 if(!(seed&4))link('hunt','vault');
 if(typeof placeSiteStock==='function')placeSiteStock(id,rooms,s.visits);
 for(const [room,r] of Object.entries(rooms))markSupplies(s,{id},room,r.nodes);
 return rooms;
}
function depart(s,id,legend=false){
 if(s.journey||!Number.isInteger(id)||!zones[id]||s.chapter<zones[id][3]||legend&&(id!==0||s.chapter<2))return false;
 const rooms=layout161(s,id,legend);
 s.visits++;
 s.journey={id,legend,agility:rankOf(s,'grace'),rooms,room:'entry',nodes:rooms.entry.nodes,x:0,z:2.55,face:Math.PI,hp:health(s),kills:0,xp:0,loot:cost(),order:[],lights:[false,true,false,false,true],startLevel:level(s),boon:'',rune:false,turns:0};
 return true;
}
const current=j=>j.rooms[j.room];
const visited=j=>Object.values(j.rooms).filter(r=>r.seen).length;
const threat=j=>j.nodes.find(n=>enemy(n)&&!n.done);
const gateAt=(d,radius=5.88)=>({x:cardinal[d][0]*radius,z:cardinal[d][1]*radius});
function visiblePassage(j,d){
 const to=current(j).exits[d];
 return !!to&&(to!=='hollow'||!!j.tracked);
}
function passageAt(j,p){
 if(!j.rooms)return;
 return Object.keys(current(j).exits).find(d=>{
  if(!visiblePassage(j,d))return false;
  const [x,z]=cardinal[d];
  const depth=x*p.x+z*p.z;
  return depth>=4.74&&depth<=(z<0?8.1:6.6)&&Math.abs(z*p.x-x*p.z)<1.17;
 });
}
const legible={entry:'Entrance',hunt:'Guard',camp:'Rest',trial:'Key',cache:'Stores',vault:'Gold',lair:'Bell',shrine:'Puzzle'};
function barred(j,d){
 const to=current(j).exits[d];
 if(!to)return 'No passage';
 if(j.saga){
  const message=sagaBarrier(j,to);
  if(message)return message;
  return threat(j)&&!j.rooms[to].seen?'Defeat the guard or retreat':'';
 }
 if(to==='lair'&&j.oath&&j.id===1&&j.rooms.vault.nodes.some(n=>enemy(n)&&!n.done))return 'Defeat the vault guard';
 if(to==='lair'&&!j.rune)return 'A brass key fits here';
 if(to==='lair'&&j.legend&&!j.tracked)return 'Read the tracks in the entrance';
 if(threat(j)&&to!=='entry'&&!j.rooms[to].seen)return 'Defeat the guard or retreat';
 return '';
}
function passage(j,d){
 if(barred(j,d)||dist(j,gateAt(d))>1.1)return false;
 const from=current(j);
 from.nodes=j.nodes;
 for(const n of j.nodes){n.wind=0;n.walk=false;n.follow=false;n.chain=false}
 j.room=from.exits[d];const r=current(j);r.seen=true;j.nodes=r.nodes;
 j.x=-cardinal[d][0]*3.45;j.z=-cardinal[d][1]*3.45;j.face=Math.atan2(cardinal[d][0],cardinal[d][1]);
 j.immune=.68;j.walk=false;j.turns++;j.swing=0;j.hit=0;
 if(j.saga?.encounter?.used)sagaArrival(j);
 return true;
}
function pathTo(j,dest){
 const todo=[[j.room,'']],used=new Set([j.room]);
 for(let i=0;i<todo.length;i++){
  const [k,first]=todo[i];
  if(k===dest)return first;
  for(const [d,next] of Object.entries(j.rooms[k].exits)){
   if(used.has(next))continue;
   used.add(next);todo.push([next,first||d]);
  }
 }
 return '';
}
function directionHint(j){
 if(j.step270&&(j.stepWon270||!threat(j)))return stepHint270(j);
 if(j.saga)return sagaHint(j);
 const special=trialHint(j);if(special)return special;
 if(j.cleared)return {text:'Sanctum cleared. Return for your reward.',op:'leave',label:'Return home'};
 if(threat(j))return {text:combatCue(j)||'Strike, then dodge the red circle',op:'seek',label:'Engage'};
 const dest=j.oath&&j.id===1&&j.rooms.vault.nodes.some(n=>enemy(n)&&!n.done)?'vault':j.legend&&!j.tracked?'entry':!j.rune?'trial':'lair';
 if(dest===j.room){
  const t=dest==='trial'?'rune':dest==='entry'?'track':'shrine';
  return {text:t==='rune'?'Dodge spikes. Take the brass key':t==='track'?'Read the paw prints':'Solve the shrine',op:'target:'+j.nodes.findIndex(n=>n.t===t),label:t==='rune'?'Take key':t==='track'?'Read tracks':'Approach shrine'};
 }
 const d=pathTo(j,dest);return {text:compass[d]+' • '+(dest==='vault'?'Defeat the vault guard':dest==='entry'?'Read the tracks':dest==='trial'?'Find the brass key':j.legend?'Hunt the pale king':j.id===0?'Defeat the pack leader':j.id===3?'Confront Orrek':'Reach the bell'),op:'door:'+d,label:'Go '+compass[d].toLowerCase(),d};
}
// Each edge is shared by the collision hull, cutaway scenery and parchment.
const hallPlans=new WeakMap(),hallFaces=Object.keys(cardinal);
function hallLevel(r){
 return r.kind==='vault'?-1:['lair','shrine'].includes(r.kind)?1:0;
}
function hallPlan(r,province=0){
 let plan=hallPlans.get(r);
 if(plan?.province===province&&plan.kind===r.kind)return plan;
 const turn=Math.abs((r.gx||0)*5+(r.gy||0)*3+province)%4;
 // Cardinal wall depths and four independent corner treatments. Recesses
 // retain enough clearance for the original supplies and trap layouts.
 const [spans,corners]={
  entry:[[4.64,5.41,5.48,5.32],['b1.24','n2.02','n2.02','b1.24']],
  hunt:[[5.4,5.04,5.43,5.1],['n2.23','n2.23','n2.23','n2.23']],
  cache:[[3.27,5.49,3.24,5.42],['b0','b0','b0','b0']],
  camp:[[4.45,4.1,4.41,4.23],['b0','n1.25','b.52','b0']],
  trial:[[5.54,3.48,5.46,3.39],['b1.73','b0','b1.71','b0']],
  vault:[[4.32,4.32,4.32,4.32],['a3.04','a3.04','a3.04','a3.04']],
  lair:[[5.42,5.12,5.43,5.15],['a3.32','b2.76','b2.76','a3.32']],
  shrine:[[5.48,4.73,5.51,4.71],['a3.18','n1.62','n1.62','a3.18']]
 }[r.kind]||[[4.62,3.71,5.14,4.74],['b1.1','a2','b.4','n1.31']];
 const depth=spans.map((_,i)=>spans[(i+turn)%4]);
 const profiles=corners.map((_,i)=>corners[(i+turn)%4]);
 const cut=profiles.map(code=>Number(code.slice(1)));
 const outline=[],edges={};
 hallFaces.forEach((d,i)=>{
  const [x,z]=cardinal[d],a=depth[i],lo=-depth[(i+3)%4]+cut[(i+3)%4],hi=depth[(i+1)%4]-cut[i];
  const at=(t,f=a)=>[f*x-z*t,f*z+x*t];
  const start=at(lo),end=at(hi),bend=[end],radius=cut[i];
  if(profiles[i][0]==='n')bend.push(at(hi,a-radius));
  if(profiles[i][0]==='a')for(let n=1;n<6;n++){
   const q=n*Math.PI/12;
   bend.push(at(hi+Math.sin(q)*radius,a-radius+Math.cos(q)*radius));
  }
  outline.push(start,...bend);
  edges[d]={a,start,end,bend,x,z};
 });
 hallFaces.forEach((d,i)=>edges[d].bend.push(edges[hallFaces[(i+1)%4]].start));
 plan={outline,depth,cut,profiles,edges,province,kind:r.kind};hallPlans.set(r,plan);
 return plan;
}
function floorPlan(j,r=current(j)){
 const plan=hallPlan(r,j.saga?.region??j.id);
 return typeof sitePlan==='function'?sitePlan(j,r,plan):plan;
}
function reliefDoor(r){
 return r.kind==='camp'&&r.relief>=3&&hallFaces.find(d=>!r.exits[d]);
}
function clipChamber(j,n){
 const r=current(j),plan=floorPlan(j,r),x=n.x,z=n.z;
 const d=Math.abs(x)>Math.abs(z)?x>0?'E':'W':z>0?'S':'N';
 const axial=Math.min(Math.abs(x),Math.abs(z));
 if(axial<=.83&&(visiblePassage(j,d)||d===reliefDoor(r))){
  const radius=d===reliefDoor(r)?5:5.95;
  n.x=Math.max(-radius,Math.min(radius,x));n.z=Math.max(-radius,Math.min(radius,z));return;
 }
 if(plan.site)return siteClip(plan,n);
 const [north,east,south,west]=plan.depth;
 const a=x<0?west:east,b=z<0?north:south;
 let u=Math.min(Math.abs(x),a-.22),v=Math.min(Math.abs(z),b-.22);
 const k=x<0?(z<0?3:2):(z<0?0:1),rad=plan.cut[k],type=plan.profiles[k][0];
 const du=u-(a-rad),dv=v-(b-rad);
 if(type==='n'){
  if(du>-.22&&dv>-.22){
   if(du<dv)u=a-rad-.22;else v=b-rad-.22;
  }
 }else if(type==='a'){
  const length=Math.hypot(du,dv);
  if(du>0&&dv>0&&length>rad-.24){
   u=a-rad+du*(rad-.24)/length;v=b-rad+dv*(rad-.24)/length;
  }
 }else{
  const excess=du+dv-rad+.3;
  if(excess>0){u-=excess*.5;v-=excess*.5}
 }
 n.x=u*Math.sign(x);n.z=v*Math.sign(z);
}
function stairDelta(j,d){
 const r=current(j);
 if(d===reliefDoor(r))return 1;
 if(!visiblePassage(j,d)||!j.rooms[r.exits[d]])return 0;
 return Math.sign(hallLevel(j.rooms[r.exits[d]])-hallLevel(r));
}
function hallRise(j,n){
 const {x,z}=n;
 if(Math.min(Math.abs(x),Math.abs(z))>.83||Math.max(Math.abs(x),Math.abs(z))<3.54)return 0;
 const d=Math.abs(x)>Math.abs(z)?x>0?'E':'W':z>0?'S':'N';
 const step=Math.max(0,Math.floor((Math.max(Math.abs(x),Math.abs(z))-floorPlan(j).edges[d].a+.24)/.24));
 return stairDelta(j,d)*Math.min(step,7)*.086;
}
function boundRoom(j){
 if(!j.rooms)return;
 for(const n of [j,...j.nodes.filter(enemy)]){
  const radius=n===j&&passageAt(j,n)?5.95:5;
  n.x=Math.min(radius,Math.max(-radius,n.x));n.z=Math.min(radius,Math.max(-radius,n.z));
 }
}
const reliefFootfalls=new WeakMap();
function reliefTargets(j){
 const r=current(j),d=hallFaces.find(k=>!r.exits[k]);
 const plates=[{x:-2.43,z:-1.75},{x:2.08,z:1.79},{x:-2.12,z:1.855}];
 if((r.gx+r.gy)<0)plates.reverse();
 return [...plates,gateAt(d,4.87)];
}
function stepRelief(s){
 const j=s.journey;
 if(!j?.rooms||j.saga||j.room!=='camp'||j.hp<=0||j.road)return;
 const r=current(j),count=r.relief||0;
 if(count===4||!hallFaces.some(d=>!r.exits[d]))return;
 const i=reliefTargets(j).findIndex((p,k)=>dist(p,j)<(k===3?.58:.56));
 if(i===reliefFootfalls.get(j))return;
 reliefFootfalls.set(j,i);
 if(i<0||count<3&&i===3||count===3&&i!==3)return;
 if(i===3){
  r.relief=4;loot(s,cost(0,0,0,2),6);
  tone(988,.3);toast('Hidden purse · +2 gold · +6 XP');
 }else{
  r.relief=i===count?count+1:i===0?1:0;
  tone([132,392,494,660][r.relief],.22);
  toast(['Step on I, II, III','I · Follow the brass marks','II · One more','III · A hidden stair opens'][r.relief]);
 }
 save();rebuild();makePins();
}
function danger(j,n,dt,protectedFor=j.immune||0){
 if(n.done)return 0;
 n.cool=Math.max(0,(n.cool||0)-dt);
 if(n.wind){
  const impact=n.wind;
  n.wind=Math.max(0,n.wind-dt);
  if(!n.wind){
   n.cool=2.3;
   if(dist(j,n)<1.3&&protectedFor<impact){const loss=Math.min(j.hp,n.hurt||14);j.hp-=loss;j.hit=.18;return loss}
  }
 }else if(!n.cool&&dist(j,n)<1.48)n.wind=.72;
 return 0;
}
function pledge(s,boon){
 const j=s.journey,n=j?.nodes.find(n=>n.t==='camp');
 if(!j||j.road||j.hp<=0||j.oath&&j.id===3||!n||n.done||dist(j,n)>2.15||!['guard','steel','forage'].includes(boon))return false;
 j.boon=boon;n.done=true;
 if(boon==='guard')j.hp=health(s);
 else if(j.saga&&current(j).warm)j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)/4));
 loot(s,cost(),8);
 if(j.saga&&j.room==='lair')finishRoom(s);
 return true;
}
function convoy(s){
 const j=s.journey;
 if(j?.rule280&&j.rooms.lair.nodes.some(n=>!n.done))return false;
 if(!j?.rooms||j.saga||!j.cleared||j.convoy||visited(j)!==7||['hunt','vault'].some(k=>j.rooms[k].nodes.some(n=>enemy(n)&&!n.done)))return false;
 if(s.policy===3){s.steel+=2;j.steelEarned+=2}
 j.convoy=true;s.convoys=(s.convoys||0)+1;
 loot(s,cost(15,15,3,3),30);return true;
}
function finishRoom(s){
 const j=s.journey;
 if(j?.saga&&current(j).circuit)sagaCircuitCheck(current(j));
 if(j?.cleared)return convoy(s);
 if(j?.rule280)return tickTrial280(s);
 if(!j?.rooms||j.room!=='lair'||j.nodes.some(n=>!n.done))return;
 if(j.saga&&j.saga.floor+1<j.saga.floors){j.saga.stageWon=true;return}
 j.cleared=true;awardSteel(s,j);s.victories=(s.victories||0)+1;
 if(!j.id&&!j.saga)s.alpha=true;
 loot(s,cost(),25);convoy(s);awardTrial(s);oathAward(s);
}
function validRooms(j){
 if(!validFieldFind(j))return false;
 if(!j.rooms)return true;
 if(j.saga)return typeof sagaRoomsValid==='function'&&sagaRoomsValid(j);
 if(j.rooms.camp?.relief!==undefined&&(!Number.isInteger(j.rooms.camp.relief)||j.rooms.camp.relief<0||j.rooms.camp.relief>4))return false;
 if(!sceneKinds.includes(j.room)||Object.keys(j.rooms).length!==7)return false;
 const occupied=new Set(),shrine=j.id===1||j.id===2;
 const nodeOK=n=>n&&Number.isFinite(n.x+n.z)&&['camp','chest','food','stone','wood','trap','track','rune','boar','wolf','boss','shrine'].includes(n.t)&&
  (!enemy(n)||Number.isFinite(n.hp)&&Number.isFinite(n.max)&&n.max>0&&n.hp>=0&&n.hp<=n.max&&(n.done||n.hp>0));
 for(const k of sceneKinds){
  const r=j.rooms[k],nodes=k===j.room?j.nodes:r?.nodes;
  if(!r?.exits||!Array.isArray(r.nodes)||!Array.isArray(nodes)||!nodes.length||!nodes.every(nodeOK))return false;
  if(!Number.isInteger(r.gx)||!Number.isInteger(r.gy)||r.kind!==(k==='lair'&&shrine?'shrine':k))return false;
  const cell=r.gx+','+r.gy;
  if(occupied.has(cell))return false;
  occupied.add(cell);
  if(k==='trial'&&!nodes.some(n=>n.t==='rune'&&(!n.done||j.rune))||
    k==='lair'&&!nodes.some(n=>shrine?n.t==='shrine':enemy(n))||
    k==='entry'&&j.legend&&!nodes.some(n=>n.t==='track'))return false;
  for(const [d,to] of Object.entries(r.exits)){
   if(!Object.hasOwn(cardinal,d)||!sceneKinds.includes(to)||j.rooms[to]?.exits?.[opposite[d]]!==k)return false;
   if(j.rooms[to].gx!==r.gx+cardinal[d][0]||j.rooms[to].gy!==r.gy+cardinal[d][1])return false;
  }
 }
 return current(j).seen&&sceneKinds.every(k=>k===j.room||pathTo(j,k));
}
