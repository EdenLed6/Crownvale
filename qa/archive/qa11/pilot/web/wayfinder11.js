'use strict';
// One description feeds the map, route comparison, travel and the expedition ledger.
const purposes11={
 best:['map','For you','Tracked goals and fresh routes'],
 steel:['steel','Steel','Starsteel · Forge weapons and armor'],
 ore:['ore','Iron ore','3 ore → 1 ingot at the Smithy'],
 ink:['ink','Insight','Spend at the Academy to discover skills'],
 keepsake:['gem','Keepsakes','Three unique finds for your Highkeep'],
 tale:['quest','Stories','Follow a silver pennant or investigate a tale']
};
const verbs11={
 tracks:['wolf','Read 3 tracks'],fires:['fire','Light 3 lanterns'],shelter:['house','Reach 3 shelters'],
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
function prize11(g,filter){
 const k=filter&&g.earn[filter]?filter:'';
 return Object.entries(g.earn).filter(([id])=>!k||id===k).map(([id,n])=>'<span data-earn11="'+id+'" data-amount="'+n+'">'+(id==='xp'?'':ledgerIcon(id))+'+'+n+' '+({xp:'XP',steel:'steel',ore:'iron ore',ink:'insight'})[id]+'</span>').join('');
}
function tripLabel11(g){
 return g.style+(g.keepsake?(g.first?' · New keepsake':' · Keepsake owned'):g.j.expanse!=null?(g.first?' · First clear':' · Return'):'');
}
function tripFacts11(s,g,tracked){
 const j=g.j,i=j.expanse,land=i!=null,wild=!!j.wild;
 const matches=matchingGoals41(s,j);
 const target=matches.some(x=>x.title.toLowerCase()===g.goal.toLowerCase());
 const effect=land?(g.first?'Unlock ':'Owned · ')+g.gift+' · '+relicEffect(i):g.keepsake?(g.first?g.gift+' · Highkeep upgrade':g.gift+' already owned'):wild?(g.first?'New · ':'Owned · ')+g.gift:'Steel for equipment';
 const hint=typeof projectHint10==='function'&&projectHint10(s,j);
 const lead=!wild&&!land&&typeof branchLead11==='function'&&branchLead11(s,j.id);
 const label=target&&!wild&&!land?'Brass key → boss room':g.step;
 return tracked+'<div class="aim11">'+icon(g.pic)+'<div><small>'+tripLabel11(g)+'</small><strong>'+escapeVale(label)+'</strong></div></div>'+
  '<div class="atlasFacts pay11"><span>On clear</span><b>'+prize11(g)+'</b></div>'+
  '<div class="why11">'+escapeVale(effect)+'</div>'+
  (hint?'<div class="project10">'+icon('anvil')+escapeVale(hint)+'</div>':'')+
  (lead?'<div class="why11">'+escapeVale(lead)+'</div>':'');
}
function mapChoices11(s){
 return Object.keys(trailTable).filter(k=>!k.startsWith('saga:')).map(k=>tripSpec11(s,k)).filter(g=>s.chapter>=g.gate);
}
function pickTrips11(s,filter){
 const choices=mapChoices11(s).sort((a,b)=>a.risk-b.risk||a.seconds-b.seconds);
 if(filter==='keepsake')return choices.filter(g=>g.keepsake).sort((a,b)=>Number(b.first)-Number(a.first));
 if(filter==='tale')return choices.filter(g=>g.j.expanse!=null).sort((a,b)=>Number(!!s.tales11?.[a.j.expanse])-Number(!!s.tales11?.[b.j.expanse]));
 if(filter!=='best')return choices.filter(g=>g.earn[filter]);
 const selected=[],add=g=>{if(g&&!selected.includes(g))selected.push(g)};
 for(const g of choices)if(missionCredit(s,g.j))add(g);
 if(s.trace9?.focus>=0)add(choices.find(g=>g.j.expanse===s.trace9.focus));
 const plan=typeof projectHint10==='function'&&choices.find(g=>projectHint10(s,g.j));
 if(plan)add(plan);
 const varied=suggest10(s);
 if(varied>=0)add(choices.find(g=>g.j.expanse===varied));
 for(const section of ['zone:','wild:','land:']){
  const options=choices.filter(g=>g.key.startsWith(section));
  add(options.find(g=>!g.known)||options[0]);
 }
 return selected;
}
function shortGoal11(s,g,type){
 if(type==='tale'&&typeof taleTitle11==='function')return taleTitle11(s,g.j.expanse);
 return g.j.expanse!=null?g.step:g.goal;
}
function toolTip11(s,filter){
 if(filter==='tale')return 'Tales · Local mysteries. Frontiers · Field stories.';
 if(filter!=='best')return purposes11[filter][2];
 const q=activeQuest(s);
 if(q.ready)return 'Reward ready · Claim in Journal';
 if(q.key==='pale')return 'Pale King · Tales → Wolf. The Pack Leader is a different hunt.';
 if(q.tool||q.areas?.length)return q.title+' · '+q.where;
 return 'Town goal · '+q.title+'. Travel is optional.';
}
function finder11(filter='best',reset=false){
 const chart=modal.querySelector('.cvChart'),a=atlas23;
 if(!chart||state.journey||!Object.hasOwn(purposes11,filter))return;
 const f=a.find11??={view:{mode:a.mode,scale:a.scale,offset:[...a.offset]},scroll:0};
 if(reset||filter!==f.filter)f.scroll=0;
 f.filter=filter;f.reading=false;
 const tiles=pickTrips11(state,filter).map(g=>{
  const on=missionCredit(state,g.j),i=g.j.expanse;
  const why=filter==='tale'?(state.tales11?.[i]?'✓ Settled':'Pennant · +30 XP'):filter==='keepsake'?g.gift+(g.first?'':' ✓'):filter==='best'&&i!=null?prize11(g,'ore'):prize11(g,filter);
  return '<button class="pick11" data-do="see11:'+g.key+'">'+icon(g.pic)+'<span><strong>'+(on?'★ ':'')+escapeVale(g.name)+'</strong><small>'+escapeVale(shortGoal11(state,g,filter))+'</small><b>'+why+'</b></span><em>'+g.seconds+'s<br>Risk '+g.risk+'<br>›</em></button>';
 }).join('');
 chart.querySelector('.worldSheet')?.remove();
 a.selection=null;
 chart.insertAdjacentHTML('beforeend','<section class="worldSheet frame findSheet11"><div class="worldHead"><h2>Find a trip</h2>'+btn('dismissWorld','×','round','Close finder')+'</div><div class="findBody11"><div class="filters11">'+Object.entries(purposes11).map(([k,[pic,name]])=>btn('purpose11:'+k,(['ore','ink','steel'].includes(k)?ledgerIcon(pic):icon(pic))+name,k===filter?'chosen':'')).join('')+'</div><div class="pickList11"><div class="advice11">'+escapeVale(toolTip11(state,filter))+'</div>'+tiles+'</div></div></section>');
 chart.querySelector('.pickList11').scrollTop=f.scroll;
}
function openPick11(key){
 const a=atlas23,f=a.find11;
 if(!f||f.reading||!modal.querySelector('.pickList11')||!pickTrips11(state,f.filter).some(g=>g.key===key))return;
 f.scroll=modal.querySelector('.pickList11').scrollTop;f.reading=true;
 const mode=atlasMode(key);
 if(mode!==a.mode)worldAtlas(mode);
 a.find11=f;
 atlasPreview(key);
}
function dismissFinder11(){
 const a=atlas23,f=a.find11;
 if(!f)return false;
 a.find11=null;
 if(a.mode!==f.view.mode)worldAtlas(f.view.mode);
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
