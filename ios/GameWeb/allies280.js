'use strict';
// One regional decision affects the ally native to that region. Bonds still come from errands.
const voices280=[
 [1,'Your timber road cuts across the fawns’ path.','The stags have a nursery again.'],
 [0,'That ferry takes anyone. I’ll defend it.','I once ran cargo from those privateers.'],
 [0,'Even at midnight, our well is open.','My neighbours pay the guild for water.'],
 [0,'I hear children at the spring again.','My sister lives beyond the closed pass.'],
 [0,'The foundry hands can afford coal again.','They melted my father’s tools for coins.'],
 [1,'A dozen speakers. Who will keep their promises?','Every sentence now bears a seal.'],
 [0,'No one reads our letters on the ridge now.','Three checkpoints just to bring a letter.'],
 [0,'The pumps have dried the lower streets.','I light the furnaces for war now.'],
 [0,'My bees have come home to the wildflowers.','Venom in the hives, silence in the fields.'],
 [1,'Every captain keeps a separate tide book.','One fleet. Even the little boats are covered.'],
 [0,'Other deserters can come home now.','My old patrol is back at the border.'],
 [1,'Who will remember all the different oaths?','One guardian, one record. I can keep it safe.']
];
function ally280(s,r){
 const b=s.saga.books[r],voice=voices280[r],choice=b.choice;
 const bond=Math.max(1,Math.floor(b.bond.length/2)),favoured=choice===voice[0];
 return {r,name:sagaBooks[r].friend,role:r%4,strength:bond+Number(favoured),
  reaction:choice===0||choice===1?voice[choice+1]:'',favoured};
}
function allyCard280(s,r){
 const a=ally280(s,r),n=a.strength;
 const skill=['Tracks · +'+(4+n)+' m on hunts','Guard · '+(2+n)+' damage','Below 45% HP · +'+(12+4*n)+' once','Locks +'+(3+n)+'° · Diverts patrols'][a.role];
 return '<div class="crewTalent280">'+icon(['wolf','shield','heart','brassKey'][a.role])+skill+'</div>'+
  (a.reaction?'<small class="crewVoice280">'+(a.favoured?'♥ ':'')+'“'+a.reaction+'”</small>':'');
}
function validAllies280(s){
 const j=s.journey;
 if(!j)return true;
 const v=j.vale280;
 const used=(r,role)=>Number.isInteger(r)&&r>=0&&r<12&&r%4===role;
 if(v?.diversion280!==undefined&&(!used(v.diversion280,3)||v.id!==1))return false;
 if(Array.isArray(v?.foes)&&v.foes.some(n=>n?.cover280!==undefined&&(!used(n.cover280,1)||!['wolf','raider','sentry'].includes(n.kind))))return false;
 const id=j.healer280;
 if(id!==undefined&&(!used(id,2)||j.oath&&j.id===3))return false;
 const valid=n=>n?.cover280===undefined||used(n.cover280,1)&&enemy(n);
 return (!Array.isArray(j.nodes)||j.nodes.every(valid))&&(!j.rooms||Object.values(j.rooms).every(r=>!Array.isArray(r?.nodes)||r.nodes.every(valid)));
}
function allyLock280(s){
 if(!s.journey||s.journey.hp<=0||s.journey.road)return null;
 let best=null;
 for(const r of s.saga?.followers||[]){
  if(r<0||r%4!==3)continue;
  const a=ally280(s,r),margin=3+a.strength;
  if(!best||best.margin<margin)best={name:a.name,margin};
 }
 return best;
}
function allyView280(j,p,n){
 if(!n||n.done||!Number.isFinite(n.x)||!Number.isFinite(n.z))return false;
 if(j.rooms)return clearRoom10(j,n)&&clearRoom10(j,n,p);
 if(j.wild||j.expanse!=null){
  if(!inSight(j,n))return false;
  if(j.grid){
   const grid=j.deep6?.below?caves6(j).grid:j.grid;
   const steps=Math.ceil(dist(p,n)*4);
   for(let k=1;k<steps;k++)if(!grid[fieldCell(p.x+(n.x-p.x)*k/steps,p.z+(n.z-p.z)*k/steps)])return false;
  }
 }
 return true;
}
function allyTrail280(j,p,radius){
 let pick=null,limit=radius;
 for(const n of j.nodes){
  if(n.t!=='track'&&n.trail==null&&n.t!=='trap')continue;
  const d=dist(j,n);
  if(j.hunt&&n.trail!=null&&wildActive(j,n)&&d<=sight(j)+radius&&d>=.9)return n;
  if(d<.9||d>limit||!allyView280(j,p,n))continue;
  pick=n;limit=d;
 }
 return pick;
}
function allyMark280(entry,target,text){
 entry.signal=target;entry.until=1.05;
 pop(entry.point,entry.aid.name+' · '+text);
}
// Pulse over the ally then travel toward the target. The linked actor stays outside the hit-test list.
function allyPulse280(entry,j,dt){
 const to=entry.signal;
 if(!to)return;
 const p=entry.model.position;
 if(!entry.flare){
  const role=entry.aid.role;
  entry.flare=blob(root3,[0xffdb65,0xf6aa51,0x69fdb4,0x8adaff][role],0,0,0,.105);
 }
 const v=entry.flare;
 entry.until-=dt;
 const live=entry.model.visible&&!to.done&&to.hp!==0&&(to===j||j.nodes.includes(to)||j.vale280&&(to.name||j.vale280.foes.includes(to)));
 if(!live||entry.until<=0){entry.signal=null;v.visible=false;return}
 const u=entry.still?1:Math.min(1,1-entry.until/1.05),arc=Math.sin(Math.PI*u);
 // Give a bearing in the fog. Never expose the next trail or mark it found.
 const hidden=j.hunt&&to.trail!=null&&!inSight(j,to);
 const reach=hidden?Math.min(1,2.5/Math.max(.1,dist(p,to))):1;
 const y=hidden||j.vale280?p.y:j.rooms?hallRise(j,to):typeof landRise42==='function'?landRise42(j,to):0;
 v.visible=true;v.position.set(p.x+(to.x-p.x)*u*reach,p.y+(y-p.y)*u+1.1+.5*arc,p.z+(to.z-p.z)*u*reach);
 v.scale.setScalar(.105+.055*arc);
 entry.model.rotation.y=Math.atan2(to.x-p.x,to.z-p.z);
 entry.settled=false;
}
function valeAid280(j,e){
 const v=j.vale280,a=e.aid;
 if(a.role===0){
  const clue=(v.id===0&&[1,2].includes(v.phase)||v.id===3&&v.bits!==3)?nextVale280(j):null;
  if(clue&&e.lastClue!==clue.name&&dist(j,clue)<4+a.strength){
   e.lastClue=clue.name;allyMark280(e,clue,clue.name);return;
  }
  const n=v.foes.find(t=>t.kind==='sentry'&&t.hp>0&&!t.alert&&dist(j,t)<4+a.strength&&!e.reported.has(t));
  if(n){e.reported.add(n);allyMark280(e,n,'Patrol')}
 }else if(a.role===1){
  const target=v.foes.find(n=>['wolf','sentry','raider'].includes(n.kind)&&!n.cover280&&n.hp>1&&n.hp<n.max&&n.alert>0&&dist(j,n)<3.35);
  if(!target)return;
  const damage=Math.min(target.hp-1,2+a.strength);
  target.hp-=damage;target.cover280=a.r;e.watch=2.4;
  allyMark280(e,target,'-'+damage);save();
 }else if(a.role===3&&v.id===1&&v.alarm>=35&&v.alarm<100&&v.diversion280===undefined){
  v.diversion280=a.r;v.alarm=Math.max(0,v.alarm-20-3*a.strength);
  allyMark280(e,j,'Decoy');save();
 }
}
function tickAllies280(s,j,dt){
 if(!j||j!==s.journey||!companionModels270.length||!modal.hidden||lesson10?.j===j)return;
 if(j.hp<=0||j.road||j.cleared||j.stepWon270||j.vale280&&(j.vale280.ready||j.vale280.failed)){
  for(const e of companionModels270){
   if(e.flare)e.flare.visible=false;
   e.signal=null;
  }
  return;
 }
 for(const e of companionModels270){
  if(e.journey!==j||!s.saga.followers.includes(e.r))continue;
  const a=e.aid;
  if(a.role===3&&!j.vale280)continue;
  allyPulse280(e,j,dt);
  e.watch-=dt;
  if(e.watch>0||!e.model.visible)continue;
  e.watch=.20;
  if(j.vale280&&a.role!==2){valeAid280(j,e);continue;}
  if(a.role===0){
   const n=allyTrail280(j,e.point,4+a.strength);
   if(n&&!e.reported.has(n)){
    e.reported.add(n);
    allyMark280(e,n,n.t==='trap'?'Trap!':'Tracks');
   }
  }else if(a.role===1&&!j.vale280){
   // A single supporting strike per engaged foe. Preserve boss timing, stealth and player finishers.
   const n=j.nodes.find(t=>enemy(t)&&!t.done&&!t.legend&&!t.elite&&!t.armored&&t.t!=='boss'&&!t.duel&&t.cover280===undefined&&
    t.hp<t.max&&t.hp>(2+a.strength)*(t.beast?2:1)&&dist(j,t)<3.35&&dist(e.point,t)<4.5&&!(t.beast?.boss>=0)&&!t.beast?.omen219&&allyView280(j,e.point,t));
   if(!n)continue;
   const damage=hitEnemy(s,n,2+a.strength);
   if(!damage)continue;
   n.cover280=a.r;e.watch=2.4;
   allyMark280(e,n,'-'+damage);
   save();
  }else if(a.role===2&&j.healer280===undefined&&!(j.oath&&j.id===3)){
   const hp=health(s);
   if(j.hp>=hp*.45)continue;
   const gain=Math.min(hp-j.hp,tonicAmount15(s),12+4*a.strength);
   if(gain<=0)continue;
   j.healer280=a.r;j.hp+=gain;
   allyMark280(e,j,'+'+gain+' HP');
   save();
  }
 }
}
