'use strict';
// Accept an assignment without visiting the command list. Plan remains a second entry.
function localOffer9(i){
 const k=localDuty8[i],row=duties8[k];
 return row?'<div class="offer9">'+icon(row[1])+'<b>'+row[0]+'</b><span>Side job on arrival</span></div>':'';
}
function jobButton9(j){
 if(!missionAvailable8(j))return '';
 return btn('hr:jobs9',icon('quest')+'Side job','take9 smallframe','Optional field contracts');
}
function jobOffers9(s){
 const j=s.journey;
 if(!modal.hidden||!missionAvailable8(j))return;
 panel('Side job · Optional','quest','<section class="offerSheet9"></section>'+cta('close','Keep exploring',''),false);
 const el=modal.querySelector('.offerSheet9');
 hookMission8(s,el);
 const menu=el.querySelector('details');
 if(menu)menu.open=true;
 save();
}
function outside9(j,p=j){
 const d=dist(p,missionPoint8(j));
 return d>missionRadius8(j)&&(!j.mission8.support||d<=7.5);
}
// Connected floor only. A cell beyond a wall can look closer than a reachable one.
function safeRoute9(j){
 const from=fieldCell(j.x,j.z),f=fieldFlood(j.grid,from);
 const safe=f.list.find(k=>outside9(j,fieldPoint(k)));
 if(safe==null)return [];
 const route=[];
 for(let k=safe;k!==from;k=adj23(k).find(v=>f.dist[v]===f.dist[k]-1))route.push(k);
 return route.reverse();
}
const exitCache9=new WeakMap();
function escape9(j){
 const cell=fieldCell(j.x,j.z),a=j.mission8;
 let route=exitCache9.get(a);
 if(!route||route.cell!==cell||route.step!==a.step){
  const ids=safeRoute9(j);
  route={cell,step:a.step,next:fieldPoint(ids[0]??cell),goal:fieldPoint(ids.at(-1)??cell)};
  exitCache9.set(a,route);
 }
 return route;
}
function primary9(j,n){
 const a=j?.mission8;
 if(!a||a.step>=3||!missionAvailable8(j))return '';
 if(a.fuse)return outside9(j)?'Safe':'Dash';
 if(n&&enemy(n)||!missionNear8(j))return '';
 if(a.alarm||blockedShelter8(j))return '';
 if(a.kind===2&&!a.fuel)return a.used?'Restart':'Refuel';
 return missionVerb8(a);
}
function useField9(s){
 const j=s.journey;
 if(!j?.mission8||!modal.hidden)return false;
 const verb=primary9(j,reachable(j));
 if(!verb)return false;
 if(verb==='Safe'){goal=null;return true}
 if(verb==='Dash'){
  goal={...escape9(j).goal,escape9:true};return true;
 }
 goal=null;
 const order=verb==='Refuel'?'fuel':verb==='Restart'?'rekindle':'act';
 if(orderMission8(s,order)){
  fieldHUD();save();
  if(!j.mission8.fuse)soundCue('gear');
 }else if(order==='fuel')toast('Refuel · 30 stamina');
 return true;
}
const beat9=new WeakMap();
function fusePulse9(j){
 const a=j.mission8,t=Math.ceil(a.fuse);
 if(beat9.get(a)===t)return;
 beat9.set(a,t);
 soundCue('tap');
 if(typeof pulse9==='function')pulse9();
}
function fieldHUD9(j,n,act){
 const a=j.mission8,active=missionAvailable8(j);
 let notice=hud.querySelector('.prompt9');
 const jobs=hud.querySelector('.take9');
 if(jobs&&!active)jobs.remove();
 if(active&&a&&jobs)syncJob151(j,jobs);
 else pins.querySelector('.post151')?.remove();
 const verb=primary9(j,n);
 let title='',detail='',tone='',ratio=0,answer='';
 if(active&&a?.fuse){
  const free=outside9(j);
  fusePulse9(j);
  tone=free?'clear':'danger';ratio=a.fuse/missionFuse8(j,a);
  title=free?'✓ Safe':(dist(j,missionPoint8(j))>7.5?'Return':'Escape')+' '+heading(j,escape9(j).next).split(' ').at(-1);
  detail=a.fuse.toFixed(1)+'s';
 }else if(active&&j.trial9){
  const v=j.trial9;
  title=trialTitles9[v.kind];tone='boss';ratio=v.time/trialDuration9(v.kind);
  const wind=j.nodes[v.index].wind;
  answer=['strike','move','hold',wind<=dodgeWindow?'dodge':'wait'][v.kind];
  if(v.kind===3)detail=answer==='dodge'?'Now!':wind.toFixed(1)+'s';
  else detail=trialReadout9(v)+' · '+v.time.toFixed(1)+'s';
 }else if(active&&a&&a.step<3&&missionNear8(j)&&!enemy(n||{})){
  tone='hint';
  title=a.alarm?'Watch alerted':blockedShelter8(j)?'Clear guards':settlements6[j.expanse][missionSite8(j)];
  detail=a.alarm?a.alarm.toFixed(1)+'s':a.kind===3?'Arm → escape':(a.step+1)+'/3';
 }
 if(title){
  if(!notice){
   notice=document.createElement('div');notice.className='prompt9';
   notice.innerHTML='<b></b><span></span>';hud.appendChild(notice);
  }
  if(notice.dataset.tone!==tone)notice.dataset.tone=tone;
  if(notice.dataset.answer9!==answer)notice.dataset.answer9=answer;
  if(notice.firstChild.textContent!==title)notice.firstChild.textContent=title;
  if(notice.lastChild.textContent!==detail)notice.lastChild.textContent=detail;
  const arc=Math.round(ratio*100)+'%';
  if(notice.style.getPropertyValue('--arc9')!==arc)notice.style.setProperty('--arc9',arc);
 }else if(notice)notice.remove();
 if(!verb){
  if(act.dataset.job9)delete act.dataset.job9;
  return false;
 }
 if(act.dataset.job9!==verb){
  const pic=verb==='Dash'?'wolf':verb==='Safe'?'shield':duties8[a.kind][1];
  act.dataset.mode='job9';act.dataset.job9=verb;
  act.innerHTML=icon(pic)+verb;
  act.setAttribute('aria-label',verb==='Dash'?'Dash to safety':verb==='Safe'?'Safe · hold position':verb+' · '+duties8[a.kind][0]);
 }
 return true;
}

// Early wardens teach the four counters. Completing a field contract brings them back in later eras.
const trialTitles9=['Shatter · Hit twice','Quake · Move 3 m','Echo · Stand still','Riposte · Parry or dodge'];
const trialTips9=['Strike twice to crack the guard','Move 3 m before the quake','Stop moving for 1.3s','Evade the mark or parry on impact'];
const trialDuration9=k=>k===3?2.3:3.3;
function validField9(s){
 const j=s?.journey,v=j?.trial9;
 if(v===undefined)return true;
 const n=j?.nodes?.[v?.index];
 return !!v&&Number.isInteger(v.index)&&v.index>=0&&n?.role==='lord'&&n.beast?.boss>=0&&!n.done&&j.deep6&&j.tier>=2&&
  Number.isInteger(v.kind)&&!!trialTitles9[v.kind]&&[2,3].includes(v.phase)&&v.phase===n.beast.phase&&
  (v.kind!==3||n.beast.code==='A'&&Number.isFinite(n.beast.aimX)&&Number.isFinite(n.beast.aimZ))&&
  Number.isFinite(v.time)&&v.time>0&&v.time<=trialDuration9(v.kind)&&
  Number.isInteger(v.hits)&&v.hits>=0&&v.hits<=2&&Number.isFinite(v.moves)&&v.moves>=0&&v.moves<=3.5&&
  Number.isFinite(v.still)&&v.still>=0&&v.still<=1.6&&[v.x,v.z].every(a=>Number.isFinite(a)&&Math.abs(a)<36);
}
function trialReadout9(v){
 return v.kind===0?v.hits+'/2':v.kind===1?Math.min(3,v.moves).toFixed(1)+'m':v.kind===2?Math.max(0,1.3-v.still).toFixed(1)+'s':'Guard';
}
function beginTrial9(s,n,phase,kind){
 const j=s.journey;
 if(n.role!=='lord'||n.done||n.wind||j.mission8?.fuse||j.deep6?.below||j.tier<2)return;
 const index=j.nodes.indexOf(n);
 if(index<0)return;
 // Mix a new answer into the next phase and avoid repeating the same reply on consecutive visits.
 let k=kind??((j.expanse+j.run+phase+2*n.beast.boss)%4);
 // In the last phase a warden punishes close pursuit or long-range kiting.
 if(kind==null&&phase===3){
  if(j.walk&&k!==2)k=2;
  else if(dist(j,n)>4&&k!==3)k=3;
  if(k===((j.expanse+j.run+2+2*n.beast.boss)%4))k=(k+1)%4;
 }
 j.trial9={kind:k,index,time:trialDuration9(k),phase,hits:0,still:0,moves:0,x:j.x,z:j.z};
 n.rest=j.trial9.time+.12;
 if(k===3){
  j.counter=0;
  bestiaryWind(j,n,'A');n.wind=n.windTotal=1.78;
 }
 if(typeof state!=='undefined'&&s===state)soundCue('seal7');
}
function trialStrike9(j,n,dmg){
 const a=j.trial9;
 if(j.nodes[a.index]!==n)return dmg;
 if(a.kind===0)a.hits=Math.min(2,a.hits+1);
 return Math.max(1,Math.ceil(dmg*.55));
}
function tickTrial9(s,dt){
 const j=s.journey,a=j.trial9;
 if(!a)return;
 const n=j.nodes[a.index];
 if(!n||n.done||j.deep6.below||j.hp<=0||!inSight(j,n)){delete j.trial9;return}
 const walked=dist(j,a);
 a.still=walked>.001?0:Math.min(1.6,a.still+dt);
 a.moves=Math.min(3.5,a.moves+walked);a.x=j.x;a.z=j.z;
 a.time=Math.max(0,a.time-dt);
 const resolved=a.kind===3&&!n.wind;
 const won=[a.hits>=2,a.moves>=3,a.still>=1.3,resolved&&(j.counter>0||!bestiaryThreat(j,n))][a.kind];
 if(!won&&a.time&&!resolved)return;
 delete j.trial9;
 if(won){
  n.rest=1.45;n.open=Math.max(2.6,n.open||0);j.cool=0;j.counter=2;
 }else{
  n.rest=.4;n.beast.alarm=4;bestiarySignal(j,n);
 }
 if(typeof state!=='undefined'&&s===state){
  soundCue(won?'gear':'hurt');
  toast(won?'Guard broken · Counter':'Rally · Reinforcements alerted');
 }
}
