'use strict';
// A trip may be a useful supply run without advancing the pinned objective.
function tripIntent10(s,j){
 const g=activeQuest(s),matches=matchingGoals41(s,j);
 const main=matches.some(q=>q.key===g.key);
 const region=j.expanse!=null?j.expanse:-1;
 const clue=region>=0&&!j.under43&&(s.trace9?.focus===region||s.trace9?.relay===region);
 return {g,matches,main,clue,region};
}
function frontierReward10(s,j){
 if(j.expanse==null)return '';
 const first=!s.outlands?.[j.expanse];
 return '<div class="yield10"><span>Clear</span>'+ledgerIcon('steel')+'+'+(j.tier+Number(first))+ledgerIcon('ore')+'+'+j.tier+ledgerIcon('ink')+'+'+(first?3:1)+'</div>';
}
function departure10(s,j){
 if(j.road||j.intent10)return;
 const {g,main}=tripIntent10(s,j);
 // Store only short explanatory text. Credit always uses the live predicates.
 if(typeof startItinerary11==='function')startItinerary11(s,j);
 j.intent10={key:g.key,title:g.title.replace(/[<>]/g,'').slice(0,96),progress:String(g.progress).replace(/[<>]/g,'').slice(0,24),main};
}
function preview10(s,j,label,detail,tracked){
 const {matches,clue}=tripIntent10(s,j);
 const compact=matches.some(q=>q.title.toLowerCase()===label.toLowerCase());
 const plain=j.id!=null,goal=compact?'On clear':label;
 const hint=typeof projectHint10==='function'?projectHint10(s,j):'';
 const facts='<div class="atlasFacts"><span>'+escapeVale(goal)+'</span><b>'+detail+'</b></div>';
 return tracked+facts+frontierReward10(s,j)+(plain&&!compact?'<small class="source10">Clear to earn</small>':'')+
  (hint?'<div class="project10">'+icon('anvil')+escapeVale(hint)+'</div>':'')+
  (!clue&&j.expanse!=null&&suggest10(s)===j.expanse?'<small class="new10">Different approach · '+escapeVale(duties8[localDuty8[j.expanse]][0])+'</small>':'');
}
const tripMemory10=new WeakMap();
function recordTrip10(s,j,fell){
 if(tripMemory10.has(j))return tripMemory10.get(j);
 const area=j.expanse,away=area!=null;
 if(typeof endItinerary11==='function')endItinerary11(s,j,fell);
 const was=j.intent10,g=was?questGuide(s,was.key):activeQuest(s);
 const actual=!!victoryKind(j),delta=was&&was.key===g.key&&g.progress!==was.progress;
 const objective=j.trial&&!j.rule280&&!j.medal?'Trial · Clear and explore all rooms':missionTitle41(j);
 const rows=[];
 if(typeof caseReceipt11==='function'){
  const receipt=caseReceipt11(s,j);
  if(receipt)rows.push(receipt);
 }
 if(!actual&&!j.tale11?.resolved)rows.push('<strong>'+(j.id===0&&j.rooms&&!j.saga&&!j.trial&&!away?(j.legend?'Pale King':'Pack Leader')+' escaped · 0/1':'Unfinished · '+escapeVale(objective))+'</strong>');
 if(!j.trail161&&was&&!was.main&&!delta&&was.key!=='main'&&!g.ready&&was.key===g.key)rows.push(escapeVale(was.title.replace(/^Hunt the Pale King$/i,'Pale King'))+' · Different trip');
 if(!j.trail161&&delta)rows.push(escapeVale(was.title)+' · '+escapeVale(was.progress)+' → '+escapeVale(String(g.progress)));
 if(!j.trail161&&g.ready)rows.push('Journal · Reward ready');
 if(j.branch10)rows.push(branchResult10(j));
 if(away){
  const log=s.routes10??={v:1,recent:[]};
  log.recent.unshift([area,heroWeapon(s),j.mission8?j.mission8.kind+1:0,j.under43?1:0,fell?0:actual?2:1]);
  log.recent.length=Math.min(10,log.recent.length);
 }
 note10('return',fell?'loss':actual?'win':'left',j);
 const result=rows.length?'<div class="receipt10">'+rows.join('<br>')+'</div>':'';
 tripMemory10.set(j,result);
 return result;
}
// Recommend a different traversal rule. Player-set cases and the route menu stay intact.
function suggest10(s){
 const recent=s.routes10?.recent;
 if(!recent?.length)return -1;
 let best=-1,high=-Infinity;
 const offered=(s.log11||[]).slice(0,6).map(r=>r.target&&regions23[+r.target.split(':')[1]]?.job);
 // A short resource run should not hide paths earned by clearing harder regions.
 const last=regions23[recent[0][0]].risk;
 const mastered=regions23.reduce((max,r,i)=>s.outlands?.[i]?Math.max(max,r.risk):max,1);
 const safeRisk=recent[0][4]===2?Math.min(5,mastered+1):Math.min(last,mastered+1);
 regions23.forEach((r,k)=>{
  if((!s.outlands?.[k]&&r.risk>safeRisk)||regions23[recent[0][0]].job===r.job)return;
  if(offered[0]===r.job&&offered[1]===r.job)return;
  let score=(s.outlands?.[k]?0:14)-r.risk;
  offered.forEach((job,t)=>{if(job===r.job)score-=6-t});
  recent.forEach(([id,weapon,mission,under,win],index)=>{
   const prev=regions23[id],weight=10-index;
   score-=weight*((id===k?4:0)+(r.job===prev.job?3:0)+(r.shape===prev.shape?1:0)+(mission&&mission-1===localDuty8[k]?2:0)+(id===k&&weapon===heroWeapon(s)&&!under&&win!==0?2:0));
  });
  if(score>high){high=score;best=k}
 });
 return best>=0&&regions23[best].job!==regions23[recent[0][0]].job?best:-1;
}
function markProjects10(s,mode,places){
 const suggestion=mode==='lands'?suggest10(s):-1;
 let marked=0;
 places.forEach(([key],index)=>{
  const [type,k]=key.split(':');
  if(!['zone','wild','land'].includes(type))return;
  const pin=modal.querySelector('.cvPin[data-index="'+index+'"]');
  if(!pin||pin.disabled)return;
  const dest=type==='zone'?{id:+k}:type==='wild'?{wild:k}:{expanse:+k};
  const project=typeof projectHint10==='function'&&(type!=='land'||s.outlands?.[+k]&&marked<2)&&projectHint10(s,dest);
  if(project)marked++;
  const different=type==='land'&&+k===suggestion;
  if(!project&&!different)return;
  const tag=document.createElement('span');tag.className='pinTag10';
  tag.innerHTML=icon(project?'anvil':'map');
  pin.append(tag);
  pin.setAttribute('aria-label',pin.getAttribute('aria-label')+', '+(project||'Different approach'));
 });
}
function validCrown10(s){
 const v=s.routes10,j=s.journey,i=j?.intent10;
 if(v!==undefined&&(!v||v.v!==1||!Array.isArray(v.recent)||v.recent.length>10||!v.recent.every(a=>Array.isArray(a)&&a.length===5&&a.every((x,k)=>Number.isInteger(x)&&x>=0&&x<=[19,5,4,1,2][k]))))return false;
 if(j?.trail161!==undefined&&(typeof validTrail161!=='function'||!validTrail161(j.trail161)))return false;
 if(i!==undefined&&(!i||typeof i.main!=='boolean'||!['key','progress','title'].every(k=>typeof i[k]==='string'&&i[k].length<=96)))return false;
 return !j||j.branch10===undefined||validBranch10(s,j);
}
const audit10={enabled:false,log:[],start:0};
function note10(event,choice,j=state.journey){
 if(!audit10.enabled)return;
 const k=j?.expanse??j?.wild??j?.id??'';
 audit10.log.push([Math.round(performance.now()-audit10.start),Math.floor((state.activeMs||0)/1000),event,String(choice).slice(0,40),j?.hp??null,autoGather?.run?'Run':autoGather?'Gather':'Manual',k,j?.intent10?.key??'',j?.loot?goods.map(id=>j.loot[id]):null]);
 if(audit10.log.length>240)audit10.log.shift();
}
function diaryTools10(){
 return '<details class="lab10"><summary>Playtest · Local only</summary><small>Optional · Last 240 actions, HP and mode in memory. Cleared on restart.</small>'+
  '<div class="localButtons10"></div>'+ 
  (audit10.log.length?'<textarea readonly aria-label="Playtest events">'+escapeVale(JSON.stringify(audit10.log))+'</textarea>':'')+'</details>';
}
document.addEventListener('toggle',e=>{
 const box=e.target;
 if(!box.matches?.('.lab10'))return;
 const controls=box.querySelector('.localButtons10');
 controls.innerHTML=box.open?cta('auditToggle',audit10.enabled?'Stop recording':'Record this session','')+
  (audit10.log.length?cta('auditClear','Delete events',''):''):'';
},true);
function toggleLog10(clear){
 if(clear||!audit10.enabled){audit10.log=[];audit10.start=performance.now()}
 audit10.enabled=!clear&&!audit10.enabled;settings();
 const box=modal.querySelector('.lab10');box.open=true;box.scrollIntoView({block:'center'});
}

