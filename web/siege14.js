'use strict';
// Each town has two attacks. Columns are the approaches when facing the invaders.
// R = riders, S = sappers, A = archers. A capital is a double-strength assault.
const sorties14=[
 ['Antler Ford','North','r.s sra ar. .sr'],
 ['Ash wagons','West','s.. rs. .ar R.s asr'],
 ['Low tide','South','a.r rsa .A. sr. r.a'],
 ['Eels at dusk','East','.sr a.r rs. Ars s.a r.s'],
 ['Tunnel bells','North','.s. sa. .as r.a aS. r.s'],
 ['Copper rain','East','a.. .aa r.s ar. s.A ra. .sr'],
 ['Thorn ambush','West','R.a ars r.s s.a a.r .Sr r.s'],
 ['Night toll','South','a.s S.r sr. a.r .sa rsA ars'],
 ['Floodgates','East','s.s .R. a.r sAr sr. .aa r.s A.r'],
 ['Ghost fleet','North','a.r sa. r.A Ars r.s S.a .ra ar.'],
 ['Red quarry','West','r.s .ss sAr a.r sr. R.a .sr aSa'],
 ['The broken bell','South','R.s s.a .ar Ars .sr r.a sR. a.s Sar']
];
const ranks14=[['shield','Pikes','Riders'],['bow','Bows','Sappers'],['wolf','Horse','Archers']];
const orders14=['012','102','021','120','201','210'];
function coverReadout15(s,p){
 const trim=p.t==='gate'?s.trim.filter(t=>t.t==='wall'||t.t==='gate').map(t=>t.x===p.x&&t.z===p.z?p:{...t,t:'wall'}):[];
 const sample={town:[s.town[0],p],trim};
 return ['North','East','South','West'].map(b=>{
  const lane=guard14(sample,sorties14.findIndex(a=>a[1]===b)).line.indexOf(1);
  return lane<0?'':b+' '+['left','center','right'][lane];
 }).filter(Boolean).join(' · ');
}
function guard14(s,id){
 const k=s.town[0],turn=['North','East','South','West'].indexOf(sorties14[id][1]);
 const line=[0,0,0],forts=[[],[],[]],walls=new Set((s.trim||[]).filter(t=>['wall','gate'].includes(t.t)).map(t=>t.x+','+t.z));
 function project(p){
  const x=p.x-k.x,z=p.z-k.z;
  return [[x,z],[z,-x],[-x,-z],[-z,x]][turn];
 }
 function assign(p,t){
  const [x,z]=project(p);
  if(z>=0)return;
  const a=Math.abs(x)<Math.max(2,-z*.45)?1:x<0?0:2;
  line[a]=1;forts[a].push(t);
 }
 for(const b of s.town)if(['tower','fortress'].includes(b.t))assign(b,structures[b.t][0]);
 for(const p of s.trim||[]){
  if(p.t!=='gate')continue;
  const linked=(a,b)=>walls.has((p.x+a)+','+(p.z+b))&&walls.has((p.x-a)+','+(p.z-b));
  if(linked(0,1)||linked(1,0))assign(p,'Gate');
 }
 return {line,forts};
}
function formation14(order,move){
 const a=[...orders14[order]];
 if(move)[a[move-1],a[move]]=[a[move],a[move-1]];
 return orders14.indexOf(a.join(''));
}
function clash14(wave,formation,guard){
 const losses=[...wave].map((ch,i)=>ch==='.'||'rsa'.indexOf(ch.toLowerCase())===+orders14[formation][i]?0:ch===ch.toUpperCase()?2:1);
 const hit=losses.map((n,i)=>Math.max(0,n-guard[i]));
 return {guard:guard.map((n,i)=>Math.max(0,n-losses[i])),losses,hit,damage:hit.reduce((a,b)=>a+b,0)};
}
function siegeState14(run){
 const [name,bearing,plan]=sorties14[run.id],waves=plan.split(' ');
 let order=0,hp=run.hp,guard=run.cover.slice();
 for(let i=0;i<run.moves.length;i++){
  if(hp<=0||!waves[i])return null;
  order=formation14(order,+run.moves[i]);
  const turn=clash14(waves[i],order,guard);guard=turn.guard;hp-=turn.damage;
 }
 const step=run.moves.length;
 return {name,bearing,waves,step,order,hp,guard,over:hp<=0||step===waves.length,won:hp>0&&step===waves.length};
}
function validSiege14(s){
 const v=s.siege14;
 if(v===undefined)return true;
 if(!v||!s.council13||!Number.isInteger(v.wins)||v.wins<0||v.wins>=4096||
    !Number.isInteger(v.flags)||v.flags<0||v.flags>=4096||(v.flags&~v.wins))return false;
 const r=v.run;
 if(r===null)return true;
 if(!r||!Number.isInteger(r.id)||!sorties14[r.id]||r.id>=6&&!(v.wins&(1<<(r.id-6)))||
   r.hp!==fortitude14[r.id]||!Array.isArray(r.cover)||r.cover.length!==3||r.cover.some(n=>n!==0&&n!==1)||
   typeof r.moves!=='string'||!/^[012]{0,9}$/.test(r.moves))return false;
 const a=siegeState14(r);
 return !!a&&(!a.won||!!(v.wins&(1<<r.id)));
}
const fortitude14=[4,5,5,7,4,6,5,7,5,9,7,7];
function dispatch14(s,id,move,step){
 if(!Number.isInteger(id)||!sorties14[id]||s.journey||!s.council13)return false;
 const v=s.siege14||{wins:0,flags:0,run:null};
 if(id>=6&&!(v.wins&(1<<(id-6))))return false;
 if(move==='start'){
  if(v.run&&!siegeState14(v.run).over)return false;
  v.run={id,moves:'',hp:fortitude14[id],cover:guard14(s,id).line};s.siege14=v;
  return true;
 }
 const r=v.run;
 if(!r||id!==r.id||step!==r.moves.length||siegeState14(r).over)return false;
 if(move==='withdraw'){v.run=null;return true}
 if(!Number.isInteger(move)||move<0||move>2)return false;
 r.moves+=move;
 const a=siegeState14(r);
 if(a.won&&!(v.wins&(1<<id))){
  v.wins|=1<<id;v.flags|=1<<id;
  s.xp+=id<6?35:70;
  recordDeed(s,a.name+' · Line held');
 }
 return true;
}
function reserves15(s,i){
 const flags=s.siege14?.flags||0;
 return ((flags>>i)&1)+((flags>>(i+6))&1);
}
function siegeEntry14(s,i){
 if(!s.council13)return '';
 const v=s.siege14,r=v?.run,active=r&&!siegeState14(r).over;
 const n=active?r.id:i+((v?.wins&(1<<i))?6:0),k=n%6,blocks=reserves15(s,k);
 return btn('siege14:open-'+n,glyph('shield')+(active?'Resume '+border13[k][0]+' · '+(r.moves.length+1)+'/'+sorties14[n][2].split(' ').length:((v?.wins&(1<<n))?'Practice · ':'Turn-based · ')+border13[k][0]+' · '+sorties14[n][1]),'lineEntry14')+
 (blocks?'<small class="reserve14">'+blocks+' raid block'+(blocks===1?'':'s')+(s.council13.owner[k]===3?' active':' stored until claimed')+'</small>':'');
}
function diagram15(s,id){
 const {line,forts}=guard14(s,id),bearing=sorties14[id][1],keep=s.town[0],turn=['North','East','South','West'].indexOf(bearing);
 const buildings=s.town.filter(t=>['tower','fortress'].includes(t.t)).concat((s.trim||[]).filter(t=>t.t==='gate'));
 const pins=buildings.map(p=>{
  const x=p.x-keep.x,z=p.z-keep.z,[u,v]=[[x,z],[z,-x],[-x,-z],[-z,x]][turn];
  const sample={town:[keep,...(p.t==='gate'?[]:[p])],trim:(s.trim||[]).map(t=>t.t==='gate'&&t!==p?{...t,t:'wall'}:t)};
  const active=guard14(sample,id).line.some(Boolean);
  return '<g transform="translate('+(150+u*5)+' '+(87+v*5)+')" fill="'+(active?'#fff3ac':'#c68776')+'" stroke="#201831" stroke-width="1.5"><title>'+p.t+(active?' · Covered':v>=0?' · Behind the keep':' · Needs two walls')+'</title><path d="'+(p.t==='gate'?'M-7 6V-5H7V6H3V-1H-3V6Z':'M-5 6V-6H5V6ZM-7-6V-9H7V-6Z')+'"/></g>';
 }).join('');
 return '<svg class="plan15" viewBox="0 0 300 124" role="img" aria-label="'+bearing+' toward Highkeep"><path fill="#183731" d="M0 0H300V87H0Z"/><path fill="#32645d" stroke="#c49b5b" stroke-dasharray="3 3" d="M111 0L140 65V87H160V65L189 0Z"/><path fill="#ffc484" d="M45 10v10h-5l7 8 7-8h-5V10ZM148 10v10h-5l7 8 7-8h-5V10ZM251 10v10h-5l7 8 7-8h-5V10Z"/><path fill="#f4cf86" d="M142 93V77h4v5h3v-5h3v5h3v-5h4v16Z"/>'+pins+'<text x="150" y="114" text-anchor="middle" fill="#ffefc2" font-size="14">Highkeep</text></svg>'+
 '<div class="wings14">'+line.map((n,k)=>'<span>'+['Left','Center','Right'][k]+'<b>'+(n?forts[k][0]+' +1':'No cover')+'</b></span>').join('')+'</div>';
}
function unit15(u){
 return u==='2'?'<i><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#ffe2a1" stroke="#211929" d="M4 28l8-10-7 1-2-5 8-8V2l5 4 6 1 6 11v10z"/><circle cx="11" cy="11" r="1.6"/><path stroke="#db9e4e" stroke-width="2" d="M22 27L30 2"/></svg></i>':glyph(ranks14[u][0]);
}
function wave15(id,run,a,preview){
 const {step,waves,hp,order,guard}=a,w=waves[step],next=waves[step+1],choice=preview??0;
 const formation=formation14(order,choice),impact=clash14(w,formation,guard);
 const blocked=impact.losses.some((n,i)=>n>impact.hit[i]);
 const wall=Array.from({length:run.hp},(_,i)=>'<i class="'+(i>=hp?'gone':i>=hp-impact.damage?'risk':'')+'"></i>').join('');
 const units=[...orders14[formation]].map((u,i)=>{
  const hit=impact.hit[i],changed=orders14[order][i]!==u;
  const mark=hit?'Wall -'+hit:impact.losses[i]?'Shield -1':w[i]==='.'?'Empty':'✓ Block';
  const move=[1,0,2][i],label=move&&preview===move?'Undo swap':['Swap left with center','Hold positions','Swap right with center'][i];
  return btn('siege14:wing'+move+'-'+id+'-'+step,'<span class="'+(changed?'changed15 ':'')+(hit?'hit15':'')+'">'+unit15(u)+ranks14[u][1]+'<b>'+mark+'</b></span>','unit229',ranks14[u][1]+' · '+label+' · '+mark);
 }).join('');
 const lanes=guard.map((n,i)=>'<span>'+(i+1)+' '+['Left','Center','Right'][i]+(n?' ◈ +1':'')+'</span>').join('');
 const controls=[1,0,2].map(m=>{
  const f=formation14(order,m),c=clash14(w,f,guard);
  return '<button type="button" data-do="siege14:'+m+'-'+id+'-'+step+'" aria-pressed="'+(preview===m)+'" class="'+(c.damage?'hurt14':'safe14')+'">'+['Hold','Swap left','Swap right'][m]+'<b>'+(c.damage?'Wall -'+c.damage:c.losses.some(Boolean)?'Use cover':'No hit')+'</b></button>';
 }).join('');
 return '<div class="battle15" data-preview="'+(preview??'')+'"><div class="lane15"><div class="wave14">Wave '+(step+1)+' / '+waves.length+'<span class="wall15">Wall '+hp+'/'+run.hp+' '+wall+'</span></div>'+
 (next?'<div class="lineNext14">Next wave</div><div class="wings14 later14">'+rankRow14(next)+'</div>':'')+
 '<div class="lineNext14 now15">Attacking now</div><div class="wings14 threat14">'+rankRow14(w,true)+'</div><div class="floors15">'+lanes+'</div>'+
 '<div class="wings14 force14">'+units+'</div></div><div class="resolveBox15"><small>'+(preview==null?'Swap a side with center or hold':impact.damage>=hp?'Wall will fall':blocked?'Cover spent this wave':'Keep this line for next wave')+'</small>'+
 '<div class="moves14">'+controls+'</div>'+cta('siege14:commit-'+id+'-'+step,'Resolve wave'+(preview==null?'':' · Wall '+Math.max(0,hp-impact.damage)),'green resolve15',preview==null)+
 '<details><summary>Unit counters</summary><div class="lessons151">'+gestureDemo151('swap')+'</div><div class="rule14">'+ranks14.map(([,n,k])=>'<span>'+n+' › '+k+'</span>').join('')+'</div></details></div></div>';
}
// Heraldry remains readable without color or sound.
function standard14(i){
 const marks=['M9 26L6 17 14 8 22 7 28 17 25 20 19 16 22 26ZM12 10L11 4 17 8M21 11h1','M6 24L24 6M12 6Q22 4 27 18L19 12Z M5 18L13 26','M6 4Q25 16 6 28L12 16ZM8 16H28M24 12L28 16 24 20'];
 return '<svg aria-hidden="true" viewBox="0 0 32 38"><path d="M2 1h28v28l-14 8L2 29Z" stroke="#ffc073" fill="#852f30"/><path d="'+marks[i]+'" stroke="#ffe2a0" stroke-width="2.3" stroke-linejoin="round" fill="none"/></svg>';
}
function rankRow14(wave,live=false){
 return [...wave].map(ch=>{
  const u='rsa'.indexOf(ch.toLowerCase());
  return u<0?'<span>·</span>':'<span>'+(live?standard14(u):'')+ranks14[u][2]+(ch===ch.toUpperCase()?' ×2':'')+'</span>';
 }).join('');
}
function battlePage14(id,preview=null){
 const v=state.siege14,run=v?.run,live=run&&!siegeState14(run).over;
 if(live)id=run.id;
 const current=run?.id===id?run:null;
 const [name,bearing,plan]=sorties14[id],place=border13[id%6][0];
 const prize=(id<6?35:70)+' XP · +1 raid block for '+place+(state.council13.owner[id%6]===3?'':' when claimed');
 const act=(key,label,cls='')=>btn('siege14:'+key+'-'+id+'-'+(current?.moves.length||0),label,cls);
 let body='';
 if(!current){
  const {line,forts}=guard14(state,id);
  body='<p>'+place+' · '+bearing+' attack · '+plan.split(' ').length+' waves</p>'+
   diagram15(state,id)+'<small>In front of Highkeep · Towers or gates between two walls · Max 1 shield per lane</small>'+
   '<small>'+(v?.wins&(1<<id)?'Replay · Practice only':'First win · '+prize)+'</small>'+act('start','Deploy','cta green');
 }else{
  const a=siegeState14(current),{step,waves,guard,order}=a;
  if(a.over){
   body='<h3>'+(a.won?'Line held':'Keep breached')+'</h3><p>'+place+' · '+step+' / '+waves.length+'</p>'+
    '<small>'+(a.won?(v.flags&(65<<(id%6))?reserves15(state,id%6)+' raid block(s) · '+(state.council13.owner[id%6]===3?'Active':'Stored until claimed'):'Victory recorded'):lastHit15(current)+' · No supplies lost')+'</small>'+
    (a.won&&id<6?btn('siege14:open-'+(id+6),'Hard defense · '+sorties14[id+6][2].split(' ').length+' waves','cta green'):'')+
    act('start',a.won?'Practice · no rewards':'Try again','cta');
  }else{
   body=wave15(id,current,a,preview)+btn('goBack','Save and close','lineEntry14')+
    '<details><summary>Leave battle</summary>'+act('withdraw','Abandon attempt','cta')+'</details>';
  }
 }
 if(id>=6&&(!current||siegeState14(current).over))body+=btn('siege14:open-'+(id-6),'Practice · '+sorties14[id-6][0],'lineEntry14');
 panel('City defense','shield','<div class="siege14"><h3>'+place+' · '+name+'</h3>'+body+'</div>',false);
}
function lastHit15(run){
 const prior=siegeState14({...run,moves:run.moves.slice(0,-1)});
 const effect=clash14(prior.waves[prior.step],formation14(prior.order,+run.moves.at(-1)),prior.guard);
 return effect.hit.map((n,i)=>n?['Left','Center','Right'][i]+' -'+n:'').filter(Boolean).join(' · ');
}
function siegeAction14(cmd){
 if(state.journey||!state.council13)return;
 const wing=/^wing([012])-(\d{1,2})-(\d)$/.exec(cmd);
 if(wing){
  const pending=modal.querySelector('.battle15')?.dataset.preview;
  cmd=(pending===wing[1]?'0':wing[1])+'-'+wing[2]+'-'+wing[3];
 }
 const m=/^(open|start|withdraw|commit|[012])-(\d{1,2})(?:-(\d))?$/.exec(cmd);
 if(!m)return;
 const id=+m[2],op=m[1];
 if(!sorties14[id]||id>=6&&!(state.siege14?.wins&(1<<(id-6))))return;
 if(op==='open')return battlePage14(id);
 if(!modal.querySelector('.siege14'))return;
 const r=state.siege14?.run,preview=modal.querySelector('.battle15')?.dataset.preview;
 if(op==='commit'||/^[012]$/.test(op)){
  if(!r||r.id!==id||r.moves.length!==+m[3]||preview===undefined)return;
  if(op!=='commit')return battlePage14(id,+op);
  if(!/^[012]$/.test(preview))return;
 }
 const before=state.xp;
 if(!dispatch14(state,id,op==='commit'?+preview:op,+m[3]))return;
 save();
 if(state.xp>before){rebuild();screen();soundtrack.result('triumph')}
 else if(state.siege14.run&&siegeState14(state.siege14.run).over&&!siegeState14(state.siege14.run).won)soundtrack.result('lament');
 else soundCue('gear');
 if(!state.siege14.run)return openPane('goBack');
 battlePage14(id);
 if(state.xp>before)toast('+'+(state.xp-before)+' XP');
}
