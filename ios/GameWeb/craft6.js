'use strict';
// A pattern uses two regional relics as molds. The relics themselves are never consumed.
const dies6=[
 ['Briar hook','wolf',9,.4,'+0.4 m reach'],
 ['Moon reed','map',14,1.2,'Buffs last 1.2s longer'],
 ['Rime tooth','shield',3,.12,'+0.12s parry'],
 ['Sun shard','fire',10,32,'+32% counter damage'],
 ['Dune silk','gold',4,12,'Arts cost 12% less'],
 ['Reed knot','heart',1,2,'+2 stamina per second'],
 ['Tide pearl','sword',11,25,'+25% vs wounded foes'],
 ['Split iron','anvil',12,24,'+24% vs elites'],
 ['Prism eye','gem',5,14,'Arts recharge 14% faster'],
 ['Blood ash','potion',13,35,'+35% damage below half health']
];
const sockets6=s=>s.craft6?.kits[s.hero?.active||0]||[];
const emptyCraft6=()=>({made:[],kits:[[],[],[]],master:[]});
function validCraft6(s){
 const a=s.craft6;
 if(a===undefined)return true;
 const unique=(v,max)=>Array.isArray(v)&&v.length<=max&&new Set(v).size===v.length;
 return !!a&&unique(a.made,10)&&a.made.every(i=>Number.isInteger(i)&&i>=0&&i<10&&s.outlands?.[i]>0&&s.outlands?.[i+10]>0)&&
  unique(a.master,10)&&a.master.every(i=>a.made.includes(i))&&
  Array.isArray(a.kits)&&a.kits.length===3&&a.kits.every(k=>unique(k,2)&&k.every(i=>a.made.includes(i)));
}
function dieRecipe6(s,i){
 const molds=[i,i+10],gaps=molds.filter(k=>!(s.outlands?.[k]>0)),rank=1+Math.floor(i/3);
 const cost={steel:3+rank,gold:10*rank,bars:rank};
 const ready=lvl(s,'forge')>=rank&&!gaps.length&&s.steel>=cost.steel&&s.gold>=cost.gold&&s.domain.bars>=rank;
 return {rank,cost,gaps,ready};
}
function inscribe6(s,i,op){
 if(s.journey||!Number.isInteger(i)||!dies6[i]||!lvl(s,'forge'))return false;
 const a=s.craft6||emptyCraft6(),kit=a.kits[s.hero.active];
 if(!kit)return false;
 if(op==='make'){
  if(a.made.includes(i))return false;
  const {ready,cost}=dieRecipe6(s,i);if(!ready)return false;
  s.steel-=cost.steel;s.gold-=cost.gold;s.domain.bars-=cost.bars;
  a.made.push(i);recordDeed(s,'Forged · '+dies6[i][0]);
 }else{
  if(!a.made.includes(i))return false;
  if(op==='set'&&!kit.includes(i)&&kit.length<2)kit.push(i);
  else if(op==='clear'&&kit.includes(i))kit.splice(kit.indexOf(i),1);
  else return false;
 }
 s.craft6=a;return true;
}
function applyDies6(s,traits){
 for(const i of sockets6(s)){
  const [,,slot,amount]=dies6[i];
  traits[slot]+=amount*(s.craft6.master.includes(i)?1.25:1);
 }
}
function temper6(s,j,fell){
 if(fell||j.hp<=0||!j.cleared||j.tier<3||j.expanse==null||!s.craft6)return '';
 const k=j.expanse%10;
 if(!sockets6(s).includes(k)||s.craft6.master.includes(k))return '';
 s.craft6.master.push(k);recordDeed(s,'Tempered · '+dies6[k][0]);
 return '<p>★ '+dies6[k][0]+' · effect +25%</p>';
}
function diePanel6(s,i=0){
 const a=s.craft6||emptyCraft6(),kit=sockets6(s),name=dies6[i][0],{rank,gaps,cost}=dieRecipe6(s,i);
 const known=a.made.includes(i),on=kit.includes(i),full=kit.length>=2,master=a.master.includes(i);
 const plate=(n)=>'<span class="'+(s.outlands?.[n]?'won6':'')+'">'+icon(regions23[n].pic)+(s.outlands?.[n]?'✓ ':'')+regions23[n].name+'</span>';
 const mode=known?on?'clear':'set':'make';
 const label=known?on?'Remove':full?'Free a socket':'Fit to kit':lvl(s,'forge')<rank?'Forge Lv '+rank:gaps.length?'Win at both sites':'Forge';
 return '<summary>'+icon('anvil')+'Runes · Kit '+(s.hero.active+1)+' · '+kit.length+'/2'+kit.map(n=>icon(dies6[n][1])).join('')+'</summary><div class="dies6">'+
 dies6.map(([n,p],k)=>'<button type="button" data-rune="view:'+k+'" aria-label="'+n+'" aria-pressed="'+(k===i)+'">'+icon(p)+'<b>'+(kit.includes(k)?'✓':a.master.includes(k)?'★':a.made.includes(k)?'•':'')+'</b></button>').join('')+
 '</div><div class="dieInfo6" aria-live="polite"><b>'+name+(master?' ★':'')+'</b><p>'+dies6[i][4]+(master?' · ×1.25':'')+'</p><div>'+plate(i)+plate(i+10)+'</div>'+
 (known?master?'':'<small>Fit and win at either site · Risk 3+ for ×1.25</small>':materials(cost))+
 '<button type="button" data-rune="'+mode+':'+i+'" '+((known?!on&&full:!dieRecipe6(s,i).ready)?'disabled':'')+'>'+label+' · '+name+'</button></div>';
}
function mountDies6(parent){
 if(!parent||state.journey||!state.hero)return;
 const box=document.createElement('details');box.className='runes6';
 box.innerHTML=diePanel6(state,sockets6(state)[0]??0);if(parent.id==='craftList')parent.prepend(box);else parent.append(box);
 if(parent.id==='craftList')isolateCraft15(box);
 box.addEventListener('click',e=>{
  const b=e.target.closest('[data-rune]');
  if(!b||!b.isConnected||b.disabled||!box.open||state.journey)return;
  const [op,k]=b.dataset.rune.split(':'),i=Number(k);
  if(op!=='view'){
   if(+box.querySelector('[aria-pressed=true]').dataset.rune.split(':')[1]!==i)return;
   if(!inscribe6(state,i,op))return;
   save();screen();soundCue('gear');
   if(parent.id==='craftList')craftCatalog('special-'+(parent.closest('.craftBook').selected||''));
   else smithy();
   const other=modal.querySelector('.runes6');
   if(!other)return;
   other.open=true;other.innerHTML=diePanel6(state,i);
   other.scrollIntoView({block:'nearest'});return;
  }
  box.innerHTML=diePanel6(state,i);
  box.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  box.scrollIntoView({block:'nearest'});
 });
}
