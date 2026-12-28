'use strict';
// The post belongs to the profession. Duplicate buildings share it and keep separate bins.
function workerFace229(n,on){
 const skin=['#efbb86','#b9765c','#e49a66','#a86245'][n%4],cloth=['#4bbba8','#d68b58','#487fab','#b3679a'][n%4];
 const path='M2 29Q2 21 9 20Q5 17 6 12L4 11L7 8Q9 1 15 2Q22 2 23 8L26 11L24 12Q24 17 20 20Q28 21 28 29Z';
 return '<svg class="face229" viewBox="0 0 30 31" aria-hidden="true">'+(on?
  '<path d="'+path+'" fill="#311c26"/><path d="M3 29Q5 19 15 21Q25 19 27 29Z" fill="'+cloth+'"/><path d="M9 22L15 26L21 22M9 24V29M21 24V29" fill="none" stroke="#f6ce81" stroke-width="2"/><path d="M8 11H22V15Q20 24 15 22Q8 22 8 15Z" fill="'+skin+'"/><path d="M11 14V16M18 14V16M14 19H16" stroke="#281826" stroke-width="1.8" stroke-linecap="round"/><path d="M7 10Q8 3 15 3Q22 3 23 10L25 11H5Z" fill="#f5bc62"/><path d="M9 8L20 8" stroke="#9a482d" stroke-width="2"/>':
  '<path d="'+path+'" stroke="#a7bbb7" stroke-width="1.4" stroke-dasharray="3 2" fill="#172d38"/>')+'</svg>';
}
function slots229(n,cap){
 return '<span class="slots229" aria-hidden="true">'+Array.from({length:cap},(_,i)=>workerFace229(i,i<n)).join('')+'</span>';
}
function bin229(s,i){
 const b=s.town[i],n=ready(b,Date.now(),s),cap=cap16(s,b);
 return '<div class="bin229"><div><b data-qty229>'+n+'/'+cap+'</b><small>Stored</small><progress aria-label="Stored '+supplyNames[yields[b.t]]+'" max="'+cap+'" value="'+n+'"></progress></div>'+
  cta('get:'+i,outputClock(i),'batch',!n)+'</div>';
}
function extra229(s,i,n){
 const posts17=s.posts17?.slice()||[0,0,0];posts17[i]=n;
 return postYield17({...s,posts17},i);
}
function postControls229(s,i,site){
 const [t,k,name]=posts17[i],cap=postSlots17(s,i),n=s.posts17?.[i]||0,idle=freeHands(s),v=postYield17(s,i);
 const local=Number.isInteger(site),full=n>=cap,shared=sumCount(s,t)>1;
 const ctrl=add=>btn(local?'work229:'+(add?'give':'take')+'-'+site:'jobs16:'+(add?'crewAdd':'crewSub')+'-'+i,add?'+':'−',add?'add229':'sub229',(add?'Assign ':'Release ')+name,add?(!idle||full):!n);
 const output=local?'+'+v+' '+supplyNames[k]:structures[t][0]+' · +'+v+' '+k;
 const status=full?(cap===3?'Full':'Next slot · Lv '+(cap*2+1)):!idle?'Free a worker in Work':'+1 worker → +'+extra229(s,i,n+1)+' '+supplyNames[k];
 const slot=slots229(n,cap)+'<b>'+n+'/'+cap+'</b>';
 const assign=local&&!full&&idle?btn('work229:slot-'+site,slot,'slot229','Fill one '+name+' slot'):'<div>'+slot+'</div>';
 return '<section class="post229" aria-label="'+name+'">'+
  '<div class="title229">'+glyph(k)+'<strong>'+(local&&!n?'Assign ':'')+name+(shared?' · Shared':'')+'</strong><small>'+idle+' idle</small></div>'+
  '<div class="step229">'+ctrl(false)+assign+ctrl(true)+'</div>'+
  '<div class="line229"><span aria-live="polite">'+(local?(n?output+' / expedition win':'Expedition bonus'):output+' / win')+'</span><small>'+status+'</small></div></section>';
}
function production229(s,i){
 const b=s.town[i],p=posts17.findIndex(row=>row[0]===b.t);
 if(!yields[b.t])return '';
 return bin229(s,i)+(p<0?'':postControls229(s,p,i));
}
function eta229(j,delta){
 const hands=j.hands+delta;
 return hands>0&&hands<=4?workText16(j.work*10/jobsSpeeds16[hands]):'';
}
function upgradeOffer229(s,b,i,reason){
 const timed=timed16(s),q=s.jobs16?.queue||[],idle=freeHands(s);
 const busy=timed&&(q.length>=6||!q.length&&!idle);
 const queue=timed&&(!idle||q.filter(j=>j.kind!=='study'&&j.hands).length>=2);
 const caption=busy?jobBlocked16(s):(queue?'Queue upgrade':'Upgrade to '+(b.l+1))+(timed?' · '+jobHint16(s,b.t,b.l+1):'');
 const help=timed&&!busy&&!reason?'<small class="cost229">'+(queue?'Starts when a crew is free':'1 worker starts automatically')+'</small>':'';
 return cta('up:'+i,glyph('rise')+caption,'primary',busy||!!reason)+help;
}
function speed229(s,j,local){
 const idle=freeHands(s),n=j.hands;
 if(!n){
  const slots=j.kind==='study'?1:2;
  const wait=s.jobs16.queue.filter(q=>q.hands&&(q.kind==='study')===(j.kind==='study')).length>=slots;
  return '<small class="pending229">'+(wait?'Waiting for '+(j.kind==='study'?'research':'building')+' slot':'Starts with next idle worker')+'</small>';
 }
 const ctrl=add=>btn((local?'work229:'+(add?'faster':'slower'):'jobs16:'+(add?'add':'sub'))+'-'+j.id,add?'+':'−',add?'add229':'sub229',(add?'Add worker':'Release worker')+' · '+titleJob16(j),add?(!idle||n===4):n<=1);
 const preview=n===4?'Full':!idle?'No idle workers':'+1 worker → '+eta229(j,1);
 return '<div class="speed229" data-speed229="'+j.id+'"><div class="step229 jobHands16">'+ctrl(false)+'<div>'+slots229(n,4)+'<b>'+n+'/4</b></div>'+ctrl(true)+'</div>'+
  '<div class="line229"><b>×'+jobsSpeeds16[n]/10+' speed</b><small data-faster229>'+preview+'</small></div></div>';
}
function upgradeCrew229(s,j){
 return '<section class="active229" data-project229="'+j.id+'"><div class="title229">'+glyph('rise')+'<b>Upgrade · Lv '+j.level+'</b><time data-clock16="'+j.id+'">'+etaJob16(j)+'</time></div>'+
  '<progress aria-label="Upgrade progress" value="'+(j.total-j.work)+'" max="'+j.total+'"></progress>'+speed229(s,j,true)+'</section>';
}
function updateCrew229(s){
 for(const box of modal.querySelectorAll('[data-speed229]')){
  const j=s.jobs16.queue.find(row=>row.id===+box.dataset.speed229);if(!j)continue;
  if(j.hands<4&&freeHands(s))box.querySelector('[data-faster229]').textContent='+1 worker → '+eta229(j,1);
  const meter=box.closest('.active229')?.querySelector('progress');if(meter)meter.value=j.total-j.work;
 }
}
function councilControls229(s,open){
 const d=s.domain,total=d.workers.reduce((a,b)=>a+b,0);
 if(!lvl(s,'council')&&!total)return '';
 const titles=['Foresters','Scribes','Guards'],pics=['wood','ink','shield'],units=['timber & stone / saga win','insight / saga win','hero HP · always'];
 const rows=titles.map((name,i)=>{
  const n=d.workers[i],bonus=i===2?3:1,active=service161(s,i),per=bonus*active;
  const step=add=>btn('work229:'+(add?'join':'leave')+'-'+i,add?'+':'−',add?'add229':'sub229',(add?'Assign ':'Release ')+name,add?!freeHands(s)||n>=30||!lvl(s,'council'):!n||!lvl(s,'council'));
  return '<div class="civic229"><div class="title229">'+glyph(pics[i])+'<b>'+name+'</b><small>+'+bonus+' each</small></div>'+
   '<div class="step229">'+step(false)+'<b>'+n+' workers</b>'+step(true)+'</div><small>+'+per+' '+units[i]+(active<n?' · '+(n-active)+' reserve':'')+'</small></div>';
 }).join('');
 return '<details class="labor229"'+(open?' open':'')+'><summary>'+glyph('shield')+' Council · '+total+' assigned</summary>'+rows+'</details>';
}
function summaryCrew229(s){
 const count=s.domain.workers.reduce((a,b)=>a+b,0),q=s.jobs16?.queue||[];
 const slots=[['Building',q.filter(j=>j.kind!=='study').reduce((a,b)=>a+b.hands,0)],['Study',q.filter(j=>j.kind==='study').reduce((a,b)=>a+b.hands,0)],['Production',staffTotal17(s)],['Council',count]].filter(v=>v[1]);
 return slots.length?'<div class="counts229">'+slots.map(([k,n])=>'<span>'+k+' <b>'+n+'</b></span>').join('')+'</div>':'';
}
function workAction229(arg){
 const s=state;
 if(s.journey||s.front16||townEditor||modal.hidden||!/^(give|slot|take|join|leave|slower|faster)-\d+$/.test(arg))return;
 const [cmd,key]=arg.split('-'),n=Number(key);
 const box=modal.querySelector('.sitePanel[data-mode="upgrade"]'),site=box&&+box.dataset.site;
 const button=modal.querySelector('button[data-do="work229:'+arg+'"]:not(:disabled)');
 if(!button)return;
 const scroll=modal.firstChild.scrollTop,done=settleJobs16(s);
 const service=cmd==='join'||cmd==='leave';
 const post=cmd==='give'||cmd==='slot'||cmd==='take';
 const delta=['give','slot','join','faster'].includes(cmd)?1:-1;
 let changed=false;
 if(service&&button.closest('.labor229[open]'))changed=assignHands(s,n,delta);
 if(box&&button.closest('.sitePanel')===box){
  const b=s.town[site];
  if(post&&n===site&&b)changed=postWorker17(s,posts17.findIndex(row=>row[0]===b.t),delta);
  if((cmd==='faster'||cmd==='slower')&&jobsHere16(s,b)?.id===n)changed=adjustJob16(s,n,delta,s.jobs16.at);
 }
 if(!changed&&!done)return;
 save();
 if(done||post&&!walkCity)rebuild();
 screen();
 if(service)workPanel16();else management(site);
 modal.firstChild.scrollTop=scroll;
 if(changed){
  soundCue('gear');
  if(post&&typeof workerTrip229==='function')workerTrip229(site,delta);
 }
}
