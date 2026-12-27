'use strict';
// Voluntary surface expeditions. Progress belongs to the trip until a safe return.
const regions179=[0,5,2,4,6,3,0,4,7,3,1,7,1,6,3,7,5,1,2,0];
const routes179=[
 ['Broken Axle','Reconstruct a missing caravan','Relay inn','wood','map'],
 ['Ash Keep','Infiltrate, sabotage or storm','Watchtower','stone','shield'],
 ['Beast Sign','Track and bait a predator','Hunter lodge','food','wolf'],
 ['Cold Hearth','Question villagers about a theft','Courthouse','gold','quest'],
 ['Last Shaft','Beat the cave-in · active time','Rescue hoist','stone','build'],
 ['Thorn Maze','Follow the shifting clearings','Sun grove','wood','fire'],
 ['Salt Convoy','Protect a merchant wagon','Trade post','gold','food'],
 ['Sky Vault','Link three ancient dials','Observatory','steel','gem']
];
function roadOffer179(s,i,tier){
 const kind=regions179[i],[title,job,place,item,pic]=routes179[kind],wins=s.landmarks179?.[i]||0;
 return (typeof chronicleOffer190==='function'?chronicleOffer190(s,i,tier):'')+'<details class="road179"><summary>'+icon(pic)+'Optional · '+title+(wins?' ✓':'')+'</summary>'+
 '<p>'+job+'</p><p>'+icon(item)+'+'+payout179(kind,tier)+' on return · '+(wins?place+' '+wins+'/3 · Terrain damage -'+wins:place+' · Terrain damage -1')+'</p>'+
 btn('charter179:'+i,icon('map')+'Prepare with '+title,'cta')+'</details>'+(typeof voyageOffer209==='function'?voyageOffer209(s,i):'')+(typeof regionCard189==='function'?regionCard189(s,i,tier):'');
}
function stampRoads179(s,places){
 if(typeof stampChronicle190==='function')stampChronicle190(s,places);
 if(typeof stampRegion189==='function')stampRegion189(s,places);
 if(!s.landmarks179)return;
 places.forEach(([key],idx)=>{
  if(!key.startsWith('land:'))return;
  const i=+key.split(':')[1],wins=s.landmarks179[i],pin=modal.querySelector('.cvPin[data-index="'+idx+'"]');
  if(!pin||!wins)return;
  pin.classList.add('built179');pin.setAttribute('aria-label',pin.getAttribute('aria-label')+', '+routes179[regions179[i]][2]+' '+wins+'/3');
 });
}
function payout179(kind,tier){return kind===7?Math.ceil(tier/2):kind===3||kind===6?2+tier:4+tier*2}
function installRoad179(s,j){
 const kind=regions179[j.expanse],support=typeof roadSupport179==='function'?(roadSupport179(s,kind,2)?2:roadSupport179(s,kind)?1:0):0;
 const key=(j.seed+s.visits)%3;
 // Walkable, unoccupied spaces distributed across the distance gradient.
 const reserved=new Set([...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),...(j.march190?.sites||[]),...(j.relief189?.sites||[])]);
 if(typeof digSite190==='function')reserved.add(digSite190(j));
 const list=fieldFlood(j.grid,fieldCell(j.x,j.z)).list.filter(k=>!reserved.has(k));
 const sites=[.15,.38,.57,.78,.92].map((p,i)=>list[Math.floor(list.length*(p+((j.seed>>i)&7)/120))]);
 const quarry=j.nodes.findIndex(n=>enemy(n)&&!n.role);
 j.road179={kind,key,sites,quarry,step:0,mode:-1,support,used:false,failed:false,guard:2+Number(support>0),hp:j.hp,kills:j.kills,
  left:150-12*j.tier+(support?30:0),shift:0,tide:16,inscription:0};
}
function validRoad179(s){
 const j=s.journey,r=j?.road179;
 if(s.landmarks179!==undefined&&(!Array.isArray(s.landmarks179)||s.landmarks179.length!==20||!s.landmarks179.every(x=>Number.isInteger(x)&&x>=0&&x<=3)))return false;
 if(r===undefined)return true;
 if(!r||j.under43||j.wild!=='expanse'||!Array.isArray(j.nodes)||!Array.isArray(j.grid))return false;
 const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
 return int(r.kind,0,7)&&r.kind===regions179[j.expanse]&&int(r.key,0,2)&&int(r.step,0,3)&&int(r.support,0,2)&&
  (r.step?int(r.mode,0,r.kind===1||r.kind===5?2:r.kind===6?1:0):r.mode===-1)&&int(r.inscription,0,2)&&int(r.shift,0,2)&&int(r.guard,0,r.kind===6?8:4)&&int(r.kills,0,j.kills)&&
  Number.isFinite(r.hp)&&r.hp>0&&Number.isFinite(r.left)&&r.left>=0&&r.left<=200&&Number.isFinite(r.tide)&&r.tide>0&&r.tide<=16&&
  typeof r.used==='boolean'&&typeof r.failed==='boolean'&&!(r.failed&&r.step===3)&&
  Array.isArray(r.sites)&&r.sites.length===5&&new Set(r.sites).size===5&&r.sites.every(k=>int(k,0,840)&&j.grid[k])&&
  int(r.quarry,0,j.nodes.length-1)&&!!j.nodes[r.quarry]&&!!enemy(j.nodes[r.quarry]);
}
function target179(j){
 const r=j.road179;
 if(r.kind===2&&r.step===2){const n=j.nodes[r.quarry];return {x:n.x,z:n.z}}
 let site=r.step;
 if(r.kind===1&&r.step===1)site=[1,3,2][r.mode];
 if(r.kind===1&&r.step===2)site=4;
 if(r.kind===5&&r.step>0){
  site=1+((r.step-1)*2+r.shift)%4;
  if(r.step===2&&site===1+r.mode)site=2;
 }
 if(r.kind===6&&r.step===1&&r.mode===1)site=3;
 if(r.kind===6&&r.step===2)site=4;
 return fieldPoint(r.sites[site]);
}
function tickRoad179(j,dt){
 const r=j.road179;
 if(r.failed||r.step===3)return;
 if(r.kind===4){
  r.left=Math.max(0,r.left-dt);
  if(!r.left)r.failed=true;
 }
 if(r.kind===5&&r.step>0){
  r.tide-=dt;
  if(r.tide<=0){
   r.tide=16;
   if(dist(j,target179(j))>6)r.shift=(r.shift+1)%3;
  }
 }
 if(r.hp>j.hp&&r.step){
  if(r.kind===6||r.kind===1&&r.mode===0)risk179(r);
 }
 r.hp=Math.max(1,j.hp);
 if(r.failed)toast(routes179[r.kind][0]+' lost · Main quest continues');
}
function risk179(r){if(--r.guard<=0){r.guard=0;r.failed=true}}
function beside179(j){
 const p=target179(j);
 return dist(j,p)<=3.6&&bestiarySight(j,p);
}
function roadHint179(j){
 const r=j.road179;
 if(r.failed||r.step===3)return '';
 const p=target179(j),extra=r.kind===4?Math.ceil(r.left)+'s ':r.kind===5&&r.step?Math.ceil(r.tide)+'s ':r.kind===6&&r.step?'♥'+r.guard+' ':'';
 if(beside179(j))return extra+'◆ Tap map · '+(r.step+1)+'/3';
 const cell=fieldCell(j.x,j.z),end=fieldCell(p.x,p.z);
 // Use a walkable bearing. Recompute on cell changes, never on each render.
 if(guide179.get(r)?.key!==cell*841+end){
  const f=fieldFlood(j.grid,cell);
  let next=end;
  while(f.dist[next]>1)next=adj23(next).find(k=>f.dist[k]===f.dist[next]-1);
  guide179.set(r,{key:cell*841+end,dir:heading(fieldPoint(cell),fieldPoint(next)),steps:f.dist[end]});
 }
 const g=guide179.get(r);
 return '◆ '+extra+g.dir+' · '+g.steps+' steps';
}
const guide179=new WeakMap();
function scene179(j){
 const r=j.road179,{kind,step:t,key:k}=r;
 const open=(text,verb)=>[text,[verb],0];
 if(kind===0){
  const axle=['Empty sacks','Full casks','Iron crates'][k],road=['Bridge','Ferry','Stone road'];
  if(!t)return open('One axle broke. No blood.','Read the rut');
  if(t===1)return open(axle+' · Tracks lead to a ford.','Check tolls');
  return [axle+' · Bridge takes empty carts. Ferry carries liquids. Iron must stay dry.',road,k];
 }
 if(kind===1){
  if(!t)return ['Keep hidden · Avoid hits. Cut the winch · Long detour. Storm · Two kills.',['Sneak','Sabotage','Storm'],-1];
  if(t===1&&r.mode===2&&j.kills-r.kills<2)return ['Defeat patrols · '+(j.kills-r.kills)+'/2',[],-1];
  if(t===1)return open(['Silent postern · '+r.guard+' hits left','Chain under tension','Patrol broken'][r.mode],['Slip in','Cut winch','Raise banner'][r.mode]);
  return open(r.mode===0?'Stay unseen · '+r.guard+' hits left':'The watch has scattered.','Open gate');
 }
 if(kind===2){
  const sign=['Gills in mud','Wool in teeth','Blue juice on claws'][k];
  if(!t)return open('Two sets of tracks. One limps.','Read prints');
  if(t===1)return [sign+' · Bait the snare',['Trout','Lamb','Berries'],k];
  return j.nodes[r.quarry].done?open('The marked predator fell.','Take fang'):['Hunt the marked predator',[],-1];
 }
 if(kind===3){
  const craft=['Miller','Baker','Smith'],clue=['Sack dust','Burnt crust','Iron filings'][k];
  if(!t)return open('Innkeeper · "The thief left a glove."','Inspect glove');
  if(t===1)return open(clue+' · Ask the night watch.','Hear witness');
  return ['Glove · '+clue+'. Watch · "It was not the '+craft[(k+1)%3].toLowerCase()+'." ',craft,k];
 }
 if(kind===4)return open('Collapse in '+Math.ceil(r.left)+' active seconds',['Brace shaft','Free miners','Lift cage'][t]);
 if(kind===5){
  const glyph=['Sun','Moon','Thorn'],q=(k+t+r.shift)%3;
  return [!t?'The path shifts every 16s. Find shelter near the light.':'Chant · '+glyph[(q+1)%3]+' then '+glyph[(q+2)%3]+'. Sound the missing note.',!t?['Enter grove']:glyph,!t?0:q];
 }
 if(kind===6){
  if(!t)return ['Short pass · Fewer hits. Ridge · Two extra shields.',['Pass','Ridge'],-1];
  return open('Wagon · '+r.guard+' shields. Each hit costs one.',t===1?'Repair (+1)':'Deliver');
 }
 const dial=['Sun','Moon','Star'],order=['☀','☽','✦'];
 if(!t)return open('Dial spins clockwise · '+order.join(' → ')+' → ☀','Read dial');
 if(t===1)return ['Turn one step clockwise from '+order[k],dial,(k+1)%3];
 return ['First dial · '+order[r.inscription]+' · Turn twice clockwise. ☀ → ☽ → ✦ → ☀',dial,(r.inscription+2)%3];
}
function roadCard179(j){
 const r=j.road179,[name,desc,,item,pic]=routes179[r.kind];
 const head='<div class="road179"><strong>'+icon(pic)+name+' · '+r.step+'/3</strong>';
 if(r.failed||r.step===3)return head+'<p>'+(r.failed?'Lost · Main quest continues':'✓ Return alive · '+icon(item)+'+'+payout179(r.kind,j.tier))+'</p></div>';
 const [text,choices,answer]=scene179(j),near=beside179(j);
 const aid=r.support===2&&!r.used&&near&&(answer>0||choices.length>1&&answer===0||r.kind===4||r.kind===6&&r.step||r.kind===1&&r.step);
 const help=aidNames179[r.kind];
 const options=near?choices.map((v,i)=>btn('task179:'+r.step+'-'+i,v,'cta')).join(''):'';
 return head+'<p>'+(near?text:desc+' · '+roadHint179(j))+'</p>'+
 (near&&choices.length>1&&answer>=0?'<small>'+r.guard+' attempts</small>':'')+
 '<div>'+options+(aid?btn('task179:'+r.step+'-3',help,'cta aid179'):'')+'</div></div>';
}
function roadAction179(op,arg){
 if(op==='vow189'){vowPick189(arg);return true}
 if(op==='parley189'){parley189(arg);return true}
 if(op==='charter179'){
  const i=+arg;
  if(state.journey||atlas23.selection!=='land:'+i||atlas23.under43||!modal.querySelector('[data-do="charter179:'+i+'"]'))return true;
  action('venture');
  const j=state.journey;
  if(j?.expanse===i&&!j.under43){installRoad179(state,j);save();screen()}
  return true;
 }
 if(op!=='task179')return false;
 const j=state.journey,r=j?.road179;
 if(!r||j.road||j.deep6?.below||j.hp<=0||r.failed||r.step===3||!new RegExp('^'+r.step+'-[0-3]$').test(arg)||!beside179(j)||!modal.querySelector('.road179 [data-do="task179:'+arg+'"]'))return true;
 let choice=+arg.slice(-1);
 const [,buttons,answer]=scene179(j);
 if(choice===3){
  if(r.support!==2||r.used)return true;
  r.used=true;
  if(r.kind===4||r.kind===6){if(r.kind===4)r.left+=20;else r.guard+=2;save();fieldMap(j);return true}
  if(r.kind===1){r.mode=1;r.guard=Math.min(6,r.guard+1);if(r.step===1)r.step=2;save();closePanel();return true}
  choice=answer;
 }
 if(choice<0||choice>=buttons.length)return true;
 if(answer>=0&&choice!==answer){
  risk179(r);save();fieldMap(j);toast(r.failed?'Expedition lost':'Try another reading');return true;
 }
 if(!r.step){
  r.mode=choice;r.hp=j.hp;r.kills=j.kills;
  if(r.kind===6&&choice===1)r.guard+=2;
 }
 if(r.kind===6&&r.step===1)r.guard=Math.min(8,r.guard+1);
 if(r.kind===7&&r.step===1)r.inscription=choice;
 if(r.kind===5){if(r.step===1)r.mode=r.shift;r.tide=16}
 r.step++;
 closePanel();save();soundCue('gear');toast(r.step===3?'✓ Return alive for rewards':routes179[r.kind][0]+' · '+r.step+'/3');
 return true;
}
function settleRoad179(s,j,fell){
 const accord=typeof realmReturn189==='function'?realmReturn189(s,j,fell):'';
 const r=j.road179;
 if(!r||r.step!==3||r.failed||fell||j.hp<=0)return accord;
 delete j.road179;
 const wins=s.landmarks179??=Array(20).fill(0),i=j.expanse;
 wins[i]=Math.min(3,wins[i]+1);
 const [name,,place,item]=routes179[r.kind],qty=payout179(r.kind,j.tier);
 s[item]+=qty;
 return '<p>✓ '+name+' · '+icon(item)+'+'+qty+' · '+place+' '+wins[i]+'/3</p>'+accord;
}

// Only the local charter and the permanent regional structure add render objects.
function terrain179(s,j){
 const r=j.road179,rank=s.landmarks179?.[j.expanse]||0,kind=regions179[j.expanse];
 if(!rank&&!r)return;
 const mint=0x6effd4,bone=0xffdda2,wood=0x79513b,slate=0x43515f;
 const place=(obj,n,h=0)=>obj.position.set(n.x,(j.land42?landRise42(j,n):0)+h,n.z);
 let town,beacon,wagon;
 const arrival={x:1.9,z:29.4};
 if(rank){
  const g=new T.Group(),height=1+rank*.22;
  if(kind===5){
   for(let q=-1;q<=1;q++){post(g,wood,q*.53,.5,0,.09,1);cone(g,q?0x3c8e70:mint,q*.53,1.3-.2*Math.abs(q),0,.45,height)}
  }else if(kind===4){
   for(let q of [-1,1])box3(g,wood,q*.52,height*.5,0,.16,height,.18);
   box3(g,wood,0,height,0,1.4,.18,.35);
   box3(g,bone,0,height-.28,0,.05,.54,.05);
   box3(g,slate,0,height-.59,0,.52,.31,.52);
  }else{
   const h=height+(kind===1?.65:0),color=[0xb65a37,0x55637b,0x425e45,0x35778a,0,0,0xce8133,0x745f92][kind];
   box3(g,kind===1?slate:bone,0,h/2,0,1.3,h,1.25);
   box3(g,wood,0,.39,.64,.44,.78,.08);
   if(kind===1)for(let q=-1;q<=1;q++)box3(g,bone,q*.56,h+.11,.55,.25,.23,.22);
   else if(kind===7){post(g,slate,0,h+.23,0,.52,.47);cone(g,mint,0,h+.73,0,.29,.61)}
   else {
    cone(g,color,0,h+.33,0,1.18,.98).rotation.y=.785;
    box3(g,slate,.39,h+.55,-.31,.27,.76,.28);
    box3(g,bone,.39,h+.93,-.31,.32,.12,.33);
    box3(g,wood,0,h+.85,0,.05,.83,.05);
    box3(g,mint,.24,h+1.13,0,.48,.25,.05);
   }
  }
  for(let q=0;q<rank;q++)box3(g,mint,-.53+.53*q,.93,.645,.18,.17,.08);
  town=bake(g,false);root3.add(town);place(town,arrival);
 }
 if(r){
  const g=new T.Group();
  for(const d of [-1,1])cone(g,mint,0,d*.18,0,.3,.4).rotation.x=d<0?Math.PI:0;
  beacon=bake(g,false);root3.add(beacon);
  if(r.kind===6){
   const cart=new T.Group();
   box3(cart,wood,0,.49,0,.83,.4,1.11);
   box3(cart,bone,0,.89,0,.75,.4,.95);
   for(const x of [-.45,.45])for(const z of [-.35,.35])post(cart,slate,x,.28,z,.26,.16).rotation.z=Math.PI/2;
   wagon=bake(cart,false);root3.add(wagon);
  }
 }
 // Follow actual footsteps around corners, including after a reload.
 const path=[];
 return t=>{
  if(town)town.visible=dist(j,arrival)<sight(j);
  if(!r)return;
  const live=!r.failed&&r.step<3;
  if(wagon){
   wagon.visible=live&&r.step>0;
   if(wagon.visible){
    const last=path.at(-1);
    if(!last||dist(j,last)>.23)path.push({x:j.x,z:j.z});
    if(path.length>6)path.shift();
    const p=path[0];place(wagon,p);wagon.rotation.y=Math.atan2(j.x-p.x,j.z-p.z);
   }
  }
  const p=target179(j);
  beacon.visible=live&&dist(j,p)<sight(j)&&bestiarySight(j,p);
  if(beacon.visible){place(beacon,p,2.4+.18*Math.sin(t*3));beacon.rotation.y=t*2}
 };
}
function chartRoad179(el,j,mini){
 const r=j.road179;
 if(!el||r.failed||r.step===3||j.deep6?.below)return;
 const p=target179(j);
 if(!j.fog[fieldCell(p.x,p.z)]||dist(j,p)<2.9)return;
 const c=el.getContext('2d'),{pos}=trailCharts.get(j).map,[px,py]=pos(j),[x,y]=pos(p);
 c.save();
 if(mini){c.translate(160,160);c.scale(2.55,2.55);c.translate(-px,-py)}
 chartLine(c,[[x-5,y],[x,y-7],[x+5,y],[x,y+7]],'#0d3b36',2,'#6effd4');
 c.restore();
}
