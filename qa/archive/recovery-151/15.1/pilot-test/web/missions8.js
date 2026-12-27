'use strict';
// Branches of the local guild. The team chooses one undertaking per Frontier victory.
// Time only advances with the expedition. There is no penalty for skipping a contract.
const duties8=[
 ['Infiltration','map','Cut','Avoid the red sweep or Vanish','Watchfires','Slower sweep'],
 ['Rescue','heart','Lift','Escort to shelter · 3 hits send you back','Hospices','Extra escort heart'],
 ['Survival','potion','Light','Carry embers · detours burn fuel','Hearths','Extra fuel'],
 ['Siege','fire','Arm','Plant powder · escape the ring','Sappers','Longer fuse']
];
// Terrain changes the locally favoured job and which branch receives a first-clear bonus.
const localDuty8=[0,0,2,3,2,1,1,3,2,0,0,1,3,1,2,2,1,3,3,0];
const missionAvailable8=j=>j?.wild==='expanse'&&j.deep6&&!j.cleared&&battleEnabled5(j);
const missionMask8=(s,j)=>s.beacons8?.[j.expanse]||0;
const returnOrders8=['Double sweep · hide or Vanish','Clear foes within 4 m of each shelter','Protect embers · hits burn 20%','Escape red · stay within blue'];
function blockedShelter8(j){
 const m=j.mission8;
 if(m.kind!==1||!m.support)return false;
 const p=missionPoint8(j);
 return j.nodes.some(n=>n.beast&&!n.done&&dist(n,p)<=4&&bestiarySight({...j,x:p.x,z:p.z},n));
}
const served8=(s,j,k)=>!!(missionMask8(s,j)&(1<<k));
const missionSite8=j=>{
 const m=j.mission8;
 if(!m||m.step>=3)return -1;
 const reverse=(j.run+j.expanse+(j.under43?1:0))%2;
 if(m.kind===0)return (reverse?[1,2,0]:[0,2,1])[m.step];
 if(m.kind===3)return (reverse?[2,0,1]:[1,0,2])[m.step];
 return m.kind===1?2-m.step:m.step;
};
const missionPoint8=j=>fieldPoint(j.deep6.sites[missionSite8(j)]);
const missionNear8=j=>{
 const p=missionPoint8(j);
 return dist(j,p)<=1.94&&bestiarySight(j,p);
};
const missionRadius8=j=>3.25+.25*j.tier+(j.under43?.45:0);
const missionHeart8=m=>3+Number(m.support);
const missionFuse8=(j,m)=>4.65-.28*j.tier+Number(m.support);
function validMissions8(s){
 const a=s?.beacons8,j=s?.journey,m=j?.mission8;
 if(a!==undefined&&(!Array.isArray(a)||a.length!==20||a.some((v,i)=>!Number.isInteger(v)||v<0||v>15||v&&!(s.outlands?.[i]>0))))return false;
 if(m===undefined)return true;
 const whole=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
 const value=(v,max)=>Number.isFinite(v)&&v>=0&&v<=max;
 if(!m||j.wild!=='expanse'||!j.deep6||!whole(j.expanse,19)||!whole(m.step,3)||!whole(m.kind,3)||
   !whole(m.hits,3)||!whole(m.faults,999)||typeof m.support!=='boolean'||typeof m.paid!=='boolean'||typeof m.used!=='boolean'||
   !value(m.fuse,6)||!value(m.alarm,4)||!value(m.angle,2*Math.PI)||!value(m.fuel,5000)||!value(m.cap,5000)||m.fuel>m.cap||
   !Number.isFinite(m.x)||!Number.isFinite(m.z)||Math.abs(m.x)>36||Math.abs(m.z)>36||
   m.hits>=missionHeart8(m)||m.hits&&m.kind!==1||m.alarm&&m.kind!==0||m.fuse&&m.kind!==3||
   m.kind!==2&&(m.used||m.fuel||m.cap)||m.step===3&&m.fuse||m.paid!==(m.step===3&&!!j.cleared))return false;
 return (m.paid||m.support)===served8(s,j,m.kind);
}
function beginMission8(s,kind){
 const j=s.journey;
 if(!missionAvailable8(j)||j.mission8||!Number.isInteger(kind)||!duties8[kind])return false;
 j.mission8={kind,step:0,support:served8(s,j,kind),x:j.x,z:j.z,hits:0,faults:0,fuse:0,alarm:0,
  angle:Math.abs(j.seed%360)*Math.PI/180,cap:0,fuel:0,used:false,paid:false};
 provision8(j);
 return true;
}
function provision8(j){
 const a=j.mission8;
 if(a.kind!==2||a.step===3)return;
 const route=fieldFlood(j.grid,fieldCell(j.x,j.z)),k=j.deep6.sites[missionSite8(j)];
 a.cap=a.fuel=6+route.dist[k]*fieldScale*(1.5-.072*j.tier+(a.support?.24:0));
 a.used=false;a.x=j.x;a.z=j.z;
}
function announce8(j,label,success=false){
 if(typeof state!=='undefined'&&state?.journey===j){
  soundCue(success?'gear':'hurt');toast(label);
 }
}
function finishPost8(j){
 const a=j.mission8;
 a.step++;a.hits=0;a.alarm=0;a.fuse=0;
 provision8(j);
 if(a.step===3){
  // A successful intervention alters the battlefield before the showdown.
  if(a.kind===0)for(const n of j.nodes)if(n.beast&&!n.done){n.beast.alarm=0;n.beast.sense=0;n.rest=4}
  if(a.kind===2)j.hazards.length=0;
  if(a.kind===3)for(const n of j.nodes)if(n.beast&&!n.done){n.open=6;n.shell=0}
  announce8(j,['Watch silenced','Escort safe','Hazards cleared','Gates breached'][a.kind]+' · Win to bank',true);
 }else announce8(j,duties8[a.kind][0]+' · '+a.step+'/3',true);
}
function fault8(j,msg){
 const a=j.mission8;
 a.faults=Math.min(999,a.faults+1);
 announce8(j,msg);
}
function orderMission8(s,what){
 const j=s.journey,a=j?.mission8;
 if(!missionAvailable8(j)||!a||a.step===3||a.fuse||a.alarm)return false;
 if(what==='fuel'){
  if(a.kind!==2||a.used||a.fuel>=a.cap||!(j.stamina>=30))return false;
  j.stamina-=30;a.used=true;a.fuel=Math.min(a.cap,a.fuel+a.cap*.6);return true;
 }
 if(what==='mend'){
  if(a.kind!==1||!a.hits||!(j.stamina>=35))return false;
  j.stamina-=35;a.hits--;return true;
 }
 if(what==='rekindle'){
  if(a.kind!==2||a.fuel>0||!a.used)return false;
  a.step=0;provision8(j);fault8(j,'Embers lost · Relight the trail');return true;
 }
 if(what!=='act'||!missionNear8(j)||blockedShelter8(j)||a.kind===2&&!a.fuel)return false;
 if(a.kind===3){a.fuse=missionFuse8(j,a);if(typeof fieldHUD9!=='function')announce8(j,'Leave the blast ring!',true)}
 else{
  if(a.kind===1&&a.step===2)j.hp=Math.min(health(s),j.hp+36);
  finishPost8(j);
 }
 return true;
}
function tickMission8(s,dt,hurt){
 const j=s.journey,a=j?.mission8;
 if(!a||a.step===3||!missionAvailable8(j))return;
 if(a.kind===0){
  a.angle=(a.angle+dt*(.97+.13*j.tier)*(a.support?.74:1))%(2*Math.PI);
  const p=missionPoint8(j),d=dist(j,p);
  if(a.alarm>0)a.alarm=Math.max(0,a.alarm-dt);
  else if(d>.32&&d<=5.3&&!tactics5(j)?.veil&&bestiarySight(j,p)){
   const dot=Math.cos(Math.atan2(j.x-p.x,j.z-p.z)-a.angle);
   if(dot<=.9&&(!a.support||dot>=-.9))return;
   a.alarm=3.6;
   for(const n of j.nodes)if(n.beast&&!n.done&&dist(n,p)<=10)n.beast.alarm=6;
   fault8(j,'Spotted · Watch alerted');
  }
 }else if(a.kind===1&&a.step&&hurt>0){
  if(++a.hits>=missionHeart8(a)){
   a.hits=0;a.step--;fault8(j,'Escort fell back · Regroup');
  }else announce8(j,'Escort · '+(missionHeart8(a)-a.hits)+' left');
 }else if(a.kind===2){
  const fuel=a.fuel;
  const spill=a.support&&hurt>0?a.cap*.2:0;
  a.fuel=Math.max(0,a.fuel-spill-dist(j,a)*(j.hazards.includes(fieldCell(j.x,j.z))?2:1));
  a.x=j.x;a.z=j.z;
  if(fuel&&!a.fuel)announce8(j,'Cold · Pause to refuel');
 }else if(a.kind===3&&a.fuse){
  a.fuse=Math.max(0,a.fuse-dt);
  if(!a.fuse){
   const distance=dist(j,missionPoint8(j));
   if(a.support&&distance>7.5)fault8(j,'Signal lost · Stay inside blue');
   else if(distance>missionRadius8(j))finishPost8(j);
   else fault8(j,'Too close · Replant powder');
  }
 }
}
function bounty8(s,j,k){
 const first=!served8(s,j,k),local=k===localDuty8[j.expanse];
 return {ink:Number(first),xp:15+9*j.tier+(local?12:0)+(first?25:16)};
}
function awardMission8(s,j){
 const a=j.mission8;
 if(!a||a.step!==3||a.paid||s.journey!==j||j.hp<=0||!j.cleared||!s.outlands?.[j.expanse])return '';
 const k=a.kind,{xp,ink}=bounty8(s,j,k);
 a.paid=true;
 const map=s.beacons8??=Array(20).fill(0);map[j.expanse]|=1<<k;
 loot(s,cost(),xp);j.insight=(j.insight||0)+ink;s.domain.ink+=ink;
 const msg=duties8[k][0]+' +'+xp+' XP'+(ink?' · +1 insight':'');
 recordDeed(s,regions23[j.expanse].name+' · '+msg);
 return msg;
}
// Bosses guard the most familiar range of the player's weapon. A fresh approach
// still lands in full. Countering, an opening, a snare or a heavy hit breaks guard.
function counterBuild8(s,n,range){
 const j=s.journey,a=j.mission8;
 if(!a||j.cleared||a.kind===3&&a.step===3||!s.hero||n.beast?.boss<0)return 0;
 const familiar=[0,0,1,2,0,2][heroWeapon(s)];
 if(range!==familiar)return 0;
 const strength=power(s)>n.max*.16?.12:0;
 return .15+.03*j.tier+strength;
}
const missionVerb8=a=>a.kind===1&&a.step?(a.step===2?'Save':'Rest'):duties8[a.kind][2];
function missionInfo8(j){
 const a=j.mission8;
 if(a.step===3)return '✓ Win the Frontier';
 if(a.fuse)return (typeof outside9==='function'&&outside9(j)?'Safe':'Run')+' · '+a.fuse.toFixed(1)+'s';
 if(a.alarm)return 'Alarm · '+a.alarm.toFixed(1)+'s';
 if(a.kind===1&&a.step)return (missionHeart8(a)-a.hits)+' ♥';
 if(a.kind===2)return Math.ceil(100*a.fuel/a.cap)+'% fuel';
 return missionVerb8(a);
}
function missionPanel8(s){
 const j=s.journey,a=j.mission8;
 if(!missionAvailable8(j))return '';
 const button=(op,text,off=false)=>'<button type="button" data-duty8="'+op+'" '+(off?'disabled':'')+'>'+text+'</button>';
 const art=k=>icon(duties8[k][1]);
 if(!a){
  const fav=localDuty8[j.expanse],mask=missionMask8(s,j);
  const cards=[fav,...[0,1,2,3].filter(k=>k!==fav)].map(k=>{
   const row=duties8[k],{xp,ink}=bounty8(s,j,k);
   return button(k,art(k)+'<b>'+row[0]+'</b><small>'+(ink?row[3]:returnOrders8[k])+'</small><em>'+xp+' XP'+(ink?' · +1 insight':' · ★')+'</em>');
  }).join('');
  return '<details class="duty8"><summary>'+icon('map')+'<span>Side job<small>Optional · '+countBadges7(mask)+'/4 local allies</small></span></summary><small>Keep your main goal. Finish 3 posts before victory to earn a bonus.</small><div class="cards8">'+cards+'</div></details>';
 }
 const row=duties8[a.kind],title=art(a.kind)+'<span>Side job · '+row[0]+' · '+a.step+'/3<small>'+missionInfo8(j)+'</small></span>';
 const bonus=a.support?'✓ '+row[5]:'Unlock '+row[4]+' · '+row[5];
 let body='';
 if(a.step<3){
  const p=missionPoint8(j),near=missionNear8(j),name=settlements6[j.expanse][missionSite8(j)];
  const locked=near&&blockedShelter8(j);
  const detail=locked?'Clear foes':near?missionVerb8(a):heading(j,p)+' '+Math.round(dist(j,p))+' m';
  body='<div class="trail8">'+[0,1,2].map(i=>'<b class="'+(i<a.step?'taken':i===a.step?'live':'')+'">'+(i<a.step?'✓':i+1)+'</b>').join('')+'</div>'+
   button('act',name+' · '+detail,!near||locked||a.alarm||a.fuse||a.kind===2&&!a.fuel)+
   '<small>'+(a.support?returnOrders8[a.kind]:row[3])+'</small>';
  if(a.kind===2){
   if(!a.fuel&&a.used)body+=button('rekindle','Restart trail');
   else body+=button('fuel',a.used?'Fuel spent':'+60% fuel · 30 stamina',a.used||a.fuel>=a.cap||!(j.stamina>=30));
  }
  if(a.kind===1&&a.hits)body+=button('mend','Restore 1 ♥ · 35 stamina',!(j.stamina>=35));
  if(j.formation7)body+='<small>Boss guards repeated strikes · vary range</small>';
 }
 return '<section class="duty8"><div class="missionTitle8">'+title+'</div>'+body+'<small>'+bonus+'</small></section>';
}
function hookMission8(s,el){
 const j=s.journey;
 if(!missionAvailable8(j))return;
 const school=el.querySelector('.school7');
 if(school)school.insertAdjacentHTML('afterend',missionPanel8(s));
 else el.innerHTML=missionPanel8(s);
 el.addEventListener('click',e=>{
  const b=e.target.closest('[data-duty8]');
  if(!b||!b.isConnected||b.disabled||j!==state.journey||s!==state||modal.hidden)return;
  const key=b.dataset.duty8;
  if(!(j.mission8?orderMission8(s,key):beginMission8(s,Number(key))))return;
  closePanel();fieldHUD();save();soundCue('gear');
  const a=j.mission8;
  if(a.step<3&&!a.fuse)toast(settlements6[j.expanse][missionSite8(j)]+' · '+(a.support?returnOrders8[a.kind]:duties8[a.kind][3]));
 });
}
function missionBadge8(j,b){
 const a=j.mission8,mark=b.firstElementChild;
 if(!a||!mark)return '';
 let status='Ⅱ',note='';
 if(a&&missionAvailable8(j)&&a.step<3){
  const {p,target}=missionTrail8(j),near=missionNear8(j),urgent=a.fuse||a.alarm||a.kind===2&&a.fuel===0;
  const bearing=heading(j,bestiarySight(j,target)?target:p).split(' ')[1];
  const stat=a.kind===2?Math.ceil(100*a.fuel/a.cap)+'%':a.kind===1&&a.step?missionInfo8(j):Math.round(dist(j,target))+'m';
  status=urgent?missionInfo8(j):near?missionVerb8(a):bearing+' '+stat;
  note=' · '+duties8[a.kind][0]+' · '+settlements6[j.expanse][missionSite8(j)]+' · '+
   (a.fuse?missionInfo8(j):a.alarm?'Alarm':near?missionVerb8(a):heading(j,target)+' '+Math.round(dist(j,target))+' m');
  if(mark.className!==(urgent?'warn8':'cue8'))mark.className=urgent?'warn8':'cue8';
 }else if(mark.className)mark.className='';
 if(mark.textContent!==status)mark.textContent=status;
 return note;
}
// One cached distance field per active post. The arrow points around solid walls.
const trailCache8=new WeakMap();
function missionTrail8(j){
 const a=j.mission8,cell=fieldCell(j.x,j.z),post=missionSite8(j);
 let trail=trailCache8.get(a);
 if(!trail||trail.post!==post){
  const target=fieldPoint(j.deep6.sites[post]);
  trail={post,target,flow:fieldFlood(j.grid,j.deep6.sites[post]).dist};
  trailCache8.set(a,trail);
 }
 if(trail.cell!==cell){
  const next=adj23(cell).find(v=>trail.flow[v]===trail.flow[cell]-1);
  trail.cell=cell;trail.p=next==null?trail.target:fieldPoint(next);
 }
 return trail;
}
function missionMeshes8(kind,support,radius){
 const batch=draw=>{
  const g=new T.Group();draw(g);
  const m=bake(g,false);root3.add(m);return m;
 };
 const hue=[0x81ffef,0xffbdab,0xffcc54,0xff855c][kind];
 const mark=batch(g=>{
  for(const x of [-1,1])box3(g,hue,x*.19,0,0,.13,.13,.65).rotation.y=-x*.66;
  box3(g,0x163839,0,-.085,.06,.49,.09,.34);
 });
 const effect=batch(g=>{
  if(kind===0){
   for(const turn of support?[0,Math.PI]:[0])for(const offset of [-.44,-.22,0,.22,.44])for(let k=0;k<8;k++){
    const angle=turn+offset;
    const d=.6+k*.66;
    box3(g,k%2?0xff7454:0xffb55c,d*Math.sin(angle),.1,d*Math.cos(angle),.13,.08,.4).rotation.y=angle;
   }
  }else if(kind===1){
   cone(g,0xdcc298,0,.42,0,.35,.85);blob(g,0x9d5737,0,.85,0,.25);
   box3(g,0xc85143,0,.68,.11,.42,.16,.39);
   box3(g,0xffe3a7,0,1.48,0,.39,.13,.16);box3(g,0xffe3a7,0,1.48,0,.13,.39,.16);
  }else if(kind===2){
   post(g,0x52322a,0,.35,0,.065,.72);post(g,0xb07533,0,.71,0,.19,.14);
   cone(g,0xff632e,0,.99,0,.21,.56);cone(g,0xffeb72,.08,.95,.1,.12,.43);
  }else{
   for(let i=0;i<40;i++){
    const angle=i*Math.PI/20;
    box3(g,i%2?0xffcf76:0xff502d,Math.sin(angle),.16,Math.cos(angle),.12,.22,.038).rotation.y=angle;
    if(support)box3(g,0x4ebaff,7.5/radius*Math.sin(angle),.16,7.5/radius*Math.cos(angle),.18,.32,.045).rotation.y=angle;
   }
  }
 });
 effect.name='contract8';
 return {mark,effect};
}
function missionModels8(j){
 let meshes=null;
 return t=>{
  const a=j.mission8;
  if(!a||a.step===3||!missionAvailable8(j)){
   if(meshes)meshes.mark.visible=meshes.effect.visible=false;
   return;
  }
  const {mark,effect}=meshes??=missionMeshes8(a.kind,a.support,missionRadius8(j));
  const {p,target}=missionTrail8(j),destination=bestiarySight(j,target)?target:p;
  const angle=Math.atan2(destination.x-j.x,destination.z-j.z),near=missionNear8(j);
  mark.visible=!a.fuse;
  mark.rotation.y=near?0:angle;
  mark.rotation.x=near?Math.PI/2:0;
  mark.position.set(near?target.x:j.x+1.33*Math.sin(angle),near?landRise42(j,target)+2.93+.11*Math.sin(t*4):
   landRise42(j,j)+.27,near?target.z:j.z+1.33*Math.cos(angle));
  if(a.kind===0||a.kind===3){
   effect.visible=(a.kind===0||a.fuse>0||near)&&dist(j,target)<9;
   effect.position.set(target.x,landRise42(j,target)+.16,target.z);
   if(!a.kind)effect.rotation.y=a.angle;
   else effect.scale.set(missionRadius8(j),1,missionRadius8(j));
  }else{
   effect.visible=a.kind===1?a.step>0:a.fuel>0;
   if(a.kind===1){
    effect.position.set(j.x-.76*Math.sin(j.face),landRise42(j,j)+.09+.06*Math.cos(7*t),j.z-.76*Math.cos(j.face));
    effect.rotation.y=j.face;
   }else{
    effect.position.set(j.x+.46,landRise42(j,j)+.75,j.z);
    effect.scale.y=.47+.6*a.fuel/a.cap+.05*Math.sin(t*8);
   }
  }
 };
}
