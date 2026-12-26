'use strict';
// Live input ownership only. Rehearsals cannot mutate an encounter.
let lesson10=null;
const routePath10='<svg viewBox="0 0 30 20" aria-hidden="true"><path d="M5 15h13q7 0 7-5t-7-5H8M12 1L7 5l5 4"/><circle cx="5" cy="15" r="3"/></svg>';
function clearRoom10(j,n,p=j){
 if(!j.rooms)return true;
 if(Math.max(Math.abs(p.x),Math.abs(p.z),Math.abs(n.x),Math.abs(n.z))<2)return true;
 // Sample intermediate floor points. A long reach must respect recessed corners.
 const steps=Math.ceil(dist(p,n)/.14);
 for(let i=1;i<steps;i++){
  const q={x:p.x+(n.x-p.x)*i/steps,z:p.z+(n.z-p.z)*i/steps};
  const x=q.x,z=q.z;
  clipChamber(j,q);
  if(Math.abs(x-q.x)+Math.abs(z-q.z)>.035)return false;
 }
 return true;
}
function turnCorner10(j,t,dt){
 const step=goal.bend10??={j,...gatherGround(j)};
 if(!step.path?.length){
  const reach=enemy(t)?heroReach(state)-.14:1.5;
  if(!walkRoute41(step,[t],reach)){
   goal=null;routeNote10('No safe approach');return;
  }
 }
 if(!walkGather41(step,dt)){
  goal.retries10=(goal.retries10||0)+1;
  if(goal.retries10>2){goal=null;routeNote10('Path blocked')}
  else step.path=null;
 }
}
function clearRouteNote10(){
 hud.querySelector('.routeReason10')?.remove();
}
function routeNote10(reason){
 clearRouteNote10();
 if(!modal.hidden||!state.journey)return;
 const el=document.createElement('span'),j=state.journey;
 el.className='routeReason10';el.setAttribute('role','status');
 const obstacle=/blocked|no safe|check the map/i.test(reason);
 if(obstacle){
  const names={camp:'Camp',shrine:'Shrine',rune:'Key',chest:'Chest',track:'Tracks',beacon:'Beacon',landing:'Landing'};
  const marker=j.nodes.filter(n=>names[n.t]&&(!j.wild||inSight(j,n))).sort((a,b)=>dist(j,a)-dist(j,b))[0];
  const area=marker?'Near '+names[marker.t]:j.rooms?visited(j)+'/'+Object.keys(j.rooms).length+' mapped':j.wild?exploration(j)+'% mapped':'';
  if(area)el.textContent=reason+' · '+area;
 }
 if(!el.textContent)el.textContent=reason;
 hud.appendChild(el);
 // Keep the transient toast channel free for a subsequent hit or loot notice.
 $('toast').textContent=reason;$('toast').className='';
}
function inputBattle10(e){
 if(!document.getElementById('hud'))return;
 if(e.type==='keydown'&&!['a','s','d','w',' ','escape','shift','arrowup','arrowright','arrowdown','arrowleft'].includes(e.key.toLowerCase()))return;
 clearRouteNote10();
 if(!lesson10||e.target.closest?.('.lesson10'))return;
 endLesson10();
}
document.addEventListener('pointerdown',inputBattle10,true);
document.addEventListener('keydown',inputBattle10,true);
function duelPaused10(j){
 if(!lesson10)return false;
 if(lesson10.j!==j||!lesson10.el.isConnected||!modal.hidden){endLesson10();return false}
 return true;
}
function endLesson10(){
 lesson10?.el.remove();lesson10=null;
}
function firstDuel10(j){
 if(!modal.hidden||!j?.rooms||j.room!=='lair'||j.id!==0||j.hp<=0||stick||keys.size)return;
 const foe=threat(j),kind=bossKind41(j,foe);
 if(!['pack','pale'].includes(kind)||state.trophies41?.includes(kind)||foe.hp<foe.max)return;
 showLesson10(j,kind);
}
function duelArt10(kind){
 if(!['pack','pale'].includes(kind)||state.trophies41?.includes(kind))return '';
 const pale=kind==='pale';
 const wolf='<g class="howl10"><path fill="'+(pale?'#d0ebff':'#dfac68')+'" d="M14 23 5 6l21 6 18-5 16 6 17-8-7 20 10 8-17 3-8 12-13 7-14-7-9-12-15-3Z"/><path fill="#3b2830" d="m13 14 10 4-7 2zm55 0-10 4 7 2zM20 25l15 4v7l-9-5zm42 0-15 4v7l9-5zM34 41h14l-7 8Z"/></g>';
 return '<div class="duelDemo10'+(pale?' pale10':'')+'"><svg aria-hidden="true" viewBox="0 0 262 64">'+
  '<path class="line10" d="M46 16h161l29 16-29 16H46Z"/>'+
  (pale?'<path class="ghost10" d="M54 5h123l20 4-20 4H54Zm0 46h123l20 4-20 4H54Z"/>':'')+
  wolf+'<g class="defense10" transform="translate(178 12)"><circle cx="20" cy="20" r="19"/><path d="'+marks41[kind]+'" transform="translate(8 8)"/></g></svg>'+
  '<b>'+rivals41[kind].move+' <span>›</span> '+rivals41[kind].act+' <span>›</span> '+(pale?'Counter':'Strike')+'</b></div>';
}
function showLesson10(j,kind){
 endLesson10();
 const el=document.createElement('section');
 el.className='lesson10';el.setAttribute('role','status');
 el.innerHTML=duelArt10(kind)+'<button type="button">Fight</button>';
 el.lastElementChild.onclick=e=>{e.stopPropagation();endLesson10()};
 hud.appendChild(el);
 lesson10={j,el};
}
function rivalStance10(obj,n){
 if(n.t!=='wolf'||!n.wind||!n.duel.aim||n.hit>0||n.swing>0||state.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const tension=Math.min(1,(1-n.wind/n.windTotal)*3);
 obj.rotation.x=.26*tension;
 obj.position.y+=.035*tension;
 if(n.legend)obj.rotation.y+=.26*Math.sin((1-n.wind/n.windTotal)*Math.PI*2);
}
function battleLoss10(j){
 const blow=j.lastBlow;
 if(!blow)return '';
 const advice=/Pale King/i.test(blow.name)?'Decoy opens a counter':
  /Pack leader/i.test(blow.name)?'Snare the pounce or move sideways':
  /trap|spikes/i.test(blow.name)?'Walk around marked ground':'Dodge as the warning fills';
 return '<p class="retry10">'+icon('shield')+advice+'</p>';
}
