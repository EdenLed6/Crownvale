'use strict';
const victory15='<i class="medal15" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#e97353" d="M1 1h7l4 6 4-6h7l-8 11H9z"/><circle cx="12" cy="15" r="7" fill="#e4a449" stroke="#fff0ad" stroke-width="2"/><path fill="#fff4a9" d="m12 10 1.4 3.3 3.6.4-2.7 2.4.7 3.6-3-1.8-3 1.8.7-3.6L7 13.7l3.6-.4z"/></svg></i>';
const cooldown15='<i class="clock15" aria-label="Cooldown"><svg viewBox="0 0 24 24" fill="none" stroke="#ffe2ac" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 5v7l5 3"/></svg></i>';
const energy15='<i class="energy15" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#92e8ff" stroke="#14394d" stroke-width="1.2" d="M14 1 4 14h7l-1 9L21 9h-8z"/></svg></i>';
function kitBar15(s){
 const h=s.hero,a=h.active,k=heroKit(s);
 const tabs=h.kits.map((kit,i)=>{
  const p=heroCatalog[kit.wear[0]],name=p?.name||gearBase(s,0)?.name||'Starter blade';
  return hrTab('kit:'+i,icon(p?.icon||heroWeapons[p?.weapon??0][1])+(a===i?'✓ ':'')+'Kit '+(i+1),a===i,false,'Kit '+(i+1)+' · '+name+(a===i?' · Active':''));
 }).join('');
 const undo=hrPage.previousKit;
 const badge=(pic,n,total)=>'<span>'+icon(pic)+n+'/'+total+'</span>';
 return hrTabs(tabs)+'<div class="kitStatus15">'+badge('sword',k.bar.filter(v=>v>=0).length,4)+badge('gem',(relicKit42(s)||[]).filter(v=>v>=0).length,2)+badge('anvil',sockets6(s).length,2)+
 (undo!=null?btn('hr:undoKit:'+undo,'↶ Undo','hrTab','Undo kit switch'):'')+'</div>';
}
function equipmentFilter15(slot,tier,owned){
 return '<nav class="gearFilter15" aria-label="Equipment slot">'+['All',...heroSlots].map((name,i)=>hrTab('slot:'+(i-1)+':'+tier+':'+owned,(i?icon(heroIcons[i-1]):'')+name,slot===i-1)).join('')+'</nav>';
}
function forgePreview15(s,p,v,donor){
 const id=p.id,cost=donor==='gem'?2:3;
 const kits=s.hero.kits.flatMap((k,i)=>k.wear.includes(id)?[i+1]:[]);
 const host=modal.querySelector('.modPreview15'),kind=donor==='gem'?'Socket':'Enchant';
 if(!host)return;
 const names=donor==='gem'?heroGems:heroEnchants;
 const pos=+host.dataset.option;
 const old=v[donor];
 const before={...s,hero:{...s.hero,kits:s.hero.kits.map(k=>({...k,wear:k.wear.slice()}))}};
 heroKit(before).wear[p.slot]=id;
 const after={...before,hero:{...before.hero,bag:before.hero.bag.map(t=>t===v?{...t,[donor]:pos}:t)}};
 const values=a=>{const x=heroStats(a);return [power(a),health(a),x.stamina,+x.regen.toFixed(2)]};
 const left=values(before),right=values(after);
 const changes=left.map((n,i)=>n!==right[i]?['Power','Life','Stamina','Regen/s'][i]+' '+n+' → '+right[i]:'').filter(Boolean);
 const action=(old<0?kind+' ':names[old]+' → ')+names[pos];
 host.innerHTML='<strong>'+p.name+'</strong><small>'+(kits.length?'Affects kit '+kits.join(', '):'When equipped')+' · '+changes.join(' · ')+'</small>'+
 (old===pos?'<b>✓ Already fitted</b>':cta('hr:apply:'+id+':'+pos+':'+donor,action+' · '+cost+' embers','primary',s.hero.dust<cost));
}
function bindSmith15(s,p,v){
 const book=modal.querySelector('.hrBook');
 if(!book)return;
 book.addEventListener('click',e=>{
  const tile=e.target.closest('[data-do^="hr:gem:"],[data-do^="hr:enchant:"]');
  if(!tile)return;
  e.stopPropagation();
  if(!book.isConnected||s!==state||tile.disabled||activeService()!=='forge'||hrPage.item!==p.id)return;
  const [,,id,n]=tile.dataset.do.split(':'),key=tile.dataset.do.split(':')[1];
  if(+id!==p.id)return;
  const preview=book.querySelector('.modPreview15');
  preview.dataset.kind=key;preview.dataset.option=n;
  book.querySelector('.inspected15')?.classList.remove('inspected15');tile.classList.add('inspected15');
  forgePreview15(s,p,v,key);
  preview.scrollIntoView({block:'nearest'});
 });
}
function barPreview15(s){
 const marks=bar=>bar.map(a=>a<0?'·':icon(heroArts[a][1])+heroArts[a][0]).join(' / ');
 const rows=s.hero.kits.map((k,i)=>'<div><b>Kit '+(i+1)+'</b> '+marks(k.bar)+'</div>').join('');
 return '<section class="refund15"><h3>Refund '+s.hero.skills.length+' talents</h3>'+rows+'<strong>All 3 kits → '+marks([0,1,-1,-1])+'</strong></section>';
}
function artStatus15(h,f){
 if(f.art<0||!h.skills.includes(f.id))return '';
 const current=h.kits[h.active].bar.indexOf(f.art);
 return current<0?' · Unassigned':' · Slot '+(current+1);
}
function pathTo15(focus){
 const path=new Set();
 function add(n){if(!path.has(n.id)){path.add(n.id);n.req.forEach(v=>add(heroNodes[v]))}}
 add(focus);return path;
}
function craftOutcome15(r){
 if(r.done==='Owned')return (heroKit(state).wear.includes(r.pattern.id)?'Worn':'In bag')+' · '+r.effect;
 if(!r.output||r.qty===1)return r.effect;
 const [key,value]=Object.entries(r.output)[0],name=key==='potion'?'tonics':materialName10(key);
 return r.qty+' batches = '+r.qty*value+' '+name;
}
function craftBlockers15(r){
 if(!r.block||r.done)return '';
 const items=r.amounts.filter(([,need,have])=>have<need).map(([key,need,have])=>{
  const hint=materialSource11(key);
  return '<details name="craftNeed"><summary>'+glyph(key==='embers'?'fire':key)+'−'+(need-have)+'</summary><small>'+materialName10(key)+(hint?' · '+hint:'')+'</small></details>';
 });
 if(r.need&&r.need!==r.block)items.unshift('<details name="craftNeed"><summary>'+glyph('quest')+(r.study?'Study':'Unlock')+'</summary><small>'+r.need+'</small></details>');
 return items.length?'<div class="needed15">'+items.join('')+'</div>':'';
}
function isolateCraft15(box){
 box.addEventListener('toggle',()=>{
  if(!box.isConnected)return;
  const list=box.parentElement;
  if(box.open){
   for(const other of list.querySelectorAll('details[open]'))if(other!==box)other.open=false;
   list.scrollTop=0;
  }else if(!list.querySelector('details[open]'))list.scrollTop=list.lastTop15??0;
 });
 box.addEventListener('click',e=>{
  if(!box.open&&e.target.closest('summary'))box.parentElement.lastTop15=box.parentElement.scrollTop;
 });
}
function forkCompare15(q){
 const start=q.id-q.n%5;
 const cards=[studies[start+1],studies[start+2]].map(t=>{
  const choice=passes10[t.id<3?t.id+200:t.id],locked=studyBlock(state,t);
  const route=q.id===t.id&&choice;
  const site=route?forkFor11(t.id<3?t.id+200:t.id):null;
  return '<div class="'+(q.id===t.id?'active15':'')+'"><b>'+t.name+'</b><span>'+glyph('ink')+t.ink+glyph('gold')+t.gold+(locked==='Discovered'?' ✓':locked?' '+glyph('lock'):'')+'</span><small'+(route?' class="trailStudy10"':'')+'>'+
  (site?'<b class="forkSite15">'+zones[site[0]][0]+' · '+(site[1]==='cache'?'Stores':'Entrance')+'</b>':'')+
  (choice?glyph(choice[0])+choice[2]:'+'+studyValue(t)+' '+bonusName[t.kind])+(locked&&locked.startsWith('Highkeep')?' · '+locked:'')+'</small></div>';
 });
 return '<div class="fork15">'+cards.join('')+'</div><small class="merge15">Either unlocks '+studies[start+3].name+'</small>';
}
function researchHeader15(map,branch){
 const title=modal.querySelector('.headrow h2'),box=map.closest('.scholar');
 const selector=document.createElement('button');
 selector.type='button';selector.className='schoolMenu15';selector.setAttribute('aria-label','Choose school · '+colleges[branch][0]);
 selector.innerHTML=icon(colleges[branch][1])+colleges[branch][0]+' ▾';
 title.insertAdjacentElement('afterend',selector);
 map.collapse15=()=>{box.classList.add('collapsed15');selector.setAttribute('aria-expanded','false')};
 map.collapse15();
 selector.onclick=()=>{
  if(box.classList.contains('collapsed15')){
   box.classList.remove('collapsed15');selector.setAttribute('aria-expanded','true');map.scaleBy(0);
  }else map.fitFork15();
 };
}
