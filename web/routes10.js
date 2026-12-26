'use strict';
// Hidden approaches use real rooms. The ordinary exits and key rules remain intact.
const passes10={
 0:['ore','Expose the seam','Defeat the vault guard and clear · +1 ore','vault'],
 1:['shield','Brace the shaft','Retreat to the warm camp','camp'],
 21:['stone','Earthworks','Shore up a lower trail to the key','trial'],
 22:['build','Arches','Face the guard · Bridge the spikes ahead','hunt'],
 81:['axe','Axes','Cut through windfall to the guarded vault','vault'],
 82:['map','Waystones','Read the old stones to find a safe camp','camp'],
 201:['heart','Bee yards','Heal 25% now with wild honey','cache'],
 202:['food','Rotations','Skip the camp blessing · +6 food on clear','cache'],
 41:['gold','Stalls','Open the stores chest · +3 gold on clear','cache'],
 42:['quest','Ledgers','Guarded vault chest · +7 gold on clear','vault'],
 61:['map','Footwork','Slip past the guards to the trapped key','trial'],
 62:['sword','Drill','Raid the vault · Orrek loses 15% HP','vault'],
 101:['shield','Wards','Silence the spikes and reach the key','trial'],
 102:['gem','Sigils','Visit camp · Set the first seal','camp']
};
// Hoist choices 0 and 1 predate research routes. Keep their save IDs.
const fieldForks11=[
 [0,'entry','Old trail',81,82],[0,'cache','Wild hives',201,202],
 [1,'entry','Money changers',41,42],[1,'cache','Abbey seals',101,102],
 [2,'cache','Broken hoist',21,22],[3,'entry','Ash sentries',61,62]
];
const forkAt11=j=>fieldForks11.find(([id,room])=>id===j.id&&room===j.room);
const forkStudy11=k=>k>=200?k-200:k;
const forkFor11=k=>fieldForks11.find(f=>k===f[3]||k===f[4]);
function branchLead11(s,id){
 const row=fieldForks11.find(f=>f[0]===id&&f.slice(3).some(k=>s.domain?.known?.includes(forkStudy11(k))));
 if(!row)return '';
 const offers={81:'Vault',82:'Camp',21:'Key trail',22:'Bridge spikes',201:'Heal',202:'Harvest',41:'Trade',42:'Vault',101:'Seal traps',102:'First seal',61:'Key trail',62:'Weaken Orrek'};
 return (row[1]==='cache'?'Stores':'Entrance')+' · '+row.slice(3).filter(k=>s.domain.known.includes(forkStudy11(k))).map(k=>offers[k]).join(' / ');
}
function branchSpot10(j){
 return j.room==='cache'?{x:0,z:-2.1}:{x:1.84,z:1.06};
}
function branchOptions10(s,j){
 if(!j?.rooms||j.saga||j.legend||j.trial||j.oath||j.branch10||j.cleared||j.hp<=0||j.road||threat(j))return [];
 const known=k=>s.domain.known.includes(forkStudy11(k));
 if(j.id===2&&j.room==='cache'){
  const guarded=j.rooms.vault.nodes.some(n=>enemy(n)&&!n.done);
  return [...(guarded?[0]:[]),1,...[21,22].filter(known)];
 }
 return forkAt11(j)?.slice(3).filter(known)||[];
}
const fieldBonus11={0:['ore',1],41:['gold',3],42:['gold',7],202:['food',6]};
function validBranch10(s,j){
 const b=j.branch10;
 if(!b||!j.rooms||j.saga||j.trial||j.legend||j.oath||!Number.isInteger(b.choice)||!Object.hasOwn(passes10,b.choice))return false;
 const k=b.choice;
 if(j.id!==(k<2?2:forkFor11(k)?.[0])||k>=20&&!s.domain?.known?.includes(forkStudy11(k)))return false;
 return typeof b.paid==='boolean'&&(!b.paid||!!fieldBonus11[k]&&!!j.cleared);
}
function unavailableFork11(s,j,k){
 if(k===201&&j.hp>=health(s))return 'Health full';
 if(k===202&&j.boon)return 'Blessing taken';
 if(k===102&&j.order.length)return 'First seal set';
 if(k===62&&!j.rooms.lair.nodes.some(n=>enemy(n)&&!n.done&&n.hp===n.max))return 'Raid before fighting Orrek';
 return '';
}
function takeBranch10(s,k){
 const j=s.journey;
 if(!branchOptions10(s,j).includes(k)||dist(j,branchSpot10(j))>1.95||unavailableFork11(s,j,k))return false;
 const r=j.rooms[passes10[k][3]];
 j.branch10={choice:k,paid:false};
 if(k===201)j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)/4));
 if(k===102)j.order=[answer[0]];
 if(k===62)for(const n of j.rooms.lair.nodes)if(enemy(n))n.hp=Math.ceil(n.max*.85);
 if(k===22||k===101)for(const n of j.rooms.trial.nodes)if(n.t==='trap'){n.done=true;n.wind=0}
 current(j).nodes=j.nodes;
 if(r===current(j))return true;
 j.room=passes10[k][3];j.nodes=r.nodes;r.seen=true;
 const spawn=j.room==='trial'?{x:0,z:-3}:k===22?{x:-3.3,z:-1.4}:{x:0,z:3};
 Object.assign(j,spawn,{face:Math.PI,walk:false,immune:.68,swing:0,hit:0,turns:j.turns+1});
 return true;
}
function settleSeam10(s,j,fell){
 const k=j.branch10?.choice,bonus=fieldBonus11[k];
 if(!bonus||fell||s.journey!==j||j.hp<=0||!j.cleared||j.branch10.paid||!validBranch10(s,j))return false;
 if(k===202&&j.boon)return false;
 if(k===41||k===42){
  const key=passes10[k][3],nodes=j.room===key?j.nodes:j.rooms[key].nodes;
  if(!nodes.some(n=>n.t==='chest'&&n.done)||nodes.some(n=>enemy(n)&&!n.done))return false;
 }
 if(k!==0){
  loot(s,{[bonus[0]]:bonus[1]},0);j.branch10.paid=true;return true;
 }
 const guards=(j.room==='vault'?j.nodes:j.rooms.vault.nodes).filter(enemy);
 if(!guards.length||guards.some(n=>!n.done))return false;
 j.branch10.paid=true;s.domain.ore++;return true;
}
function branchResult10(j){
 const b=j.branch10;
 const k=b.choice;
 if(k===202||k===41||k===42){
  const [item,count]=fieldBonus11[k];
  return passes10[k][1]+' · '+(b.paid?'+'+count+' '+item:k===202&&j.boon?'Camp used · Harvest lost':passes10[k][2]);
 }
 if([61,62,101,102,201].includes(k))return passes10[k][1]+' · '+({61:'Key approach',62:'Orrek weakened',101:'Spikes sealed',102:'First seal traced',201:'Honey applied'})[k];
 return b.choice===0?(b.paid?'Seam · +1 iron ore':'Seam · Guard and clear required'):passes10[b.choice][1]+' · '+(b.choice===22?'Upper crossing':b.choice===21?'Lower trail':b.choice===81?'Vault path':'Camp path');
}
function branchCard10(q){
 const k=q.id<3?q.id+200:q.id,r=passes10[k];
 if(!r)return '';
 const site=forkFor11(k);
 return '<div class="trailStudy10">'+glyph(r[0])+'<span><b>'+zones[site[0]][0]+'</b> · '+(site[1]==='cache'?'Stores':'Entrance')+'<br>'+r[2]+'</span></div>';
}
function branchMarker10(j){
 if(!branchOptions10(state,j).length)return;
 const n=branchSpot10(j),el=document.createElement('button');
 el.className='pin little crossing10';el.dataset.do='approach10';
 el.innerHTML=j.id===2?ledgerIcon('ore'):icon(({0:j.room==='cache'?'food':'map',1:j.room==='cache'?'gem':'gold',3:'sword'})[j.id]);
 el.setAttribute('aria-label','Inspect '+forkAt11(j)[2].toLowerCase());
 pins.append(el);pinList.push({el,n,y:1.65,hit:false});
}
function branchTerrain10(j,rock,metal,place){
 if([22,101].includes(j.branch10?.choice)&&j.room==='trial'){
  for(const n of j.nodes)if(n.t==='trap'){
   const deck=place(rock,n.x,n.z,.12);
   for(let i=-3;i<=3;i++)box3(deck,i%2?0x996137:0xae7950,0,.065,i*.35,2.48,.115,.33);
   for(const side of [-1,1])box3(deck,0x39414a,1.02*side,.14,0,.09,.07,2.5);
  }
 }
 if(!branchOptions10(state,j).length)return;
 const p=branchSpot10(j),a=place(rock,p.x,p.z,-.34),b=place(metal,p.x,p.z,-.34);
 const beam=(g,c,x,y,z,l,h,d,r=0)=>{box3(g,c,x,y,z,l,h,d).rotation.z=r};
 if(j.id===2){
  for(const x of [-.56,.56]){
   beam(a,0x734631,x,.5,0,.17,1,.21);
   beam(b,0x434453,x,.81,0,.19,.12,.23);
   beam(a,0x996137,x*.73,.84,0,.116,.55,.15,Math.sign(x)*-.74);
  }
  beam(a,0xb5804a,0,1.1,0,1.52,.18,.23,-.085);
  for(let i=0;i<6;i++)beam(a,i%2?0xc08668:0x70687a,-.35+.145*i,.17,.19*Math.cos(i*3),.21,.56,.2,i*.38-.7);
 }else if(j.id===0&&j.room==='cache'){
  for(const side of [-1,1]){
   for(let step=0;step<5;step++)beam(a,step%2?0xbb7935:0xebba53,.37*side,.11+step*.16,0,.62-step*.066,.17,.59-step*.052);
   beam(b,0x35231b,.37*side,.25,.29,.18,.15,.04);
  }
 }else if(j.id===1){
  beam(a,0x695946,0,.31,0,1.25,.62,.83);
  beam(b,0xc2a771,0,.64,0,1.32,.09,.94);
  for(let i=-1;i<=1;i++)beam(b,j.room==='cache'?0xa591f0:0xffc446,i*.37,.76,0,.22,.14,.34);
 }else if(j.id===3){
  for(const i of [-1,1]){
   beam(a,0x562822,.36*i,.8,0,.1,1.69,.11);
   beam(b,0xb53024,.36*i,1.18,0,.57,.76,.04);
   beam(b,0xfcc557,.36*i,1.17,.04,.24,.24,.05,.785);
  }
 }else{
  beam(a,0x5e3829,0,.6,0,.14,1.2,.14);
  for(const sign of [-1,1]){
   beam(a,0xac7949,.22*sign,.89+.16*sign,0,.86,.21,.14,.1*sign);
   beam(b,0xffdb81,.48*sign,.91+.16*sign,.079,.13,.13,.02,.785);
  }
  for(let i=0;i<4;i++)beam(a,0x667474,.54,.1+i*.12,.08,.53-i*.09,.148,.33,.08*i);
 }
}
function openBranch10(){
 const j=state.journey,options=branchOptions10(state,j);
 if(!options.length||dist(j,branchSpot10(j))>1.95)return;
 const hill=j.id===2,site=forkAt11(j);
 const illustration='<svg viewBox="0 0 300 87" aria-hidden="true"><rect width="300" height="87" fill="#244953"/><circle cx="241" cy="22" r="16" fill="#ffe4a0"/><path d="M0 60 50 19 93 57 139 15 183 42 210 28 300 66V87H0" fill="#638485"/><path d="M29 37 50 19 72 39 49 33ZM114 38 139 15 164 35 143 30 132 36" fill="#efdbb5"/><path d="M0 32Q104 51 150 75Q230 54 300 15V87H0" fill="#102c32"/><path d="M16 54Q89 40 135 85M257 45Q260 73 184 85" fill="none" stroke="#d7ad6b" stroke-width="5"/><path d="M93 51 230 30M107 50v28m33-32v41m35-46v44m43-52v35" stroke="#a2704b" stroke-width="6"/><path d="m89 45 145-21" stroke="#ffdb99" stroke-width="2"/></svg>';
 const rows=options.map(k=>{
  const [pic,name,effect]=passes10[k];
  const reason=unavailableFork11(state,j,k);
  return btn('cross10:'+k,glyph(pic)+'<span><b>'+name+'</b><small>'+(reason||effect)+'</small></span>›','crossChoice10','',!!reason);
 }).join('');
 panel(site[2],hill?'stone':'map','<section class="crossPanel10">'+(hill||site[3]===81?illustration:'')+'<small>One path this trip</small>'+rows+cta('close','Stay here','')+'</section>',false);
}
function branchAction10(op,k){
 const j=state.journey;
 if(op==='approach10'){
  if(!branchOptions10(state,j).length)return;
  if(!modal.hidden)closePanel();
  const n={...branchSpot10(j),t:'trail10'};
  if(dist(j,n)<=1.95)openBranch10();else goal={...n};
 }else if(op==='cross10'&&modal.querySelector('.crossPanel10')&&takeBranch10(state,k)){
  note10('route',k);cancelControls();focus={x:0,z:0};refresh();soundCue('gear');
  if(!state.motion6&&!matchMedia('(prefers-reduced-motion: reduce)').matches)canvas.animate([{opacity:.4},{opacity:1}],{duration:340});
  toast(k===0?'Seam · Guard and clear for 1 ore':branchResult10(j));
 }
}
