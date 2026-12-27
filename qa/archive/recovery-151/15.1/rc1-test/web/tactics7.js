'use strict';
// One fighting style per kit. Techniques are choices, not cumulative damage multipliers.
// A full gauge powers the next strike. Tactical inputs can be queued before the gauge fills.
const schools7=[
 ['Bastion','shield','Sanctuary','Counter or brace','Ward · expose nearby foes',['Knight','Diplomat','Merchant'],
  ['Rampart','Block the next flurry'],['Rally','Restore stamina']],
 ['Harrier','bow','Pinning shot','Move 2 m or switch targets','Bind prey · refresh dodge',['Ranger','Assassin','Beastmaster'],
  ['Pursuit','Strike again sooner'],['Tripwire','Snare nearby enemies']],
 ['Tempest','fire','Chain spark','Oil or strike a slowed foe','Arc to two nearby foes',['Scholar','Alchemist','Engineer','Elementalist'],
  ['Wildfire','Two more arcs'],['Thunder','Stagger idle foes instead']]
];
const schoolKit7=s=>s?.hero?.active??0;
const selected7=s=>s?.schools7?.picks[schoolKit7(s)]??-1;
const countBadges7=mask=>{
 let count=0;
 for(let v=mask;v>0;v>>=1)count+=v&1;
 return count;
};
const freshSchools7=()=>({picks:[-1,-1,-1],marks:[0,0,0],branch:[0,0,0],auto:[true,true,true]});
function freshCombat7(j){
 return {room:battleRoom5(j),charge:0,labor:0,spent:0,armed:false,last:-1,
  x:j.x,z:j.z,flash:0,focusX:j.x,focusZ:j.z,lock:0};
}
function validTactics7(s){
 if(typeof validField9==='function'&&!validField9(s))return false;
 if(typeof validMissions8==='function'&&!validMissions8(s))return false;
 const book=s?.schools7,j=s?.journey,a=j?.combat7,f=j?.formation7;
 const integer=(v,max,min=0)=>Number.isInteger(v)&&v>=min&&v<=max;
 const triplet=(t,fn)=>Array.isArray(t)&&t.length===3&&t.every(fn);
 if(book!==undefined){
  if(!book||!triplet(book.picks,n=>integer(n,2,-1))||!triplet(book.auto,n=>typeof n==='boolean')||
    !triplet(book.marks,m=>integer(m,1048575))||!triplet(book.branch,(n,i)=>integer(n,2)&&(!n||book.marks[i])))return false;
  for(let i=0;i<20;i++)if(book.marks.some(v=>v&(1<<i))&&!(s.outlands?.[i]>0))return false;
 }
 if(a!==undefined&&(!book||!a||!integer(s.hero?.active,2)||typeof a.room!=='string'||a.room.length>48||
   !integer(a.charge,3)||!integer(a.labor,2)||!integer(a.spent,7)||!integer(a.last,1023,-1)||
   typeof a.armed!=='boolean'||(a.armed&&(a.charge!==3||selected7(s)<0))||
   selected7(s)<0&&(a.charge||a.labor)||
   ![a.flash,a.lock].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||
   ![a.x,a.z,a.focusX,a.focusZ].every(v=>Number.isFinite(v)&&Math.abs(v)<=96)))return false;
 if(f!==undefined&&(!f||!j.deep6||!integer(j.expanse,19)||!integer(j.tier,5,3)||!integer(j.deep6.age,7,2)||
   !integer(f.style,4)||j.season5&&f.style!==frontStyle7(j)||!integer(f.read,3)||!integer(f.last,2,-1)||
   !integer(f.volley,2)||!integer(f.sequence,4,-1)||!integer(f.aided,1)||!integer(f.calls,999999)||
   (f.read===0)!==(f.last===-1)||(f.volley===0)!==(f.sequence===-1)))return false;
 return true;
}
function combatState7(j){
 const c=j.combat7??=freshCombat7(j);
 if(!tactics5(j)||c.room!==battleRoom5(j)){
  c.lock=0;
  c.room=battleRoom5(j);c.x=j.x;c.z=j.z;c.last=-1;c.flash=0;
 }
 return c;
}
function study7(s,key,value){
 const j=s.journey,id=selected7(s),kit=schoolKit7(s);
 if(!s.hero||!battleEnabled5(j)||!Number.isInteger(value)||!['choose','branch','auto','ready'].includes(key))return false;
 if(key==='choose'){
  if(!schools7[value])return false;
  const book=s.schools7??=freshSchools7(),c=combatState7(j);
  book.picks[kit]=id===value?-1:value;
  Object.assign(c,freshCombat7(j),{spent:c.spent});
  return true;
 }
 if(id<0)return false;
 const book=s.schools7;
 if(key==='branch'){
  if(!book.marks[id]||![1,2].includes(value))return false;
  book.branch[id]=value;
 }else{
  if(id!==value)return false;
  if(key==='ready'&&j.combat7?.charge!==3)return false;
  const c=combatState7(j);
  if(key==='auto'){book.auto[kit]=!book.auto[kit];c.armed=false}
  else{book.auto[kit]=false;c.armed=!c.armed}
 }
 return true;
}
function awardSchool7(s,j){
 const duty=typeof awardMission8==='function'?awardMission8(s,j):'';
 const a=j.combat7;
 if(!a?.spent||!j.cleared||j.hp<=0||s.journey!==j||!s.schools7||!s.outlands?.[j.expanse])return duty;
 const bit=1<<j.expanse,wins=duty?[duty]:[];
 for(let i=0;i<3;i++){
  if(!(a.spent&(1<<i))||s.schools7.marks[i]&bit)continue;
  s.schools7.marks[i]|=bit;
  const n=countBadges7(s.schools7.marks[i]),name=schools7[i][0];
  wins.push(name+(n===1?' · New traits · Pause':' '+n+'/20'));
  recordDeed(s,name+' · '+regions23[j.expanse].name+' · '+n+'/20');
 }
 return wins.join(' · ');
}
function schoolTick7(j,dt){
 const c=j.combat7;
 if(!c)return;
 c.flash=Math.max(0,c.flash-dt);c.lock=Math.max(0,c.lock-dt);
}
function schoolBonus7(s,n,weapon,effect){
 const j=s.journey,id=selected7(s);
 if(id<0||!battleEnabled5(j)||!battleFoe5(j,n)||!j.nodes.includes(n))return 0;
 const c=combatState7(j),book=s.schools7,kit=schoolKit7(s),b=tactics5(j);
 const charged=c.charge===3&&(c.armed||book.auto[kit]);
 const practiced=schools7[id][5].some(path=>trained5(s,path));
 const target=j.nodes.indexOf(n);
 const shifted=dist(c,j)>=2||c.last!==-1&&c.last!==target;
 const earned=id===0?j.counter>0||b?.brace>0||j.guard>0:
  id===1?shifted||effect.ambush||effect.charge:
  effect.oil||n.slow>0||n.open>0;
 c.last=target;c.x=j.x;c.z=j.z;
 if(!charged){
  // Fast weapons still need time between lessons. Ordinary strikes build slower.
  if(c.lock<=0&&c.charge<3){
   setupBattle5(j);c.lock=.52;
   const need=practiced?2:3;
   if(earned||++c.labor>=need){c.charge++;c.labor=0}
  }
  return 0;
 }
 setupBattle5(j);
 c.charge=0;c.armed=false;c.spent|=1<<id;c.labor=0;c.lock=.85;
 c.focusX=n.x;c.focusZ=n.z;c.flash=.65;
 const branch=book.branch[id],near=j.nodes.filter(q=>q!==n&&battleFoe5(j,q)&&
   dist(n,q)<=3.4&&(!j.grid||bestiarySight({...j,x:n.x,z:n.z},q))).sort((a,b)=>dist(n,a)-dist(n,b));
 if(typeof state!=='undefined'&&s===state&&typeof pop==='function')pop(n,schools7[id][2]);
 const expose=(q,t)=>{q.open=Math.max(q.open||0,t);q.shell=0};
 if(id===0){
  j.ward=Math.max(j.ward||0,2.6);
  for(const q of [n,...near])expose(q,1.65);
  if(branch===1)j.guard=Math.max(j.guard||0,1.1);
  if(branch===2){const cap=heroStats(s).stamina;j.stamina=Math.min(cap,(j.stamina??cap)+32)}
  return .22;
 }
 if(id===1){
  j.roll=0;expose(n,2.5);n.slow=Math.max(n.slow||0,3.25);
  if(branch===1)j.cool*=.35;
  if(branch===2)for(const q of near)q.slow=Math.max(q.slow||0,2);
  return weapon===3||weapon===2?.74:.62;
 }
 if(branch===2){
  for(const q of [n,...near]){
   if(!captain5(q)&&!q.wind)q.rest=Math.max(q.rest||0,1.8);
   expose(q,1.9);
  }
  return .35;
 }
 // Secondary arcs cannot settle a boss, hit a dormant target or bypass an armor objective.
 const links=near.filter(q=>!captain5(q)&&!q.armored&&!q.role).slice(0,branch===1?4:2);
 for(const q of links)hitEnemy(s,q,Math.max(1,Math.round(power(s)*.66)));
 return links.length?.27:.48;
}


// Regional warbands. Supporters have to see both hero and ally. A snare, opening,
// distraction or obstacle breaks the response. Ambient wolves never inherit these orders.
const clans7=[
 ['Outriders','Split behind you · trap a flank','H','J','Leap'],
 ['Iron line','Shield the caller · snare its guard','G','Q','Quake'],
 ['Choristers','Mend once · interrupt the healer','D','I','Frost'],
 ['Shore hooks','Close in after pulls · sidestep','L','E','Ripple'],
 ['Fire watch','Fan out to shoot · break sight','V','S','Sweep']
];
const homelands7=[0,2,1,4,3,2,3,1,4,2,0,2,1,0,3,4,3,1,0,4];
const frontStyle7=j=>(homelands7[j.expanse]+j.run+(j.season5?.weather||0)+(j.under43?2:0))%5;
function muster7(j){
 if(j.deep6?.age<2||!j.deep6||j.tier<3)return;
 j.formation7={style:frontStyle7(j),last:-1,read:0,volley:0,sequence:-1,aided:0,calls:0};
}
function commander7(j,n){
 if(!j.formation7||j.deep6?.below||!n.beast||n.elite||n.slow>0||n.open>0||n.wind>0||n.done||!inSight(j,n))return;
 return j.nodes.find(q=>q!==n&&q.beast&&q.wind>.2&&!q.done&&!(q.open>0||q.slow>0)&&dist(q,n)<=4.7&&
  inSight(j,q)&&bestiarySight({...j,x:q.x,z:q.z},n));
}
function advancePack7(j,n,d,sn,cs,drift,speed){
 const f=j.formation7;
 if(!f||d>7||d<1)return false;
 const ally=commander7(j,n);
 if(!ally)return false;
 const side=(ally.x-j.x)*cs-(ally.z-j.z)*sn<0?1:-1;
 switch(f.style){
  case 0:drift(sn*.7+1.8*cs*side,cs*.7-1.8*sn*side,speed*1.13);break;
  case 1:drift(ally.x-n.x+sn*.9,ally.z-n.z+cs*.9,speed*1.04);break;
  case 2:
   if(!f.aided&&ally.hp<ally.max*.65&&dist(n,ally)<=3.2){
    const gain=Math.ceil(ally.max*.04);f.aided=1;
    ally.hp=Math.min(ally.max,ally.hp+gain);
    if(typeof state!=='undefined'&&j===state.journey)pop(ally,'+'+gain);
   }
   drift(ally.x-n.x-sn*1.55,ally.z-n.z-cs*1.55,speed*.83);break;
  case 3:drift(sn,cs,speed*1.13);break;
  case 4:drift((d<3?-sn:0)+cs*side,(d<3?-cs:0)-sn*side,speed);break;
 }
 return true;
}
function readStrike7(s,n,strong){
 const j=s.journey,f=j.formation7;
 if(!f||n.beast?.boss==null||n.beast.boss<0||f.volley||j.deep6.below)return 0;
 if(strong||n.slow>0||n.open>0||j.counter>0){
  const breakRead=f.read===3;f.read=0;f.last=-1;
  if(breakRead)n.open=Math.max(n.open||0,1.84);
  return breakRead?.32:0;
 }
 const range=dist(n,j),approach=range>3.4?2:range>2.15?1:0;
 const repeated=f.last===approach;
 const response=j.mission8&&!j.cleared?counterBuild8(s,n,approach):0;
 if(response&&repeated){
  f.read=3;
  return -response;
 }
 const changed=j.mission8&&!j.cleared&&!repeated&&f.read===3;
 f.read=f.last===approach?Math.min(3,f.read+1):1;f.last=approach;
 return changed?.21:0;
}
function clearVolley7(f){
 f.volley=0;f.sequence=-1;
}
function warbandWind7(j,n,d){
 const f=j.formation7;
 if(!f||n.beast.boss<0||n.wind>0)return false;
 const follow=f.volley===2;
 if(!follow&&f.read<3)return false;
 const row=clans7[follow?f.sequence:f.style];
 const code=follow?row[3]:f.last===2?['A','I','Z','L','V'][f.style]:row[2];
 const reach=bestiaryMoves[code][2]*1.065;
 if(d>reach){
  if(follow)clearVolley7(f);
  return false;
 }
 if(!follow){f.sequence=f.style;f.volley=1;f.read=0;f.last=-1;f.calls=Math.min(999999,f.calls+1)}
 bestiaryWind(j,n,code);
 n.moveName=(follow?'Return ':'Break ')+n.moveName;
 n.wind=n.windTotal=Math.min(1.97,n.windTotal+(follow?.14:.29));
 n.force=Math.max(1,Math.round(n.force*(follow?.72:.91)));
 return true;
}
function settleVolley7(j,n,hit){
 const f=j.formation7;
 if(!f?.volley||n.beast.boss<0)return;
 if(!hit){
  n.open=Math.max(2,n.open||0);j.counter=Math.max(1.75,j.counter||0);
  clearVolley7(f);
 }else if(f.volley===1){f.volley=2;n.rest=.64}
 else clearVolley7(f);
}
function formationBadge7(j,n){
 const f=j.formation7;
 if(!f||!n.beast)return '';
 if(n.beast.boss>=0)return f.volley===2?'Return!':f.volley?'Break!':f.read===3?'Marked':'';
 if(!n.wind&&commander7(j,n))return ['Flank','Guard',f.aided?'Escort':'Mend','Rush','Volley'][f.style];
 return '';
}
function readHint7(j,n){
 const f=j.formation7;
 if(!f||!n.beast)return '';
 if(n.beast.boss>=0){
  if(f.volley===1)return 'Avoid this hit to cancel '+clans7[f.sequence][4];
  if(f.volley===2)return (n.wind?'Evade ':'Snare to stop ')+clans7[f.sequence][4];
  if(f.read===3)return j.mission8?'Guarded · Shift range or snare':'Pattern learned · Snare or counter';
  return 'Reads '+f.read+'/3 · vary distance';
 }
 if(n.slow>0||n.open>0)return 'Isolated · Strike';
 if(!n.wind&&!commander7(j,n)&&!packMate5(j,n))return '';
 return clans7[f.style][0]+' · '+clans7[f.style][1];
}


function progress7(c){
 const n=c?.charge||0;
 return '<span class="pips7" role="img" aria-label="'+n+' of 3">'+[0,1,2].map(k=>'<b class="'+(n>k?'full':'')+'"></b>').join('')+'</span>';
}
function paths7(s,expanded=false){
 const j=s.journey,id=selected7(s),kit=schoolKit7(s),book=s.schools7,c=j.combat7;
 const choice=schools7[id],ready=c?.charge===3,auto=book?.auto[kit];
 const trigger=ready?(c.armed||auto?'Next hit':'Ready'):choice?.[2];
 const hint=choice?trigger:'Optional';
 const button=(op,v,label,on,locked=false)=>'<button type="button" data-school7="'+op+':'+v+'" aria-pressed="'+!!on+'" '+(locked?'disabled':'')+'>'+label+'</button>';
 const title=choice?choice[0]:'Fighting style';
 let out='<details class="school7" '+(expanded?'open':'')+'><summary>'+icon(choice?.[1]||'sword')+'<span>'+title+'<small>'+hint+'</small></span>'+progress7(c)+'</summary>';
 out+='<div class="picks7">'+schools7.map(([name,pic],i)=>button('choose',i,icon(pic)+name,id===i)).join('')+'</div>';
 if(choice){
  const branch=book.branch[id],medals=countBadges7(book.marks[id]);
  const synergy=choice[5].find(path=>trained5(s,path));
  out+='<div class="schoolHint7">'+(synergy?synergy+' · ':'')+choice[3]+' · +1 ◆<br><b>'+choice[2]+'</b> · '+choice[4]+'</div>';
  out+='<div class="switch7">'+button('auto',id,auto?'Auto cast ✓':'Auto cast',auto)+button('ready',id,c?.armed?'Cancel':ready?'Next strike':'Need 3 ◆',!!c?.armed,!ready)+'</div>';
  out+='<div class="crest7">'+(medals?'Traits · '+medals+'/20':'Cast + win a Frontier to earn traits')+'</div>';
  if(medals)out+='<div class="switch7">'+[1,2].map(v=>button('branch',v,choice[v+5][0]+'<small>'+choice[v+5][1]+'</small>',branch===v)).join('')+'</div>';
  out+='<small class="crest7">Kit '+(kit+1)+' · Switching clears ◆</small>';
 }else out+='<small class="crest7">Kit '+(kit+1)+' · Charge by fighting. Spend 3 ◆ on a strike.</small>';
 return out+'</details>';
}
function hookPaths7(s,withMission=true){
 const el=modal.querySelector('.orders5');
 if(!el)return;
 const j=s.journey;
 if(withMission&&typeof hookMission8==='function')hookMission8(s,el);
 el.addEventListener('click',e=>{
  const b=e.target.closest('button[data-school7]');
  if(!b||b.disabled||!b.isConnected||s!==state||j!==state.journey)return;
  const [op,key]=b.dataset.school7.split(':'),parent=b.closest('.school7');
  if(!parent?.open||!study7(s,op,Number(key)))return;
  const card=modal.firstElementChild,top=card.scrollTop;
  save();soundCue('gear');planVitals5(s);parent.outerHTML=paths7(s,true);
  card.scrollTop=top;
  const next=el.querySelector('[data-school7="'+b.dataset.school7+'"]');
  next?.focus({preventScroll:true});
 });
}
function badgeStyle7(s,label){
 const id=selected7(s),c=s.journey?.combat7,n=c?.charge||0;
 const b=label.parentElement,style=id<0?'':id+'-'+n;
 if(b.dataset.style7!==style){
  b.dataset.style7=style;
  b.style.setProperty('--fill7',Math.round(n*78/3)+'%');
 }
 const note=typeof missionBadge8==='function'?missionBadge8(s.journey,b):'';
 const text=(id<0?'Pause expedition':'Pause · '+schools7[id][0]+' · '+n+'/3')+note;
 if(b.getAttribute('aria-label')!==text)b.setAttribute('aria-label',text);
 return n===3?c.armed||s.schools7.auto[schoolKit7(s)]?'Cast':'Ready':'';
}
// Each pawn owns at most one effect mesh per school and one warning ring. Rebuild frees them.
const figures7=new WeakMap();
function sigil7(id){
 const g=new T.Group(),ink=[0x60e6b6,0xffb946,0x70dfff,0xe05a40][id];
 for(let k=0;k<12;k++){
  const a=k*Math.PI/6,x=Math.sin(a),z=Math.cos(a);
  if(id===0){
   box3(g,ink,x,.29,z,.33,.58,.1).rotation.y=a;
   box3(g,0xffecd1,x,.51,z,.38,.07,.11).rotation.y=a;
  }else if(id===1){
   const m=cone(g,k%3?ink:0xffefb4,x,.15,z,.116,.61);
   m.rotation.order='YXZ';m.rotation.y=a;m.rotation.x=-1.21;
  }else if(id===2){
   box3(g,k%2?ink:0xedffff,x,.36,z,.069,.79,.079).rotation.z=k%2?.47:-.47;
   blob(g,ink,x,.77,z,.1,.1,.1);
  }else{
   box3(g,ink,x,.1,z,.42,.082,.1).rotation.y=a;
   if(!(k%3))cone(g,0xffd768,x,.37,z,.121,.44);
  }
 }
 return bake(g,false);
}
function animateSchool7(j,obj,t,rise){
 const c=j.combat7,f=j.formation7;
 let pool=figures7.get(obj);
 if(pool)for(const mesh of pool)if(mesh)mesh.visible=false;
 if(j.deep6?.below||(!c?.flash&&!(f?.read===3||f?.volley)))return;
 if(!pool){pool=[];figures7.set(obj,pool)}
 function stamp(id,x,z,h,r,angle){
  if(!pool[id]){pool[id]=sigil7(id);root3.add(pool[id])}
  const m=pool[id];m.visible=true;m.position.set(x,h+.165,z);m.rotation.y=angle;m.scale.set(r,1,r);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(c?.flash>0&&c.room===battleRoom5(j)&&tactics5(j)){
  const id=selected7(state);
  if(id>=0){
   const x=id===0?j.x:c.focusX,z=id===0?j.z:c.focusZ;
   const h=id===0?rise:j.rooms?hallRise(j,{x,z}):j.land42?landRise42(j,{x,z}):0;
   const r=reduced?1.1:id===1?.48+1.73*c.flash:1.86-1.31*c.flash;
   stamp(id,x,z,h,r,reduced?0:t*3.1);
  }
 }
 if(f?.read===3||f?.volley){
  const n=j.nodes.find(n=>n.role==='lord');
  if(n&&!n.done&&inSight(j,n))stamp(3,n.x,n.z,landRise42(j,n),1.14,reduced?0:-t*.7);
 }
}

