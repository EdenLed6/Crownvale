'use strict';
// Work is measured in solo milliseconds. A queue belongs to the save, never the device.
const jobsSpeeds16=[0,10,18,25,30];
function initJobs16(s,now=Date.now()){
 s.jobs16??={at:now,hired:0,serial:0,queue:[],history:[],classic:false};
 return s;
}
function timed16(s){return !!s?.jobs16&&!s.jobs16.classic}
function jobTime16(t,l){
 const delay=[0,10,25,55,100,180,270,390,510,660,840,1050,1320][l];
 return delay*60000*(t==='house'?.5:t==='keep'||t==='fortress'?1.5:t==='academy'||t==='forge'?1.2:1);
}
function workText16(ms){
 const minutes=Math.ceil(ms/60000);
 return ms<60000?Math.max(0,Math.ceil(ms/1000))+'s':minutes<60?minutes+'m':Math.floor(minutes/60)+'h'+(minutes%60?' '+minutes%60+'m':'');
}
function jobHint16(s,t,l){return timed16(s)?workText16(jobTime16(t,l)):''}
function studyTime16(t){return (8+8*t.rank+2*t.n)*60000}
function cap16(s,b){
 if(!timed16(s))return b.l*3;
 const base={farm:8,house:5,market:6,quarry:4,mill:6};
 return b.l*((base[b.t]||3)+Math.floor((b.l-1)/3)+Math.min(6,lvl(s,'granary')));
}
function jobsHere16(s,b){return s.jobs16?.queue.find(j=>j.kind==='upgrade'&&b&&j.x===b.x&&j.z===b.z)}
function reserved16(s,x,z,gap=3.37){return s.jobs16?.queue.some(j=>j.kind==='build'&&Math.abs(x-j.x)<gap&&Math.abs(z-j.z)<gap)}
function booked16(s,t){return s.jobs16?.queue.filter(j=>j.kind==='build'&&j.t===t).length||0}
function jobPrice16(j){
 if(j.kind==='study'){const t=studies[j.study];return {gold:t.gold,ink:t.ink}}
 return {...price(j.t,j.level-1),bars:j.kind==='upgrade'?refineNeeded({t:j.t,l:j.level-1}):0};
}
function titleJob16(j){return j.kind==='study'?studies[j.study].name:structures[j.t][0]+' · '+j.level}
function validJobs16(s){
 const w=s.jobs16;
 if(w===undefined)return true;
 if(!w||typeof w.classic!=='boolean'||!Array.isArray(w.queue)||w.queue.length>6||w.classic&&w.queue.length||!Array.isArray(w.history)||w.history.length>3||
 !w.history.every(u=>typeof u==='string'&&u.length<=100&&!/[<>]/.test(u))||![w.at,w.hired,w.serial].every(v=>Number.isSafeInteger(v)&&v>=0)||w.hired>(s.settlers161===undefined?12:68)||w.at>8640000000000000)return false;
 if(!w.queue.length)return true;
 if(!w.queue.every(j=>j&&typeof j==='object'&&!Array.isArray(j)))return false;
 if(!Array.isArray(s.town)||!s.town.every(b=>b&&typeof b==='object')||!Array.isArray(s.domain?.known)||!Array.isArray(s.domain?.workers)||!s.domain.workers.every(Number.isInteger)||!Array.isArray(s.districts))return false;
 const ids=new Set(),sites=new Set(),banks=new Set(),layout={...s,jobs16:undefined};
 let study=0,build=0;
 for(const j of w.queue){
  if(!j||!Number.isSafeInteger(j.id)||j.id<=0||j.id>w.serial||ids.has(j.id)||!Number.isInteger(j.hands)||j.hands<0||j.hands>4||
    !Number.isFinite(j.work)||j.work<=0||j.work>j.total||!Number.isSafeInteger(j.start)||j.start<0||j.start>8640000000000000)return false;
  ids.add(j.id);
  if(j.kind==='study'){
   if(!Number.isInteger(j.study)||!studies[j.study]||banks.has(j.study)||s.domain.known.includes(j.study)||!studyLinked(s.domain,studies[j.study])||
     j.total!==studyTime16(studies[j.study])||j.hands&&++study>1)return false;
   banks.add(j.study);
  }else{
   const pos=j.x+','+j.z;
   if(typeof j.t!=='string'||!Object.hasOwn(structures,j.t)||!Number.isFinite(j.x)||!Number.isFinite(j.z)||sites.has(pos)||!Number.isInteger(j.level)||j.level<1||j.level>12||
     j.total!==jobTime16(j.t,j.level)||j.hands&&++build>2)return false;
   sites.add(pos);
   if(j.kind==='build'){
    if(j.t==='keep'||j.level!==1||![0,1,2,3].includes(j.turn)||plot(layout,j.x,j.z)||sumCount(s,j.t)+booked16(s,j.t)>planCap(j.t))return false;
    layout.town=layout.town.concat(j);
   }else if(j.kind!=='upgrade'||!s.town.some(b=>b.t===j.t&&b.x===j.x&&b.z===j.z&&b.l+1===j.level))return false;
  }
 }
 return validRoster161(s)&&s.town.length+w.queue.filter(j=>j.kind==='build').length<=150;
}
function staffJobs16(s){
 for(const j of s.jobs16.queue){
  if(j.hands||!freeHands(s))continue;
  const study=j.kind==='study';
  if(s.jobs16.queue.filter(x=>x.hands&&(x.kind==='study')===study).length<(study?1:2))j.hands=1;
 }
 if(typeof remember239==='function')remember239(s);
}
function queueJob16(s,item,now=Date.now()){
 if(!timed16(s)||s.journey)return false;
 const w=s.jobs16,{kind}=item;
 if(w.queue.length>=6||!w.queue.length&&freeHands(s)<1)return false;
 const j={kind,id:w.serial+1,start:Math.max(w.at,now),hands:0};
 if(kind==='study'){
  const t=studies[item.study];
  if(!Number.isInteger(item.study)||!t||studyBlock(s,t)||w.queue.some(u=>u.study===item.study))return false;
  j.study=item.study;j.total=studyTime16(t);
 }else if(kind==='build'){
  const {t,x,z,turn=0}=item;
  if(!Object.hasOwn(structures,t)||t==='keep'||s.town.length+w.queue.filter(u=>u.kind==='build').length>=150||![0,1,2,3].includes(turn)||plot(s,x,z)||lockReason(s,t,0)||sumCount(s,t)+booked16(s,t)>=planCap(t))return false;
  Object.assign(j,{t,x,z,turn,level:1,total:jobTime16(t,1)});
 }else if(kind==='upgrade'){
  const b=s.town[item.index];
  if(!b||jobsHere16(s,b)||lockReason(s,b.t,b.l))return false;
  Object.assign(j,{t:b.t,x:b.x,z:b.z,level:b.l+1,total:jobTime16(b.t,b.l+1)});
 }else return false;
 j.work=j.total;
 const {ink=0,bars=0,...c}=jobPrice16(j);
 if(s.domain.bars<bars||s.domain.ink<ink||!pay(s,c))return false;
 s.domain.bars-=bars;s.domain.ink-=ink;
 if(!w.queue.length)w.at=j.start;
 w.serial++;w.queue.push(j);staffJobs16(s);
 return j;
}
function adjustJob16(s,id,change,now=Date.now()){
 if(!timed16(s)||s.journey||![-1,1].includes(change))return false;
 settleJobs16(s,now);
 const j=s.jobs16.queue.find(u=>u.id===id);
 if(!j?.hands||j.hands+change<1||j.hands+change>4||change>0&&!freeHands(s))return false;
 j.hands+=change;staffJobs16(s);return true;
}
function cancelJob16(s,id){
 if(!timed16(s)||s.journey)return false;
 const w=s.jobs16,i=w.queue.findIndex(j=>j.id===id);if(i<0)return false;
 const cost=jobPrice16(w.queue.splice(i,1)[0]);give(s,cost);s.steel+=cost.steel||0;
 s.domain.ink+=cost.ink||0;s.domain.bars+=cost.bars||0;
 staffJobs16(s);return true;
}
function finishJob16(s,j,at){
 if(j.kind==='study')finishStudy16(s,j.study);
 else if(j.kind==='upgrade'){
  const i=s.town.findIndex(b=>b.t===j.t&&b.x===j.x&&b.z===j.z);
  finishUpgrade16(s,i,at);
  recordDeed(s,structures[j.t][0]+' raised to '+j.level);
 }else{
  s.trim=s.trim.filter(p=>Math.abs(j.x-p.x)>=1.5||Math.abs(j.z-p.z)>=1.5);
  finishBuild16(s,j.t,j.x,j.z,at,j.turn);
 }
 const list=s.jobs16.history;
 list.unshift(titleJob16(j));list.splice(3);
}
function jobsHeld16(s){
 return !!s.journey||typeof townEditor!=='undefined'&&!!townEditor||typeof frontActive16==='function'&&frontActive16();
}
// Advance to each completion in order. Workers released mid-absence start the next job there.
function settleJobs16(s,now=Date.now()){
 if(!timed16(s)||!s.jobs16.queue.length||jobsHeld16(s))return 0;
 const w=s.jobs16;
 let done=0;
 while(w.queue.length&&w.at<now){
  staffJobs16(s);
  let step=now-w.at;
  for(const j of w.queue)if(j.hands)step=Math.min(step,j.start>w.at?j.start-w.at:Math.ceil(10*j.work/jobsSpeeds16[j.hands]));
  for(const j of w.queue)if(j.hands&&j.start<=w.at)j.work-=step*jobsSpeeds16[j.hands]/10;
  w.at+=step;
  for(const j of w.queue.filter(j=>j.work<=0)){
   w.queue.splice(w.queue.indexOf(j),1);finishJob16(s,j,w.at);done++;
  }
 }
 staffJobs16(s);return done;
}
function winJobs16(s,now=Date.now()){
 if(!timed16(s)||jobsHeld16(s))return '';
 settleJobs16(s,now);
 const w=s.jobs16,active=w.queue.filter(j=>j.hands);
 for(const j of active){
  j.work-=Math.min(900000,Math.max(180000,.05*j.total));
  if(j.work<=0){w.queue.splice(w.queue.indexOf(j),1);finishJob16(s,j,now)}
 }
 staffJobs16(s);return active.length?'Work advanced · 3m+':'';
}
function jobsButton16(s){
 const active=s.jobs16?.queue.length;
 return btn('jobs16',glyph('helm')+'<b>Work</b><small>'+queueClock16(s)+'</small>','jobsToggle16'+(active?' working16':''),'Work · '+(active||0)+' projects');
}
function etaJob16(j){return j.hands?workText16(j.work*10/jobsSpeeds16[j.hands]):'Waiting'}
function queueClock16(s){
 const q=s.jobs16?.queue||[];
 if(!q.length)return timed16(s)?freeHands(s)+' idle':'Classic';
 const soon=q.filter(j=>j.hands).sort((a,b)=>a.work/jobsSpeeds16[a.hands]-b.work/jobsSpeeds16[b.hands])[0];
 return q.length+' · '+(soon?etaJob16(soon):'Idle');
}
function requestUpgrade16(i){
 const old=roster239(state),j=queueJob16(state,{kind:'upgrade',index:i});
 if(!j)return toast(jobBlocked16(state));
 save();screen();management(i);soundCue('gear');
 if(j.hands)projectTrip239(j,1,old);
}
function requestBuild16(p){
 const j=queueJob16(state,{...p,kind:'build'});
 if(!j)return toast(jobBlocked16(state));
 leavePlan(false);refresh();soundCue('gear');toast(titleJob16(j)+' · '+etaJob16(j));
}
function jobBlocked16(s){
 return s.jobs16.queue.length>=6?'Work queue full':!freeHands(s)?'Work · Free a worker':'Check requirements';
}
function recruitment161(s){
 const workers=workforce(s),beds=housing161(s),keep=workerLimit161(s),limit=Math.min(keep,beds);
 const reserve=roster161(s)-workers,cost=12+(s.jobs16?.hired||0)*8;
 const blocked=workers>=limit?(beds<keep?'More housing needed':beds===keep?'Upgrade Highkeep + housing':'Upgrade Highkeep'):'';
 return {workers,beds,keep,limit,reserve,cost,blocked};
}
function hire161(s){
 const {blocked,cost}=recruitment161(s);
 if(blocked||s.journey||s.front16||!pay(s,{gold:cost}))return false;
 if(!s.jobs16){initJobs16(s);s.jobs16.classic=true}
 s.jobs16.hired++;staffJobs16(s);return true;
}
// A fully staffed Council must never prevent building new homes.
function recallCount161(s){
 return freeHands(s)||crew161(s)>=workforce(s)?0:commitments161(s)-workforce(s)+1;
}
function recall161(s){
 let n=recallCount161(s);
 if(!n)return;
 if(s.posts17)for(let i=2;i>=0&&n;i--){
  const count=Math.min(n,s.posts17[i]);
  if(count&&typeof staffSite250==='function'){
   for(let left=count;left;left--)if(staffSite250(s,i,-1,Date.now()))n--;
   continue;
  }
  if(count&&typeof retime239==='function')retime239(s,i,-count,Date.now());
  s.posts17[i]-=count;n-=count;
 }
 for(let i=2;i>=0&&n;i--){
  const count=Math.min(n,s.domain.workers[i]);
  s.domain.workers[i]-=count;n-=count;
 }
 if(timed16(s))staffJobs16(s);
 else if(typeof remember239==='function')remember239(s);
}
function census161(s,action){
 const {workers,limit,beds,keep,reserve,cost,blocked}=recruitment161(s);
 const building=t=>modelTile(t,s.town.find(b=>b.t===t)||{});
 const stat=(pic,k,n)=>'<span class="'+(n===workers?'limit161':'')+'">'+building(pic)+k+'<b>'+workers+'/'+n+'</b></span>';
 const recall=recallCount161(s);
 return '<section class="census161"><div class="crewHead16">'+glyph('helm')+'<strong>Workers '+workers+'/'+limit+'</strong><b>'+freeHands(s)+' idle</b></div>'+
  summaryCrew229(s)+rosterView239(s)+'<div class="limits161">'+stat('house','Housing',beds)+stat('keep','Highkeep',keep)+'</div>'+
  (reserve?'<small>'+reserve+' in reserve · Return as capacity grows</small>':'')+
  action('hire',blocked?glyph('lock')+blocked:(s.gold<cost?'Need ':'Hire +1 · ')+glyph('gold')+cost,!!blocked||s.gold<cost)+
  (recall?action('recall','Recall '+recall+(staffTotal17(s)?' from production':' from Council')):'')+'</section>';
}
function crewPanel17(s,open){
 const rows=posts17.map(([t],i)=>s.town.map((b,site)=>b.t===t?postControls229(s,i,site,true):'').join('')).join('');
 const assigned=staffTotal17(s),owners=posts17.filter((_,i)=>postSlots17(s,i));
 const reward=posts17.map(([t,k],i)=>postYield17(s,i)?glyph(k)+'+'+postYield17(s,i):'').join(' ');
 const sites=posts17.map(([t],i)=>postSlots17(s,i)?modelTile(t):'').join('');
 return rows?'<details class="crew17"'+(open?' open':'')+'><summary><span class="employ229"><b>'+(assigned?'Production · '+assigned+' assigned':'Assign workers')+'</b><small>'+(assigned?reward+' / expedition win':(owners.length===1?structures[owners[0][0]][0]+' · ':'')+'Faster batches')+'</small><span>'+sites+'</span></span></summary>'+rows+'</details>':'';
}
function workPanel16(confirm=''){
 const s=state,w=s.jobs16,q=w?.queue||[];
 const action=(cmd,text,off=false,cls='')=>btn('jobs16:'+cmd,text,cls,'',off);
 const card=j=>{
  const crew=speed229(s,j,false);
  const end=confirm==='cancel-'+j.id?
    '<div class="jobRefund16">'+action('keep','Keep')+action('refund-'+j.id,'Refund all',false,'red')+'</div>':crew+action('cancel-'+j.id,'Cancel',false,'cancel16');
  return '<section data-task16="'+j.id+'"><header>'+glyph(j.kind==='study'?'quest':structures[j.t][1])+'<b>'+(j.kind==='study'?'Study':j.kind==='build'?'Build':'Upgrade')+' · '+titleJob16(j)+'</b><time>'+etaJob16(j)+'</time></header>'+
    '<progress max="'+j.total+'" value="'+(j.total-j.work)+'"></progress><div class="crewBar16">'+end+'</div></section>';
 };
 const active=timed16(s);
 const mode=active?(confirm==='classic'?'<small>Instant work · Smaller stores</small>'+action('keep','Keep timers')+action('confirm','Use classic'):action('classic',q.length?'Finish orders to switch modes':'Classic mode · Instant work',!!q.length)):
   '<small>Classic · Instant work &amp; smaller stores</small>'+action('timed','Use timers · Larger stores',false,'primary');
 const work=active?(q.length?q.map(card).join(''):'<section class="jobEmpty16">'+glyph('rise')+'<strong>No projects</strong><small>Build or research · 1 worker joins automatically</small></section>')+
  (q.length?'<small>2 sites + 1 study · '+q.length+'/6 orders<br>Wins speed up active projects</small>':'')+
  (w.history.length?'<div class="jobLog16">'+w.history.map(x=>'<span>✓ '+escapeVale(x)+'</span>').join('')+'</div>':''):'';
 const selected=modal.querySelector('.work16 > .selected240')?.dataset.task16;
 const people=modal.querySelector('.roster239')?.open,open=modal.querySelector('.crew17')?.open,supplies=modal.querySelector('.supply174')?.open;
 const services=modal.querySelector('.labor229')?.open;
 const scroll=modal.querySelector('.work16')?.closest('.card').scrollTop||0;
 panel('Work','helm','<div class="work16">'+
   census161(s,action)+(q.length?work:'')+crewPanel17(s,open)+councilControls229(s,services)+supplies174(s,supplies,confirm)+(!q.length?work:'')+(typeof dividend16==='function'?dividend16(s):'')+'<div class="mode16">'+mode+'</div></div>',false);
 if(selected){
  const row=modal.querySelector('[data-task16="'+selected+'"]');
  if(row)focusSite240(row);
 }
 if(people)modal.querySelector('.roster239').open=true;
 modal.firstChild.scrollTop=scroll;
}
function jobsAction16(cmd=''){
 if(state.journey||townEditor)return;
 const s=state;
 const done=settleJobs16(s),w=s.jobs16;
 const [op,n,where]=cmd.split('-'),id=Number(n);
 if(op==='timed'){initJobs16(s);s.jobs16.classic=false}
 if(op==='hire')hire161(s);
 if(op==='agree'&&modal.querySelector('.supply174 [data-do="jobs16:agree-'+id+'"]')&&chooseHouse174(s,id)){soundCue('gear');toast('Legacy recorded')}
 if(op==='make'&&process174(s,id)){
  const r=chains174[id];toast('+'+amount174(s,id)+' '+r.name);soundCue('gear');
 }
 if(op==='recall')recall161(s);
 const delta=op==='crewAdd'?1:op==='crewSub'?-1:0;
 const site=delta&&posts17[id]?(where===undefined?stationIndex(posts17[id][0]):Number(where)):-1;
 const old=beforeWork240(s),assigned=delta&&s.town[site]&&postWorker17(s,id,delta,Date.now(),s.town[site]);
 let project;
 if(timed16(s)&&w){
  if(op==='confirm'&&!w.queue.length){
   for(const b of s.town)if(yields[b.t])collect(s,s.town.indexOf(b));
   w.classic=true;
  }
  if((op==='add'||op==='sub')&&adjustJob16(s,id,op==='add'?1:-1))project=w.queue.find(j=>j.id===id);
  if(op==='refund'&&cancelJob16(s,id))toast('Materials returned');
 }
 if(done||cmd){save();if(done||op==='refund'||(!walkCity&&['crewAdd','crewSub','recall'].includes(op)))rebuild();screen()}
 workPanel16(cmd);
 if(assigned)staffTrip239(site,delta,'p'+id,old);
 if(project)projectTrip239(project,op==='add'?1:-1,old);
}
let nextPoll16=0;
function pollJobs16(){
 const now=performance.now();if(now<nextPoll16)return;nextPoll16=now+1000;
 const s=state;
 if(!s.jobs16?.queue.length||jobsHeld16(s))return;
 const done=settleJobs16(s),work=modal.querySelector('.work16');
 if(done){
  save();rebuild();screen();
  const site=modal.querySelector('.sitePanel[data-mode="upgrade"]');
  const study=studies[modal.querySelector('.studySelection')?.dataset.study16];
  if(work)workPanel16();
  else if(modal.querySelector('.journalPage .folio'))syncJournal161();
  else if(study)researchHall(study.branch,'',study.id);
  else if(site)management(+site.dataset.site);
  soundCue('gear');toast('✓ '+s.jobs16.history[0]+(done>1?' +'+(done-1):''));
  return;
 }
 const label=hud.querySelector('.jobsToggle16 small'),clock=queueClock16(s);
 if(label&&label.textContent!==clock)label.textContent=clock;
 for(const pin of pins.querySelectorAll('.siteClock239')){
  const job=s.jobs16.queue.find(j=>j.id===+pin.dataset.job240);
  if(!job)continue;
  const eta=etaJob16(job),label=pin.querySelector('time');
  if(label.textContent!==eta){
   label.textContent=eta;
   pin.setAttribute('aria-label','Manage crew at '+structures[job.t][0]+' · '+job.hands+' workers · '+eta);
  }
 }
 for(const el of modal.querySelectorAll('[data-clock16]')){
  const j=s.jobs16.queue.find(row=>row.id===+el.dataset.clock16);
  if(j)el.textContent=etaJob16(j);
 }
 updateCrew229(s);
 if(work)for(const j of s.jobs16.queue){
  const row=work.querySelector('[data-task16="'+j.id+'"]');
  if(!row)continue;
  row.querySelector('time').textContent=etaJob16(j);
  row.querySelector('progress').value=j.total-j.work;
 }
}
