'use strict';
// One description feeds the map, route comparison, travel and the expedition ledger.
const purposes11={
 best:['map','For you','Tracked goals and fresh routes'],
 steel:['steel','Starsteel','Forge weapons and armor'],
 ore:['ore','Iron ore','3 ore → 1 ingot at the Smithy'],
 ink:['ink','Insight','Spend at the Academy to discover skills'],
 keepsake:['gem','Keepsakes','Three unique finds for your Highkeep'],
 tale:['quest','Stories','Follow a silver pennant or investigate a tale']
};
const verbs11={
 tracks:['wolf','Read 3 tracks'],fires:['fire','Light 3 lanterns'],shelter:['citadel','Reach 3 shelters'],
 vents:['fire','Quench 3 vents'],stars:['gem','Read 3 signs'],cleanse:['potion','Cleanse 3 springs'],
 rescue:['heart','Guide a survivor'],ore:['stone','Mine 3 seams'],mirror:['gem','Turn 3 prisms'],
 seals:['brassKey','Unseal 3 relics'],siege:['shield','Seize 3 posts'],sluice:['map','Drain 3 locks'],hunt:['sword','Defeat 3 guards']
};
const zoneSteps11=['Find the brass key → defeat the Pack Leader','Find the key → solve the four seals','Find the key → light every brazier','Find the key → defeat Orrek'];
function tripSpec11(s,key,tier,below=false){
 const [kind,k]=key.split(':'),n=+k,t=routeInfo(key,s);
 const h={key,...t,gate:0};
 if(kind==='zone')return {...h,gate:zones[n][3],j:{id:n},pic:['wolf','brassKey','fire','sword'][n],goal:missionTitle41({id:n,rooms:true}),step:zoneSteps11[n],earn:{steel:steelYield({id:n})},style:'Dungeon'};
 if(kind==='wild'){
  const a=wildRegions[k],first=!s.explorations?.[k],keepsake=wildKeys.includes(k);
  return {...h,gate:a.route?2:0,j:{wild:k},goal:a.motto,step:a.motto,pic:a.pic,style:a.route?'Trail':'Wilderness',keepsake,first,
   gift:a.gift,earn:{...(a.route&&first?{ink:2}:{}),xp:first?95:40}};
 }
 const meta=regions23[n],first=!s.outlands?.[n],risk=tier||t.risk;
 const [pic,task]=verbs11[meta.job];
 return {...h,risk,j:{expanse:n,tier:risk,under43:below},goal:meta.title,step:task+' → defeat the boss',pic,
  style:below?'Underpass':'Frontier',gift:meta.gift,first,earn:{steel:risk+Number(first),ore:risk,ink:first?3:1,xp:25*risk}};
}
// Record bounded observations only. A repeated journey alone cannot tell us why a person played it.
function style11(j){
 if(j.watch13)return 'watch/'+j.watch13.duty+'/'+j.watch13.rule;
 if(j.survey13)return 'works/'+j.survey13.id;
 if(j.saga)return 'saga/'+j.saga.kind;
 if(j.tale11?.follow||j.tale11?.resolved)return 'tale/'+tales11[j.expanse][1];
 if(j.expanse!=null)return (j.under43?'below/':'land/')+regions23[j.expanse].job;
 if(j.hunt)return 'hunt';
 if(j.wild)return 'wild/'+j.wild;
 return (j.trial?'trial/':j.oath?'oath/':j.legend?'legend/':'zone/')+j.id;
}
function startItinerary11(s,j){
 if(j.itinerary11||!Object.hasOwn(trailTable,trailKey(j)))return;
 const list=s.log11||[],key=trailKey(j);
 const same=list[0]?.style===style11(j);
 const required=missionCredit(s,j)&&activeQuest(s).areas?.length===1&&activeQuest(s).areas[0]===key;
 const offer=suggest10(s),target=offer>=0?'land:'+offer:'';
 const kind=!same?'change':required?'tracked':j.expanse!=null&&offer<0?'no lead':'repeat';
 const orders=typeof matchingGoals41==='function'?matchingGoals41(s,j).filter(g=>g.order&&!g.done).map(g=>g.key):[];
 j.itinerary11={start:s.activeMs||0,xpBefore:s.xp,kind,target,...(orders.length?{orders}:{})};
 if(audit10.enabled)note10('departure',key+' '+kind,j);
}
function validItinerary11(s){
 const validOrders=a=>a===undefined||Array.isArray(a)&&a.length<=4&&new Set(a).size===a.length&&a.every(k=>typeof orderId41==='function'&&orderId41(k));
 const ticket=v=>v&&validOrders(v.orders)&&['change','tracked','no lead','repeat'].includes(v.kind)&&
  (v.target===''||typeof v.target==='string'&&v.target.startsWith('land:')&&Object.hasOwn(trailTable,v.target));
 const m=s.journey?.itinerary11;
 if(m?.xpBefore!==undefined&&(!Number.isSafeInteger(m.xpBefore)||m.xpBefore<0||m.xpBefore>s.xp))return false;
 if(m!==undefined&&(!ticket(m)||!Number.isSafeInteger(m.start)||m.start<0||m.start>(s.activeMs||0)))return false;
 return s.log11===undefined||Array.isArray(s.log11)&&s.log11.length<=32&&s.log11.every(r=>ticket(r)&&typeof r.key==='string'&&Object.hasOwn(trailTable,r.key)&&
  (r.awards===undefined||typeof r.awards==='string'&&/^[01]{1,4}$/.test(r.awards)&&r.awards.length===r.orders?.length)&&(r.mission===undefined||typeof r.mission==='string'&&r.mission.length<=64)&&(r.xp===undefined||Number.isSafeInteger(r.xp)&&r.xp>=0)&&typeof r.style==='string'&&/^[a-z0-9/]{1,36}$/i.test(r.style)&&Number.isSafeInteger(r.seconds)&&r.seconds>=0&&[0,1,2,3].includes(r.result));
}
function endItinerary11(s,j,fell){
 const ticket=j.itinerary11;
 if(!ticket||j.road)return;
 const {start,kind,target}=ticket,seconds=Math.max(0,Math.floor(((s.activeMs||0)-start)/1000));
 // Include direct grants from investigations and mastery in the trip total.
 if(ticket.xpBefore!==undefined)j.xp=s.xp-ticket.xpBefore;
 const list=s.log11??=[];
 const awards=ticket.orders?.map(k=>s.jobs41?.done.includes(k)?1:0).join('');
 list.unshift({...(ticket.orders?{orders:ticket.orders,awards}:{}),key:trailKey(j),style:style11(j),seconds,kind,target,mission:typeof goalReceipt15==='function'?goalReceipt15(s,j):undefined,xp:j.xp,result:fell?0:j.tale11?.resolved?3:victoryKind(j)?2:1});
 if(list.length>32)list.length=32;
 delete j.itinerary11;
}
function travelLedger11(s){
 if(!s.log11?.length)return '';
 const list=s.log11;
 return '<details class="ledger11"><summary>'+icon('map')+'Recent journeys · '+list.length+'</summary>'+list.map(r=>{
  const name=routeInfo(r.key,s).name;
  const result=['Fell','Returned','Victory','Case solved'][r.result];
  const paid=r.awards?r.orders.map((k,i)=>'<small>'+(r.awards[i]==='1'?'✓ ':'× ')+escapeVale(orderGuide41(s,k).title)+'</small>').join(''):'';
  const receipt=r.mission?'<small>'+escapeVale(r.mission)+' · '+(r.result>=2?'✓':'Missed clear')+(Number.isSafeInteger(r.xp)?' · +'+r.xp+' XP':'')+'</small>':'';
  return '<div class="ledgerEntry11"><b>'+escapeVale(name)+receipt+paid+'</b><span>'+result+'</span><time>'+Math.floor(r.seconds/60)+'m '+r.seconds%60+'s</time></div>';
 }).join('')+'</details>';
}
function specialTrip11(s,filter){
 const g=activeQuest(s);
 if(filter==='tale')return '<div class="special11">'+badge15('quilt')+'At home · World → Tales<small>'+caseNames.map((title,i)=>casePlaces[i]+' · '+(caseGuide(s,i).done?'Solved':(75+25*i)+' XP')).join('<br>')+'</small></div>';
 if(filter!=='best')return '';
 if(guides41(s).some(q=>q.key==='pale')){
  const t=routeInfo('zone:0',s);
  return '<button type="button" class="pick11 '+(g.key==='pale'?'featured11':'pinned17')+'" data-do="wolf11">'+icon('wolf')+'<span><strong>'+(g.key==='pale'?'★':'◇')+' Hunt the Pale King</strong><small>Read tracks → defeat the white wolf</small><b>Pale Fang · +4 attack · 65 XP</b></span><em>'+t.seconds+'s<br>Boss</em></button>';
 }
 if(g.tool)return '<div class="special11">'+escapeVale(g.title)+'<small>'+escapeVale(g.where)+' · '+escapeVale(g.progress)+'</small></div>';
 return '';
}
function wolfChoice17(s,primary,optional=false){
 const mark=optional?'Optional':primary?'◆ Tracked':'◇ Also tracked';
 return '<div class="hunt17 '+(primary?'lead17':'side17')+'">'+icon('wolf')+'<div><small>'+mark+' · Special hunt</small><strong>Hunt the Pale King</strong><small>Read tracks → slay the white wolf</small><b>+65 XP · '+(s.hunts?'Pale Fang owned':'Pale Fang +4 attack')+'</b></div></div>';
}
function wolfPreview11(){
 const a=atlas23,f=a.find11,chart=modal.querySelector('.cvChart');
 if(!chart||state.chapter<2||state.journey)return;
 if(f&&!f.reading){f.scroll=chart.querySelector('.pickList11').scrollTop;f.reading=true}
 const t=routeInfo('zone:0'),key='zone:0',fromBriar=a.selection===key&&!!chart.querySelector('.worldSheet[data-destination="zone:0"]');
 chart.querySelector('.worldSheet')?.remove();
 a.selection=null;
 const wolf=monster(0,0,0,true,state.hunts+1);
 const head='<div class="worldHead">'+(fromBriar?btn('backHunts17','‹','round','Back to Briarwood'):f?btn('dismissWorld','‹','round','Back to trips'):'')+'<h2>The Pale King</h2><span class="routeTag">Road '+t.risk+'/5</span>'+btn('exitFind11','×','round','Dismiss')+'</div>';
 const combat='<div class="foe14">'+icon('wolf')+'<span>Boss</span>'+icon('heart')+wolf.hp+' HP '+icon('sword')+wolf.damage+' attack</div>';
 const aim='<div class="aim11"><div><small>Briarwood · Special hunt</small><strong>Read tracks → find the key → slay the white wolf</strong></div></div>';
 const payment='<div class="atlasFacts pay11"><span>On victory</span><b>'+ledgerIcon('steel')+'+4 Starsteel · +65 XP</b></div><div class="why11">'+(state.hunts?'Pale Fang already owned':'Pale Fang · permanent +4 attack')+'</div>';
 chart.insertAdjacentHTML('beforeend','<section class="worldSheet frame wolfSheet11">'+head+'<div class="atlasScroll91">'+journeyMark(state,{legend:true,id:0})+orderNotice15(state,{legend:true,id:0})+aim+combat+payment+packPreview(key)+'</div><div class="split">'+cta('startHunt',icon('map')+'Prepare hunt · '+t.seconds+'s')+'</div></section>');
}
function mapRoad11(s,g){
 const i=lampIndex11(g.key);
 if(i<0)return '';
 const [key,n,name]=lanterns11[i];
 if(lampLit11(s,g.key))return netLamp15(s,i);
 if(!g.j.wild)return s.explorations?.[key]&&!g.j.under43?netLamp15(s,i):'';
 return netLamp15(s,i)+'<small>'+(s.explorations?.[key]?'Next':'Explore here first, then')+' · '+regions23[n].name+' · '+lanterns11[i][4]+' · Return alive</small>';
}
function questPay11(s,g){
 if(g.done||g.lock)return '';
 if(g.guard)return g.xp+' XP';
 if(g.order)return g.xp+' XP · 1 seal';
 const id=g.key;
 return ({pale:'65 XP · +4 attack',moon:'85 XP · +15 health',bells:'Stars · 6 steel on clear'})[id]||(/^case[0-2]$/.test(id)?((typeof caseXP270==='function'?caseXP270(s,Number(id.slice(4))):75+25*Number(id.slice(4))))+' XP':'');
}
function travelAim11(j){
 if(j?.vale280)return valeStories280[j.vale280.id].goal;
 if(j.tale11?.follow)return tales11[j.expanse][0]+' · Silver pennant';
 if(j.saga||j.trial||j.legend||j.oath||j.hunt)return missionTitle41(j);
 if(typeof roadLead14==='function'){
  const lead=roadLead14(state,j);
  if(lead)return lead;
 }
 const g=tripSpec11(state,trailKey(j),j.tier,j.under43);
 return j.expanse!=null?g.step:j.wild?g.goal:missionTitle41(j);
}
function optional11(s,i,lead,story){
 const river=typeof riverMark7==='function'?riverMark7(s,i):'';
 const focus=s.trace9?.focus===i||s.trace9?.relay===i;
 const prioritise=atlas23.find11?.filter==='tale';
 const offers=(focus||prioritise?'':lead)+(prioritise?'':story);
 return (focus||prioritise?lead:'')+river+(offers?'<details class="side11"><summary>'+badge15('pennant')+(s.tales11?.[i]?'Optional · '+benefit11(s.tales11[i],i):'Optional · Silver pennant +30 XP')+'</summary>'+offers+'</details>':'');
}
function prize11(g,filter){
 const k=filter&&g.earn[filter]?filter:'';
 return Object.entries(g.earn).filter(([id])=>!k||id===k).map(([id,n])=>'<span data-earn11="'+id+'" data-amount="'+n+'">'+(id==='xp'?'':ledgerIcon(id))+'+'+n+' '+({xp:'XP',steel:'Starsteel',ore:'iron ore',ink:'insight'})[id]+'</span>').join('');
}
function tripLabel11(g){
 return g.style+(g.keepsake?(g.first?' · New keepsake':' · Keepsake owned'):g.j.expanse!=null?(g.first?' · First clear':' · Return'):'');
}
function tripFacts11(s,g,tracked,alongside=false){
 const j=g.j,i=j.expanse,land=i!=null,wild=!!j.wild;
 const matches=matchingGoals41(s,j);
 const target=matches.some(x=>x.title.toLowerCase()===g.goal.toLowerCase());
 const effect=land?(g.first?'Unlock ':'Owned · ')+g.gift+' · '+relicEffect(i):g.keepsake?(g.first?g.gift+' · Highkeep upgrade':g.gift+' already owned'):wild?(g.first?'New · ':'Owned · ')+g.gift:'Starsteel for equipment';
 const hint=typeof projectHint10==='function'&&projectHint10(s,j);
 const lead=!wild&&!land&&typeof branchLead11==='function'&&branchLead11(s,j.id);
 const paired=j.id===0&&s.chapter>=2&&guides41(s).some(q=>q.key==='pale');
 const label=target&&!wild&&!land?'Find the brass key':g.step;
 const foe=!wild&&!land&&(j.id===0||j.id===3)?monster(j.id,0,0,true,0):null;
 const power=foe?'<div class="foe14">'+icon('sword')+'<strong>'+foe.hp+' HP · '+foe.damage+' attack</strong></div>':'';

 const selected=land&&!j.under43&&atlas23.find11?.filter==='tale';
 const tale=selected?'<div class="aim11 primaryTale11">'+badge15('pennant')+'<div><strong>'+tales11[i][0]+'</strong><small>Silver pennant · '+(s.tales11?.[i]?benefit11(s.tales11[i],i):rule11[tales11[i][1]]+' · +30 XP')+'</small></div></div>':'';
 return tale+(selected&&typeof innPreview14==='function'?innPreview14(s,i):'')+tracked+orderNotice15(s,j)+'<div class="aim11">'+(g.keepsake?badge15(g.j.wild,!g.first):icon(paired?'brassKey':g.pic))+'<div><small>'+(selected||alongside?'Separate clear · ':'')+tripLabel11(g)+'</small><strong>'+escapeVale(label)+'</strong></div></div>'+power+
  '<div class="atlasFacts pay11"><span>On clear</span><b>'+prize11(g)+'</b></div>'+
  '<div class="why11">'+escapeVale(effect)+'</div>'+
  (hint?'<div class="project10">'+icon('anvil')+escapeVale(hint)+'</div>':'')+
  (lead?'<div class="why11">'+escapeVale(lead)+'</div>':'')+(land?'':mapRoad11(s,g));

}
function mapChoices11(s){
 return Object.keys(trailTable).filter(k=>!k.startsWith('saga:')).map(k=>tripSpec11(s,k)).filter(g=>s.chapter>=g.gate);
}
function pickTrips11(s,filter){
 const choices=mapChoices11(s).sort((a,b)=>a.risk-b.risk||a.seconds-b.seconds);
 if(filter==='keepsake')return choices.filter(g=>g.keepsake).sort((a,b)=>Number(b.first)-Number(a.first));
 if(filter==='tale')return storyOrder14(s,choices);
 if(filter!=='best')return choices.filter(g=>g.earn[filter]);
 const selected=[],add=g=>{if(g&&!selected.includes(g))selected.push(g)};
 if(typeof routeProjects13==='function')for(const g of choices)if(routeProjects13(s,g.key).length)add(g);
 for(const g of choices)if(missionCredit(s,g.j))add(g);
 for(const i of [s.trace9?.focus,s.trace9?.relay])if(i>=0)add(choices.find(g=>g.j.expanse===i));
 const plan=typeof projectHint10==='function'&&choices.find(g=>projectHint10(s,g.j));
 if(plan)add(plan);
 const nextLamp=choices.find(g=>g.j.expanse!=null&&lampQuest11(s,g.j.expanse));
 if(nextLamp)add(nextLamp);
 const pool=typeof variedTrips189==='function'&&s.recent189?.length?variedTrips189(s,choices):choices;
 if(pool!==choices){
  const fresh=pool.find(g=>g.risk<=Math.min(5,2+Math.floor(s.chapter/3)));
  if(fresh){
   fresh.rotation1810=true;
   if(selected.includes(fresh))selected.splice(selected.indexOf(fresh),1);
   selected.splice(1,0,fresh);
  }
 }
 const varied=suggest10(s);
 if(varied>=0)add(choices.find(g=>g.j.expanse===varied));
 for(const section of ['zone:','wild:','land:']){
  const options=pool.filter(g=>g.key.startsWith(section));
  add(options.find(g=>!g.known)||options[0]);
 }
 return selected;
}
function shortGoal11(s,g,type){
 if(type==='tale'&&typeof taleTitle11==='function')return taleTitle11(s,g.j.expanse)+' · '+(s.tales11?.[g.j.expanse]?benefit11(s.tales11[g.j.expanse],g.j.expanse):rule11[tales11[g.j.expanse][1]]);
 return g.j.expanse!=null?g.step:g.goal;
}
function toolTip11(s,filter){
 if(filter==='tale')return 'In the field · Look for a silver pennant or an inn.';
 if(['ink','ore','steel'].includes(filter))return (filter==='steel'?s.steel:s.domain[filter])+' held · '+purposes11[filter][2];
 if(filter!=='best')return purposes11[filter][2];
 const q=activeQuest(s);
 if(q.price)return 'Deliver materials in Journal';
 if(q.ready)return 'Reward ready · Claim in Journal';
 if(q.key==='pale')return 'Tracked hunt · Regular Briarwood gives no credit.';
 if(q.tool)return 'Special activity · Realm';
 if(q.areas?.length)return q.title+' · '+q.where;
 return 'Town goal · '+q.title+'. Travel is optional.';
}
function finder11(filter='best',reset=false){
 const chart=modal.querySelector('.cvChart'),a=atlas23;
 if(!chart||state.journey||!Object.hasOwn(purposes11,filter))return;
 const f=a.find11??={view:{mode:a.mode,scale:a.scale,offset:[...a.offset]},scroll:0};
 if(reset||filter!==f.filter)f.scroll=0;
 f.filter=filter;f.reading=false;
 const primary=activeQuest(state),special=specialTrip11(state,filter);
 const trips=pickTrips11(state,filter).filter(g=>filter!=='best'||primary.key!=='pale'||g.key!=='zone:0'||missionCredit(state,g.j));
 const best=filter==='best'?trips.findIndex(g=>questMatches161(state,primary,g.j)):-1;
 if(best>0)trips.unshift(trips.splice(best,1)[0]);
 const tiles=trips.map(g=>{
  const matches=matchingGoals41(state,g.j),on=matches.length>0,i=g.j.expanse;
  const lamp=filter==='best'&&i!=null&&lampQuest11(state,i);
  const offeredRisk=filter==='best'&&i!=null?suggestedTier13(state,i,g.risk):g.risk;
  const shown=offeredRisk===g.risk?g:tripSpec11(state,g.key,offeredRisk);
  const links=filter==='best'?stakes14(state,shown.j).filter(r=>r.eligible):[];
  const first=links[0],focus=matches.map(q=>q.title).join(' · ');
  const reason=filter==='best'?(g.rotation1810&&!on&&!first&&!lamp?'Change of pace':planReason15(state,g,on,first,lamp))+' · ':'';
  const also=['ink','ore'].includes(filter)&&g.earn.ore&&g.earn.ink?' · Also +'+(filter==='ore'?g.earn.ink+' insight':g.earn.ore+' ore'):'';
  const goal=filter==='best'&&focus?focus:first?links.map(r=>r.title+' · '+r.detail).join(' / '):lamp?lamp[4]:shortGoal11(state,g,filter);
  const why=filter==='best'&&on&&matches.some(q=>q.order)?orderPay14(matches):first?first.returnRule:lamp?lamp[2]+' · +40 XP':filter==='tale'?(state.tales11?.[i]?'✓ Settled':'Pennant · +30 XP'):filter==='keepsake'?(g.first?'Find ':'✓ ')+g.gift+' · Highkeep'+(g.first?' · +95 XP':' · Hunt +3 Starsteel'):'Clear · '+prize11(shown,filter==='best'&&i!=null?'ore':filter);
  return '<button class="pick11'+(first||on?' linked14':'')+'" data-do="see11:'+g.key+'">'+(filter==='keepsake'?badge15(g.j.wild,!g.first):first?glyph(first.pic):icon(g.key==='zone:0'?'brassKey':g.pic))+'<span><strong>'+(on?questMatches161(state,primary,g.j)?'★ ':'◇ ':'')+escapeVale(g.name)+'</strong><small>'+escapeVale(reason+goal)+'</small><b>'+why+also+'</b></span><em>'+g.seconds+'s<br>Risk '+offeredRisk+'<br><span class="prior14">'+routeStatus14(state,g)+'</span></em></button>';
 });
 if(special)tiles.splice(best<0?0:1,0,special);
 chart.querySelector('.worldSheet')?.remove();
 a.selection=null;
 chart.insertAdjacentHTML('beforeend','<section class="worldSheet frame findSheet11"><div class="worldHead"><h2>Find a trip</h2>'+btn('dismissWorld','×','round','Close finder')+'</div><div class="findBody11"><div class="filters11">'+Object.entries(purposes11).map(([k,[pic,name]])=>btn('purpose11:'+k,(['ore','ink','steel'].includes(k)?ledgerIcon(pic):icon(pic))+name,k===filter?'chosen':'')).join('')+'</div><div class="pickList11"><div class="advice11">'+escapeVale(toolTip11(state,filter))+'</div>'+tiles.join('')+'</div></div></section>');
 chart.querySelector('.pickList11').scrollTop=f.scroll;
}
function openPick11(key){
 const a=atlas23,f=a.find11;
 if(!f||f.reading||!modal.querySelector('.pickList11')||!pickTrips11(state,f.filter).some(g=>g.key===key))return;
 f.scroll=modal.querySelector('.pickList11').scrollTop;f.reading=true;
 const mode=atlasMode(key);
 if(mode!==a.mode)worldAtlas(mode,a.filter175,a.focus175);
 a.find11=f;
 atlasPreview(key);
}
function dismissFinder11(){
 const a=atlas23,f=a.find11;
 if(!f)return false;
 a.find11=null;
 if(a.mode!==f.view.mode)worldAtlas(f.view.mode,a.filter175,a.focus175);
 Object.assign(a,f.view);a.selection=null;
 modal.querySelector('.worldSheet')?.remove();
 drawAtlas(last*.001);
 if(f.reading){a.find11=f;finder11(f.filter)}
 return true;
}
function pinGlyph11(key){
 if(!key.includes(':')||key.startsWith('saga:'))return '';
 const g=tripSpec11(state,key);
 return '<span class="sigil11" aria-hidden="true">'+icon(g.pic)+'</span>';
}
