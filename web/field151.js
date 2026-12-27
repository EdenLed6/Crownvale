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
for(const event of ['pointercancel','pointerup','resize','blur'])window.addEventListener(event,clearFocus151,true);

function caveObjective151(j){
 const d=j.deep6,exits=d.sites.map(fieldPoint);
 const best=exits.map((p,i)=>({p,i})).filter(t=>t.i!==d.entry).sort((a,b)=>dist(j,a.p)-dist(j,b.p))[0];
 const {p,i}=best;
 const title=(i+1)+' · '+settlements6[j.expanse][i]+' · '+heading(j,p);
 const x=50+100*p.x/fieldScale/31,y=50+100*p.z/fieldScale/31;
 panel('Cargo · '+(3-d.damage)+'/3','quest','<section class="task151"><b>'+title+'</b><span>Climb a different shaft · '+caveModes6[caves6(j).mode]+'</span>'+
  '<div class="adventureChart"><div class="chartView"><div class="chartLayer"><canvas width="434" height="434"></canvas><i class="aim151" style="left:'+x+'%;top:'+y+'%"></i></div></div></div></section>'+cta('close','Resume',''),false);
 caveRadar6(modal.querySelector('.task151 canvas'),j);
}
function objective151(j){
 if(j.deep6?.below)return caveObjective151(j);
 let title,detail='',target,direction='';
 if(j.rooms){
  const hint=directionHint(j);
  title=j.saga?missionTitle41(j):roomObjective(j);
  detail=hint.text;
  if(hint.d&&visiblePassage(j,hint.d)){
   target=gateAt(hint.d,5.1);direction=hint.d;
   if(detail.endsWith(title))detail=compass[direction]+' passage';
  }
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
 panel('Current objective','quest',trailList161(state,j)+houseTrail174(state,j)+body+cta('close','Resume',''),false);
 bindAdventureChart(j,target||j,direction);
}

function syncJob151(j,button){
 const a=j.mission8,row=duties8[a.kind],key=a.kind+':'+a.step;
 if(button.dataset.job151!==key){
  button.dataset.job151=key;
  button.setAttribute('aria-label','Side job · '+row[0]+' · '+(a.step===3?'Win the Frontier':a.step+'/3 posts'));
  button.innerHTML=icon(row[1])+'<span class="jobCall151">'+(a.step===3?'Win now':'Side job')+'</span><span class="jobStrip151" aria-hidden="true">'+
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
  el.dataset.job151=key;el.innerHTML=icon(row[1])+'<b>'+(a.step+1)+'</b>';
 }
 const [x,y]=screenAt(p.x,2.45+(j.land42?landRise42(j,p):0),p.z);
 // Leave space for the avatar directly beneath the nearby site.
 const offset=missionNear8(j)?-54:0;
 el.hidden=false;el.style.transform='translate('+Math.round(x-18+offset)+'px,'+Math.round(y-20)+'px)';
}
