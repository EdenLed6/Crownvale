'use strict';
// Keep identity attached to a workplace, including when the site moves.
function place240(s,key,id){
 if(!key)return null;
 const n=+key.slice(1);
 if(key[0]==='j'){
  const j=s.jobs16?.queue.find(q=>q.id===n);
  if(!j)return null;
  if(j.kind==='build')return j;
  return s.town.find(b=>j.kind==='study'?b.t==='academy':b.x===j.x&&b.z===j.z)||null;
 }
 const type=key[0]==='c'?'council':posts17[n][0];
 return s.town.find(b=>b.t===type&&b.employees240?.includes(id))||s.town.find(b=>b.t===type)||null;
}
function workplaces240(s){
 const places=new Map(),slots=[0,1,2].map(i=>service161(s,i));
 roster239(s).forEach((key,id)=>{
  if(!key||key[0]==='c'&&slots[+key[1]]--<=0)return;
  const site=place240(s,key,id);
  if(site){
   if(!places.has(site))places.set(site,[]);
   places.get(site).push(id);
  }
 });
 return places;
}
function workersAt240(s,site){
 return workplaces240(s).get(typeof site==='number'?s.town[site]:site)||[];
}
function beforeWork240(s){
 const list=roster239(s);
 list.where=list.map((k,id)=>place240(s,k,id));
 return list;
}
function stationName240(s,b){
 if(!b)return 'Away';
 const same=s.town.filter(x=>x.t===b.t);
 return structures[b.t][0]+(same.length>1?' '+(same.indexOf(b)+1):'');
}
function reconcile240(s,team){
 for(const b of s.town){
  if(!b.employees240)continue;
  const active=b.employees240.filter(id=>team[id]&&place240(s,team[id],id)===b&&team[id][0]!=='j');
  if(!active.length)delete b.employees240;
  else if(active.length!==b.employees240.length)b.employees240=active;
 }
}
function point240(s,id,b){
 for(const site of s.town)if(site.employees240?.includes(id)){
  site.employees240=site.employees240.filter(n=>n!==id);
  if(!site.employees240.length)delete site.employees240;
 }
 b.employees240=[...(b.employees240||[]),id];
}
function namePost240(s,key,site,id,old){
 const first=roster239(s).findIndex((v,i)=>v===key&&old[i]===null);
 if(first<0)return;
 if(id<0)id=first;
 if(first!==id){
  s.hands239[first]=null;s.hands239[id]=key;
 }
 if(site&&key[0]!=='j')point240(s,id,site);
}
function shiftChoice240(s,key,site){
 const idle=freeHands(s);
 if(idle<2)return '<small>'+idle+' idle</small>';
 const buttons=roster239(s).map((k,id)=>k===null?
  '<button type="button" data-send240="'+id+'" aria-label="Send '+name239(id)+'">'+workerFace229(id,true)+name239(id)+'</button>':'').join('');
 return '<details class="picker240" data-slot240="'+key+'" data-at240="'+site+'"><summary>Choose · '+idle+' idle</summary><div class="people240">'+buttons+'</div></details>';
}
function rosterRow240(s,key,ids){
 const label=!key?'Idle':key==='reserve'?'Council reserve':key[0]==='j'?titleJob16(s.jobs16.queue.find(j=>j.id===+key.slice(1))):
  key[0]==='p'?stationName240(s,place240(s,key,ids[0])):['Foresters','Scribes','Guards'][+key[1]];
 return '<div><b>'+label+'</b><div class="people240">'+ids.map(id=>
  '<button type="button" data-choose240="'+id+'" aria-expanded="false">'+workerFace229(id,true)+name239(id)+'</button>').join('')+'</div></div>';
}
function choices240(s,id){
 const key=roster239(s)[id],role=key&&key[0],n=key&&+key.slice(1);
 if(key===undefined)return '';
 const current=place240(s,key,id);
 let release='';
 const button=(k,i,title,status='',disabled=false)=>'<button type="button" data-slot240="'+k+'" data-at240="'+i+'" data-send240="'+id+'"'+(disabled?' disabled':'')+'>'+title+(status?'<small>'+status+'</small>':'')+'</button>';
 const actions=[],blocked=[];
 if(key){
  const active=role==='j'&&s.jobs16.queue.find(j=>j.id===n)?.hands===1;
  const recall=button(key,s.town.indexOf(current),'Recall '+name239(id),active?'Last worker':role==='j'?'Project':current?stationName240(s,current):'Unavailable',active||!current);
  release='<div class="recall240">'+recall+'</div>';
  if(active||!current||commitments161(s)>workforce(s))return '<div class="targets240">'+release+'</div>';
 }
 s.town.forEach((b,i)=>{
  const p=posts17.findIndex(row=>row[0]===b.t);
  if(p>=0&&!(current===b&&role==='p')){
   const full=postCount250(s,b)>=capPost250(b);
   (full?blocked:actions).push(button('p'+p,i,stationName240(s,b),full?'Full':(batch239(s,b)/60000-1)+' min batches',full));
  }
  if(b.t==='council')for(const [k,title] of ['Foresters','Scribes','Guards'].entries()){
   if(key==='c'+k)continue;
   const full=s.domain.workers[k]>=30;
   (full?blocked:actions).push(button('c'+k,i,title,full?'Full':stationName240(s,b),full));
  }
 });
 for(const j of s.jobs16?.queue||[])if(key!=='j'+j.id)(!j.hands||j.hands===4?blocked:actions).push(button('j'+j.id,-1,titleJob16(j),!j.hands?'Queued':j.hands===4?'Full':'+1 · '+eta229(j,1),!j.hands||j.hands>=4));
 const heading=(key?'Move ':'Send ')+name239(id);
 const targets=actions.join('')+release+blocked.join('');
 return '<div class="targets240" data-from250="'+(key||'')+'">'+(actions.length?'<b>'+heading+'</b>':'')+(targets||'No workplaces')+'</div>';
}
function chooseDuty240(s,id,key,index,recall){
 const team=beforeWork240(s);
 if(s.journey||s.front16||!Number.isInteger(id)||id<0||!/^([pc][012]|j[1-9]\d*)$/.test(key)||team[id]!== (recall?key:null))return;
 const kind=key[0],n=+key.slice(1),delta=recall?-1:1,site=s.town[index];
 const project=kind==='j'&&s.jobs16?.queue.find(j=>j.id===n);
 if(kind==='j'?!project:site?.t!==(kind==='p'?posts17[n][0]:'council'))return;
 if(recall)release239={owner:s,id,key,previous:team.filter(k=>k===key).length};
 try{
  const ok=kind==='p'?postWorker17(s,n,delta,Date.now(),site,id):kind==='c'?assignHands(s,n,delta):adjustJob16(s,n,delta,s.jobs16.at);
  if(!ok)return;
  if(!recall&&kind!=='p')namePost240(s,key,site,id,team);
  return {team,delta,project};
 }finally{release239=null}
}
function dutyClick240(e){
 const b=e.target.closest('button[data-send240],button[data-choose240]');
 if(!b||b.disabled||!modal.contains(b)||modal.hidden||townEditor||state.front16||state.journey)return;
 const roster=b.closest('.roster239[open]'),pick=b.closest('.picker240[open]');
 if(!roster&&!pick)return;
 if(b.hasAttribute('data-choose240')){
  const show=b.getAttribute('aria-expanded')==='false';
  roster.querySelector('.targets240')?.remove();
  roster.querySelectorAll('button').forEach(x=>x.setAttribute('aria-expanded','false'));
  if(show){
   b.setAttribute('aria-expanded','true');
   b.parentElement.insertAdjacentHTML('afterend',choices240(state,+b.dataset.choose240));
   roster.querySelector('.targets240')?.scrollIntoView({block:'nearest'});
  }
  return;
 }
 const row=pick||b,id=+b.dataset.send240,key=row.dataset.slot240,index=+row.dataset.at240;
 const site=modal.querySelector('.sitePanel[data-mode="upgrade"]'),scroll=modal.firstChild.scrollTop;
 const from=b.closest('.targets240')?.dataset.from250,recall=!!b.closest('.recall240');
 const done=settleJobs16(state),result=from&&!recall?transfer250(state,id,from,key,index):chooseDuty240(state,id,key,index,recall);
 if(!done&&!result)return;
 save();if(done||!walkCity)rebuild();screen();
 if(site)management(+site.dataset.site);
 else workPanel16();
 modal.firstChild.scrollTop=scroll;
 if(!result)return;
 soundCue('gear');
 if(result.moved!==undefined){
  const target=place240(state,key,id);
  if(target)workerTrip229(state.town.indexOf(target),1,id,target,result.origin);
  const label=result.project?titleJob16(result.project):key[0]==='c'?['Foresters','Scribes','Guards'][+key[1]]:stationName240(state,target);
  toast(name239(id)+' · '+label);
 }else if(result.project)projectTrip239(result.project,result.delta,result.team);
 else staffTrip239(index,result.delta,key,result.team);
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',dutyClick240);
function badge240(w){
 if(!w.label){
  w.label=document.createElement('span');
  w.label.className='badge240';w.label.textContent=w.body.name;
 }
 if(!w.label.isConnected)pins.append(w.label);
 const p=w.body.position,[x,y]=screenAt(p.x,p.y+2.1,p.z);
 const blocked=x<38||x>innerWidth-38||y<145||y>innerHeight-150||!modal.hidden||
  pinList.some(({el,banner})=>!el.hidden&&Math.abs(el._px42-x)<(banner?112:68)&&Math.abs(el._py42-y)<38);
 if(w.label.hidden!==blocked)w.label.hidden=blocked;
 if(!blocked)w.label.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
}
