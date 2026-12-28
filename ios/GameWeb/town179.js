'use strict';
// Perks follow the strongest finished site and the original, stable discovery ids.
// No parallel unlock currency, migration or mutable perk cache.
const roadSites179=['stable','barracks','tower','tavern','infirmary','alchemist','market','archive'];
const aidNames179=['Scout route','Call guards','Send hounds','Consult records','Brace +20s','Ward grove','Shield +2','Read tablet'];
const arts179={
 barracks:{id:60,level:2,base:'Ash Keep · extra mistake',perk:'Escort past wolves'},
 forge:{id:65,level:3,base:'+5% melee vs foes below half HP',perk:'All weapons +10% vs foes below half HP'},
 tower:{id:22,level:2,base:'Beast Sign · extra mistake',perk:'Spot rockslides in time'},
 cartographer:{id:84,level:3,base:'Scout first obstacle on foot',perk:'Rope past fallen oaks & ferries'},
 stable:{id:82,level:2,base:'Broken Axle · extra mistake',perk:'Recover lost mules · 20% faster rides'},
 archive:{id:110,level:6,base:'Sky Vault · extra mistake',perk:'Read locks · +2° pick margin'},
 alchemist:{id:101,level:2,base:'Thorn Maze · extra mistake',perk:'Ignore thorns · +1 tonic per Sunmint'},
 infirmary:{id:64,level:3,base:'Last Shaft · +30 seconds',perk:'Heal 10% max HP on arrival'},
 tavern:{id:41,level:2,base:'Cold Hearth · extra mistake',perk:'Feed hungry scouts for free'},
 market:{id:43,level:3,base:'Salt Convoy · extra armor',perk:'Bypass toll gates'}
};
const disciplines179=[
 ['Warfare','sword','barracks','forge'],
 ['Architecture','build','tower','cartographer'],
 ['Exploration','map','stable','archive'],
 ['Alchemy','potion','alchemist','infirmary'],
 ['Diplomacy','crown','tavern','market']
];
function artReady179(s,t){
 const a=arts179[t];
 return !!a&&!!s.domain?.known?.includes(a.id)&&lvl(s,t)>=a.level;
}
function roadSupport179(s,kind,tier=1){
 const t=Number.isInteger(kind)&&roadSites179[kind];
 return !!t&&(tier===1?lvl(s,t)>0:tier===2&&artReady179(s,t));
}
const crossings179=['cartographer','cartographer','stable','barracks','tavern','market','tower','alchemist'];
function freePass179(s,index){
 const t=crossings179[index];
 return artReady179(s,t)?structures[t][0]:'';
}
function recover179(s,hp){
 return hp>0&&artReady179(s,'infirmary')?Math.min(health(s),hp+Math.ceil(health(s)*.1)):hp;
}
function temper179(s,n,weapon){
 if(!(n.hp<n.max/2))return 0;
 if(artReady179(s,'forge'))return .1;
 return weapon!==3&&weapon!==5&&lvl(s,'forge')>0?.05:0;
}
function townPower179(s,t){
 const a=arts179[t],pair=typeof buildingPair189==='function'?buildingPair189(s,t):'';
 const door=(typeof citizenDoor190==='function'?citizenDoor190(s,t):'')+(typeof fairDoor209==='function'?fairDoor209(s,t):'')+(typeof guildDoor219==='function'?guildDoor219(s,t):'');
 const details=info=>info?'<details class="perks239"><summary>Building bonuses</summary>'+info+'</details>':'';
 if(!a)return door+details(pair);
 const active=artReady179(s,t),known=s.domain.known.includes(a.id),has=lvl(s,t)>=a.level;
 const needs=[has?'':'Level '+a.level,known?'':'Research '+studies[a.id].name].filter(Boolean).join(' + ');
 const aid=aidNames179[roadSites179.indexOf(t)];
 return door+'<div class="townPower179"><span>'+glyph('check')+a.base+'</span><span class="'+(active?'lit':'')+'">'+glyph(active?'check':'lock')+'<b>'+(active?'Active':needs)+'</b></span>'+a.perk+(aid?'<small>'+aid+' · Once per expedition</small>':'')+'</div>'+details(pair);
}
function artsTree179(s,focus){
 const node=t=>{
  const a=arts179[t],q=studies[a.id],active=artReady179(s,t),known=s.domain.known.includes(q.id),has=lvl(s,t)>=a.level;
  return '<button type="button" data-art179="'+t+'" class="'+(active?'lit':'')+(focus.id===a.id?' current179':'')+'"><b>'+glyph(structures[t][1])+structures[t][0]+' Lv '+a.level+(has?' ✓':'')+'</b><span>'+a.perk+'</span><strong>'+glyph(known?'check':'quest')+q.name+' ›</strong></button>';
 };
 return '<div class="artsTree179"><p>Building level + study unlocks each perk. Tap to inspect the study.</p>'+
  disciplines179.map(([name,pic,a,b])=>'<section><h3>'+glyph(pic)+name+'</h3><div>'+node(a)+node(b)+'</div></section>').join('')+(typeof quarterBook189==='function'?quarterBook189(s):'')+'</div>';
}
function bindArts179(map,focus){
 const book=map.closest('.scholar'),title=modal.querySelector('.headrow h2');
 const button=document.createElement('button');
 button.type='button';button.className='artsButton179';
 title.insertAdjacentElement('afterend',button);
 const label=()=>{
  const opened=book.classList.contains('showArts179');
  button.innerHTML=glyph(opened?'map':'build')+(opened?'Studies':'Field arts');
  button.setAttribute('aria-expanded',String(opened));
 };
 label();
 button.onclick=()=>{
  if(book.classList.toggle('showArts179')){
   book.insertAdjacentHTML('beforeend',artsTree179(state,focus));
   const tree=book.lastElementChild;
   tree.onclick=e=>{
    const site=e.target.closest('[data-art179]')?.dataset.art179;
    if(!site)return;
    const q=studies[arts179[site].id];
    researchHall(q.branch,'',q.id);
    const next=modal.querySelector('.researchMap');
    if(!next.fitting15)next.scaleBy(0);
   };
   const selected=tree.querySelector('.current179');
   if(selected&&selected.getBoundingClientRect().bottom>tree.getBoundingClientRect().bottom)tree.scrollTop=Math.max(0,selected.closest('section').offsetTop-10);
  }else book.querySelector('.artsTree179').remove();
  label();
 };
}
