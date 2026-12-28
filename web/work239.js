'use strict';
// A worker's position in the roster determines their name and outfit. Existing
// saves only contain headcounts, which remain authoritative for every benefit.
let release239=null;
function roster239(s){
 const need=new Map();
 for(const [i,n] of (s.posts17||[]).entries())if(n)need.set('p'+i,n);
 for(const [i,n] of s.domain.workers.entries())if(n)need.set('c'+i,n);
 for(const j of s.jobs16?.queue||[])if(j.hands)need.set('j'+j.id,j.hands);
 const released=release239?.owner===s&&need.get(release239.key)<release239.previous?release239.id:-1;
 const capacity=Math.max(workforce(s),commitments161(s));
 const list=Array.from({length:Math.max(capacity,(s.hands239?.findLastIndex(Boolean)??-1)+1)},(_,id)=>{
  const key=s.hands239?.[id];
  if(!need.get(key)||id===released)return null;
  need.set(key,need.get(key)-1);return key;
 });
 let i=0;
 for(const [key,count] of need)for(let k=0;k<count;k++){
  while(list[i])i++;
  list[i++]=key;
 }
 while(list.length>capacity&&!list.at(-1))list.pop();
 let idle=freeHands(s);
 return list.map(v=>{
  if(v)return v;
  if(idle>0){idle--;return null}
  return undefined;
 });
}
function remember239(s){
 if(!s.hands239&&!commitments161(s))return;
 const next=roster239(s).map(v=>v??null);
 if(typeof reconcile240==='function')reconcile240(s,next);
 if(next.every((v,i)=>v===s.hands239?.[i])&&next.length===s.hands239?.length)return;
 s.hands239=next;
}
function name239(id){
 const names=['Wren','Bram','Iris','Nell','Fenn','Otis','Asha','Eli','Pip','Sage','Hal','Mira','Rook','Isla','Fern','Joss','Dara','Orin','Ari','Runa','Ivo','Leo','Rin','Kit'];
 return names[id%names.length]+(id<names.length?'':' '+(1+Math.floor(id/names.length)));
}
function crewStep239(s,key,cap,ctrl,slotAction='',slotLabel='',site=null){
 const list=roster239(s),active=[],idle=list.indexOf(null);
 list.forEach((v,i)=>{if(v===key&&(!site||place240(s,key,i)===site))active.push(i)});
 const n=active.length,first=key[0]==='j'?1:0;
 const slots=Array.from({length:cap},(_,i)=>{
  const id=active[i],on=i<n;
  return '<span class="person239"'+(on?' data-person239="'+id+'"':'')+'>'+workerFace229(on?id:0,on)+'<small>'+(on?name239(id):'')+'</small></span>';
 }).join('');
 const center='<span class="slots229">'+slots+'</span>';
 const post=slotAction&&idle>=0&&n<cap?btn(slotAction,center,'slot229',slotLabel):'<div>'+center+'</div>';
 const send=n===cap?'Full':idle<0?'Busy':workerFace229(idle,true)+'<small>Send</small>';
 return '<div class="step229 shift239'+(key[0]==='j'?' jobHands16':'')+'" data-key239="'+key+'">'+
  ctrl(false,'<small>Recall</small>',n>first?name239(active.at(-1)):'')+post+
  ctrl(true,send,idle>=0&&n<cap?name239(idle):'')+'</div>';
}
function staffTrip239(index,delta,key,old,site){
 const now=roster239(state),prior=now.findIndex((v,i)=>v===key&&old[i]===null);
 const id=delta===1?prior:old.findLastIndex((v,i)=>v===key&&now[i]!==v);
 if(id<0)return;
 if(delta<0&&!site&&old.where?.[id])index=state.town.indexOf(old.where[id]);
 if(typeof workerTrip229==='function')workerTrip229(index,delta,id,site);
 const target=modal.querySelector('[data-person239="'+id+'"]');
 if(target&&!state.motion6&&delta>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  target.animate([{transform:'translateX(24px)',opacity:.3},{transform:'none',opacity:1}],{duration:340});
 }
}
function projectTrip239(job,delta,old){
 const index=job.kind==='study'?stationIndex('academy'):state.town.findIndex(b=>b.x===job.x&&b.z===job.z);
 staffTrip239(index,delta,'j'+job.id,old,job.kind==='build'?job:null);
}
// Press a portrait to send. Drag to a slot, or from a slot back to Recall.
// Dispatch through the ordinary button so disabled and stale job checks apply.
if(typeof document!=='undefined'&&document.addEventListener){
 let drag=null,ignore=null;
 document.addEventListener('click',e=>{
  if(e.detail&&ignore?.contains(e.target)){ignore=null;e.preventDefault();e.stopPropagation()}
 },true);
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  ignore=null;
  const source=e.target.closest('.shift239 .add229:enabled,.shift239 [data-person239]');
  if(!source)return;
  const row=source.closest('.shift239'),add=source.matches('button');
  const control=row.querySelector(add?'.add229':'.sub229');
  if(control.disabled)return;
  drag={source,row,control,add,id:e.pointerId,x:e.clientX,y:e.clientY};
  source.setPointerCapture(e.pointerId);
 });
 document.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;
   drag.ghost=drag.source.querySelector('svg').cloneNode(true);
   drag.ghost.classList.add('moving239');document.body.append(drag.ghost);
   drag.row.classList.add(drag.add?'posting239':'recalling239');
  }
  drag.ghost.style.transform='translate('+(e.clientX-20)+'px,'+(e.clientY-20)+'px)';
 });
 const end=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const {ghost,row,add,control,source}=drag;drag=null;
  if(!ghost){
   if(!add)ignore=source;
   return;
  }
  ghost.remove();row.classList.remove('posting239','recalling239');
  if(e.type!=='pointerup'||!row.isConnected)return;
  const drop=document.elementFromPoint(e.clientX,e.clientY);
  const hit=(add?row.children[1]:control).contains(drop);
  ignore=source;
  if(!hit||control.disabled)return;
  if(!add){
   const id=+source.dataset.person239,key=row.dataset.key239;
   release239={id,key,owner:state,previous:roster239(state).filter(k=>k===key).length};
  }
  try{control.click()}finally{release239=null}
 };
 for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,end,true);
}
function rosterView239(s){
 const team=roster239(s),groups=new Map(),active=[0,1,2].map(i=>service161(s,i));
 for(const [id,role] of team.entries()){
  if(role===undefined)continue;
  const k=role?.[0]==='c'&&active[+role[1]]--<=0?'reserve':role;
  const group=k?.[0]==='p'?k+':'+s.town.indexOf(place240(s,k,id)):k;
  if(!groups.has(group))groups.set(group,{key:k,ids:[]});
  groups.get(group).ids.push(id);
 }
 const entries=Array.from(groups.values(),({key,ids})=>rosterRow240(s,key,ids)).join('');
 return '<details class="roster239"><summary>Assign or move workers</summary>'+entries+'</details>';
}
