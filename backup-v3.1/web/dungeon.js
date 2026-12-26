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
function depart(s,id,legend=false){
 if(s.journey||!Number.isInteger(id)||!zones[id]||s.chapter<zones[id][3]||legend&&(id!==0||s.chapter<2))return false;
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
 add(6,0,-2,...(id===1||id===2?[p('shrine',0,-1.2)]:[monster(id,0,-1.4,true,legend?s.hunts+1:0)]));
 if(seed&2)Object.assign(rooms.camp,{gx:0,gy:1});
 if(seed&4)Object.assign(rooms.vault,{gx:-side*2,gy:0});
 const spin=s.visits?Math.floor(s.visits/2+id)%4:0;
 for(const room of Object.values(rooms)){
  for(let step=0;step<spin;step++)[room.gx,room.gy]=[-room.gy,room.gx];
  // The seed already includes the zone. Adding id again cancelled that variation.
  for(const node of room.nodes)if(node.t==='chest')node.reserve=goods[(seed+(room===rooms.vault?1:0))%goods.length];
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
 s.visits++;
 s.journey={id,legend,agility:rankOf(s,'grace'),rooms,room:'entry',nodes:rooms.entry.nodes,x:0,z:2.55,face:Math.PI,hp:health(s),kills:0,xp:0,loot:cost(),order:[],lights:[false,true,false,false,true],startLevel:level(s),boon:'',rune:false,turns:0};
 for(const [room,r] of Object.entries(rooms))markSupplies(s,s.journey,room,r.nodes);
 return true;
}
const current=j=>j.rooms[j.room];
const visited=j=>Object.values(j.rooms).filter(r=>r.seen).length;
const threat=j=>j.nodes.find(n=>enemy(n)&&!n.done);
const gateAt=d=>({x:cardinal[d][0]*4.87,z:cardinal[d][1]*4.87});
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
function boundRoom(j){
 if(!j.rooms)return;
 for(const n of [j,...j.nodes.filter(enemy)]){
  n.x=Math.min(5,Math.max(-5,n.x));n.z=Math.min(5,Math.max(-5,n.z));
 }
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
 if(!j?.rooms||j.saga||!j.cleared||j.convoy||visited(j)!==7||['hunt','vault'].some(k=>j.rooms[k].nodes.some(n=>enemy(n)&&!n.done)))return false;
 if(s.policy===3){s.steel+=2;j.steelEarned+=2}
 j.convoy=true;s.convoys=(s.convoys||0)+1;
 loot(s,cost(15,15,3,3),30);return true;
}
function finishRoom(s){
 const j=s.journey;
 if(j?.saga&&current(j).circuit)sagaCircuitCheck(current(j));
 if(j?.cleared)return convoy(s);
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
