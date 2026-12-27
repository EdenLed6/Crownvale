'use strict';
// Pin geometry is sampled only on contact. A moving camera must never retarget a held press.
function nearestMark151(x,y){
 let best=null,distance=Infinity;
 for(const mark of pinList){
  const {el,n}=mark;
  if(el.hidden||el.disabled||!el.isConnected||!el.dataset.do||n.done)continue;
  const r=el.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2;
  if(!r.width||!r.height||Math.abs(dx)>Math.max(24,r.width/2)||Math.abs(dy)>Math.max(24,r.height/2))continue;
  const d=dx*dx+dy*dy;
  if(d<distance){distance=d;best=mark}
 }
 return best;
}
function clearFocus151(){
 for(const el of pins.querySelectorAll('.focus151'))el.classList.remove('focus151');
}
for(const event of ['pointercancel','pointerup'])window.addEventListener(event,clearFocus151,true);

function objective151(j){
 let title,detail='',target;
 if(j.rooms){
  const hint=directionHint(j);
  title=j.saga?missionTitle41(j):roomObjective(j);
  detail=hint.text;
  if(hint.d&&visiblePassage(j,hint.d))target=gateAt(hint.d,5.1);
  else if(hint.op?.startsWith('target:'))target=j.nodes[Number(hint.op.slice(7))];
  else if(!j.cleared)target=threat(j);
 }else if(j.wild){
  const known=n=>n&&!n.done&&(inSight(j,n)||n.seen&&!enemy(n));
  if(j.expanse!=null){
   title=fieldGoal(j);
   target=j.nodes.filter(n=>(n.site!=null||n.role==='lord')&&activeField(j,n)&&known(n))
    .sort((a,b)=>dist(j,a)-dist(j,b))[0];
  }else{
   const task=wildObjective(j);
   title=task.text;
   if(known(task.n))target=task.n;
  }
  detail=j.cleared?'Return home':target?'Marked on surveyed ground':'Explore beyond the mist';
 }else title=zones[j.id][0];
 const body='<section class="task151"><b>'+escapeVale(title)+'</b><span>'+escapeVale(detail)+'</span>'+adventureChart(j)+'</section>';
 panel('Current objective','quest',body+cta('close','Resume',''),false);
 bindAdventureChart(j,target||j);
}

function syncJob151(j,button){
 const a=j.mission8,row=duties8[a.kind],glyph=icon(row[1]),key=a.kind+':'+a.step;
 if(button.dataset.job151!==key){
  button.dataset.job151=key;
  button.setAttribute('aria-label','Side job · '+row[0]+' · '+(a.step===3?'Win the Frontier':a.step+'/3 posts'));
  button.innerHTML=glyph+'Side job<span class="jobStrip151" aria-hidden="true">'+
   [0,1,2].map(i=>i<a.step?'<b class="done151">✓</b>':'<b>'+(i+1)+'</b>').join('')+'</span>';
 }
 let el=pins.querySelector('.post151');
 if(a.step===3){el?.remove();return}
 const p=missionPoint8(j);
 if(!inSight(j,p)){if(el)el.hidden=true;return}
 if(!el){
  el=document.createElement('div');
  el.className='post151';el.setAttribute('aria-hidden','true');pins.append(el);
 }
 if(el.dataset.job151!==key){
  el.dataset.job151=key;el.innerHTML=glyph+'<b>'+(a.step+1)+'</b>';
 }
 const [x,y]=screenAt(p.x,2.45+(j.land42?landRise42(j,p):0),p.z);
 el.hidden=false;el.style.transform='translate('+Math.round(x-18)+'px,'+Math.round(y-20)+'px)';
}
