'use strict';
const fort240=b=>b?.t==='tower'||b?.t==='fortress';
const postKeys240=['rally','pike','bow','horse'];
const nearGuard240=(s,b)=>Math.abs(b.x-s.town[0].x)<=20&&Math.abs(b.z-s.town[0].z)<=20;
const recalled240=new WeakSet();
function validGuard240(s){
 if(typeof validWall250==='function'&&!validWall250(s))return false;
 const allowed=b=>b?.sentry240===undefined||b.sentry240===true&&fort240(b);
 if(Array.isArray(s.town)&&!s.town.every(allowed)||Array.isArray(s.front16?.forts)&&!s.front16.forts.every(allowed))return false;
 if(s.front16?.rally240!==undefined&&s.front16.rally240!==true)return false;
 const watch=s.watch240;
 if(watch===undefined)return true;
 const record=o=>o&&typeof o==='object'&&!Array.isArray(o);
 return record(watch)&&Object.entries(watch).every(([dir,posts])=>
  ['North','East','South','West'].includes(dir)&&record(posts)&&Object.entries(posts).every(([type,p])=>
   postKeys240.includes(type)&&Array.isArray(p)&&p.length===2&&0 in p&&1 in p&&p.every(n=>Number.isInteger(n)&&Math.abs(n)<=20)));
}
// One keep archer plus one for each active Council Guard. A staffing shortfall
// puts the later towers on standby without losing the player's assignments.
function sentries240(s){
 const max=1+(typeof service161==='function'?service161(s,2):0);
 const posts=s.town.filter(b=>fort240(b)&&b.sentry240&&nearGuard240(s,b));
 return {active:new Set(posts.slice(0,max)),max,count:posts.length};
}
function cardGuard240(s,i){
 const b=s.town[i];if(!fort240(b))return '';
 const {active,count,max}=sentries240(s),on=active.has(b),assigned=b.sentry240;
 const far=!nearGuard240(s,b);
 const full=!assigned&&(count>=max||far);
 const power=(b.t==='tower'?8:12)+b.l;
 const line=far?'Outside keep defense':full?'Recall an archer or staff Council Guards':assigned&&!on?'On standby · Staff Council Guards':
  on?(power+4)+' damage per shot':power+' to '+(power+4)+' damage per shot';
 const title=assigned?'Recall archer':'Post archer';
 return '<div class="archers240">'+icon('bow')+'<div><b>'+active.size+' / '+max+' posted</b><small>'+line+'</small></div>'+
  btn('front16:'+(assigned?'dismiss-':'staff-')+i,title,'post240',title,full)+'</div>';
}
function assignGuard240(op){
 const [,act,id]=/^(staff|dismiss)-(\d+)$/.exec(op)||[];
 const frame=modal.querySelector('.sitePanel[data-mode="upgrade"]');
 if(!act||modal.hidden||frame?.dataset.site!==id||state.journey||state.front16||townEditor||placement||brush)return;
 const b=state.town[id],{count,max}=sentries240(state);
 if(!fort240(b)||!!b.sentry240!==(act==='dismiss'))return;
 if(act==='dismiss')delete b.sentry240;
 else{
  if(count>=max||!nearGuard240(state,b))return;
  b.sentry240=true;
 }
 soundCue('gear');save();rebuild();management(+id);redrawScene();
}
// Store relative positions per approach. Relocation, new walls and missing unit
// types are resolved through the same terrain checks as a fresh touch order.
function rememberGuard240(s,r){
 if(!r.rally240&&!r.posts239)return;
 const slots={};
 for(const type of postKeys240){
  const p=type==='rally'?r.rally240&&r.rally:r.posts239?.[type];
  if(p)slots[type]=[p.x-Math.round(r.keep.x),p.z-Math.round(r.keep.z)];
 }
 (s.watch240??={})[r.bearing]=slots;
}
function restoreGuard240(s,r){
 const slots=s.watch240?.[r.bearing];if(!slots)return;
 for(const type of postKeys240){
  const p=slots[type];if(!p)continue;
  const x=Math.round(r.keep.x)+p[0],z=Math.round(r.keep.z)+p[1];
  if(orderAssault16(r,type,x,z)){
   if(type==='rally')r.rally240=true;
   recalled240.add(r);
  }
 }
}
function fieldGuard240(map,r,point,tell,alert){
 showHit240(map,r,point);
 if(!map.repair240){
  map.parentElement.insertAdjacentHTML('beforeend',btn('front16:fix-0',icon('build')+'<span></span>','mend240','Send a repair worker'));
  map.repair240=map.parentElement.querySelector('.mend240');
 }
 const el=map.repair240;
 const hurt=b=>b.hp>0&&b.hp<b.max&&!b.repair;
 const site=r.phase==='fight'&&r.repairs&&command16==='rally'&&
  (hurt(r.keep)?r.keep:r.forts.find(hurt));
 el.hidden=true;
 if(site){
  const [x,y]=point(site),v=frontView16,wide=v.w>v.h;
  const top=y-Math.min(90,Math.max(33,v.px*(site===r.keep?2.55:1.7)));
  if(x>v.safe.l+48&&x<v.w-v.safe.r-48&&top>v.safe.t+(wide?81:120)&&top<v.h-v.safe.b-(wide?92:141)){
   el.hidden=false;el.style.left=x-v.safe.l+'px';el.style.top=top-v.safe.t+'px';
   const value=Math.min(site===r.keep?104:80,Math.ceil(site.max-site.hp));
   const label='Repair +'+value;
   if(el.lastElementChild.textContent!==label)el.lastElementChild.textContent=label;
   el.dataset.do='front16:fix-'+site.id;
   el.setAttribute('aria-label','Repair '+site.t+' by up to '+value+' HP. Spend one repair.');
  }
 }
 if(r.phase==='prepare'&&!alert&&command16==='rally'){
  if(recalled240.has(r))tell(r.bearing+' posts restored · Tap to move');
  else if(r.rally240&&!r.posts239)tell('Guards set · Start defense');
 }
}
function fixGuard240(r,id){
 const key='front16:fix-'+id,el=hud.querySelector('.mend240');
 if(!el||el.hidden||el.dataset.do!==key||r.phase!=='fight'||command16!=='rally'||!r.repairs)return;
 const site=id?r.forts[id-1]:r.keep;
 if(!site||site.dead||site.repair||site.hp>=site.max)return;
 command16='repair';targetFront16(site);
}

// Bake the stationary watch in two batches. The existing marching patrol keeps
// its own gait and raises gates only on clear, walkable lanes.
function townWatch240(register){
 const {active}=sentries240(state);
 const walls=typeof wallPosts250==='function'?wallPosts250(state).filter(Boolean):wallWatch240(state.trim||[]);
 function sentry(g,x,y,z,a,bow){
  const unit=new T.Group();
  g.add(unit);unit.position.set(x,y,z);unit.rotation.y=a;
  for(const side of [-1,1])box3(unit,0x412737,side*.11,.17,0,.14,.34,.14);
  box3(unit,0x125b99,0,.54,0,.46,.49,.37);
  box3(unit,0xffcd6c,0,.43,0,.47,.07,.39);
  boulder(unit,0xefad70,0,.91,.02,.247,.23,.243);
  boulder(unit,bow?0x205485:0x7c91b0,0,1.03,-.04,.281,.241,.273);
  box3(unit,0xffcc55,0,1,0,.54,.064,.5);
  box3(unit,0x293039,0,.93,.24,.32,.065,.06);
  if(bow){
   for(const s of [-1,1])box3(unit,0xe99935,-.29,.61+s*.21,.24,.08,.47,.08).rotation.x=-s*.55;
   box3(unit,0xfff0ca,-.29,.61,.13,.03,.84,.035);
   box3(unit,0x744428,.18,.76,-.17,.18,.68,.19).rotation.z=-.3;
   box3(unit,0xffc85a,.28,1.13,-.17,.14,.37,.13).rotation.z=-.3;
  }else{
   box3(unit,0x824622,-.31,.85,0,.052,1.69,.052);
   cone(unit,0xffde87,-.31,1.76,0,.11,.32);
   box3(unit,0x0eb2b6,.16,.58,.25,.47,.52,.13);
   box3(unit,0xffcc55,.16,.6,.34,.165,.165,.05).rotation.z=.79;
  }
 }
 function finish(g,name){
  if(!g.children.length)return;
  const mesh=register(bake(g,false));mesh.name=name;
 }
 if(active.size){
  const g=new T.Group();
  for(const b of active){
   const a=(b.turn||0)*PI/2,x=b.x+Math.sin(a)*1.25,z=b.z+Math.cos(a)*1.25;
   box3(g,0x79502c,x,2,z,.98,.15,.98);
   box3(g,0xeacb89,x,1.89,z,.8,.12,.8);
   sentry(g,x,2.05,z,a,true);
  }
  finish(g,'Watch archers');
 }
 if(walls.length){
  const g=new T.Group();
  for(const p of walls){
   const k=state.town[0];
   sentry(g,p.x,1.29,p.z,Math.atan2(p.x-k.x,p.z-k.z),false);
  }
  finish(g,'Wall sentries');
 }
}
const hitsGuard240=new WeakMap();
function hitGuard240(r,target,loss,pike=false){
 if(loss>0)hitsGuard240.set(r,{x:target.x,z:target.z,loss,time:r.time,pike});
}
function showHit240(map,r,point){
 const hit=hitsGuard240.get(r);
 if(!hit||r.time-hit.time>.85){
  if(map.hit240)map.hit240.hidden=true;
  return;
 }
 if(!map.hit240){
  map.insertAdjacentHTML('beforeend','<span class="hurt240">'+icon('bow')+'<b></b></span>');
  map.hit240=map.lastElementChild;
 }
 const [x,y]=point(hit),el=map.hit240;
 el.hidden=false;el.style.left=x+'px';el.style.top=(y-32)+'px';
 if(map.pike250!==hit.pike){
  map.pike250=hit.pike;
  el.innerHTML=icon(hit.pike?'sword':'bow')+'<b></b>';
 }
 el.lastElementChild.textContent='-'+hit.loss;
}
function wallWatch240(parts){
 const walls=parts.filter(t=>t.t==='wall');
 if(!walls.length)return [];
 const gates=new Set(parts.filter(t=>t.t==='gate').map(t=>t.x*100+t.z));
 const near=p=>[1,-1,100,-100].some(d=>gates.has(p.x*100+p.z+d));
 const stationed=[];
 for(const p of walls.filter(near).concat(walls)){
  if(stationed.some(b=>(b.x-p.x)**2+(b.z-p.z)**2<4))continue;
  stationed.push(p);
  if(stationed.length===(state.quality?12:4))break;
 }
 return stationed;
}
function ramparts240(v){
 v.wallWatch240??=typeof wallPosts250==='function'?v.run.forts.filter(p=>p.pike250):wallWatch240(v.run.forts);
 for(const p of v.wallWatch240){
  if(p.dead)continue;
  const body=v.unit;
  body.position.set(p.x,1.68,p.z);
  const shot=v.run.shots.find(a=>a.team==='ally'&&a.x===p.x&&a.z===p.z);
  const yaw=shot?Math.atan2(shot.tx-p.x,shot.tz-p.z):Math.atan2(p.x-v.keep.x,p.z-v.keep.z);
  body.scale.setScalar(.74);body.rotation.set(0,yaw,0,'YXZ');body.updateMatrix();
  stampFront16(v,'body:pike',0,0,0,0,0,0,1,1,1,body.matrix);
  stampFront16(v,'arm:pike',-.295,.38,0,0,shot&&!v.still?.65:0,0,1,1,1,body.matrix);
  for(const side of [-1,1])stampFront16(v,'leg',side*.134,.01,0,0,0,0,1,1,1,body.matrix);
 }
}
