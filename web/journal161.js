'use strict';
const sideKeys161=['moon','pale','bells','case0','case1','case2'];
function guardGuide161(s,key){
 const i=Number(key.slice(5)),drill=i===12,hard=i>=6&&!drill;
 const done=drill?!!s.drill16:!!(s.badges16&1<<i);
 const lock=drill?(s.council13?'Joined':''):!s.council13?'Join towns':hard?
  (!(s.badges16&1<<(i-6))?'Defend town first':frontierGoal16(s,i-6)):'';
 return {key,guard:true,pic:'shield',title:drill?'Defend Highkeep':(hard?'Veteran · ':'Defend ')+border13[i%6][0],
  progress:done?'1/1':'0/1',xp:drill?15:hard?70:35,where:'Kingdom › Border towns',areas:[],tool:'',done,lock};
}
function guardOffers161(s){
 const guards=(s.council13?Array.from({length:12},(_,i)=>i):[12]).map(i=>guardGuide161(s,'guard'+i)).filter(g=>!g.done&&!g.lock);
 return guards.length?'<details class="offer161 guards161"><summary>Defense</summary>'+guards.map(g=>jobButton41(s,g)).join('')+'</details>':'';
}
function category161(g){
 if(g.guard)return 'Defense';
 if(g.order&&g.lane===1)return 'Explore';
 if(g.key==='pale'||g.order&&g.lane===0)return 'Hunt';
 if(g.key.startsWith('case')||g.order&&g.lane===2)return 'Investigation';
 if(g.key==='main'){
  if(g.ready||g.areas?.length||g.tool)return 'Campaign';
  return g.pic==='bow'?'Defense':'Kingdom';
 }
 return g.price?'Kingdom':'Side quest';
}
function availableGuides161(s){
 const seen=new Set(acceptedGuides161(s).map(g=>g.key));
 const open=sideKeys161.map(key=>questGuide(s,key));
 for(let r=0;r<=sagaRegion(s);r++){
  if(s.chapter<(r?10:2)||r>=4&&lvl(s,'keep')<r)continue;
  for(let lane=0;lane<4;lane++){
   const key=nextOrder41(s,r,lane);
   if(key)open.push(orderGuide41(s,key));
  }
 }
 return open.filter(g=>!g.done&&!g.lock&&!seen.has(g.key));
}
function tabs161(){
 return '<nav class="tabs161" aria-label="Journal pages">'+['Active','Available','Completed'].map((title,i)=>
  '<button type="button" data-tab161="'+title.toLowerCase()+'" '+(i?'data-section15="'+(i===1?'nearby':'history')+'"':'')+
   ' aria-pressed="'+(!i)+'">'+title+'</button>').join('')+'</nav>';
}
function history161(s){
 const mark=(pic,title,sub)=>'<div class="receipt161">'+icon(pic)+'<span><b>'+escapeVale(title)+'</b><small>'+escapeVale(sub)+'</small></span>✓</div>';
 const chapters=story.slice(0,s.chapter).map((q,i)=>mark('crown',q[0],'Chapter '+(i+1))).reverse();
 const side=sideKeys161.map(k=>questGuide(s,k)).filter(g=>g.done).map(g=>mark(g.pic,g.title,category161(g)));
 if(s.boons250&&typeof skillBit250==='function')for(const k of wildKeys){
  if(s.boons250&skillBit250(k))side.push(mark(skills250[k].pic,skills250[k].title,wildRegions[k].name+' · +1.5 m sight on Explore'));
 }
 const orders=(s.jobs41?.done||[]).slice().reverse().map(key=>{
  const g=orderGuide41(s,key);
  return mark(g.pic,g.title,sagaBooks[g.r].name+' · +'+g.xp+' XP');
 });
 const sagas=s.saga.books.flatMap((b,i)=>b.story===8?[mark('quest',sagaBooks[i].name,b.story+' / 8 episodes')]:[]);
 const forts=Array.from({length:12},(_,i)=>i).filter(i=>s.badges16&1<<i).map(i=>mark('shield',border13[i%6][0],i>=6?'Veteran defense':'Defense'));
 if(s.drill16)forts.unshift(mark('shield','Highkeep drill','Defense'));
 const group=(title,items,open)=>items.length?'<details class="ledger161" '+(open?'open':'')+'><summary>'+title+' · '+items.length+'</summary>'+items.join('')+'</details>':'';
 const legacies=typeof houses174==='undefined'?[]:houses174.flatMap((h,i)=>s.houses174?.[i]>=3?[mark(chains174[i].pic,h[0],h[s.houses174[i]+2].join(' · '))]:[]);
 const witnesses=(s.cases189?.files||[]).filter(f=>f.verdict).map(f=>mark('quest',cases189[f.id][0],cases189[f.id][4+f.verdict]));
 const html=(typeof valeImpact280==='function'?valeImpact280(s):'')+(typeof museum190==='function'?museum190(s):'')+group('Witnesses',witnesses,true)+group('Workshop stories',legacies,true)+group('Campaign',chapters,true)+group('Sagas',sagas)+group('Side quests',side,true)+group('Defense',forts,true)+group('Field orders',orders);
 return html||s.log11?.length?html:'<p class="empty161">Finish a quest to earn your first seal.</p>';
}
function selectTab161(tab){
 const root=modal.querySelector('.folio');
 if(!root)return;
 const active=tab==='active',available=tab==='available',done=tab==='completed';
 if(done&&!root.querySelector('.receipts161')){
  const box=document.createElement('section');box.className='receipts161';box.innerHTML=history161(state);root.append(box);
 }
 for(const b of root.querySelectorAll('[data-tab161]'))b.setAttribute('aria-pressed',String(b.dataset.tab161===tab));
 const known=new Set(acceptedGuides161(state).map(g=>g.key)),focus=activeQuest(state).key;
 for(const el of root.children){
  if(el.matches('.tabs161'))continue;
  const log=el.matches('.ledger11,.receipts161');
  const offers=el.matches('.sideQuests,.group15,.earlier161,.offer161');
  el.hidden=log?!done:offers?done:!active;
  if(el.matches('.ledger11')&&done)el.open=true;
  if(el.matches('.sideQuests,.board41')&&available)el.open=true;
 }
 for(const row of root.querySelectorAll('[data-entry161]')){
  const key=row.dataset.entry161,g=questGuide(state,key);
  row.hidden=done||(key==='main'?!active:key===focus||g.done||known.has(key)!==active);
  if(row.previousElementSibling?.matches('.step41'))row.previousElementSibling.hidden=row.hidden;
 }
 for(const group of root.querySelectorAll('.sideQuests,.board41,.guards161,.earlier161')){
  group.hidden=done||!group.querySelector('.jobRow41:not([hidden])');
  if(!group.hidden)group.open=available||!!group.querySelector('.trackChoice[aria-pressed=true]');
 }
 const locked=root.querySelector('.locked161');if(locked)locked.hidden=!available;
 const projects=root.querySelector('.projects15');
 if(projects)projects.hidden=done||!Array.from(projects.children).some(el=>el.tagName!=='SUMMARY'&&!el.hidden);
 if(typeof journalFilters189==='function')journalFilters189(root,available);
 if(typeof journalCourt219==='function')journalCourt219(root,tab);
 const letters=root.querySelector('.letters219');
 if(letters&&letters.parentElement!==root){
  const anchor=active?root.querySelector('.chapterDetails260'):root.querySelector('.tabs161');
  anchor.after(letters);
 }
 if(typeof skillJournal250==='function')skillJournal250(root,tab);
 root.querySelector('.doors270')?.remove();
 if(!done&&typeof resume270==='function'){
  const doors=available?btn('tales',icon('quest')+'Tales')+btn('sagas',icon('map')+'Sagas'):resume270(state);
  if(doors)root.querySelector('.tabs161').insertAdjacentHTML('afterend','<div class="doors270">'+doors+'</div>');
 }
 root.dataset.view161=tab;
 const card=root.closest('.card');card.scrollTop=0;
}
function syncJournal161(){
 const root=modal.querySelector('.journalPage .folio'),tab=root.dataset.view161;
 const scroll=root.closest('.card').scrollTop;
 const sections=el=>Array.from(el.querySelectorAll('details'));
 const key=d=>d.className||d.querySelector('summary')?.textContent;
 const expanded=new Map(sections(root).map(d=>[key(d),d.open]));
 questPanel();selectTab161(tab);
 const next=modal.querySelector('.folio');
 for(const d of sections(next))if(expanded.has(key(d)))d.open=expanded.get(key(d));
 next.closest('.card').scrollTop=scroll;
}
// Keep one truthful next action across the city, journal and map.
function objective260(s,g=activeQuest(s)){
 const key=g.key;
 let action=g.title,where=g.where,progress=progress17(g);
 let reward=typeof questPay11==='function'?questPay11(s,g):'';
 if(key==='main'){
  if(story[s.chapter]){
   reward='+45 XP';
   if(g.ready)where='Journal';
   else if(where.startsWith('Work')){
    const plan=nextStep(s).op.startsWith('plan:');
    action=(plan?'Building ':'Upgrading ')+g.title.split(' · ')[0];
   }
  }
 }else if(/^case[0-2]$/.test(key)){
  const i=Number(key.slice(4));
  where='Tales › '+casePlaces[i];
  const c=caseRecord(s,i);
  action=g.done?g.title:c.mask===63?'Make a deduction':i===0?'Find Kit’s clues':'Find clues';
  if(i===0&&c.trail270&&!c.choice){where=trailPlace270(c);action=trailAction270(c)}
 }else if(key==='pale'){
  where='Briarwood · Tales › Pale King';
  if(reward)reward='65 XP · Pale Fang · +4 attack';
 }else if(key==='moon'){
  action='Solve the ninth stone';
  if(reward)reward='85 XP · Moonstone · +15 HP';
 }else if(key==='bells'){
  if(reward)reward='6 starsteel per trial victory';
 }else if(g.price){
  const stock=Object.keys(g.price)[0];
  action=g.met?g.where:'Gather '+(g.price[stock]-s[stock])+' '+stock;
  where=g.met?'Journal':'Journal · '+g.where;
 }else if(g.order){
  where=g.where+' · One trip';
 }
 return {...g,action,where,progress,reward};
}
function focusObjective260(root,g){
 const obj=objective260(state,g);
 const main=root.querySelector('[data-entry161="main"]');
 const note=root.querySelector('.questNote'),current=note||main.querySelector('.trackChoice');
 current.setAttribute('aria-current','step');
 current.dataset.objective260=obj.key;
 if(note){
  const marker=document.createElement('div');
  marker.className='marker17';
  marker.innerHTML=icon(g.pic)+'<span></span>';
  const badge=marker.querySelector('span');
  note.querySelector('b').before(marker);
  badge.textContent=(obj.action!==g.title?g.title:category161(g))+' · '+(g.phase?g.phase+' · ':'')+obj.progress;
  note.querySelector('b').textContent=obj.action;
  const route=note.querySelector(':scope > span');
  if(route)route.textContent=obj.where;
  const hint={moon:'Each line totals 15',bells:'Complete the local star objective'}[g.key];
  if(hint)note.querySelector('b').insertAdjacentText('afterend',hint);
  const gift=note.querySelector('small')||document.createElement('small');
  gift.textContent=obj.reward;
  if(obj.reward)note.append(gift);
  if(g.price&&g.met){
   const send=root.querySelector('[data-deliver41="'+g.key+'"]');
   if(send){
    const stock=Object.keys(g.price)[0],held=state[stock];
    send.textContent=g.where+' · '+held+' → '+(held-g.price[stock]);
    route.remove();note.append(send);
    badge.textContent='Delivery · '+obj.progress;
    note.querySelector('b').textContent=g.title;
   }
  }
  const chapter=root.querySelector('.chapter161');
  root.classList.add('sideFocus260');
  if(chapter)chapter.prepend('Campaign · ');
  const art=root.querySelector('.chronicle');
  const lore=root.querySelector('.chapterDetails260');
  if(art&&lore){
   const summary=lore.querySelector('summary');
   summary.textContent='Chapter details';
   summary.after(art);
   const gifts=root.querySelector('.chapterGifts15');
   if(gifts)art.after(gifts);
   for(const step of root.querySelectorAll('.journalGoal'))lore.append(step);
   main.after(lore);
  }
  main.querySelector('.replace161')?.remove();
  const track=main.querySelector('.trackChoice');
  if(!track.disabled)track.querySelector('b').textContent='Track campaign';
 }else{
  current.querySelector('strong').textContent=obj.action;
  current.querySelector('strong + span').textContent=obj.where+' · '+obj.progress;
  const badge=current.querySelector('b');
  if(obj.reward&&!g.ready){
   badge.textContent=obj.reward;
   root.querySelector('.chapterGifts15 > b')?.remove();
  }else badge.remove();
  current.classList.add('current260');
  current.setAttribute('aria-disabled','true');
 }
}
function arrangeFocus17(root,g){
 const pins=root.querySelector('.pinStrip41'),note=root.querySelector('.questNote');
 const main=root.querySelector('[data-entry161="main"]');
 if(!note){
  const end=root.querySelector('.chapterGifts15,[data-do=claim]')||root.querySelector(':scope > p')||main;
  if(pins)end.after(pins);
  if(state.chapter===0&&!g.ready&&g.where.startsWith('Build')){
   const hint=document.createElement('small');hint.className='place17';
   hint.textContent='Choose land, then tap Place';
   main.querySelector('.trackChoice > span').append(hint);
  }
  return;
 }
}
function bindJournal161(root){
 arrangeFocus17(root,activeQuest(state));
 if(typeof journalArt189==='function')journalArt189(root);
 focusObjective260(root,activeQuest(state));
 if(typeof caseJournal189==='function')root.querySelector('.sideQuests')?.insertAdjacentHTML('beforebegin',caseJournal189(state));
 if(typeof course190==='function')course190(root);
 if(typeof chronicleNote190==='function')root.insertAdjacentHTML('beforeend',chronicleNote190(state));
 if(typeof citizenJournal190==='function')root.insertAdjacentHTML('beforeend',citizenJournal190(state));
 if(typeof houseNotes174==='function')root.insertAdjacentHTML('beforeend',houseNotes174(state));
 for(const b of root.querySelectorAll('[data-tab161]'))b.onclick=()=>selectTab161(b.dataset.tab161);
 selectTab161('active');
}
