'use strict';
// The cards link directly to the local defense drill. Training never advances on its own.
function offerGuard229(s){
 return !s.front16&&!s.journey&&!!(s.scars16||(!s.drill16&&!s.badges16&&(s.chapter>0||lvl(s,'mill'))));
}
function stationGuard229(s,t,i){
 if(!['keep','tower','fortress','stable','barracks'].includes(t))return '';
 const perk={tower:'Arrows fire in the blue ring',fortress:'Arrows fire in the blue ring',stable:'Adds a rider',barracks:'Adds a pikeman'}[t];
 const distant=typeof nearGuard240==='function'&&s.town[i]&&fort240(s.town[i])&&!nearGuard240(s,s.town[i]);
 const line=s.scars16?'Highkeep damaged · 3 stone':distant?'Keep defense':perk||(!s.council13?(s.drill16?'Practice · No losses':'First drill · +15 XP'):'Choose a border town');
 return (t==='keep'&&typeof wallDoor250==='function'?wallDoor250(s):'')+(typeof cardGuard240==='function'?cardGuard240(s,i):'')+btn('front16:watch',icon('shield')+'<span><b>'+(s.scars16?'Repair Highkeep':'Defend Highkeep')+'</b><small>'+line+'</small></span><strong>›</strong>','guardDoor229');
}
function watchGuard229(){
 if(state.journey||townEditor||placement||brush||state.front16)return;
 if(state.scars16){
  panel('Repair Highkeep','shield','<section class="report16"><b>Next defense · 90% health</b>'+
   cta('front16:mend',icon('stone')+'3 · Repair now','green',state.stone<3)+
   '<small>'+(state.stone<3?'Need '+(3-state.stone)+' stone · Win a trip instead':'Or win an expedition')+'</small>'+cta('front16:continue','Defend at 90%','')+'</section>',false);
  return;
 }
 return state.council13?council13():enterFront16(0);
}
function breach229(r){
 const lesson={
  raider:['Raiders','Rally between the red path and your keep.'],
  archer:['Archers','Volley the archers before they reach bow range.'],
  sapper:['Sappers','Volley the bomb carriers before they reach the walls.'],
  rider:['Riders','Rally pikemen in front of the charge.'],
  fire:['Fire','Repair Highkeep after the first fire hit.']
 }[assault16.lastBlow(r)]||['Attackers','Rally on the red path.'];
 const danger=assault16.threat(r);
 const advice=danger&&!r.elite1810.broken?{shield:'Volley two close enemies to break shields.',rush:'Rally on the charging squad to stop the rush.',fire:'Repair Highkeep after the first fire hit.'}[danger]:lesson[1];
 return '<div class="reason229"><strong>'+lesson[0]+' struck Highkeep</strong><span>'+advice+'</span></div>';
}
// Map cues are disposable projections. Never store UI state or routes in the save.
function mountGuard229(r){
 const box=hud.querySelector('.front16');
 box.insertAdjacentHTML('afterbegin','<div class="field229" aria-hidden="true"><svg class="hints229"><g class="range229"></g><g class="routes229"></g><g class="posted239"></g><g class="aim229"></g></svg></div>'+
 btn('front16:post',icon('shield')+'Post here','post229','Post guards on the first attack route'));
 const map=box.querySelector('.field229');
 map.run=r;
 map.project=box.querySelector('.hints229');
 map.pin=box.querySelector('.post229');
 map.pin.hidden=true;
 map.ranges=box.querySelector('.range229');
 map.routes=box.querySelector('.routes229');
 map.aim=box.querySelector('.aim229');
 map.towers=r.forts.filter(b=>b.t==='tower'||b.t==='fortress'||b.pike250);
}
function postGuard229(r){
 const map=hud.querySelector('.field229');
 if(map?.run===r&&!map.pin.hidden&&map.preview?.post)targetFront16(map.preview.post);
}
function markOrder229(r,op){
 const map=hud.querySelector('.field229');if(map?.run!==r)return;
 map.mark={until:performance.now()+1150,op};
}
function paintGuard229(r){
 const box=hud.querySelector('.front16');
 if(!box||!frontView16||frontView16.run!==r)return;
 const map=box.querySelector('.field229');if(!map||map.run!==r)return;
 const prep=r.phase==='prepare',v=frontView16;
 if(map.wave!==r.wave||map.count!==r.next.length){
  map.wave=r.wave;map.count=r.next.length;
  map.preview=r.next.length?assault16.forecast(r):null;
  map.camera=null;
 }
 const camKey=[v.w,v.h,v.px,v.u,v.v,prep].join('/');
 const point=n=>screenAt(n.x,0,n.z).map(Math.round);
 const circle=(n,rad,cls='')=>{
  const [x,y]=point(n),rx=rad*v.px;
  return '<ellipse class="'+cls+'" cx="'+x+'" cy="'+y+'" rx="'+rx.toFixed(2)+'" ry="'+(rx*.873).toFixed(2)+'"></ellipse>';
 };
 if(camKey!==map.camera){
  map.camera=camKey;
  map.ranges.innerHTML=prep?map.towers.filter(b=>!b.dead).map(b=>circle(b,assault16.radius(b),b.pike250?'postRange250':'')).join(''):'';
  map.routes.innerHTML=map.preview?map.preview.lanes.map(path=>{
   if(path.length<2)return '';
   return '<path d="M'+path.map(n=>point(n).join(' ')).join('L')+'"></path>';
  }).join(''):'';
  if(prep&&map.preview?.post){
   const [x,y]=point(map.preview.post),wide=innerWidth>innerHeight;
   map.x=x-v.safe.l;map.y=y-v.safe.t;
   map.pin.style.left=map.x+'px';map.pin.style.top=map.y+'px';
   map.inPlay=map.x>=55&&map.x<=v.w-v.safe.l-v.safe.r-55&&map.y>=(wide?80:117)&&map.y<=v.h-v.safe.t-v.safe.b-(wide?92:142);
  }
 }
 const deployed=box.classList.contains('deployed17');
 map.pin.hidden=!prep||deployed&&!r.roster.includes(command16)||!map.inPlay;
 const repairable=b=>b.hp>0&&b.hp<b.max&&!b.repair;
 const alert=assault16.threat(r)&&!r.elite1810.broken;
 const hint=box.querySelector('.call16');
 const tell=msg=>{if(hint.textContent!==msg)hint.textContent=msg};
 if(prep&&!alert&&!deployed)tell(map.pin.hidden?'Tap ground to post guards':'Post guards on the red paths');
 if(!prep&&!alert&&command16==='rally'){
  const last=map.mark;
  if(last&&performance.now()<last.until)tell({repair:'✓ Builder sent',volley:'✓ Arrows fired',rally:'✓ Guards moving'}[last.op]);
  else if(r.eta>0)tell('Tap ground to rally your guards');
  else if(!r.allies.some(n=>n.t!=='worker')){
   const mend=r.repairs&&(repairable(r.keep)||r.forts.some(repairable));
   tell('Guards down · '+(!r.volley?'Use Volley':mend?'Repair damage':'Volley in '+Math.ceil(r.volley)+'s'));
  }
  else if(!r.volley&&r.enemies.length)tell('Volley · Tap a red squad');
 }
 if(typeof paintPosts239==='function')paintPosts239(map,r,point,tell,alert);
 if(typeof fieldGuard240==='function')fieldGuard240(map,r,point,tell,alert);
 const art=command16==='repair'?[r.keep,...r.forts].filter(repairable).map(b=>circle(b,b===r.keep?2.2:1.15,'mend229')).join(''):
  command16==='volley'?r.enemies.map(b=>circle(b,Math.max(.8,13/v.px),'shot229')).join(''):
  prep&&deployed?circle(r.rally,1.52,'rally229'):'';
 if(map.last!==art){map.aim.innerHTML=art;map.last=art}
}
