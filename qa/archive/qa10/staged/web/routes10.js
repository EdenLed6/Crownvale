'use strict';
// Hidden approaches use real rooms. The ordinary exits and key rules remain intact.
const passes10={
 0:['ore','Expose the seam','Defeat the vault guard and clear · +1 ore','vault'],
 1:['shield','Brace the shaft','Retreat to the warm camp','camp'],
 21:['stone','Earthworks','Shore up a lower trail to the key','trial'],
 22:['build','Arches','Face the guard · Bridge the spikes ahead','hunt'],
 81:['axe','Axes','Cut through windfall to the guarded vault','vault'],
 82:['map','Waystones','Read the old stones to find a safe camp','camp']
};
function branchSpot10(j){
 return j.id===2?{x:0,z:-2.1}:{x:1.84,z:1.06};
}
function branchOptions10(s,j){
 if(!j?.rooms||j.saga||j.legend||j.trial||j.oath||j.branch10||j.cleared||threat(j))return [];
 const known=id=>s.domain.known.includes(id);
 if(j.id===0&&j.room==='entry')return [81,82].filter(known);
 if(j.id===2&&j.room==='cache'){
  const guarded=j.rooms.vault.nodes.some(n=>enemy(n)&&!n.done);
  return [...(guarded?[0]:[]),1,...[21,22].filter(known)];
 }
 return [];
}
function validBranch10(s,j){
 const b=j.branch10;
 if(!b||!j.rooms||j.saga||j.trial||j.legend||j.oath||!Number.isInteger(b.choice)||!Object.hasOwn(passes10,b.choice))return false;
 if(j.id!==(b.choice>=81?0:2)||b.choice>=20&&!s.domain?.known?.includes(b.choice))return false;
 return typeof b.paid==='boolean'&&(!b.paid||b.choice===0&&!!j.cleared);
}
function takeBranch10(s,k){
 const j=s.journey;
 if(!branchOptions10(s,j).includes(k)||dist(j,branchSpot10(j))>1.95)return false;
 const r=j.rooms[passes10[k][3]];
 j.branch10={choice:k,paid:false};
 if(k===22)for(const n of j.rooms.trial.nodes)if(n.t==='trap'){n.done=true;n.wind=0}
 current(j).nodes=j.nodes;
 j.room=passes10[k][3];j.nodes=r.nodes;r.seen=true;
 const spawn=k===21?{x:0,z:-3.4}:k===22?{x:-3.3,z:-1.4}:{x:0,z:3.35};
 Object.assign(j,spawn,{face:Math.PI,walk:false,immune:.68,swing:0,hit:0,turns:j.turns+1});
 return true;
}
function settleSeam10(s,j,fell){
 if(fell||s.journey!==j||j.hp<=0||!j.cleared||j.branch10?.choice!==0||j.branch10.paid||!validBranch10(s,j))return false;
 const guards=(j.room==='vault'?j.nodes:j.rooms.vault.nodes).filter(enemy);
 if(!guards.length||guards.some(n=>!n.done))return false;
 j.branch10.paid=true;s.domain.ore++;return true;
}
function branchResult10(j){
 const b=j.branch10;
 return b.choice===0?(b.paid?'Seam · +1 iron ore':'Seam · Guard and clear required'):passes10[b.choice][1]+' · '+(b.choice===22?'Upper crossing':b.choice===21?'Lower trail':b.choice===81?'Vault path':'Camp path');
}
function branchCard10(q){
 const r=passes10[q.id];
 if(!r||q.id<20)return '';
 return '<div class="trailStudy10">'+glyph(r[0])+'<span><b>'+(q.id>=81?'Briarwood':'Frostmere')+'</b> · '+r[2]+'</span></div>';
}
function branchMarker10(j){
 if(!branchOptions10(state,j).length)return;
 const n=branchSpot10(j),el=document.createElement('button');
 el.className='pin little crossing10';el.dataset.do='approach10';
 el.innerHTML=j.id?ledgerIcon('ore'):icon('map');
 el.setAttribute('aria-label',j.id?'Inspect cracked supports':'Inspect the old trail');
 pins.append(el);pinList.push({el,n,y:1.65,hit:false});
}
function branchTerrain10(j,rock,metal,place){
 if(j.branch10?.choice===22&&j.room==='trial'){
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
 const hill=j.id===2;
 const illustration='<svg viewBox="0 0 300 87" aria-hidden="true"><rect width="300" height="87" fill="#244953"/><circle cx="241" cy="22" r="16" fill="#ffe4a0"/><path d="M0 60 50 19 93 57 139 15 183 42 210 28 300 66V87H0" fill="#638485"/><path d="M29 37 50 19 72 39 49 33ZM114 38 139 15 164 35 143 30 132 36" fill="#efdbb5"/><path d="M0 32Q104 51 150 75Q230 54 300 15V87H0" fill="#102c32"/><path d="M16 54Q89 40 135 85M257 45Q260 73 184 85" fill="none" stroke="#d7ad6b" stroke-width="5"/><path d="M93 51 230 30M107 50v28m33-32v41m35-46v44m43-52v35" stroke="#a2704b" stroke-width="6"/><path d="m89 45 145-21" stroke="#ffdb99" stroke-width="2"/></svg>';
 const rows=options.map(k=>{
  const [pic,name,effect]=passes10[k];
  return btn('cross10:'+k,glyph(pic)+'<span><b>'+name+'</b><small>'+effect+'</small></span>›','crossChoice10');
 }).join('');
 panel(hill?'Broken hoist':'Old trail',hill?'stone':'map','<section class="crossPanel10">'+illustration+rows+cta('close','Stay here','')+'</section>',false);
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
