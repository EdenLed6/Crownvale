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
function siegeEntry14(s,i){
 if(!s.council13)return '';
 const v=s.siege14,r=v?.run,active=r&&!siegeState14(r).over;
 const n=active?r.id:i+((v?.wins&(1<<i))?6:0);
 return btn('siege14:open-'+n,glyph('shield')+(active?'Resume · ':'Defend · ')+sorties14[n][0],'lineEntry14')+
  ((v?.flags&(65<<i))?'<small class="reserve14">'+glyph('shield')+'Raid cover · '+border13[i][0]+'</small>':'');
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
function battlePage14(id){
 const v=state.siege14,run=v?.run,live=run&&!siegeState14(run).over;
 if(live)id=run.id;
 const current=run?.id===id?run:null;
 const [name,bearing,plan]=sorties14[id],place=border13[id%6][0];
 const prize=(id<6?35:70)+' XP · Block one raid on '+place;
 const act=(key,label,cls='')=>btn('siege14:'+key+'-'+id+'-'+(current?.moves.length||0),label,cls);
 let body='';
 if(!current){
  const {line,forts}=guard14(state,id);
  body='<p>'+place+' · '+bearing+' attack · '+plan.split(' ').length+' waves</p>'+
   '<div class="wings14">'+line.map((n,k)=>'<span>'+['Left','Center','Right'][k]+'<b>'+(n?glyph('shield')+forts[k][0]:'Open')+'</b></span>').join('')+'</div>'+
   '<p>Towers and linked gates facing '+bearing+' absorb one hit per lane.</p>'+
   '<small>'+(v?.wins&(1<<id)?'Replay · Practice only':'First win · '+prize)+'</small>'+act('start','Deploy','cta green');
 }else{
  const a=siegeState14(current),{step,waves,guard,order}=a;
  if(a.over){
   body='<h3>'+(a.won?'Line held':'Keep breached')+'</h3><p>'+place+' · '+step+' / '+waves.length+'</p>'+
    '<small>'+(a.won?(v.flags&(65<<(id%6))?'Raid cover · '+place:'Victory recorded'):'Preview the next wave before swapping. No supplies lost.')+'</small>'+
    (a.won&&id<6?btn('siege14:open-'+(id+6),'Second attack','cta green'):'')+
    act('start',a.won?'Practice again':'Try again','cta');
  }else{
   const next=waves[step+1],wave=waves[step];
   body='<div class="wave14"><b>'+bearing+' · '+(step+1)+' / '+waves.length+'</b><b>'+glyph('heart')+a.hp+' / '+current.hp+'</b></div>'+
    (next?'<div class="lineNext14">Next</div><div class="wings14 later14">'+rankRow14(next)+'</div>':'<strong>Final wave</strong>')+
    '<div class="wings14 threat14">'+rankRow14(wave,true)+'</div>'+
    '<div class="wings14 force14">'+[...orders14[order]].map((u,i)=>'<span>'+glyph(ranks14[u][0])+ranks14[u][1]+'<b>'+(guard[i]?glyph('shield')+'+1':'')+'</b></span>').join('')+'</div>'+
    '<small>Counter the wave · One swap per turn</small>'+
    '<div class="moves14">'+[1,0,2].map(m=>{
     const f=formation14(order,m),impact=clash14(wave,f,guard);
     const hits=impact.losses.reduce((n,k)=>n+k,0);
     return act(m,['Hold','Swap left','Swap right'][m]+'<b>'+(impact.damage?'−'+impact.damage+' HP':hits?'Use cover':'Safe')+'</b>',impact.damage?'hurt14':'safe14');
    }).join('')+'</div>'+
    '<div class="rule14">'+ranks14.map(([pic,n,k])=>'<span>'+glyph(pic)+n+' › '+k+'</span>').join('')+'</div>'+
    '<details><summary>Leave battle</summary>'+act('withdraw','Withdraw · Lose this attempt','cta')+'</details>';
  }
 }
 if(id>=6&&(!current||siegeState14(current).over))body+=btn('siege14:open-'+(id-6),'Practice · '+sorties14[id-6][0],'lineEntry14');
 panel('City defense','shield','<div class="siege14"><h3>'+name+'</h3>'+body+'</div>',false);
}
function siegeAction14(cmd){
 if(state.journey||!state.council13)return;
 const m=/^(open|start|withdraw|[012])-(\d{1,2})(?:-(\d))?$/.exec(cmd);
 if(!m)return;
 const id=+m[2],op=m[1];
 if(!sorties14[id]||id>=6&&!(state.siege14?.wins&(1<<(id-6))))return;
 if(op==='open')return battlePage14(id);
 if(!modal.querySelector('.siege14'))return;
 const before=state.xp;
 if(!dispatch14(state,id,/^\d$/.test(op)?+op:op,+m[3]))return;
 save();
 if(state.xp>before){rebuild();screen();soundtrack.result('triumph')}
 else if(state.siege14.run&&siegeState14(state.siege14.run).over&&!siegeState14(state.siege14.run).won)soundtrack.result('lament');
 else soundCue('gear');
 if(!state.siege14.run)return openPane('goBack');
 battlePage14(id);
 if(state.xp>before)toast('+'+(state.xp-before)+' XP');
}
