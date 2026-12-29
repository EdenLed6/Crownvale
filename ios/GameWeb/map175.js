'use strict';
// Locations group journeys. Only the selected trip decides quest credit.
const mapTabs175={active:'Active',available:'Available',completed:'Completed'};
const mapMarks175={primary:'◆',secondary:'◇',offer:'!',done:'✓',ready:'✓',locked:'▣'};
const mapNames175={royal:'Realm',wild:'Wild lands',lands:'Frontiers'};
function landmark175(g){
 if(g.key==='case0'&&g.landmark)return g.landmark;
 if(/^case[0-2]$/.test(g.key))return casePlaces[+g.key.slice(4)];
 return g.key==='moon'?'Ninth stone':'';
}
function mapAreas175(g,s=state){
 if(g.key==='bells'&&!g.ready){const zone=medals(s).findIndex(n=>n<3);return zone<0?[]:['zone:'+zone]}
 if(g.key==='pale')return ['zone:0'];
 if(g.ready)return [];
 return g.areas||[];
}
function opening175(s){
 const g=activeQuest(s),key=g.ready?rewardRoute161(s):mapAreas175(g,s)[0];
 return atlasMode(key||'')||'royal';
}
function questRows175(s,data,filter){
 const rows=[],add=(g,kind,keys=mapAreas175(g,s))=>{
  if(rows.some(r=>r.key===g.key))return;
  const areas=keys.filter(k=>['royal','wild','lands'].includes(atlasMode(k)));
  const where=areas.length?areas.map(k=>routeInfo(k,s).name).join(' / '):targetName161(g);
  rows.push({...g,kind,areas,where});
 };
 if(filter==='completed'){
  for(const f of s.cases189?.files||[])if(f.verdict)add({key:'mystery189_'+f.id,title:cases189[f.id][0],where:cases189[f.id][4+f.verdict],progress:'3/3'},'done');
  for(let i=s.chapter-1;i>=0;i--){
   const z=({1:0,3:1,5:2,8:3})[i];
   add({key:'chapter'+i,title:story[i][0],where:'Chapter '+(i+1)},'done',z==null?[]:['zone:'+z]);
  }
  for(const g of sideKeys161.map(k=>questGuide(s,k)))if(g.done)add(g,'done');
  for(const k of [...s.jobs41?.done||[]].reverse())add(orderGuide41(s,k),'done');
  for(let i=0;i<13;i++){
   const g=guardGuide161(s,'guard'+i);
   if(g.done)add(g,'done');
  }
  for(const [i,b] of s.saga.books.entries())if(b.story===8)add({key:'book'+i,title:sagaBooks[i].name,progress:b.story+'/8',where:'Regional quests',tool:'sagas'},'done');
 }else if(filter==='available'){
  for(const g of data.available)add(g,'offer');
  for(let i=0;i<13;i++){
   const g=guardGuide161(s,'guard'+i);
   if(!g.done&&!g.lock&&!data.accepted.some(a=>a.key===g.key))add(g,'offer');
  }
 }else{
  const main=questGuide(s,'main');
  for(const g of [...data.accepted,main]){
   if(g.done||g.lock)continue;
   const kind=g.ready?'ready':g.key===data.tracked[0].key?'primary':'secondary';
   add(g,kind,g.ready&&data.reward?[data.reward]:mapAreas175(g));
  }
  if(typeof chronicleGuide190==='function'){const q=chronicleGuide190(s);if(q)add(q,'secondary')}
  if(typeof citizenGuides190==='function')for(const g of citizenGuides190(s))add(g,'secondary');
  if(typeof allLeads1810==='function')for(const lead of allLeads1810(s))add(lead,'secondary');
  if(s.trace9?.focus>=0){
   const i=s.trace9.focus;
   add({key:'trace'+i,title:chronicles9[i][0],progress:bitCount9(s.trace9.mask[i])+'/2'},'secondary',['land:'+i]);
  }
  for(const mode of ['lands','wild'])for(const [key] of atlasPlaces(mode)){
   const spec=tripSpec11(s,key,5);
   if(spec.gate>s.chapter)continue;
   for(const r of stakes14(s,spec.j))if(r.eligible){
    add({minRisk:minRisk179(s,spec.j,r),key:r.kind+'-'+key.replace(':','-'),title:r.title,progress:r.kind==='pact'?'Pact':''},'secondary',[key]);
   }
  }
 }
 if(filter!=='available'){
  houses174.forEach(([title,key],i)=>{
   const level=s.houses174?.[i]||0;
   if(filter==='completed'?level>=3:level===1||level===2)
    add({key:'house'+i,title,where:'Work › Supplies',progress:level===2?'Choose legacy':''},level===2?'ready':level===1?'secondary':'done',level===2?[]:[key]);
  });
  if(filter==='completed')for(const p of pacts172){
   if(s.works13?.pacts172?.[p.i>>1]===1+p.i%2)add({key:'pact'+p.i,title:p.name},'done',['land:'+p.region]);
  }
 }
 if(typeof activityRows250==='function')activityRows250(s,filter,add);
 return rows;
}
function paintMap175(s,places,data,filter,focus){
 const a=atlas23,chart=modal.querySelector('.cvChart');
 a.filter175=filter;a.focus175=focus;
 const rows=a.rows175=questRows175(s,data,filter);
 // An accepted side quest must never outrank the tracked chapter by insertion order.
 if(filter==='active'){
  const rank=g=>g.key===data.tracked[0].key?-1:g.kind==='ready'?0:g.key==='main'?1:2;
  rows.sort((a,b)=>rank(a)-rank(b));
 }
 const viewed=rows.find(g=>g.key===focus);
 const order=viewed?[viewed,...rows.filter(g=>g!==viewed)]:rows;
 const dock=chart.querySelector('.atlasTask');
 chart.dataset.filter175=filter;
 const pinAt=i=>chart.querySelector('.cvPin[data-index="'+i+'"]');
 const landmark=order.find(g=>landmark175(g));
 const rose=chart.querySelector('.atlasCompass');
 if(rose)rose.outerHTML=sites179(s,order);
 const targets=new Map();
 const link=(el,g)=>{
  if(!el)return;
  if(!targets.has(el))targets.set(el,[]);
  const group=targets.get(el);if(!group.includes(g))group.push(g);
 };
 for(const g of order){
  if(g===landmark)link(chart.querySelector(rose?'.site175':'.atlasTabs [data-do=travel]'),g);
  if(g.tool&&!g.areas.length)link(chart.querySelector('[data-do="'+g.tool+'"]'),g);
  for(const key of g.areas){
   const mode=atlasMode(key);
   if(mode!==a.mode){
    const op={royal:'travel',lands:'expeditions',wild:'outdoors'}[mode];
    link(chart.querySelector('.atlasTabs [data-do="'+op+'"]'),g);
   }else link(pinAt(places.findIndex(p=>p[0]===key)),g);
  }
 }
 const tracked=filter==='active'&&order.find(g=>g.key===data.tracked[0].key);
 const prominent=viewed||tracked||order.find(g=>g.kind==='primary'||g.kind==='ready')||order[0];
 const named=prominent;
 let label=false;
 for(const [el,group] of targets){
  const g=group[0],pin=el.classList.contains('cvPin'),kind=el.dataset.gate15?'locked':g.kind;
  const selected=g===named&&!label&&pin&&kind!=='locked';
  el.dataset.rank175=kind;
  const name=el.getAttribute('aria-label')||el.textContent.trim();
  el.setAttribute('aria-label',name+', '+group.slice(0,3).map(x=>x.title).join(', ')+(group.length>3?', +'+(group.length-3):''));
  const mark=kind==='locked'?glyph('lock'):mapMarks175[kind];
  el.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="mark175">'+mark+'</span>');
  if(selected){
   label=true;el.classList.add('focus175');
   if(g===tracked&&kind==='primary'){
    el.classList.add('tracked260');
    el.setAttribute('aria-label','Tracked quest, '+el.getAttribute('aria-label'));
   }
   const info=g.ready?'':g===tracked?progress17(g):g.progress;
   el.insertAdjacentHTML('beforeend','<span class="lead175" aria-hidden="true"><b>'+escapeVale(g.title)+'</b>'+(info?'<em>'+escapeVale(info)+'</em>':'')+'</span>');
  }
 }
 const g=label?named:prominent,world=!!g&&(g.areas.length||g.tool||g.kind==='ready');
 const town=g&&g===tracked&&!world&&!g.done;
 const objective=g&&g===tracked&&typeof objective260==='function'?objective260(s,data.tracked[0]):null;
 if(town){
  const home=chart.querySelector('.cvPin[data-do="cityMap"]');
  if(home){
   home.classList.add('home260');
   home.querySelector('.cvRibbon small').textContent=objective?.action||g.title;
   home.setAttribute('aria-label','Crownvale, '+g.title+', '+g.where);
  }
 }
 const title=filter==='active'?'Quests':mapTabs175[filter];
 const line=world?(g.ready?'Claim in Journal':g.key==='pale'?'Briarwood':g.where):town?g.where:'Town · Check Journal';
 const hint=world?(label?line:g.title):filter==='active'&&g?'Town objective':rows.length+' quests';
 const text=town?line:world&&!label?line:g?.ready?'Reward ready':
  g&&landmark175(g)?objective?.action||g.progress+' · '+category161(g):
  label&&g===tracked?tripKind260(g,a.mode):filter==='active'?'Active · '+rows.length:rows.length+' quests';
 const tag='<span class="tab175">'+title+' <b>⌃</b></span>';
 const detail=town?'In the city':world&&g.key==='pale'?'Pale King · Briarwood':hint;
 if(filter==='active'&&dock.classList.contains('case9')&&!world&&!viewed){
  dock.insertAdjacentHTML('afterbegin',tag);
 }else{
  dock.innerHTML=tag+'<strong>'+escapeVale(detail)+'</strong><small>'+escapeVale(text)+'</small>';
 }
 dock.setAttribute('aria-label','Quest filters. '+title+'. '+(g?g.title+'. '+line:'No quests'));
 if(filter==='active'&&a.mode!=='royal'&&g?.areas.some(k=>atlasMode(k)===a.mode))
  chart.querySelector('.atlasTabs .chosen')?.classList.add('questRoute');
}
function tripKind260(g,mode){
 if(g.key==='pale')return 'Special hunt';
 if(landmark175(g))return 'Investigation';
 return mode==='royal'?'Dungeon':mode==='wild'?'Explore':'Frontier';
}
function mapBook175(){
 const a=atlas23,chart=modal.querySelector('.cvChart');
 const tabs=Object.entries(mapTabs175).map(([k,name])=>'<button data-do="filter175:'+k+'" aria-pressed="'+(a.filter175===k)+'">'+name+'</button>').join('');
 const choices=new Set([...mapGuides161(state).accepted,questGuide(state,'main')].map(g=>g.key));
 const active=a.filter175==='active'?objective260(state):null;
 const rows=a.rows175.map(g=>{
  const mode=landmark175(g)?'royal':atlasMode(g.areas[0]||''),kind=g.kind;
  const info=g.ready?'Claim in Journal':g.key==='pale'?'Briarwood · Special hunt':(mode&&!landmark175(g)?mapNames175[mode]+' › ':'')+g.where;
  const tag=mode?'button':'div';
  const select=!g.local&&(kind==='offer'||kind==='secondary'&&choices.has(g.key));
  const current=g.key===active?.key;
  const next=current&&active.action!==g.title&&!g.ready?active.action+' · ':'';
  const label=(current?'Tracked · '+next:g.key==='main'?'Campaign · ':g.local?(g.key==='lantern250'?'Story':'Explore')+' · ':'')+info+(g.minRisk?' · Risk '+g.minRisk+'+':'');
  const row='<'+tag+(current?' aria-current="step"':'')+' data-id175="'+g.key+'" data-rank175="'+kind+'" '+(mode?'data-do="show175:'+g.key+'"':'')+'><b>'+(g.pic&&kind!=='done'&&kind!=='ready'?'<span class="symbol250">'+icon(g.pic)+'</span>':mapMarks175[kind])+'</b><span><strong>'+escapeVale(g.title)+'</strong><small>'+escapeVale(label)+'</small></span><em>'+escapeVale(progress17(g)||'')+'</em>'+(mode?'<i>⌖</i>':'')+'</'+tag+'>';
  return select?'<div class="pick179">'+row+takeButton179(state,g,kind==='offer')+'</div>':row;
 }).join('');
 chart.querySelector('.worldSheet')?.remove();
 chart.insertAdjacentHTML('beforeend','<section class="worldSheet frame book175"><div class="worldHead">'+glyph('quest')+'<h2>Map quests</h2>'+btn('dismissWorld','×','round','Show map')+'</div><nav>'+tabs+'</nav><div class="routes270">'+btn('tales',icon('quest')+'Side quests')+btn('sagas',icon('map')+'Regional quests')+'</div><div class="questRows175">'+(rows||'<p>No '+a.filter175+' quests yet</p>')+'</div></section>');
 if(typeof bookFilters189==='function')bookFilters189(chart,a.rows175);
}
function mapAction175(op,arg){
 const a=atlas23;
 if(op==='take179'){trackWorld179(a,arg);return true}
 if(op==='min179'){
  if(a.selection?.startsWith('land:')&&modal.querySelector('.worldSheet [data-do^="min179:"]')?.dataset.do==='min179:'+arg){a.tier=+arg;atlasPreview(a.selection)}
  return true;
 }
 if(op==='quests175'){mapBook175();return true}
 if(op==='filter175'&&Object.hasOwn(mapTabs175,arg)){
  const view={offset:[...a.offset],scale:a.scale};
  worldAtlas(a.mode,arg);Object.assign(a,view);drawAtlas(last*.001);mapBook175();return true;
 }
 if(op==='show175'){
  const g=a.rows175.find(g=>g.key===arg);
  if(g?.areas.length&&g.key.startsWith('mystery189_')){
   const id=Number(g.key.slice('mystery189_'.length));
   const f=archive189(state,id);
   if(f&&!f.verdict&&f.route&&!f.proof){state.cases189.focus=id;save();worldAtlas('lands',a.filter175,'mystery189')}
   return true;
  }
  if(g&&landmark175(g))worldAtlas('royal',a.filter175,g.key);
  else if(g?.areas.length)worldAtlas(atlasMode(g.areas[0]),a.filter175,g.key);
  return true;
 }
 return false;
}

// Lay out at most one callout. Reuse the fit while the camera is stationary.
function fitCaption175(field,w,h){
 const a=atlas23,caption=field.querySelector('.lead175');
 if(!caption)return;
 const key=[w,h,a.scale,...a.offset].join('/');
 if(field.fit175===key)return;
 const first=!field.fit175;
 field.fit175=key;
 const host=caption.parentElement,cx=parseFloat(host.style.left),cy=parseFloat(host.style.top);
 const width=caption.offsetWidth,height=caption.offsetHeight,half=host.offsetHeight/2;
 const x=clamp(cx,6+width/2,w-6-width/2);
 const boxes=Array.from(field.querySelectorAll('.cvPin'),pin=>({
  x:parseFloat(pin.style.left),y:parseFloat(pin.style.top),w:pin.offsetWidth/2,h:pin.offsetHeight/2
 }));
 const free=y=>y>=5&&y+height<=h-5&&!boxes.some(b=>
  Math.abs(x-b.x)<width/2+b.w&&y<b.y+b.h+3&&y+height>b.y-b.h-15);
 const above=free(cy-half-height-19),below=!above&&free(cy+half+7);
 const fits=(above||below)&&Math.abs(cx-x)<width/2-4;
 if(first&&!fits&&a.scale===1){
  // At phone widths a full frontier can leave no line between adjacent rows.
  a.scale=a.mode==='lands'?2:a.mode==='wild'?1.7:host.dataset.place179?2.35:1.35;
  a.offset=[(w/2-cx)*a.scale,(h/2-cy)*a.scale];
  return true;
 }
 caption.style.visibility=fits?'visible':'hidden';
 caption.classList.toggle('below175',below);
 const dx=x-cx;
 caption.style.left='calc(50% + '+dx+'px)';
 caption.style.setProperty('--tail','calc(50% - '+dx+'px)');
}

// Rescue stops move with the clues. Other settlements stay fixed.
const siteArt179=[
 '<path fill="#ffe3ac" d="M6 20h28v14H6z"/><path fill="#ba4b2e" d="M2 21 9 9h21l8 12z"/><path fill="#62412e" d="M17 34V24h6v10M9 23h4v5H9zm18 0h4v5h-4z"/><path fill="#f5c86d" d="M14 19l6-10 6 10z"/>',
 '<path stroke="#f2eee0" stroke-width="4" d="M3 34q6-4 12 0t12 0 10 0"/><path fill="#79442f" d="M3 23h34l-5 8H9z"/><path fill="#fff4d5" d="M19 23V3l-13 17h13m3-13 11 12H22z"/><path fill="#aa4825" d="M19 3h12l-4 3 4 2H19z"/>',
 '<path fill="#ceb797" d="M9 34l3-18-4-6V5h5v4h4V5h6v4h4V5h5v5l-4 6 3 18z"/><path fill="#573729" d="M17 34v-9h6v9M19 15h2v5h-2z"/><path d="M12 14h16"/>',
 '<path fill="#756676" d="M4 32l2-14 6-2v16zm11-1 1-21 5-6 5 6v21zm14 1V17l5 1 3 14z"/><path fill="#ffeaa0" d="M21 11l3 7-3 5-3-5z"/>'
];
function sites179(s,order){
 const keys=['case0','case1','case2','moon'],important=order.find(g=>landmark175(g));
 return keys.map((key,i)=>{
  const g=questGuide(s,key),name=landmark175(g),chosen=key===important?.key;
  if(g.lock)return '';
  const art270=key==='case0'&&typeof trailArt270==='function'?trailArt270(s):'';
  const art='<svg class="etch179" viewBox="0 0 40 40" stroke="#4b2c22" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">'+(art270||siteArt179[i])+'</svg>';
  const trail=art270?' data-stop270="'+caseRecord(s,0).trail270.step+'"':'';
  return '<button'+trail+' data-place179="'+key+'" data-index="4" data-site179="'+i+'" class="'+(chosen?'cvPin site175':'hamlet179')+'" data-do="'+(i===3?'nine':'inquiry:'+i)+'" aria-label="'+name+'">'+art+(chosen?'<span class="cvRibbon"><span>'+name+'</span><small>'+(art270?'Rescue':'Side quest')+'</small></span>':'')+'</button>';
 }).join('');
}
const trailSeats270=[[[.23,.815],[.235,.665],[.53,.35],[.61,.435],[.3,.575]],[[.49,.692],[.345,.72],[.365,.49],[.475,.58],[.62,.755]]];
const seats179=[[[.23,.815],[.465,.645],[.154,.325],[.494,.14]],[[.49,.692],[.646,.48],[.27,.47],[.662,.13]]];
function takeButton179(s,g,offer){
 if(orderConflict41(s,g,false))return '<small>Same order active</small>';
 const text=offer?'Take & track':'Track';
 return '<button class="take179" data-do="take179:'+g.key+'" aria-label="'+text+' '+escapeVale(g.title)+'">'+text+'</button>';
}
function trackWorld179(a,key){
 const chart=modal.querySelector('.cvChart'),button=chart?.querySelectorAll('.take179');
 if(!button||![...button].some(b=>b.dataset.do==='take179:'+key))return;
 const selectable=['active','available'].flatMap(f=>questRows175(state,mapGuides161(state),f));
 const g=selectable.find(q=>q.key===key);
 if(!g||!toggleJob41(state,key))return;
 const trip=chart.querySelector('.worldSheet[data-destination]')?.dataset.destination;
 const {tier,under43,mode,scale,offset,find11}=a;
 save();screen();
 worldAtlas(trip?mode:opening175(state),'active',key);
 if(trip){
  Object.assign(a,{scale,offset,find11,tier,under43,selection:trip});
  drawAtlas(last*.001);atlasPreview(trip);
 }
 toast('◆ '+g.title);soundCue('gear');
}
function minRisk179(s,j,r){
 if(j.expanse==null||!['watch','plan','courier'].includes(r.kind))return 0;
 for(let tier=1;tier<=5;tier++){
  if(stakes14(s,{...j,tier}).some(row=>row.kind===r.kind&&row.eligible))return tier;
 }
 return 0;
}
function correctRisk179(stakes){
 const required=Math.max(0,...stakes.map(r=>Number(/^Risk ([1-5])\+ required$/.exec(r.reason)?.[1]||0)));
 return required?'<button class="take179" data-do="min179:'+required+'">Preview risk '+required+'</button>':'';
}

// Use the actual activity's credit check. A preview never changes quest tracking.
function arrangeTrip260(sheet,data,destination){
 const scroll=sheet.querySelector('.atlasScroll91');
 const selected=sheet.querySelector('.selected250');
 const wanted=selected||sheet.querySelector('.split [data-credit229="yes"]');
 const tracked=data.tracked[0];
 if(!scroll||!wanted)return;
 const op=wanted.dataset.do;
 wanted.classList.add('preferred260');
 if(!wanted.closest('.split'))return;
 const hunt=op==='wolf11',zone=op.startsWith('zone:');
 const current=selected?atlas23.rows175.find(g=>g.key===atlas23.focus175):tracked;
 const title=zone?'Dungeon':hunt?'Hunt':destination.wild?'Explore':destination.under43?'Cavern':'Frontier';
 const label=wanted.querySelector('small');
 if(label)label.textContent=(wanted.dataset.credit229==='yes'?'Tracked':'Selected')+' · '+title;
 if(destination.wild&&op.startsWith('wild:')){
  wanted.innerHTML=icon('map')+'Explore';
  wanted.setAttribute('aria-label','Explore · '+(current?.title||'Wilderness'));
  wanted.parentElement.prepend(wanted);
 }
 const list=scroll.querySelector('.questList161');
 const focus=hunt?scroll.querySelector('.hunt17'):list;
 if(!focus||!current)return;
 if(!hunt){
  const row=[...focus.querySelectorAll('[data-matches161]')].find(el=>el.dataset.matches161===current.key);
  if(!row)return;
  const meter=row.querySelector('b');
  if(meter&&current.order)meter.textContent=progress17(current);
  focus.prepend(row);
  const offers=focus.querySelector('.offer161');
  if(offers&&!selected?.closest('.offer161'))offers.open=false;
 }
 const story=scroll.querySelector('.enter219');
 if(story){
  // Both activities must stay reachable on short screens.
  if(scroll.clientHeight>=192)scroll.prepend(focus);
  story.classList.add('alternative260');
 }
 if(hunt&&list){
  const offers=list.querySelector('.offer161');
  const details=scroll.querySelector('.other17');
  if(offers&&details){
   details.append(...offers.querySelectorAll('.offer179'));
   offers.remove();
   details.querySelector('summary').textContent='Rewards & quests';
  }
  const label=list.querySelector('.regular17 strong');
  if(label)label.textContent='Dungeon · Pack Leader';
  for(const status of list.querySelectorAll('[data-matches161] small')){
   if(data.tracked.some(g=>g.key===status.closest('[data-matches161]').dataset.matches161))status.remove();
  }
 }
}
