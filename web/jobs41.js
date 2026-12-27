'use strict';
// One visible step in each of four independent paths per province.
// A permanent receipt is the stage unlock, the seal and the replay guard.
function guardKey161(key){return typeof key==='string'&&/^guard(?:[0-9]|1[0-2])$/.test(key)}
const jobTypes41=['Hunt','Survey','Search','Supply'];
function orderId41(key){
 const m=typeof key==='string'&&/^job(1[01]|[0-9])-([0-3])-([0-6])$/.exec(key);
 return m&&m.slice(1).map(Number);
}
function nextOrder41(s,r,lane){
 const prefix='job'+r+'-'+lane+'-',done=s.jobs41?.done||[];
 for(let i=0;i<7;i++)if(!done.includes(prefix+i))return prefix+i;
 return '';
}
function validJobs41(s){
 const a=s.jobs41;
 if(!a||!Array.isArray(a.done)||a.done.length>336||!Array.isArray(a.pins)||a.pins.length>3)return false;
 const accepted=a.accepted===undefined?[]:a.accepted;
 if(!Array.isArray(accepted)||accepted.length>67||new Set(accepted).size!==accepted.length||accepted.includes('main'))return false;
 const won=new Set(a.done),focus=s.trackedQuest||'main',pins=[focus,...a.pins];
 if(won.size!==a.done.length||new Set(pins).size!==pins.length)return false;
 const validRegion=r=>s.saga?.books?.[r]&&r<=sagaRegion(s)&&s.chapter>=(r?10:2);
 for(const key of won){
  const id=orderId41(key);
  if(!id||!validRegion(id[0])||id[2]&&!won.has(key.slice(0,-1)+(id[2]-1)))return false;
 }
 return [...pins,...accepted].every(key=>{
  const id=orderId41(key);
  if(!id)return guardKey161(key)||['main','moon','pale','bells','case0','case1','case2'].includes(key);
  return validRegion(id[0])&&key===nextOrder41(s,id[0],id[1]);
 });
}
function orderMatches41(g,j){
 return !!j&&!j.hunt&&!j.trial&&!j.legend&&!j.saga&&g.areas.includes(trailKey(j));
}
function orderGuide41(s,key){
 const [r,lane,i]=orderId41(key),j=s.journey;
 const g={key,r,lane,i,order:true,tool:'',pic:['sword','map','brassKey','bag'][lane],areas:[],
  done:!!s.jobs41?.done.includes(key),lock:'',xp:18+2*i+2*r};
 let area='',goal=1,count=()=>0;
 if(lane===0){
  const id=[0,1,0,2,1,3,3][i];
  area=i%2||r?'land:'+((r*7+i*3)%regions23.length):'zone:'+id;
  goal=area.startsWith('land')?2+(r+i)%4:2;
  g.title='Defeat '+goal+' foes';count=j=>j.kills;
 }else if(lane===1){
  const wild=Object.keys(wildRegions);
  area=i%2?'land:'+((r*5+i*2)%regions23.length):'wild:'+wild[(r+Math.floor(i/2)*3)%wild.length];
  goal=25+5*i;g.title='Chart '+goal+'%';count=j=>j.fog?exploration(j):0;
 }else if(lane===2){
  const id=i===0&&!r?0:(r+i)%4;
  area='zone:'+id;
  const chests=j=>Object.entries(j.rooms||{}).reduce((n,[k,v])=>n+(k===j.room?j.nodes:v.nodes).filter(n=>n.t==='chest'&&n.done&&!n.spentBefore).length,0);
  const task=[
   !id?['Read paw prints',1,j=>+!!j.tracked]:['Find the key',1,j=>+!!j.rune],
   ['Open a chest',1,chests],['Scout five rooms',5,j=>j.rooms?visited(j):0],
   ['Find the key',1,j=>+!!j.rune],['Open two chests',2,chests],
   ['Scout all rooms',7,j=>j.rooms?visited(j):0],['Clear the lair',1,j=>+!!j.cleared]
  ][i];
  [g.title,goal,count]=task;
 }else{
  const k=goods[(r+i)%4],amount=(k==='gold'?5:12)+3*r+4*i;
  const jobs={
   wood:['Repair the pier','Shore up the mine','Raise watchfires','Build a ferry'],
   stone:['Rebuild the kiln','Mend the road','Brace the wall','Pave the square'],
   food:['Feed the guard','Supply the pass','Stock the fort','Aid the convoy'],
   gold:['Pay the scouts','Hire a guide','Fund the refuge','Pay the ferryman']
  };
  g.title=jobs[k][(r+Math.floor(i/4))%4];
  g.where='Send '+amount+' '+k;g.price={[k]:amount};
  g.progress=Math.min(s[k],amount)+'/'+amount;g.met=canPay(s,g.price);
  return g;
 }
 g.areas=[area];const [kind,id]=area.split(':');
 g.where='World › '+(kind==='wild'?'Wild lands › ':kind==='land'?'Frontiers › ':'')+routeInfo(area,s).name;
 if(kind==='zone'&&s.chapter<zones[id][3])g.lock='Finish ch. '+zones[id][3];
 const here=orderMatches41(g,j),n=here?count(j):0;
 if(here&&lane===2&&(i===1||i===4)&&j.rooms){
  const available=Object.values(j.rooms).flatMap(room=>room.nodes).filter(n=>n.t==='chest'&&!n.spentBefore).length;
  if(available<goal)g.title='Clear site to refill chests';
 }
 g.progress=Math.min(n,goal)+'/'+goal;g.met=n>=goal;
 return g;
}
function guides41(s){
 const first=activeQuest(s),list=[first];
 for(const key of s.jobs41?.pins||[]){
  if(key===first.key)continue;
  const g=questGuide(s,key);
  if(!g.lock&&!g.done)list.push(g);
 }
 return list;
}
// A pin controls visibility only. Previously accepted jobs still earn one receipt.
function acceptedGuides161(s){
 const list=guides41(s),keys=new Set(list.map(g=>g.key));
 for(const key of s.jobs41?.accepted||[]){
  if(keys.has(key))continue;
  const g=questGuide(s,key);
  if(!g.done&&!g.lock){list.push(g);keys.add(key)}
 }
 return list;
}
function remember161(s){
 const a=s.jobs41;
 if(!a)return;
 a.accepted=acceptedGuides161(s).map(g=>g.key).filter(k=>k!=='main');
}
function grantOrder41(s,g){
 if(!g?.met||g.done||g.lock||g.key!==nextOrder41(s,g.r,g.lane))return false;
 if(g.price&&!pay(s,g.price))return false;
 const a=s.jobs41;
 a.done.push(g.key);s.xp+=g.xp;
 if(a.accepted)a.accepted=a.accepted.filter(k=>k!==g.key);
 a.pins=a.pins.filter(k=>k!==g.key);
 if(s.trackedQuest===g.key)s.trackedQuest=a.pins.shift()||'main';
 const reward='+'+g.xp+' XP · +1 seal';
 if(typeof window!=='undefined'&&typeof window.jobVictory41==='function')window.jobVictory41(g.title,reward);
 else if(typeof toast==='function')toast(g.title+' · '+reward);
 return true;
}
function updateJobs41(s){
 const a=s.jobs41;
 if(!a)return;
 // Use the snapshot. A paid primary may promote a second job in the same save.
 const tracked=guides41(s);
 s.trackedQuest=tracked[0].key;
 a.pins=tracked.slice(1).map(g=>g.key);
 const accepted=acceptedGuides161(s);
 if(a.accepted)a.accepted=accepted.map(g=>g.key).filter(k=>k!=='main');
 if(!s.journey||s.journey.road||s.journey.hp<=0)return;
 for(const g of accepted)if(g.order&&!g.price)grantOrder41(s,g);
}
function orderConflict41(s,g,pin){
 if(!g.order||g.price)return false;
 return acceptedGuides161(s).some(other=>other.key!==g.key&&other.lane===g.lane&&other.areas[0]===g.areas[0]);
}
function toggleJob41(s,key,pin=false,deliver=false){
 if(s.journey)return false;
 const id=orderId41(key);
 if(id){
  const [r,lane]=id;
  if(r>sagaRegion(s)||s.chapter<(r?10:2)||r>=4&&lvl(s,'keep')<r||key!==nextOrder41(s,r,lane))return false;
 }else if(!guardKey161(key)&&!['main','moon','pale','bells','case0','case1','case2'].includes(key))return false;
 const g=questGuide(s,key);
 if(g.done||g.lock)return false;
 const first=activeQuest(s).key;
 const a=s.jobs41??={done:[],pins:[]};
 if(deliver)return g.price&&grantOrder41(s,g);
 if(first===key||orderConflict41(s,g,pin))return false;
 const pos=a.pins.indexOf(key);
 if(pin&&pos===-1&&a.pins.length>=3)return false;
 remember161(s);
 if(pin){
  if(pos!==-1)a.pins.splice(pos,1);
  else a.pins.push(key);
 }else{
  if(pos!==-1)a.pins[pos]=first;
  s.trackedQuest=key;
 }
 remember161(s);
 return true;
}
function progress17(g){
 return g.order&&g.lane===1?g.progress.replace('/','% of ')+'%':g.progress;
}
function jobButton41(s,g){
 const first=activeQuest(s).key===g.key,pinned=s.jobs41?.pins.includes(g.key),full=s.jobs41?.pins.length>=3;
 const conflict=orderConflict41(s,g,false),overlap=orderConflict41(s,g,true);
 const locked=conflict||g.lock||g.done&&g.key!=='main';
 const count15=g.key==='main'&&story[s.chapter]&&!g.ready&&g.pic!=='map'?'0/1':progress17(g);
 const shift15=!first&&!pinned&&!locked&&activeQuest(s).key!=='main'?'Replace '+activeQuest(s).title:'';
 const caption=conflict?'Finish the matching order first':locked?g.done?'✓ Complete':g.lock:g.where;
 const pay11=typeof questPay11==='function'?questPay11(s,g):'';
 const what=g.order?'data-order41':'data-track';
 const main='<button type="button" class="trackChoice" '+what+'="'+g.key+'" aria-pressed="'+first+'" '+(locked?'disabled':'')+'>'+
  (g.key==='case0'?badge15('quilt'):icon(g.pic))+'<span>'+(typeof category161==='function'&&g.key!=='main'?'<small class="category161">'+category161(g)+'</small>':'')+'<strong>'+g.title+'</strong><span>'+caption+' · '+count15+'</span>'+(shift15?'<small class="replace161">'+escapeVale(shift15)+'</small>':'')+(pay11?'<small class="questPay11">'+pay11+'</small>':'')+'</span><b>'+(locked?'':first?'★ Tracked':pinned?'★ Focus':'☆ Track')+'</b></button>';
 const pin=first||locked||overlap?'':'<button type="button" class="pin41" data-pin41="'+g.key+'" aria-label="'+(pinned?'Unpin ':full?'Unpin another quest first · ':'Also track ')+g.title+'" aria-pressed="'+!!pinned+'" '+(full&&!pinned?'disabled':'')+'>'+(pinned?'✓':full?'Full':'Also track')+'</button>';
 const stock15=g.price?Object.keys(g.price)[0]:'';
 const send=g.price&&g.met?'<button type="button" class="send41" data-deliver41="'+g.key+'">'+g.where+' · '+s[stock15]+' → '+(s[stock15]-g.price[stock15])+' held · +'+g.xp+' XP</button>':'';
 return '<div class="jobRow41" data-entry161="'+g.key+'">'+main+pin+send+'</div>';
}
function pinStrip41(s){
 const pins=guides41(s).slice(1);
 const background=acceptedGuides161(s).slice(1+pins.length).filter(g=>g.key!=='main');
 if(!pins.length&&!background.length)return '';
 const focus=g=>'<button type="button" data-focus161="'+g.key+'" aria-label="Focus '+escapeVale(g.title)+'">'+icon(g.pic)+'<span>'+escapeVale(g.title)+'</span><b>'+progress17(g)+'</b></button>';
 return '<div class="pinStrip41">'+(pins.length?'<span class="slots15">Pinned · '+pins.length+'/3</span>':'')+
  pins.map(g=>'<div>'+focus(g)+'<button type="button" data-pin41="'+g.key+'" aria-label="Unpin '+escapeVale(g.title)+'">×</button></div>').join('')+
  (background.length?'<details><summary>In progress · '+background.length+'</summary>'+background.map(g=>'<div>'+focus(g)+'</div>').join('')+'</details>':'')+'</div>';
}
function jobsBoard41(s,r){
 if(s.chapter<(r?10:2)||r>=4&&lvl(s,'keep')<r)return '';
 const active=guides41(s),b=s.saga.books[r],n=sagaSeals(s,r);
 const receipt=s.jobs41?.done.slice().reverse().find(k=>orderId41(k)[0]===r);
 const last=receipt&&orderGuide41(s,receipt);
 const offers=jobTypes41.map((name,lane)=>{
  const key=nextOrder41(s,r,lane);
  if(!key)return '<div class="step41">'+name+' ✓</div>';
  const g=orderGuide41(s,key);
  return '<div class="step41">'+(g.price?'Delivery · Spend now':name+' · This trip')+' · '+(g.i+1)+'/7 <span>+'+g.xp+' XP</span></div>'+jobButton41(s,g);
 }).join('');
 const unlocked=b.story===8?'Complete':n<b.story?'1 seal needed':'Episode '+(b.story+1)+' open';
 return '<details class="board41" '+(active.some(g=>g.r===r)||n<b.story&&b.story<8?'open':'')+'><summary>Field orders · '+unlocked+'</summary>'+
  '<div class="rule41">'+sagaBooks[r].name+' · '+n+(n===1?' seal':' seals')+(r===0?' · Cases count too':'')+'</div>'+
  (last?'<div class="receipt41">✓ Last seal · '+last.title+' · +'+last.xp+' XP</div>':'')+
  '<div class="rule41">★ Primary · Also track ('+active.length+'/4).</div>'+offers+'</details>';
}
function bindJobs41(card,r){
 if(!card)return;
 card.addEventListener('click',e=>{
  const button=e.target.closest('[data-track],[data-focus161],[data-pin41],[data-order41],[data-deliver41]');
  if(!button||button.disabled||state.journey)return;
  const {track,pin41,focus161,order41,deliver41}=button.dataset;
  if(!toggleJob41(state,track||focus161||pin41||order41||deliver41,!!pin41,!!deliver41))return;
  const open=[...card.querySelectorAll('details[open]')].map(el=>el.className).filter(Boolean);
  const scroll=card.closest('.card').scrollTop;
  const tab=card.dataset.view161;
  save();screen();
  if(r==null)questPanel();else sagaPanel(r);
  for(const el of modal.querySelectorAll('details'))if(open.includes(el.className))el.open=true;
  if((tab==='available'||focus161)&&r==null){selectTab161('active');return}
  modal.querySelector('.card').scrollTop=scroll;
 });
}
