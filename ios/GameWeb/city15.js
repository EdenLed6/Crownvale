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
 if(beds161(b.t,b.l))badges.push(glyph('helm')+'−'+beds161(b.t,b.l)+' beds');
 if(hands)badges.push(hands+' to reserve');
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

function previewStroke15({x,z}){
 const end={x:Math.round(x),z:Math.round(z)},start=lineStart||end;
 const layer=hud.querySelector('.workshop');
 if(!layer||!brush||districtAt(end.x,end.z)==='outside')return;
 let path=streetPath(start,end,'x'),problem={},next=tryStroke(path,problem);
 if(next===null&&lineStart){
  const alternate=streetPath(start,end,'z'),other=tryStroke(alternate);
  if(other!==null){path=alternate;next=other;problem={}}
 }
 const mark=state.trim.find(q=>q.x===end.x&&q.z===end.z);
 const bridge=path.filter(q=>streetKind(q.x,q.z)==='bridge').length;
 const links=next?roadNetwork({...state,trim:next}):0;
 const title=next===null?'Blocked here':brush==='erase'?'Erase '+(mark?.banner?'flag':mark?.t||'tile'):
  path.length+' tiles'+(bridge?' · '+bridge+' bridge':'')+(next&&brush==='road'?' · +'+links*2+' gold / saga':'');
 const dots=path.map(q=>{
  const [px,py]=screenAt(q.x,.25,q.z);
  const cls=problem.x===q.x&&problem.z===q.z?'blocked15':streetKind(q.x,q.z)==='bridge'?'river15':'';
  return '<span class="'+cls+'" style="left:'+px+'px;top:'+py+'px"></span>';
 });
 layer.querySelector('.stroke15')?.remove();
 layer.insertAdjacentHTML('beforeend','<div class="stroke15" aria-hidden="true">'+dots.join('')+'<small>'+title+'</small></div>');
}
function clearPreview15(){document.querySelector('.workshop .stroke15')?.remove()}
window.addEventListener('pointerdown',e=>{
 if(!townEditor)return;
 clearPreview15();
 if(e.target===canvas&&pointers.size===1&&brush&&(lineStart||brush==='erase')&&modal.hidden)
  previewStroke15(ground(e.clientX,e.clientY));
});
window.addEventListener('pointermove',e=>{
 if(!townEditor||!brush||dragged||pointers.size!==1)return;
 if(e.target===canvas&&(lineStart||brush==='erase')&&modal.hidden)previewStroke15(ground(e.clientX,e.clientY));
});
window.addEventListener('pointercancel',clearPreview15);
window.addEventListener('pointerup',()=>{if(townEditor&&dragged)clearPreview15()});

function stockModel15(k){
 const t={food:'farm',gold:'market',wood:'mill',stone:'quarry'}[k];
 return t?modelTile(t):'';
}
function plotBlocker15(s,x,z,skip){
 return s.town.find((b,i)=>i!==skip&&Math.abs(b.x-x)<(b.t==='keep'?4.45:3.37)&&Math.abs(b.z-z)<(b.t==='keep'?3.95:3.37));
}
function yieldMark15(label){
 const path=label.includes('5 min')?'<circle cx="8" cy="8" r="6"/><path d="M8 4v4l3 2"/>':
  /saga|win/.test(label)?'<path d="M4 2h8v2h3q0 5-4 5Q8 13 5 9 1 9 1 4h3V2v4q0 6 4 5 4 1 4-5V4M8 11v3m-3 0h6"/>':
  /cost|harvest|tonic|gear/i.test(label)?'<path d="M2 8l4 5h5q3-2 3-9c-1-1-2 0-2 3V2q-2-1-2 3V1q-2-1-2 4V2q-2-1-2 6L3 6Z"/>':'';
 return path?'<svg class="yield15" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.4" fill="none" aria-hidden="true">'+path+'</svg>':'';
}
// Recompute only when the projection changes. Keep individual roof actions in their station.
function pickupGroups15(list){
 if(list.length<2)return;
 const view=list[0],x=view.el._px42,y=view.el._py42;
 if(view.lastX15===x&&view.lastY15===y&&view.zoom15===zoom&&view.yaw15===cityYaw)return;
 Object.assign(view,{lastX15:x,lastY15:y,zoom15:zoom,yaw15:cityYaw});
 const groups=[];
 for(const pin of list){
  if(pin.banner||!pin.el.dataset.do?.startsWith('get:'))continue;
  const el=pin.el;
  const group=groups.find(([a])=>Math.abs(el._px42-a.el._px42)<42&&Math.abs(el._py42-a.el._py42)<44);
  if(group)group.push(pin);else groups.push([pin]);
  el.classList.toggle('stacked15',!!group);
  pin.cluster15=null;
 }
 for(const group of groups){
  const root=group[0],el=root.el,n=group.length;
  if(n>1)root.cluster15=group;
  if(el.dataset.cluster===String(n))continue;
  el.dataset.cluster=n;
  el.innerHTML=icon(n>1?'chest':yields[root.n.t]);
  el.setAttribute('aria-label',n>1?'Collect from '+n+' sites':'Collect from '+structures[root.n.t][0]);
 }
}
function collectGroup15(i){
 if(!modal.hidden||state.journey||townEditor)return false;
 const group=pinList.find(p=>p.i===i)?.cluster15;
 if(!group)return false;
 const before={...state};
 for(const pin of group)if(state.town[pin.i]===pin.n)collect(state,pin.i);
 screen();save();tone(890,.16);cityReward15(before);
 return true;
}
