'use strict';
// A chosen discipline belongs to a weapon type. Switching kits changes the active discipline.
const styles9=[
 [['Duelist',10,5,'% counter'],['Sentinel',3,.03,'s guard']],
 [['Breaker',12,4,'% vs elite'],['Reaver',7,1,' health on kill']],
 [['Pikeman',9,.12,' m reach'],['Vanguard',0,4,' stamina']],
 [['Falcon',11,5,'% vs wounded'],['Windrunner',1,.4,' stamina/s']],
 [['Red edge',13,6,'% at low life'],['Dancer',8,2,' stamina on kill']],
 [['Channeler',4,3,'% cheaper arts'],['Mystic',14,.3,'s buffs']]
];
const ranks9=[0,3,10,24,48,84];
const ensureShell9=s=>s.shell9??={favorites:[],pulse:true,scale:0,stars:Array(6).fill(0),choices:Array(6).fill(-1),last:Array(6).fill('')};
function validShell9(s){
 const v=s.shell9;if(v===undefined)return true;
 const row=(a,f)=>Array.isArray(a)&&a.length===6&&a.every(f);
 return !!v&&typeof v.pulse==='boolean'&&[0,1,2].includes(v.scale)&&Array.isArray(v.favorites)&&v.favorites.length<=24&&
 new Set(v.favorites).size===v.favorites.length&&v.favorites.every(id=>typeof id==='string'&&(/^(?:blade|coat|potion|pick|ingot|g(?:0|[1-9]\d?|1[0-4]\d))$/.test(id)||/^r\d{1,3}$/.test(id)&&+id.slice(1)<120&&+id.slice(1)%5===4))&&
 row(v.stars,n=>Number.isInteger(n)&&n>=0&&n<=84)&&row(v.choices,(c,w)=>c===-1||[0,1].includes(c)&&v.stars[w]>=3)&&row(v.last,k=>k===''||typeof k==='string'&&Object.hasOwn(trailTable,k));
}
function rank9(s,w){return ranks9.filter(n=>n<=(s.shell9?.stars[w]||0)).length-1}
function pickStyle9(s,i){
 if(s.journey||![0,1].includes(i))return false;
 const w=heroWeapon(s);if(!rank9(s,w))return false;
 s.shell9.choices[w]=i;return true;
}
function styleStats9(s,traits){
 const w=heroWeapon(s),choice=styles9[w]?.[s.shell9.choices[w]];
 if(choice)traits[choice[1]]+=choice[2]*rank9(s,w);
}
function finishStyle9(s,j,fell){
 if(fell||s.journey!==j||!(j.hp>0)||!j.cleared||j.stylePaid9||!(j.kills>0))return '';
 const key=trailKey(j),w=heroWeapon(s);
 if(!Object.hasOwn(trailTable,key)||!styles9[w])return '';
 j.stylePaid9=true;
 const v=ensureShell9(s),old=v.stars[w],n=rank9(s,w);
 if(old===84)return '';
 const count=1+Number(v.last[w]!==key&&!!v.last[w])+Number(j.tier>=4);
 v.stars[w]=Math.min(84,old+count);v.last[w]=key;
 return '<p>'+icon(heroWeapons[w][1])+' '+heroWeapons[w][0]+' mastery +'+(v.stars[w]-old)+' marks'+(rank9(s,w)>n?' ★ Hero · Rank '+(n+1):'')+'</p>';
}
function stylePanel9(s){
 const w=heroWeapon(s),n=rank9(s,w),amount=s.shell9?.stars[w]||0,chosen=s.shell9?.choices[w];
 const kit=heroWeapons[w],title=styles9[w][chosen]?.[0]||'Mastery';
 const future=s.hero.bag.map(v=>heroCatalog[v.id]).filter(p=>p.weapon===w&&typeof regalia13!=='undefined'&&regalia13[p.id]);
 return '<details class="style9"><summary>'+icon(kit[1])+kit[0]+' mastery'+(chosen>=0?' · '+title:'')+'<b>'+(n===5?'★ 5':amount+'/'+ranks9[n+1])+'</b></summary>'+
 '<small>Win a fight, finish the trip · +1 mark<br>Change region +1 · Risk 4+ +1</small>'+future.map(p=>'<small>'+p.name+' · '+(amount>=goal13(p.id)?'✓ Awakened':amount+'/'+goal13(p.id)+' awaken')+'</small>').join('')+'<section>'+(n?styles9[w].map(([name,,value,unit],i)=>
 '<button type="button" hidden data-style9="'+i+'" aria-pressed="'+(i===chosen)+'" '+(n?'':'disabled')+'><strong>'+(i===chosen?'✓ ':'')+name+'</strong><small>+'+Number((value*Math.max(1,n)).toFixed(2))+unit+'</small></button>').join(''):'<span class="mark15">'+[1,2,3].map(i=>amount>=i?'◆':'◇').join(' ')+'</span>')+
 '</section><small>'+(n?'Rank '+n+'/5 · Switch freely':'Choose at 3 marks')+'</small></details>';
}
const researchMemory9=new WeakMap();
function batches9(items,render){
 const blocks=[];
 let prev=-1;
 for(const [index,r] of items.entries()){
  if(r.id[0]!=='r'){blocks.push(render(r));continue}
  const q=studies[+r.id.slice(1)],b=q.branch;
  if(prev!==b||items[index-1]?.id[0]!=='r'){
   prev=b;blocks.push('<section class="packs9"><div>'+glyph(r.pic)+'<b>'+recipeBooks[b]+'</b><small>'+r.station+'</small></div>');
  }
  const number='×'+Object.values(r.output)[0];
  blocks.push(btn('catalog:pick-'+r.id,'<b>'+number+'</b><span>'+glyph(r.block?'lock':'rise')+'</span>','craftTile'+(r.block?'':' canMake'),r.name+' · '+r.effect+' · '+(r.block||'Ready')));
  if(items[index+1]?.id[0]!=='r'||studies[+items[index+1].id.slice(1)]?.branch!==b)blocks.push('</section>');
 }
 return blocks.join('');
}
function favor9(r){
 const on=!!state.shell9?.favorites.includes(r.id);
 return '<button type="button" data-fav9="'+r.id+'" aria-label="Favorite '+r.name+'" aria-pressed="'+on+'">'+(on?'♥':'♡')+'</button>';
}
function traceParents9(q){
 const ids=new Set();
 function follow(node){
  if(ids.has(node.id))return;
  ids.add(node.id);
  if(!state.domain.known.includes(node.id))for(const id of studyParents(node))follow(studies[id]);
 }
 follow(q);return ids;
}
function openResearch9(){
 const old=researchMemory9.get(state);
 if(!old)return researchHall(0);
 researchHall(old.branch,'',old.id);
 const map=modal.querySelector('.researchMap');
 if(map&&old.paint)map.restore9?.(old.paint);
}
function shellSettings9(){
 const v=state.shell9;
 return '<section class="switches9"><button data-setting9="pulse" aria-pressed="'+(v?.pulse!==false)+'">Vibration <b>'+(v?.pulse===false?'Off':'On')+'</b></button><button data-setting9="scale">Controls <b>'+['Normal','Large','Compact'][v?.scale||0]+'</b></button><div class="preview9" aria-hidden="true"><span></span><small>Field preview</small><span class="hit9">'+icon('sword')+'</span></div></section>';
}
document.addEventListener('toggle',e=>{
 if(!e.target.matches?.('.style9'))return;
 for(const choice of e.target.querySelectorAll('[data-style9]'))choice.hidden=!e.target.open;
},true);
let lastPulse9=-1000;
function pulse9(contact=false){
 const now=performance.now();
 if(state.shell9?.pulse===false||document.hidden||(!contact&&now-lastPulse9<480))return;
 lastPulse9=now;window.CrownHaptics?.tick();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-setting9],[data-fav9],[data-style9]');
 if(!b||b.disabled||!modal.contains(b)||modal.hidden||state.journey)return;
 const key=b.dataset.setting9,id=b.dataset.fav9;
 if(key){
  const v=ensureShell9(state);
  if(key==='scale')v.scale=(v.scale+1)%3;
  else v.pulse=!v.pulse;
  b.closest('.switches9').outerHTML=shellSettings9();applyAccess43();pulse9();
 }else if(id){
  const list=$('craftList'),book=b.closest('.craftBook');if(book?id!==book.selected:!b.closest('.hrBook')||id!=='g'+hrPage.item)return;
  const f=ensureShell9(state).favorites,i=f.indexOf(id);
  if(i<0&&f.length===24)return toast('24 favorites · Unstar one first');
  if(i===-1)f.push(id);else f.splice(i,1);
  if(book){
   const y=list.scrollTop;craftCatalog('fav-'+id);list.scrollTop=y;
   list.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  }else{
   b.setAttribute('aria-pressed',String(i===-1));b.textContent=i===-1?'★':'☆';
  }
 }else{
  if(!pickStyle9(state,+b.dataset.style9))return;
  b.closest('details').outerHTML=stylePanel9(state);modal.querySelector('.style9').open=true;
 }
 save();soundCue('seal7');
});

