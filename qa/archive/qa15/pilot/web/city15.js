'use strict';
// Keep the HUD clock tied to the producer's existing partial batch.
function cityCollect15(){
 if(state.journey||townEditor)return;
 const chest=hud.querySelector('[data-do="all"]');
 if(!chest)return;
 const count=state.town.filter(b=>ready(b)>0).length;
 if(chest.dataset.ready!==String(count)){
  chest.dataset.ready=count;
  chest.setAttribute('aria-label','Collect all · '+count+' ready');
 }
}
function cityReward15(before,b,n){
 const items=before?goods.map(k=>[k,state[k]-before[k]]).filter(([,v])=>v>0):[[yields[b.t],n]];
 if(!items.length){
  const now=Date.now(),soon=state.town.filter(v=>yields[v.t]).sort((a,c)=>a.at-c.at)[0];
  if(!soon)return false;
  const left=Math.max(1,Math.ceil((soon.at+300000-now)/1000));
  toast(structures[soon.t][0]+' · +'+soon.l+' '+supplyNames[yields[soon.t]]+' in '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'));
  return true;
 }
 for(const [k,gain] of items){
  const slot=hud.querySelector('[data-stock="'+k+'"]');
  if(!slot)continue;
  slot.querySelector('.gain15')?.remove();
  const pop=document.createElement('span');pop.className='gain15';pop.textContent='+'+gain;
  slot.append(pop);setTimeout(()=>pop.remove(),2200);
 }
 toast(items.map(([k,gain])=>'+'+gain+' '+supplyNames[k]).join(' · '));return true;
}
function loss15(i){
 const b=state.town[i],after={...state,town:state.town.filter((_,id)=>id!==i)};
 const changed=cityPulse(state).protectedSites-cityPulse(after).protectedSites;
 const hands=workforce(state)-workforce(after),linked=roadNetwork(state)-roadNetwork(after);
 const badges=[];
 if(hands)badges.push(glyph('helm')+'−'+hands+' workers');
 if(yields[b.t])badges.push(glyph(yields[b.t])+'−'+b.l+'/5m'+(ready(b)?' · '+ready(b)+' ready lost':''));
 if(changed)badges.push(glyph('shield')+'−'+changed+' guarded');
 if(linked)badges.push(glyph('gold')+'−'+2*linked+'/saga');
 if(b.school)badges.push(buildingRoles[b.school][1]+' lost');
 for(const [pic,label,amount] of buildingStats(b.t,b.l)){
  if(yields[b.t]||['hands','helm'].includes(pic))continue;
  if(['garden','granary','forge'].includes(b.t)){
   const previous=buildingStats(b.t,lvl(state,b.t)).find(a=>a[1]===label);
   const next=buildingStats(b.t,lvl(after,b.t)).find(a=>a[1]===label);
   if(previous[2]!==next[2])badges.push(label+' '+previous[2]+' → '+next[2]);
  }else badges.push(glyph(pic)+'−'+amount+' '+label);
 }
 if(b.t==='house')badges.push(glyph('heart')+'−'+4*b.l+' HP');
 return badges.length?'<div class="loss15">'+badges.join(' · ')+'</div>':'';
}
function stockTrade15(s,k,qty,buy){
 const coins=qty*(buy?5:3)/10,bulk=qty===50;
 const op=bulk?buy?'bulkBuy':'bulkSell':buy?'buy':'sell';
 const spend=buy?icon('gold')+coins:icon(k)+qty,earn=buy?icon(k)+qty:icon('gold')+coins;
 const off=buy?s.gold<coins:s[k]<qty;
 return cta(op+':'+k,(buy?'Buy ':'Sell ')+spend+' → '+earn+
  '<small>'+(off?'Need '+(buy?(coins-s.gold)+' gold':(qty-s[k])+' '+supplyNames[k]):'After '+icon('gold')+(s.gold+(buy?-coins:coins))+' '+icon(k)+(s[k]+(buy?qty:-qty)))+'</small>',(buy?'primary ':'')+'trade15',off);
}

