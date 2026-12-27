'use strict';
// The map and the expedition use the same trip identity. Sharing a trail alone is insufficient.
function questMatches161(s,g,j){
 if(!j||!g||g.lock||g.ready||g.done||g.price)return false;
 if(g.key==='pale')return !!j.legend&&!j.saga&&!j.trial;
 if(g.key==='bells')return !!j.trial;
 if(g.key==='main'&&g.tool!=='sagas'&&(j.legend||j.trial||j.hunt))return false;
 return goalCounts41(s,j,g);
}
function rewardRoute161(s){
 const zone=({1:0,3:1,5:2,8:3})[s.chapter];
 return zone!==undefined&&story[s.chapter]?.[4](s)?'zone:'+zone:'';
}
function mapGuides161(s){
 const available=availableGuides161(s);
 return {tracked:guides41(s),available,accepted:acceptedGuides161(s),reward:rewardRoute161(s)};
}
function targetName161(g){
 if(g.key==='pale')return 'Tales › Pale King';
 if(g.key==='moon')return 'Tales › Ninth stone';
 if(g.price)return 'Journal › '+g.where;
 return g.where.replace(/^World › /,'');
}
function mapBadge161(el,kind,text){
 if(!el||el.dataset.quest161||el.classList.contains('shut'))return;
 el.dataset.quest161=kind;
 const name=el.getAttribute('aria-label')||el.textContent;
 el.setAttribute('aria-label',name+', '+text);
 const badge=document.createElement('span');
 badge.className='badgeMap161';badge.setAttribute('aria-hidden','true');
 badge.textContent=({primary:'◆',secondary:'◇',ready:'✓',offer:'!'})[kind];
 el.append(badge);
}
function stampQuestMap161(s,places,data){
 const {tracked,available,accepted,reward}=data;
 const mode=atlas23.mode;
 const select=op=>modal.querySelector('.cvChart [data-do="'+op+'"]');
 const badge=(el,g)=>mapBadge161(el,g===tracked[0]?'primary':'secondary',(g===tracked[0]?'Primary':'Secondary')+' quest, '+g.title);
 for(const g of tracked){
  if(g.done||g.lock||g.ready)continue;
  if(g.tool)badge(select(g.tool),g);
  for(const area of g.areas||[]){
   const section=atlasMode(area);
   if(section!==mode)badge(select(({royal:'travel',lands:'expeditions',wild:'outdoors'})[section]),g);
  }
 }
 if(story[s.chapter]?.[4](s)&&!reward)mapBadge161(select('cityMap'),'ready','Chapter reward ready in Journal');
 for(const [index,[key]] of places.entries()){
  if(!/^(zone|wild|land):/.test(key))continue;
  const pin=modal.querySelector('.cvPin[data-index="'+index+'"]');
  if(!pin||pin.dataset.gate15)continue;
  const j=tripSpec11(s,key).j;
  const match=tracked.find(g=>questMatches161(s,g,j));
  if(match)badge(pin,match);
  else if(reward===key)mapBadge161(pin,'ready','Chapter reward ready in Journal');
  else{
   const side=accepted.find(g=>questMatches161(s,g,j));
   const offer=available.find(g=>questMatches161(s,g,j));
   if(side)mapBadge161(pin,'secondary','Accepted quest, '+side.title);
   else if(offer)mapBadge161(pin,'offer','Available in Journal, '+offer.title);
  }
 }
 for(const g of available)if(g.tool)mapBadge161(select(g.tool),'offer','New quest in Journal');
 const primary=tracked[0],legend=modal.querySelector('.atlasTask');
 if(primary.ready){
  legend.innerHTML='<strong class="green161">✓ Chapter reward ready</strong><small>Claim in Journal</small>';
 }else if(!primary.done&&(primary.tool||primary.areas?.length)){
  legend.innerHTML='<strong>◆ '+escapeVale(primary.title)+'</strong><small>'+escapeVale(primary.progress+' · '+targetName161(primary))+'</small>';
 }else if(!legend.classList.contains('case9')&&legend.textContent.includes('Charted · Ride')){
  legend.innerHTML='<strong>◆ Main · <span class="blue161">◇ Also tracked</span></strong><small>! New · <span class="green161">✓ Reward</span></small>';
 }
}
function tripQuests161(s,key,j,data,alongside=false){
 const {tracked,available,accepted,reward}=data,main=tracked[0];
 const matches=g=>questMatches161(s,g,j);
 const active=tracked.filter(matches);
 const background=accepted.filter(g=>!tracked.some(t=>t.key===g.key)&&matches(g));
 const offers=available.filter(matches);
 const lines=[],exploreOnly=j.wild&&wildKeys.includes(j.wild)&&s.explorations?.[j.wild];
 if(main.ready||reward===key)lines.push('<div class="green161">✓ Claim chapter reward in Journal</div>');
 if(!main.ready&&!main.done&&!active.includes(main)){
  const alternative=active.length||background.length||alongside;
  const world=main.tool||main.areas?.length;
  const prefix=world?(alternative?'Primary elsewhere':'Different trip'):'Town goal';
  const place=world?targetName161(main):main.where;
  if(main.key==='pale'&&key==='zone:0'&&s.chapter>=2){
   lines.push('<div class="regular17"><strong>Pack Leader</strong><small>Different trip from Tales › Pale King</small></div>');
  }else lines.push('<div class="else161">'+prefix+' · '+escapeVale(place)+'<small>'+(world?'No primary quest credit':escapeVale(main.title)+' · Travel optional')+'</small></div>');
 }
 for(const g of [...active,...background]){
  const primary=g===main,label=primary?'Tracked':active.includes(g)?'Also tracked':'Accepted';
  lines.push('<div data-matches161="'+escapeVale(g.key)+'" class="'+(primary?'gold161':'blue161')+'"><small>'+(primary?'◆ ':'◇ ')+label+(g.order?(exploreOnly?' · Explore only':' · This trip only'):'')+'</small><div><strong>'+escapeVale(g.title)+'</strong><b>'+escapeVale(g.progress)+'</b></div></div>');
 }
 const pay=orderPay14([...active,...background]);
 if(pay)lines.push(pay);
 if(offers.length)lines.push('<details class="offer161"><summary>! '+offers.length+' available in Journal'+(exploreOnly?' · Explore only':'')+'</summary>'+offers.map(g=>escapeVale(g.title)).join(' · ')+'</details>');
 return lines.length?'<section class="questList161 atlasMatch">'+lines.join('')+'</section>':'';
}
function lootPreview161(s,j){
 const row=(kind,n)=>'<span data-loot161="'+kind+'" aria-label="'+(kind==='chest'?'Chest':ledger4[kind][0])+(n?' '+n:'')+'">'+glyph(kind)+(n?'+'+n:'')+'</span>';
 const wrap=(title,items)=>items?'<div class="goods161"><b>'+title+'</b>'+items+'</div>':'';
 if(j.wild){
  const bundle=wildRegions[j.wild].reward;
  return wrap('Clear bonus',goods.filter(k=>bundle[k]).map(k=>row(k,bundle[k])).join(''));
 }
 // Use the actual room stock without starting a trip or reading the equipped hero.
 if(!Number.isInteger(j.id)||!zones[j.id]||s.chapter<zones[j.id][3])return '';
 const rooms=Object.values(layout161(s,j.id)),available=new Set();
 for(const room of rooms)for(const n of room.nodes)if(!n.done)available.add(n.t);
 return wrap('Possible finds',['wood','stone','food','chest'].filter(k=>available.has(k)).map(k=>row(k)).join(''));
}
