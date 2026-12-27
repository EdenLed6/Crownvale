'use strict';
// Only permanent milestones advance the era. Players may stay, leave or return indefinitely.
const epochs5=[
 ['Survivor','Start','First calling'],
 ['Settlement','Royal chapter 2','Kit and the lost children'],
 ['Growing realm','Royal chapter 5','Second calling'],
 ['Frontier','Royal chapter 10','Rival claimants'],
 ['Crown','16 saga chapters','The grain charter'],
 ['Divided lands','36 saga chapters','The silent convoy'],
 ['Forgotten age','60 saga chapters','The buried names'],
 ['Legacy','84 saga chapters','Choose a successor']
];
function era5(s){
 if(!s||s.chapter<2)return 0;
 if(s.chapter<5)return 1;
 if(s.chapter<10)return 2;
 const n=Array.isArray(s.saga?.books)?s.saga.books.reduce((a,b)=>a+(Number.isInteger(b?.story)?b.story:0),0):0;
 return 3+[16,36,60,84].filter(k=>n>=k).length;
}
function legacy5(s){return s?.stories5?.decisions?.[0]||0}
const callings5=[
 ['Knight','shield','Stronger guard and guard break',0],
 ['Ranger','wolf','Longer ambush · +2 Frontier sight',0],
 ['Scholar','codex','Read shards and enemy tactics',0],
 ['Merchant','gold','+2 goods per exchange',1],
 ['Assassin','sword','Extra rear-strike damage',1],
 ['Alchemist','potion','Tonics coat foes in oil',1],
 ['Diplomat','quest','+1 trust per exchange',2],
 ['Engineer','anvil','Stronger traps and siege work',2],
 ['Beastmaster','wolf','Longer companion hunt',2],
 ['Elementalist','fire','Strikes ignite oil',3]
];
const legends5=[
 ['lantern','Lantern of lost roads','fire','Reveals a hidden ford','Find a gold cache',s=>s.discoveries42?.length>0],
 ['shield','Emberguard','shield','Store blocks for a fiery riposte','Win at Kilnheart',s=>s.outlands?.[3]>0],
 ['boots','Hollow wind','map','Long protected dodge','Win underground',s=>s.under43?.length>0],
 ['signet','Wayfarer seal','gold','Trade through hostility','Deliver river cargo',s=>s.city42?.loads>0],
 ['horn','Shepherd’s horn','wolf','Call a wolf into battle','Defeat the Pale King',s=>s.hunts>0],
 ['crown','Crown of exiles','crown','Recruit beaten wardens','Complete two province stories',s=>s.saga?.books?.[1]?.story===8]
];
const emptyCalling5=()=>({kits:Array.from({length:3},()=>({paths:[],item:-1})),guard:[]});
function callingKit5(s){return s?.calling5?.kits[s.hero?.active||0]}
function skill5(s,k){
 const kit=callingKit5(s);
 return !!kit&&kit.paths.some(i=>callings5[i][0]===k);
}
function legend5(s,k){return legends5[callingKit5(s)?.item]?.[0]===k}
function validCampaign5(s){
 const c=s?.calling5;
 if(c===undefined)return true;
 if(!c||!Array.isArray(c.kits)||c.kits.length!==3||!Array.isArray(c.guard)||c.guard.length>20||
  new Set(c.guard).size!==c.guard.length||!c.guard.every(i=>Number.isInteger(i)&&i>=0&&i<20&&s.outlands?.[i]>0))return false;
 const age=era5(s);
 return c.kits.every(k=>k&&Array.isArray(k.paths)&&k.paths.length<=(age>=2?2:1)&&new Set(k.paths).size===k.paths.length&&
  k.paths.every(i=>Number.isInteger(i)&&callings5[i]?.[3]<=age)&&Number.isInteger(k.item)&&(k.item===-1||!!legends5[k.item]?.[5](s)));
}
function setCalling5(s,kind,i){
 if(s.journey||!Number.isInteger(i)||!s.hero)return false;
 const c=s.calling5||emptyCalling5(),k=c.kits[s.hero.active],age=era5(s);
 if(!k)return false;
 if(kind==='path'){
  if(!callings5[i]||callings5[i][3]>age)return false;
  if(k.paths.includes(i))k.paths=k.paths.filter(v=>v!==i);
  else if(k.paths.length<(age>=2?2:1))k.paths.push(i);
  else return false;
 }else if(kind==='item'&&legends5[i]?.[5](s))k.item=k.item===i?-1:i;
 else return false;
 s.calling5=c;return true;
}
function returnCrown5(s,j,fell){
 if(fell||!j.cleared||!legend5(s,'crown')||j.expanse==null||!s.outlands?.[j.expanse]||s.calling5.guard.includes(j.expanse))return '';
 s.calling5.guard.push(j.expanse);
 const note=regions23[j.expanse].name+' · Warden joined the watch';
 recordDeed(s,note);
 return '<p>'+note+' · '+s.calling5.guard.length+'/20</p>';
}
function crownVotes5(s){
 const v=[0,0,0,0];
 for(const n of s.echo43?.record||[]){
  const id=n>>1,r=Math.floor(id/3);
  v[(r%2)*2+(n%2)]+=id%3===2?3:1;
 }
 if(s.stories5)for(let r=0;r<3;r++)for(const [i,k] of history5(s.stories5,r).entries()){
  const party=loyalties5[r][i];
  if(party&&k)v[party[k-1]]+=i===6?12:4;
 }
 return v;
}

function vocationEntry5(){
 const book=modal.querySelector('.hrBook');
 if(!book||book.querySelector('.calling5')||state.journey)return;
 const el=document.createElement('details');
 el.className='calling5';
 const anchor=book.querySelector('.relicDoor42,[data-do="hr:catalog"]');
 if(anchor)anchor.before(el);else book.append(el);
 let tab=0;
 function draw(){
  const k=callingKit5(state)||emptyCalling5().kits[0],age=era5(state),limit=age>=2?2:1,wear=legends5[k.item];
  const summary=k.paths.map(i=>icon(callings5[i][1])+callings5[i][0]).join(' + ');
  const action=(type,i,html,on,off=false)=>'<button type="button" data-do="hr:call:'+type+':'+i+'" data-call="'+type+':'+i+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+html+'</button>';
  const row=(type,i,pic,title,desc,on,off)=>action(type,i,icon(pic)+'<span>'+title+'<small>'+desc+'</small></span><b>'+(on?'✓':off?'·':'+')+'</b>',on,off);
  el.innerHTML='<summary><span>'+icon('helm')+' Paths '+k.paths.length+'/'+limit+(summary?' · '+summary:'')+'<small>'+icon(wear?.[2]||'gem')+' Heirlooms '+Number(!!wear)+'/1'+(wear?' · '+wear[1]:'')+'</small></span></summary>';
  if(!el.open)return;
  el.insertAdjacentHTML('beforeend','<div class="callingTabs">'+action('tab',0,'Paths · '+k.paths.length+'/'+limit,tab===0)+action('tab',1,'Heirlooms · '+Number(!!wear)+'/1',tab===1)+'</div>'+
   (tab?legends5.map(([key,name,pic,effect,req,ready],i)=>row('item',i,pic,name,ready(state)?effect+(key==='crown'?' · '+(state.calling5?.guard.length||0)+'/20':''):effect+' · 🔒 '+req,k.item===i,!ready(state))).join(''):
    '<small>'+(limit===1?'Second path · Finish chapter 5':'Tap a selected path to free a slot')+'</small>'+
    callings5.map(([name,pic,effect,tier],i)=>row('path',i,pic,name,tier<=age?effect:effect+' · 🔒 '+epochs5[tier][1],k.paths.includes(i),tier>age||!k.paths.includes(i)&&k.paths.length===limit)).join('')));
 }
 el.addEventListener('toggle',draw);
 el.pickCalling=key=>{
  const b=[...el.querySelectorAll('[data-call]')].find(x=>x.dataset.call===key);
  if(!el.open||!b||b.disabled)return;
  const [op,n]=b.dataset.call.split(':'),y=b.getBoundingClientRect().top;
  if(op==='tab')tab=+n;
  else{
   if(!setCalling5(state,op,+n))return;
   save();screen();if(op==='item')book.querySelector('#wearModel')?.refreshHeirloom?.();soundCue('gear');
  }
  draw();
  const next=el.querySelector('[data-call="'+b.dataset.call+'"]');
  if(next){modal.firstElementChild.scrollTop+=next.getBoundingClientRect().top-y;next.focus({preventScroll:true})}
 };
 draw();
}
