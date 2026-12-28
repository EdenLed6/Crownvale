'use strict';
// Projects and catalog selection belong to the kingdom, never the quest tracker.
const batchLimit10=99;
const recipeKey10=id=>typeof id==='string'&&(/^(?:blade|coat|potion|pick|ingot|g(?:0|[1-9]\d?|1[0-4]\d))$/.test(id)||/^r[1-9]\d{0,2}$/.test(id)&&+id.slice(1)<120&&+id.slice(1)%5===4);
const repeatable10=id=>['potion','ingot','pick'].includes(id)||id[0]==='r';
const quantityValid10=(id,n)=>Number.isInteger(n)&&n>0&&n<=(repeatable10(id)?batchLimit10:1);
const ensureEconomy10=s=>s.economy10??={v:1,project:null,book:null};
function validEconomy10(s){
 const v=s.economy10;
 if(v===undefined)return true;
 if(!v||v.v!==1||Array.isArray(v))return false;
 const {project:p,book:b}=v;
 const validPick=a=>recipeKey10(a.id)&&quantityValid10(a.id,a.qty);
 return (p===null||!!p&&validPick(p))&&(b===null||!!b&&
  (b.id===''&&b.qty===1||validPick(b))&&Number.isInteger(b.group)&&b.group>=0&&b.group<5&&typeof b.ready==='boolean'&&
  typeof b.query==='string'&&b.query.length<=64&&Number.isFinite(b.top)&&b.top>=0&&b.top<=100000&&
  typeof b.stations==='string'&&b.stations.length<=32);
}
function stationKey10(s){
 return ['forge','alchemist','farm','quarry','market','carpenter'].map(t=>Number(!!lvl(s,t))).join('');
}
function rememberCatalog10(){
 if(modal.hidden||state.journey)return;
 const book=modal.querySelector('.craftBook');
 if(!book||book.owner10!==state)return;
 const v=ensureEconomy10(state);
 v.book={id:book.selected||'',group:book.group,ready:book.ready,query:$('craftSearch').value.replace(/[<>]/g,'').slice(0,64),
  qty:book.selected?book.qty:1,top:Math.max(0,Math.min(100000,$('craftList').scrollTop)),stations:stationKey10(state)};
 save();
}
function stockValue10(s,k){
 if(k==='embers')return s.hero.dust;
 if(['ore','bars','ink'].includes(k))return s.domain[k];
 return s[k]||0;
}
function outputRoom10(s,r){
 const [k,n]=Object.entries(r.output)[0];
 const limit=k==='lockpicks'?999:Number.MAX_SAFE_INTEGER;
 return Math.floor((limit-stockValue10(s,k))/n);
}
function craftLimit10(s,r){
 if(r.block||s.journey)return 0;
 if(!r.output)return 1;
 return Math.max(0,Math.min(batchLimit10,outputRoom10(s,r),...r.amounts.map(([,n,have])=>Math.floor(have/n))));
}
function quote10(s,r,qty){
 const amounts=r.amounts.map(([k,n,have])=>[k,n*qty,have]);
 const missing=amounts.find(([,n,have])=>n>have);
 const block=r.done||r.requires||(r.output&&qty>outputRoom10(s,r)?'Full':missing?shortage91(missing[0],missing[1]-missing[2]):'');
 return {...r,amounts,block,qty,max:craftLimit10(s,r),stamp:JSON.stringify([r.id,qty,r.level,r.c,r.output])};
}
// No loop of partial purchases. Check the entire quote before debiting any input.
function buyQuote10(s,r,qty,stamp){
 if(!r||!quantityValid10(r.id,qty)||s.journey)return false;
 r=workshopRecipes(s,r.id).find(candidate=>candidate.id===r.id);
 if(!r)return false;
 const q=quote10(s,r,qty);
 if(q.stamp!==stamp||q.block||qty>q.max)return false;
 if(!q.output||qty===1)return r.make();
 if(r.id==='ingot'){
  if(!refine(s,qty))return false;
  recordDeed(s,'Refined '+qty+' ingots');return true;
 }
 const cost=Object.fromEntries(q.amounts.map(([k,n])=>[k,n]));
 const [k,units]=Object.entries(q.output)[0];
 if(!pay(s,cost))return false;
 s[k]=(s[k]||0)+units*qty;
 return true;
}
function finishProject10(s,id,n){
 const p=s.economy10?.project;
 if(!p||p.id!==id)return;
 p.qty-=n;
 if(p.qty<=0)s.economy10.project=null;
}
function stationMake10(s,id){
 const r=workshopRecipes(s,id).find(x=>x.id===id);
 if(!r||activeService()!==r.site||!buyQuote10(s,r,1,quote10(s,r,1).stamp))return false;
 finishProject10(s,id,1);return true;
}
function materialName10(k){return ledger4[k]?.[0]||({embers:'Embers',potion:'Tonic',lockpicks:'Pick'})[k]||k}
function materialSource11(k){
 if(k==='ore')return 'Frontiers · Clear for +1 per risk';
 if(k==='steel')return 'Briarwood · Clear for +1';
 if(k==='bars')return 'Smithy · 3 ore + 5 timber + 4 stone';
 return ledger4[k]?.[1]||(k==='embers'?'Break down gear':'');
}
function projectQuote10(s,recipes){
 const p=s.economy10?.project;
 if(!p||!validEconomy10(s))return;
 const r=(recipes||workshopRecipes(s,p.id)).find(x=>x.id===p.id);
 if(r)return quote10(s,r,p.qty);
}
function projectHint10(s,j){
 if(!s.economy10?.project||!j||j.wild&&j.expanse==null)return '';
 const r=projectQuote10(s);
 if(!r||r.done)return '';
 const saga=j.saga||j.commission;
 const standard=!j.wild&&!saga&&Number.isInteger(j.id)&&j.id>=0&&j.id<4&&j.expanse==null;
 const missing=r.amounts.filter(([,need,have])=>have<need).sort(([a],[b])=>Number(goods.includes(a))-Number(goods.includes(b)));
 if(j.expanse!=null){
  const i=j.expanse,tier=j.tier,first=!s.outlands?.[i];
  if(!Number.isInteger(i)||!regions23[i]||j.under43&&!halls43[i])return '';
  const known=Number.isInteger(tier)&&tier>=1&&tier<=5;
  const base=2+tier+i%3,bonus={ore:tier,steel:tier+Number(first),ink:first?3:1,gold:base};
  if(j.under43&&!s.under43?.includes(i))bonus.bars=1;
  bonus[goods[i%4]]=(bonus[goods[i%4]]||0)+2*base;
  for(const [k,need,have] of missing){
   if(!Object.hasOwn(bonus,k))continue;
   return 'Project · '+materialName10(k)+' ×'+(need-have)+' needed'+(known?' · '+(goods.includes(k)?'≥':'+')+bonus[k]+' on clear':'');
  }
  return '';
 }
 for(const [k,need,have] of missing){
  if(k==='ore'&&standard&&j.id===2&&!j.oath&&!j.trial)return 'Project · Iron ore · Hoist + guard + clear for 1';
  if(k==='steel'&&(standard||j.trial||j.legend||saga)||k==='ore'&&(saga||j.oath||j.trial)||k==='ink'&&(saga||standard))
   return 'Project · '+materialName10(k)+' ×'+(need-have)+' needed';
  if(goods.includes(k)&&standard)return 'Project · '+materialName10(k)+' ×'+(need-have)+' needed';
 }
 return '';
}
function projectReceipt10(s,j){
 const r=projectQuote10(s);
 if(!r)return '';
 const parts=[];
 for(const [k] of r.amounts){
  const delta=k==='steel'?j.steelEarned:k==='ore'?(j.ore||0)+Number(j.branch10?.choice===0&&j.branch10.paid):k==='ink'?j.insight:k==='bars'?Number(!!j.vaultBar43):j.loot?.[k];
  if(delta>0)parts.push(glyph(k)+'+'+delta);
 }
 return '<p class="projectReceipt10">'+glyph('anvil')+r.name+' ×'+r.qty+' · '+(r.block||'Ready')+' '+parts.join(' ')+'</p>';
}
function stockOverview10(){
 for(const entry of modal.querySelectorAll('.stockEntry')){
  const k=entry.dataset.good;
  const rate=state.town.reduce((n,b)=>n+(yields[b.t]===k?b.l:0),0);
  const sites=state.town.filter(b=>yields[b.t]===k);
  const rates=new Map();
  for(const b of sites){
   const period=rate239(state,b);
   rates.set(period,(rates.get(period)||0)+b.l);
  }
  const hint=rate?'Ready '+sites.reduce((n,b)=>n+ready(b),0)+'/'+sites.reduce((n,b)=>n+(typeof cap16==='function'?cap16(state,b):3*b.l),0)+' · '+sites.length+' '+(sites.length===1?'site':'sites')+' · '+[...rates].map(([period,n])=>'+'+n+' / '+period).join(' · '):({steel:'Realm clear · +1 to +4',ore:'Frontier clear · +1 per risk level',bars:'3 ore + 5 timber + 4 stone',ink:'Realm clear · +1'})[k];
  if(hint)entry.querySelector('span').insertAdjacentHTML('beforeend','<small class="rate10">'+hint+'</small>');
 }
}
function projectToolbar10(s,book,recipes){
 const target=projectQuote10(s,recipes);
 const tool=modal.querySelector('.projectTool10');
 tool.hidden=!target;
 if(!target){tool.innerHTML='';return}
 tool.innerHTML='<button type="button" data-project10="open" aria-label="Show project '+target.name+'">'+glyph('anvil')+'<span>'+target.name+' ×'+target.qty+'</span><b>'+(target.done?'Done':target.block?'Pinned':'Ready')+'</b></button>';
}
function projectControls10(r){
 const p=state.economy10?.project,on=p?.id===r.id&&p.qty===r.qty;
 const button=(verb,title,chosen,disabled)=>'<button type="button" data-batch10="'+verb+'" aria-pressed="'+chosen+'" '+(disabled?'disabled':'')+'>'+title+'</button>';
 const shortcut=Math.abs(r.qty-5)===1?'':button(5,'5',r.qty===5,r.max<5);
 const qty=r.output?button(r.qty-1,'−',false,r.qty<=1||!r.max)+'<b>'+r.qty+'</b>'+button(r.qty+1,'+',false,r.qty>=r.max)+shortcut+button('max','Max',r.max===r.qty,r.max<2):'';
 const bookmark='<i>'+iconLine('<path d="M7 4h18v25l-9-6-9 6Z" '+(on?'fill="currentColor"':'')+'/>')+'</i>';
 return r.done&&!on?'':'<div class="batch10">'+qty+'<button type="button" data-plan10="'+r.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Unpin project':'Pin project')+'">'+bookmark+(on?'Unpin':'Pin')+'</button></div>';
}
function projectCompare10(s,r){
 const p=r.pattern;
 if(!p)return '';
 const h=s.hero,kit=heroKit(s),id=p.id;
 const view={...s,hero:{...h,bag:r.done?h.bag:h.bag.concat({id,gem:-1,enchant:-1}),kits:h.kits.map(a=>({...a,wear:a.wear.slice()}))}};
 heroKit(view).wear[p.slot]=id;
 const compare=kit.wear[p.slot]===id?'Equipped':heroCompare(p,false,!!r.done);
 return '<details class="compare10"><summary>'+gearPortrait(view)+'<span>Compare · '+(heroCatalog[kit.wear[p.slot]]?.name||'Base gear')+'</span></summary>'+compare+'</details>';
}
function bindCatalog10(book){
 book.owner10=state;
 book.addEventListener('toggle',e=>{
  if(e.target.matches('.compare10')&&e.target.open)e.target.scrollIntoView({block:'nearest'});
 },true);
 modal.querySelector('.projectTool10').addEventListener('click',()=>{
  const p=state.economy10?.project;
  if(p&&book.owner10===state&&modal.contains(book)&&!modal.hidden&&!state.journey)craftCatalog('project-'+p.id);
 });
 book.addEventListener('click',e=>{
  const b=e.target.closest('[data-plan10],[data-batch10],[data-clear10]');
  if(!b||b.disabled||!book.contains(b)||!modal.contains(book)||modal.hidden||book.owner10!==state||state.journey)return;
  const id=book.selected,v=ensureEconomy10(state);
  if(b.hasAttribute('data-clear10'))return craftCatalog('clear');
  if(b.dataset.plan10===id&&id){
   if(v.project?.id===id&&v.project.qty===book.qty)v.project=null;
   else v.project={id,qty:book.qty};
  }else if(b.dataset.batch10&&id){
   const n=b.dataset.batch10==='max'?book.max:Number(b.dataset.batch10);
   if(!quantityValid10(id,n)||n>book.max&&n>1)return;
   book.qty=n;
  }else return;
  craftCatalog('qty-'+(id||''));
  save();
 });
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&document.querySelector('.craftBook'))rememberCatalog10();
});
// Use the same in-order import budget as the next successful settlement.
function wardForecast10(s){
 const w=s.wards7,stock=w.stock.slice();
 return w.lots.map((a,i)=>{
  if(!a)return null;
  const v=wardView7(s,i,a.job),source=grantKinds7[v.need];
  const imported=v.active&&!v.supply&&a.route&&stock[source]>0;
  if(imported)stock[source]--;
  const working=v.active&&(v.supply||imported),k=v.trade[4];
  return {...v,k,imported,working,units:working?v.yieldAmount*(['ink','ore'].includes(k)?1:2):0};
 });
}
function forecastPlacement10(s,p,peer){
 const town=s.town.slice(),old=town[p.index],next={...(old||{t:p.t,l:1}),x:p.x,z:p.z};
 town[p.index<0?town.length:p.index]=next;
 const changes=[];
 if(['tower','fortress'].includes(next.t)){
  const near=town.filter(b=>b!==next&&Math.hypot(next.x-b.x,next.z-b.z)<7);
  changes.push('Guarded roofs '+cityPulse(s).protectedSites+' → '+cityPulse({...s,town}).protectedSites+' · Radius 7');
  if(peer&&near.length)peer(near[0]);
 }
 // The granary has a strict radius. Wards use an inclusive radius.
 if(next.t==='farm'||next.t==='granary'){
  const paired=buildings=>buildings.filter(b=>b.t==='farm'&&buildings.some(a=>a.t==='granary'&&Math.hypot(a.x-b.x,a.z-b.z)<7)).length;
  const a=paired(s.town)*6,b=paired(town)*6;
  const neighbor=town.find(t=>t.t===(next.t==='granary'?'farm':'granary')&&Math.hypot(t.x-next.x,t.z-next.z)<7);
  if(neighbor&&peer)peer(neighbor);
  if(a!==b||neighbor)changes.push('Granary · Food '+(a===b?b:a+' → '+b)+' / saga win');
 }
 if(s.trim?.length){
  const trim=s.trim.filter(q=>Math.abs(p.x-q.x)>=1.5||Math.abs(p.z-q.z)>=1.5);
  const oldGold=2*roadNetwork(s),gold=2*roadNetwork({...s,town,trim});
  if(oldGold!==gold)changes.push('Roads · Gold '+oldGold+' → '+gold+' / saga win');
 }
 if(typeof placement174==='function'){const link=placement174(s,town,next,peer);if(link)changes.push(link)}
 if(!s.wards7?.lots.some(Boolean))return changes.join(' · ');
 const before=wardForecast10(s),after=wardForecast10({...s,town});
 after.forEach((v,i)=>{
  if(!v)return;
  const b=before[i],name=wardName7(i);
  if(peer&&v.local&&(v.site===next||v.host===next))peer(v.site===next?v.host:v.site);
  const adjacent=v.local&&(v.site===next||v.host===next);
  if(!adjacent&&v.units===b.units&&b.local===v.local&&b.active===v.active&&b.imported===v.imported)return;
  const reason=!v.active?v.cap?'Need workshop':'Need housing':!v.working?'Need '+v.service[1]:
   v.imported?'Import '+trades7[grantKinds7[v.need]][3]:v.local?'Near '+structures[v.host.t][0]:'No nearby home';
  const amount=b.units===v.units?String(v.units):b.units+' → '+v.units;
  changes.push(name+' · '+materialName10(v.k)+' '+amount+' / win · '+reason);
 });
 return changes.join(' · ');
}
function placementImpact10(s,p,issue){
 if(!p)return;
 const restore=preview?.userData?.adjacent10;
 if(restore)restore.visible=false;
 const mark=b=>{
  if(!preview||preview.children.length<6)return;
  let edge=preview.userData.adjacent10;
  if(!edge){
   // Borrow the footprint's border. No additional GPU resources survive the editor.
   edge=preview.userData.adjacent10=new T.Group();
   for(const bar of preview.children.slice(2,6))edge.add(bar.clone());
   preview.add(edge);
  }
  const size=b.t==='keep'?1.48:1.08;
  edge.scale.set(size,1,size);edge.position.set(b.x-p.x,.04,b.z-p.z);edge.visible=true;
 };
 if(issue){
  if(issue==='Too close to a building'){
   const other=plotBlocker15(s,p.x,p.z,p.index);
   if(other)mark(other);
  }
  return;
 }
 const txt=forecastPlacement10(s,p,mark),host=$('valid');
 if(!host||!txt)return;
 const msg=document.createElement('span');msg.className='impact10';msg.textContent=txt;
 if(host.textContent.includes('✓'))host.textContent='';
 host.append(msg);
}
function nextCargo10(s,n,c,job){
 const delta=orders9(s,n,c)[0]===job?2:1;
 const growth=Math.min(12,c.growth+delta);
 return growth===12?'Then choose heir':'Next · '+orders9(s,n,{...c,growth}).map(k=>trades7[k][0]).join(' / ');
}
