'use strict';
const specialIcon={health:'heart',power:'sword',hands:'helm',ink:'gem',alloy:'stone',ore:'stone',bars:'steel'};
const emblems={
 lock:'<rect x="6" y="13" width="20" height="16" rx="3"/><path d="M10 13V9a6 6 0 0 1 12 0v4M16 20v3"/>',
 rise:'<path d="M16 28V5M6 15 16 5l10 10"/>',
 move:'<path d="M3 16h26M16 3v26M8 11l-5 5 5 5M24 11l5 5-5 5M11 8l5-5 5 5M11 24l5 5 5-5"/>',
 style:'<path d="M4 27c6 0 2-7 9-7l3 3c-1 6-6 6-12 4ZM13 20 25 4q6-3 4 3L16 23Z"/>',
 check:'<path d="m5 17 7 7L27 8"/>'
};
const glyph=k=>['ore','bars','ink'].includes(k)&&typeof ledgerIcon==='function'?ledgerIcon(k):emblems[k]?'<i>'+iconLine(emblems[k])+'</i>':icon(specialIcon[k]||k);
function stockCount(k){return ['ink','ore','bars'].includes(k)?state.domain[k]:state[k]||0}
function materials(c,interactive=false){
 const names={...supplyNames,ink:'insight',ore:'ore',bars:'ingots'};
 return '<div class="materials">'+Object.entries(c).filter(([,n])=>n).map(([k,n])=>{
  const have=stockCount(k),ok=have>=n,word=names[k]||k;
  if(interactive)return '<button type="button" data-material239="'+k+'" data-cost239="'+n+'" aria-expanded="false" class="'+(ok?'enough':'short')+'" aria-label="'+have+' of '+n+' '+word+' · Sources">'+ledgerIcon(k)+'<small>'+word+'</small><b>'+short(have)+' / '+n+'</b></button>';
  return '<div class="'+(ok?'enough':'short')+'" aria-label="'+have+' of '+n+' '+word+'">'+glyph(k)+'<small>'+word+'</small><b>'+short(have)+' / '+n+'</b></div>';
 }).join('')+'</div>';
}
function buildingStats(t,l,site=t){
 const e=expansions[t],line=(pic,name,n)=>[pic,name,n];
 if(t==='manor')return [line('helm','Beds',beds161(t,l))];
 if(e)return [line(e[4],bonusName[e[4]]+(['health','power','hands'].includes(e[4])?'':' / saga'),l*e[5]),...(t==='mine'?[line('ore','Ore / saga',l)]:[])];
 if(yields[t])return [line(yields[t],supplyNames[yields[t]]+' / '+rate239(state,site),l),...(t==='house'?[line('heart','Health',4*l),line('helm','Beds',beds161(t,l))]:[])];
 return ({
  keep:[line('crown','Level cap',l),line('heart','Health',5*l),line('helm','Worker cap',keepCaps161[l])],
  tower:[line('sword','Hero attack',2*l)],forge:[line('fire','Gear level cap',l)],barracks:[line('sword','Attack',2*l)],
  abbey:[line('potion','Tonic healing',5*l)],stable:[line('wolf','Field speed',4*l+'%')],
  granary:[line('food','Food / harvest',l)],guild:[line('wood','Wood / win',2*l),line('stone','Stone / win',2*l)],
  garden:[line('food','Tonic cost',Math.max(1,8-l)),line('heart','Health',2*Math.max(0,l-7))]
 })[t];
}
function outputClock(i){
 const b=state.town[i],qty=ready(b);
 const cycle=batch239(state,b),wait=Math.ceil((cycle-Math.max(0,Date.now()-b.at)%cycle)/1000);
 if(state.jobs16&&!state.jobs16.classic&&qty)return icon(yields[b.t])+'Collect '+qty+(qty===cap16(state,b)?' · Full':' · Next '+Math.floor(wait/60)+':'+String(wait%60).padStart(2,'0'));
 return icon(yields[b.t])+(qty?'Collect '+qty:'Next · '+Math.floor(wait/60)+':'+String(wait%60).padStart(2,'0'));
}
function hallClock(){
 if(modal.hidden||document.hidden)return;
 for(const el of modal.querySelectorAll('.batch')){
  const i=+el.dataset.do.split(':')[1],b=state.town[i];
  el.innerHTML=outputClock(i);el.disabled=!ready(b);
  const bin=el.closest('.bin229');
  if(bin){
   const amount=ready(b),cap=cap16(state,b);
   bin.querySelector('progress').value=amount;
   bin.querySelector('[data-qty229]').textContent=amount+'/'+cap;
  }
 }
}
function roleGain(b){
 const {school,l}=b;
 if(!school&&l<3)return '';
 if(!school)return l===3?'<div class="roleGain">'+icon('helm')+'Unlock roles at level 4</div>':btn('station:ranks',icon('helm')+'Free role · Choose in Roles','roleGain freeRole15');
 const [pic,name,unit,when]=buildingRoles[school],now=roleValue(school,l),next=roleValue(school,Math.min(12,l+1));
 return '<div class="roleGain">'+icon(pic)+'<span>'+name+'<small>'+when+'</small></span><b>+'+now+(now<next?' → '+next:'')+' '+unit+'</b></div>';
}
function shortage91(k,delta){
 const names={...supplyNames,ore:'iron ore',bars:'ingots',embers:'embers'};
 return 'Need '+delta+' '+(names[k]||k);
}
function management(i,paid=false){
 const b=state.town[i],{t,l}=b,[name,pic]=structures[t],max=l===12;
 const upgrading=state.jobs16&&jobsHere16(state,b);
 const c={...price(t,l),bars:refineNeeded(b)},lock=lockReason(state,t,l);
 const missing=Object.keys(c).filter(k=>stockCount(k)<c[k]);
 const rail='<div class="lvRail">'+Array.from({length:12},(_,n)=>'<i class="'+(n<l?'lit':'')+'"></i>').join('')+'</div>';
 const shared=['forge','garden','granary'].includes(t)&&sumCount(state,t)>1;
 const best=shared?lvl(state,t):l;
 const now=buildingStats(t,best,b),after=max?now:buildingStats(t,Math.max(best,l+1),b);
 const stats=now.map(([k,label,v],n)=>'<div class="benefit">'+glyph(k)+'<span>'+label+'</span><b>'+v+'</b>'+(!max&&v!==after[n][2]?'<em>→</em><strong>'+after[n][2]+'</strong>':'')+'</div>').join('');
 const req=lock||(!missing.length?'':missing.includes('bars')?'Smelt ingots at the Smithy':missing.includes('steel')?'Clear dungeons for starsteel':shortage91(missing[0],c[missing[0]]-stockCount(missing[0])));
 const hint=lock.startsWith('Keepsakes')?'World · Wild lands':lock.startsWith('Highkeep')?'Current level '+lvl(state,'keep'):lock.startsWith('Trial stars')?'World · Local challenges':lock.startsWith('Districts')?'Build · Expand':lock.startsWith('Reach saga')?'World · Regional quests':lock.startsWith('Research')?'Academy':lock.startsWith('Finish chapter')?'Journal':'';
 const [benefit,nameLine,amount]=now[0],parts=nameLine.split(' / ');
 const trigger=yields[t]?'Every '+rate239(state,b):parts.length===1?'Permanent':expansions[t]?'Each saga win':t==='guild'?'Each dungeon win':'Each harvest';
 const help=!max&&req?'<div class="blocker">'+glyph(lock?'lock':'bag')+'<b>'+(lock.startsWith('Highkeep')?'Requires ':'')+req+(hint?'<small>'+hint+'</small>':'')+'</b></div>':'';
 stationView(i,'upgrade','<div class="station">'+
 (paid?'<div class="receipt" role="status">'+glyph('check')+'Level '+(l-1)+' → '+l+' · +30 XP</div>':'')+
 '<div class="stationArt">'+modelTile(t,b,i)+(!max?'<div class="rankPreview91" data-level="'+(l+1)+'">→'+modelTile(t,{...b,l:l+1},i)+'</div>':'')+'<span>'+glyph(benefit)+amount+' '+parts[0]+'<small class="useDetail260">'+trigger+'</small></span></div>'+
  (upgrading?upgradeCrew229(state,upgrading):'')+
  production229(state,i)+
  (typeof stationGuard229==='function'?stationGuard229(state,t,i):'')+
  (!upgrading?help:'')+
  '<div class="tierLine"><b>Level '+l+'</b>'+(!max?pinButton('b',i):'')+'<span>'+(max?'Mastered':'Level '+(l+1))+'</span></div>'+rail+
  (shared?'<small>Best level counts · '+best+'</small>':'')+stats+
 (upgrading?'':!max?'<h3>Stock / cost</h3>'+materials(c,true)+upgradeOffer229(state,b,i,req):'')+
 roleGain(b)+site174(state,t)+
 (typeof townPower179==='function'?townPower179(state,t):'')+
 '</div>');
 if(paid){
  const again=modal.querySelector('.station [data-do^="up:"]');
  if(again&&!again.disabled){
   again.disabled=true;
   setTimeout(()=>{if(again.isConnected)again.disabled=false},420);
  }
 }
}
function upgrades(filter='all'){
 const target=typeof siteTarget260==='function'?siteTarget260(state):null,counts={},sites=state.town.map((b,i)=>{
  const {t,l}=b,[name,pic]=structures[t],lock=lockReason(state,t,l);
  const active=state.jobs16&&jobsHere16(state,b);
  const rank=active?'working':l===12?'done':lock?'locked':refineNeeded(b)<=state.domain.bars&&canPay(state,price(t,l))?'ready':'cost';
  const marker={working:'helm',ready:'rise',locked:'lock',done:'check',cost:'bag'}[rank],goal=target===b;
  const id=sumCount(state,t)>1?' '+(counts[t]=(counts[t]||0)+1):'';
  const title=name+id,desc={working:'Upgrading',ready:'Ready',locked:lock,cost:'Supplies needed',done:'Mastered'}[rank];
  const role=b.school?icon(buildingRoles[b.school][0]):l>=4?icon('helm'):'';
  const flow=siteYield14(b);
  const gap=rank==='cost'&&Object.entries({...price(t,l),bars:refineNeeded(b)}).find(([k,n])=>stockCount(k)<n);
  const reason=active?'<time data-clock16="'+active.id+'">'+etaJob16(active)+'</time>':rank==='locked'?lock.startsWith('Highkeep ')?glyph('crown')+lock.slice(9):lock.replace('Finish chapter ','Ch.'):gap?'Need '+glyph(gap[0])+(gap[1]-stockCount(gap[0])):rank==='ready'?'Upgrade':'Max';
  const roleName=b.school?buildingRoles[b.school][1]:role?'Free role':'';
  return {rank,html:btn('inspect:'+i,'<span class="siteMark">'+modelTile(t,b,i)+'<b>'+l+'</b></span><b>'+title+flow+'</b><small class="reason9">'+glyph(marker)+reason+'</small>'+(role?'<em class="siteRole">'+role+'</em>':''),'site '+rank+(goal?' tracked':''),title+', level '+l+(yields[t]?', produces '+l+' '+yields[t]+' every '+rate239(state,b):'')+', '+desc+(role?', '+roleName:''))};
 });
 const legend=[['all','crown','All'],['ready','rise','Ready'],['cost','bag','Missing'],['locked','lock','Locked']];
 const cards=sites.filter(v=>filter==='all'||v.rank===filter);
 const readyCount=sites.filter(v=>v.rank==='ready').length;
 const summary=readyCount?readyCount+' upgrades available':sites[0].rank==='locked'?lockReason(state,'keep',state.town[0].l):'No upgrades ready';
 panel('Upgrades','crown','<div class="buildingList9">'+pinnedGoal()+
 '<div class="hallFilter">'+legend.map(([id,k,n])=>btn('viewSites:'+id,n+(id==='ready'&&readyCount?' '+readyCount:''),id===filter?'active':'',id==='ready'?summary:n)).join('')+'</div>'+
 (cards.length?'<div class="sites">'+cards.map(v=>v.html).join('')+'</div>':'<div class="review15"><b>'+(!readyCount?summary:'No matches')+'</b>'+(filter==='ready'?'<div class="sites">'+(sites.find(v=>v.rank==='cost')||sites[0]).html+'</div>':'')+btn('viewSites:all','All buildings','cta')+'</div>')+'</div>',false);
 if(typeof mountWards7==='function')mountWards7(modal);
 if(typeof mountPaths8==='function')mountPaths8(modal);
 if(typeof arrangeHall9==='function')arrangeHall9(modal);
 if(typeof worksNav13==='function')worksNav13(state,modal);
 layoutHall14(modal);
 if(typeof peopleStrip209==='function')peopleStrip209();
 townLedger240();
}
function makePlayClock(){
 let previous,owner;
 return (s,t,stop=false)=>{
  const dt=Math.floor(t-previous);
  if(owner===s&&dt>0&&dt<=45000)s.activeMs=Math.min(Number.MAX_SAFE_INTEGER,(s.activeMs||0)+dt);
  previous=t;owner=stop?null:s;
 };
}
const playClock=makePlayClock();
for(const event of ['pointerdown','pointerup','keydown'])document.addEventListener(event,()=>{if(!document.hidden)playClock(state,performance.now())},{passive:true});
function verdictPanel(){
 if(!state.boss||state.chapter<9)return '';
 if(state.verdict)return '<div class="benefit">'+icon(state.verdict==='watch'?'shield':'quest')+(state.verdict==='watch'?'Orrek guards the ferry · +18 health':'The families know the truth · +2 insight / saga')+'</div>';
 return '<h3>Orrek broke the dam</h3><small>Choose once. His sentence stands.</small><div class="split">'+
 cta('judgment:watch',icon('shield')+'River duty<br>+18 HP','')+cta('judgment:witness',icon('quest')+'Testify<br>+2 insight / saga','')+'</div>';
}
function taskRibbon(){
 const a=activeQuest(state);
 return '<div class="currentTask">'+icon(a.pic)+'<b>'+(a.ready?'Reward ready':a.title)+'</b></div>';
}
function compactGuide(){
 return [['map','City view','Drag to pan. Pinch to zoom. Twist two fingers to rotate.'],['build','Build','Choose a plan. Tap clear land, then Place.'],['crown','Upgrade','Tap a roof. Green arrows mean ready.'],
  ['anvil','Craft','Search by item or building. Locks show what you need.'],
  ['codex','Research','Build an Academy. Follow a path to unlock recipes.'],
  ['quest','Journal','Follow the star. For investigations, open World › Quests › Side quests.'],
  ['bag','Hero','Drag gear onto your hero. Tap to compare.'],
  ['shield','Defend','Kingdom › Border towns. Match defenders to attackers before resolving the wave.'],['map','Explore','Drag to walk. Search beyond the mist.'],['axe','Auto Run','Fights guards, takes basic chest loot and explores rooms. Bosses are yours.'],['chest','Gather','Supplies only. Open locks yourself for extra gold.'],['sword','Strike','Hold to attack. Dodge when red flashes.'],['chest','Claim','Claim chapters in Journal. Side rewards arrive automatically.']].map(([pic,name,msg])=>'<div class="benefit">'+icon(pic)+'<div><b>'+name+'</b><small>'+msg+'</small></div></div>').join('');
}
function pinButton(kind,i){
 const marked=state.targetPlan===kind+':'+i;
 const [type,id]=(state.targetPlan||'').split(':');
 const previous=type==='b'?structures[state.town[id]?.t]?.[0]:studies[id]?.name;
 const label=marked?'Unpin':previous?'Replace '+previous:'Pin in Kingdom';
 return btn((kind==='b'?'pinSite:':'pinStudy:')+i,'<i>'+iconLine('<path d="M7 4h18v25l-9-6-9 6Z" '+(marked?'fill="currentColor"':'')+'/>')+'</i>'+label,'pinPlan',label);
}
function pinnedGoal(){
 if(!state.targetPlan||!validTarget(state))return '';
 const [kind,id]=state.targetPlan.split(':'),site=kind==='b';
 const b=state.town[id],q=studies[id];
 const [label,pic]=site?structures[b.t]:[q.name,q.pic];
 const c=site?{...price(b.t,b.l),bars:refineNeeded(b)}:{ink:q.ink,gold:q.gold};
 const block=site?lockReason(state,b.t,b.l):studyBlock(state,q);
 const needs=Object.keys(c).filter(k=>stockCount(k)<c[k]);
 return '<div class="pinned">'+icon(pic)+'<span><b>'+label+(site?' · '+(b.l+1):'')+'</b><small>'+
 (block&&needs.length?block+' · ':'')+(needs.length?'Need '+needs.map(k=>'<span>'+glyph(k)+(c[k]-stockCount(k))+'</span>').join(' '):block||'Ready ↑')+'</small></span></div>';
}

const stationInfo={
 keep:['quest','Charters'],forge:['fire','Forge'],alchemist:['potion','Brew'],market:['gold','Trade'],barracks:['sword','Train'],
 academy:['quest','Research'],council:['helm','Workers'],farm:['food','Bake'],quarry:['stone','Kiln'],carpenter:['wood','Tools']
};
function stationIndex(t){
 if(typeof t==='number')return t;
 const selected=modal.querySelector('.sitePanel')?.dataset.site;
 if(selected!==undefined&&state.town[selected]?.t===t)return +selected;
 return state.town.findIndex(b=>b.t===t&&b.l===lvl(state,t));
}
function stationView(id,tab,content,returnTo=''){
 const i=stationIndex(id),b=state.town[i];
 if(!b||state.journey)return;
 const service=stationInfo[b.t],tabs=[['upgrade','rise','Upgrade'],...(service?[['service',...service]]:[]),['ranks',b.school?buildingRoles[b.school][0]:'helm','Roles']];
 const [name,pic]=structures[b.t];
 const nav='<div class="stationTabs">'+tabs.map(([key,p,label])=>btn('station:'+key,glyph(p)+label,tab===key?'current':'')).join('')+'</div>';
 if(b.t==='market'&&tab==='service'&&typeof caravan42==='function')content=caravan42(state)+content;
 const frame=modal.querySelector('.sitePanel');
 if(frame&&+frame.dataset.site===i){
  for(const tool of modal.querySelectorAll('.headrow .schoolMenu15,.headrow .studyVault,.headrow .artsButton179'))tool.remove();
  const local=modal.querySelector('.headrow .hrBack,.headrow .siteBack');
  if(local) local.outerHTML=paneHistory.length>1?btn('goBack','‹','dvBack','Go back'):'';
  frame.dataset.mode=tab;
  frame.innerHTML=content;
  modal.querySelector('.stationTabs').outerHTML=nav;
  modal.firstChild.scrollTop=0;
 }else{
  panel(name,pic,'<section class="sitePanel" data-site="'+i+'" data-mode="'+tab+'">'+content+'</section>',false);
  modal.querySelector('header').insertAdjacentHTML('beforeend',nav);
 }
 modal.querySelector('.sitePanel').dataset.returnTo=returnTo||'';
 if((returnTo||tab==='remove')&&!modal.querySelector('.headrow .dvBack'))modal.querySelector('.headrow').insertAdjacentHTML('afterbegin',btn('goBack','‹','dvBack siteBack','Go back'));
}
function stationSelect(tab){
 const i=Number(modal.querySelector('.sitePanel')?.dataset.site),b=state.town[i];
 if(!b)return;
 if(tab==='upgrade')return management(i);
 if(tab==='ranks')return rankBook(i);
 const services={keep:council,forge:smithy,market,alchemist:brewHouse,barracks:trainingPanel,academy:researchHall,council:works};
 if(services[b.t])services[b.t]();else stationView(i,tab,stationRecipes(b.t));
}
const tonicHealing=s=>45+5*lvl(s,'abbey')+10*bellRank(s,3)+4*heroTraining(s,4,0)+3*heroStats(s).sets[4]+(typeof bondPower13==='function'?bondPower13(s,1):0);
function craftLine(t){
 const s=state,[name,pic]=crafts[t],c=craftCost(s,t),tonic=t==='potion';
 const full=!tonic&&s[t]>=12,locked=!tonic&&s[t]>=lvl(s,'forge');
 const step=t==='blade'?6:18;
 const boost=tonic?'+'+tonicHealing(s)+' HP':
  '+'+s[t]*step+(full?'':' → '+(s[t]+1)*step)+(t==='blade'?' ATK':' HP');
 const label=full?'Mastered':locked?'Smithy level '+(s[t]+1):tonic?'Brew 1':t==='blade'?'Improve weapon':'Improve armor';
 return '<section class="craftRow"><div>'+icon(pic)+'<b>'+name+(tonic?' · '+glyph('bag')+s[t]+' owned':s[t]?' · Lv '+s[t]:'')+'</b><small>'+boost+'</small></div>'+
 (full||locked?'':materials(c))+cta('craft:'+t,locked&&!full?glyph('lock')+label:label,'primary',locked||!canPay(s,c))+'</section>';
}
function brewHouse(){
 stationView('alchemist','service',craftLine('potion')+(lvl(state,'garden')?'<div class="benefit">'+icon('food')+'Herb garden · -'+Math.min(7,lvl(state,'garden'))+' food</div>':'')+stationRecipes('alchemist'));
}
const pickCost={wood:3,stone:2,gold:4};
function forgePick(s){
 if(s.journey||!lvl(s,'forge')||s.lockpicks>=999||!pay(s,pickCost))return false;
 s.lockpicks=(s.lockpicks||0)+1;
 return true;
}
function smithy(){
 const s=state,d=s.domain,cap=Math.min(Math.floor(d.ore/3),Math.floor(s.wood/5),Math.floor(s.stone/4));
 const shortage=d.ore<3?(3-d.ore)+' ore':s.wood<5?(5-s.wood)+' timber':(4-s.stone)+' stone';
 hrPage={...hrFresh(),site:'forge'};
 stationView('forge','service',forgeTabs(false)+btn('foundry15',glyph('bars')+'Foundry · '+d.bars+' ingots ↓','cta')+'<h3>Shared upgrades · All kits</h3>'+craftLine('blade')+craftLine('coat')+
 '<section class="craftRow"><div>'+icon('brassKey')+'<b>Tempered pick · '+(s.lockpicks||0)+'</b><small>One retry per lock</small></div>'+materials(pickCost)+cta('forgePick','Make 1 pick','primary',s.lockpicks>=999||!canPay(s,pickCost))+'</section>'+ 
 '<h3 id="foundry15">Foundry · '+d.bars+' ingots</h3>'+materials({ore:3,wood:5,stone:4})+
 '<div class="split">'+cta('smelt:1',cap?'Smelt 1':'Need '+shortage,'primary',!cap)+(cap>1?cta('smelt:'+cap,'Smelt '+cap,''):'' )+'</div>'+(cap>1?'<div class="review15"><b>'+cap+' ingots</b> '+glyph('ore')+(3*cap)+' '+glyph('wood')+(5*cap)+' '+glyph('stone')+(4*cap)+' · '+(d.ore-3*cap)+' ore left</div>':''));
 if(typeof mountDies6==='function')mountDies6(modal.querySelector('.sitePanel'));
 if(typeof mountMaster7==='function')mountMaster7(modal.querySelector('.sitePanel'));
}
function forgeTabs(patterns){
 return '<div class="stationTabs minor">'+btn('smith',icon('sword')+'Shared gear',!patterns?'current':'')+btn('hr:catalog',icon('helm')+'Equipment',patterns?'current':'')+'</div>';
}
function trainingTabs(active){
 return '<div class="stationTabs minor">'+[['train','Training'],['tree','Talents'],['bar','Arts']].map(([id,label])=>btn(id==='train'?'training':'hr:'+id,label,id===active?'current':'')).join('')+'</div>';
}
function stationRecipes(t){
 const available=artisanRecipes().filter(r=>r.site===t);
 const flow=r=>'<span class="recipeFlow">'+prices(r.c)+' → '+(r.out.potion?icon('potion')+r.out.potion+(r.out.potion===1?' tonic':' tonics'):prices(r.out))+'</span>';
 const locked=artisanRecipes(true).filter(r=>r.site===t&&!state.domain.known.includes(r.i)&&r.i%20===4).map(r=>{
  const q=studies[r.i];
  return '<div class="blocker">'+glyph('lock')+'<div><b>'+r.name+'</b>'+flow(r)+'<small>Academy · '+colleges[q.branch][0]+' 5 · '+glyph(q.pic)+q.name+'</small></div></div>';
 }).join('');
 return '<h3>Recipes</h3>'+locked+available.map(r=>btn('convert:'+r.i,'<b>'+({farm:'Bake',alchemist:'Brew',quarry:'Fire',carpenter:'Make'}[t]||'Trade')+' · '+r.name+'</b><small>'+flow(r)+'</small>','row cta recipe15','',!canPay(state,r.c))).join('');
}


// The catalog is a view of the workshops. Recheck live costs and ownership on every purchase.
function workshopRecipes(s=state,only=''){
 const h=s.hero,owned=new Set(h.bag.map(item=>item.id));
 const list=Object.keys(crafts).map(t=>{
  const tonic=t==='potion',step=t==='blade'?6:18;
  return {id:t,group:tonic?1:t==='blade'?2:3,site:tonic?'alchemist':'forge',level:tonic?1:s[t]+1,
   name:crafts[t][0],pic:crafts[t][1],c:craftCost(s,t),done:!tonic&&s[t]>=12?'Mastered':'',
   effect:tonic?'+'+tonicHealing(s)+' HP · '+s.potion+' in bag':'All kits · +'+step+(t==='blade'?' ATK':' HP')+' · Lv '+s[t]+(s[t]<12?' → '+(s[t]+1):''),
   output:tonic?{potion:1}:null,verb:tonic?'Brew':'Forge',make:()=>craft(s,t)};
 });
 list.push({id:'pick',name:'Tempered pick',pic:'brassKey',group:1,site:'forge',c:pickCost,
  effect:'Lockpick · 1 retry per chest · '+(s.lockpicks||0)+' owned',done:s.lockpicks>=999?'Full':'',
  output:{lockpicks:1},verb:'Forge',make:()=>forgePick(s)});
 list.push({id:'ingot',name:'Iron ingot',pic:'bars',group:1,site:'forge',c:{wood:5,stone:4,ore:3},output:{bars:1},
  effect:'+1 ingot · '+s.domain.bars+' owned',verb:'Smelt',make:()=>{
   if(!refine(s,1))return false;
   recordDeed(s,'Refined 1 ingot');return true;
  }});
 for(const r of artisanRecipes(true)){
  if(only&&only!=='r'+r.i)continue;
  const q=studies[r.i],pic=Object.keys(r.out)[0],yieldName=pic==='potion'?'red tonic':supplyNames[pic];
  list.push({id:'r'+r.i,name:r.name,group:1,site:r.site,c:r.c,pic,output:r.out,
   effect:'+'+r.out[pic]+' '+yieldName+(pic==='potion'&&r.out[pic]>1?'s':''),
   study:q,need:s.domain.known.includes(r.i)?'':'Research · '+colleges[q.branch][0]+' / '+q.name,
   verb:'Make',make:()=>{
    if(!s.domain.known.includes(r.i)||!pay(s,r.c))return false;
    give(s,r.out);s.potion+=r.out.potion||0;return true;
   }});
 }
 for(const p of heroCatalog){
  if(only&&only!=='g'+p.id)continue;
  const need=heroRequirement(h,p),slot=p.slot?heroSlots[p.slot]:typeof style189==='function'&&style189(p)===6?'Crossbow':heroWeapons[p.weapon][0];
  list.push({id:'g'+p.id,name:p.name,group:p.slot===0?2:p.slot<6?3:4,site:'forge',pattern:p,
   c:{...heroRecipe(p),embers:heroEmbers(p)},effect:slot+' · '+hrShortStat(p)+' · '+heroRarities[p.tier],
   bonus:p.family+' pair · '+p.effect,done:owned.has(p.id)?'Owned':'',need,
   verb:'Forge',make:()=>heroChange(s,'make',p.id)});
 }
 return list.filter(r=>!only||r.id===only).map(r=>{
  const lv=lvl(s,r.site),station=structures[r.site][0],level=r.level||1;
  const siteLock=!lv?'Build '+station+' · '+(r.site==='market'?'Trade':'Industry'):lv<level?station+' Lv '+level:'';
  const amounts=Object.entries(r.c).filter(([,n])=>n).map(([k,n])=>[k,n,stockValue10(s,k)]);
  const shortfall=amounts.find(([,n,have])=>have<n);
  const requires=siteLock||r.need||'';
  const block=r.done||requires||(r.output&&outputRoom10(s,r)<1?'Full':shortfall?shortage91(shortfall[0],shortfall[1]-shortfall[2]):'');
  const study=r.study?colleges[r.study.branch][0]+' '+r.study.name:'';
  const role=r.pattern&&typeof style189==='function'?paths189[style189(r.pattern)]?.title:'';
  const terms=[r.name,role,station,r.site,r.effect,r.bonus,r.need,study,r.pic==='potion'?'potion':''].join(' ').toLowerCase().replace(/[’']/g,'');
  const secondNeed=siteLock&&r.study&&r.need?'<small class="craftBonus">'+r.need+'</small>':'';
  return {...r,station,amounts,terms,block,requires,secondNeed};
 });
}
function craftPortrait(r){const p=fitted12(r);return p?token12(p):glyph(r.pic)}
function craftPreview(r){
 const cost=r.done?'':'<div class="craftCosts">'+r.amounts.map(([k,n,have])=>{
  const word=materialName10(k);
  return '<button type="button" data-material239="'+k+'" data-cost239="'+n+'" data-have239="'+have+'" aria-expanded="false" class="'+(have<n?'short':'')+'" aria-label="'+have+' of '+n+' '+word+' · Sources">'+
   ledgerIcon(k==='embers'?'fire':k)+'<small>'+word+'</small><b>'+short(have)+'/'+n+'</b></button>';
 }).join('')+'</div>';
 const missing=r.amounts.find(([,need,have])=>need>have)?.[0];
 const hint=materialSource11(missing);
 const output=r.output&&r.qty>1?' · +'+Object.values(r.output)[0]*r.qty+' '+materialName10(Object.keys(r.output)[0]):'';
 const piece=fitted12(r),summary=craftOutcome15(r);
 const legacy=piece&&typeof regalia13!=='undefined'&&regalia13[piece.id];
 const role=piece&&typeof explain189==='function'?explain189(piece,state):'';
 return '<div class="craftBody10">'+(piece?bench12(piece)+(legacy?'':role):'')+'<div class="craftResult">'+(typeof favor9==='function'?favor9(r):'')+(piece?'':craftPortrait(r))+'<div><b>'+r.name+'</b><small>'+summary+'</small></div>'+
 (guideButton229(r.site)||'<span>'+icon(structures[r.site][1])+r.station+'</span>')+'</div>'+(r.bonus?'<small class="craftBonus">'+r.bonus+'</small>':'')+
 r.secondNeed+cost+(legacy?role:'')+(hint&&!r.done?'<small class="from10">'+materialName10(missing)+' · '+hint+'</small>':'')+
 '<div class="craftExtras10">'+projectCompare10(state,r)+projectControls10(r)+'</div></div>'+
 craftBlockers15(r)+cta('catalog:make-'+r.id,r.block?(r.done?glyph('check'):glyph('lock'))+r.block:r.verb+(r.output?.potion?' · +'+(r.output.potion*r.qty)+' '+(r.output.potion*r.qty===1?'tonic':'tonics'):(output||' · '+r.name)),'primary',!!r.block);
}
const craftGroups=[['All','chest'],['Supplies','food'],['Arms','sword'],['Armor','shield'],['Trinkets','gem']];
function craftCatalog(arg){
 if(state.journey||townEditor)return;
 if(!arg){
  panel('Craft','fire','<section class="craftBook"><div class="craftTools">'+
   '<div class="craftFinder"><input id="craftSearch" maxlength="64" type="search" autocomplete="off" aria-label="Find item or building" placeholder="Item, set or building">'+
   btn('catalog:stars','♡','craftStars11','Show favorites')+btn('catalog:ready',glyph('check')+'Ready','craftReady')+'</div>'+
   '<div class="craftFilters">'+craftGroups.map(([label,pic],i)=>btn('catalog:filter-'+i,icon(pic)+label)).join('')+'</div></div>'+
   '<div id="craftList"></div><div id="craftDetail" aria-live="polite"></div></section>',false);
  const book=modal.querySelector('.craftBook');
  modal.querySelector('header h2').insertAdjacentHTML('afterend','<div class="projectTool10" hidden></div>');
  bindCatalog10(book);
  const old=validEconomy10(state)&&state.economy10?.book;
  book.group=old?.group||0;book.ready=old?.ready||false;
  if(old&&old.stations===stationKey10(state)){book.resume=old;$('craftSearch').value=old.query}
  else if(old){book.group=0;book.ready=false}
  $('craftSearch').addEventListener('input',()=>craftCatalog('query'));
 }
 const book=modal.querySelector('.craftBook');
 if(!book||modal.hidden)return;
 const list=$('craftList'),detail=$('craftDetail'),input=$('craftSearch');
 const [op,value]=arg?.split('-')||[];
 if(op==='clear'||op==='project'||op==='stars'){input.value='';book.group=0;book.ready=false}
 book.stars=!!state.shell9?.favorites?.length&&(op==='stars'?!book.stars:!['clear','project','query','filter','ready'].includes(op)&&!!book.stars);
 input.placeholder=state.shell9?.favorites?.length?'Find recipe':'Item, set or building';
 const star=book.querySelector('.craftStars11');
 star.hidden=!state.shell9?.favorites?.length;
 star.setAttribute('aria-pressed',String(book.stars));star.textContent=book.stars?'♥':'♡';
 star.setAttribute('aria-label',book.stars?'Show all recipes':'Show favorites');
 if(op==='filter')book.group=Number(value);
 if(op==='ready')book.ready=!book.ready;
 if(op==='showlocked')book.ready=false;
 let recipes,matched;
 const match=()=>{
  const words=input.value.trim().toLowerCase().replace(/[’']/g,'').split(/\s+/);
  recipes=workshopRecipes();
  const favorites=state.shell9?.favorites;
  if(favorites?.length){
   const groups=new Set(favorites.filter(id=>id[0]==='r').map(id=>studies[+id.slice(1)].branch));
   const starred=r=>r.id[0]==='r'?groups.has(studies[+r.id.slice(1)].branch):favorites.includes(r.id);
   recipes.sort((a,b)=>Number(starred(b))-Number(starred(a))||
    (a.id[0]==='r'&&b.id[0]==='r'&&studies[+a.id.slice(1)].branch===studies[+b.id.slice(1)].branch?
     Number(favorites.includes(b.id))-Number(favorites.includes(a.id)):0));
  }
  matched=recipes.filter(r=>(!book.stars||favorites.includes(r.id))&&(!book.group||r.group===book.group)&&words.every(word=>r.terms.includes(word)));
  return book.ready?matched.filter(r=>!r.block):matched;
 };
 let items=match(),made;
 if(op==='make'){
  const r=items.find(item=>item.id===value);
  if(!r||book.selected!==value||book.receipt===value||list.querySelector('details[open]'))return;
  if(!buyQuote10(state,r,book.qty,book.stamp))return craftCatalog('pick-'+value);
  smithStrike240(r.site);
  finishProject10(state,r.id,book.qty);
  book.receipt=r.id;
  save();screen();soundCue('gear');made={...r,qty:book.qty};
  items=match();
 }
 // A purchase can remove the item from Ready. Never arm a different button under the finger.
 const prior=book.selected||book.resume?.id;
 const hidden=book.ready&&prior&&!items.some(r=>r.id===prior)&&['ready','make',undefined].includes(op);
 const current=['pick','make','fav','qty','project','special'].includes(op)?items.find(r=>r.id===value)||(op==='fav'?items[0]:null):
  hidden?null:(!arg&&items.find(r=>r.id===book.resume?.id))||items[0];
 if(op!=='make')book.receipt=null;
 const n=op==='project'?state.economy10?.project?.qty:op==='qty'||(op==='fav'||op==='special')&&current?.id===value?book.qty:!arg?book.resume?.qty:1;
 book.qty=current&&quantityValid10(current.id,n)?n:1;
 book.selected=current?.id;
 projectToolbar10(state,book,recipes);
 book.querySelector('.craftReady').innerHTML=glyph('check')+' Ready '+matched.filter(r=>!r.block).length;
 book.querySelector('.craftReady').setAttribute('aria-pressed',book.ready);
 book.querySelectorAll('.craftFilters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===book.group));
 if(op!=='pick'&&op!=='qty'){
  const top=op==='make'?list.scrollTop:!arg&&book.resume?book.resume.top:0;
  const render=r=>btn('catalog:pick-'+r.id,craftPortrait(r)+'<b>'+r.name+'</b>'+
   '<span>'+(r.done?glyph('check'):r.block?glyph('lock'):glyph('rise'))+'</span>',
   'craftTile'+(r.block?'':' canMake'),r.name+' · '+r.station+' · '+(r.block||'Ready'));
  list.innerHTML=items.length?(typeof batches9==='function'?batches9(items,render):items.map(render).join('')):
   '<div class="craftEmpty">'+(book.ready&&matched.length?cta('catalog:showlocked','Show locked '+(input.value.trim().toLowerCase()==='bow'?'bows':'recipes')+' · '+matched.length):'No matching recipes'+cta('catalog:clear','Show all'))+'</div>';
  list.scrollTop=top;
 }
 list.querySelector('.craftTile[aria-pressed="true"]')?.removeAttribute('aria-pressed');
 if(current)list.querySelector('[data-do="catalog:pick-'+current.id+'"]').setAttribute('aria-pressed','true');
 const quote=current&&quote10(state,current,book.qty);
 book.max=quote?.max;book.stamp=quote?.stamp;
 detail.innerHTML=(made?'<div class="craftReceipt">'+glyph('check')+made.name+' ×'+made.qty+(made.pattern?' · In bag':' crafted')+'</div>':'')+
  (quote?craftPreview(quote):hidden&&items.length?'<small>Pick a ready recipe</small>':'');
 if(quote&&fitted12(quote))mountBench12(fitted12(quote),detail);
 if(made&&quote&&!quote.block){
  const pay=detail.querySelector('.cta');
  pay.dataset.do='catalog:pick-'+current.id;pay.textContent='Plan another';
 }
 if(!book.stars&&typeof mountDies6==='function'&&!list.querySelector('.runes6')&&(!book.group||book.group===4)&&(!book.ready||dies6.some((_,i)=>dieRecipe6(state,i).ready&&!state.craft6?.made.includes(i)))&&(!input.value.trim()||('runes smithy forge '+dies6.map(d=>d[0]).join(' ')).toLowerCase().includes(input.value.trim().toLowerCase())))mountDies6(list);
 if(!book.stars&&typeof mountMaster7==='function'&&state.wards7&&!book.ready&&(!book.group||book.group===4)&&(!input.value.trim()||('masterworks legendary smithy '+masterworks7.map((t,i)=>[t[0],heroCatalog[masterId7(i,0)].name,heroCatalog[masterId7(i,1)].name].join(' ')).join(' ')).toLowerCase().includes(input.value.trim().toLowerCase())))mountMaster7(list);
 detail.scrollTop=0;
 if(!input.value&&!book.group&&op!=='pick'&&op!=='qty'){
  list.append(...list.querySelectorAll('.runes6,.relics7'));
 }
 if(op==='project'||!arg&&!book.resume)list.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
}
