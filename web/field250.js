'use strict';
// One optional mastery per founding wilderness. Earn it only with a live exploration finish.
const skills250={
 wood:{title:'Quiet grove',pic:'wood',task:'Leave every tree standing'},
 coast:{title:'Warm the castaway',pic:'fire',task:'Lead the fisher to a lit beacon'},
 dunes:{title:'Sky reader',pic:'map',task:'Read all four pillars before taking a shard'}
};
function skillBit250(k){
 const i=wildKeys.indexOf(k);
 return i<0?0:1<<i;
}
function validSkills250(s){
 const b=s.boons250;
 if(b!==undefined&&(!Number.isInteger(b)||b<0||b>7||wildKeys.some(k=>(b&skillBit250(k))&&!(s.explorations?.[k]>=2))))return false;
 const j=s.journey;
 if(!j||j.skill250===undefined)return true;
 if(!skillBit250(j.wild)||j.hunt||!(j.run>0))return false;
 const won=!!(b&skillBit250(j.wild));
 if(j.skill250==='known')return won;
 if(j.skill250==='earned')return won&&!!j.cleared;
 if(won)return false;
 return j.skill250==='open'||j.skill250==='warmed'&&j.wild==='coast'&&!!j.rescued||j.skill250==='read'&&j.wild==='dunes'&&j.reading?.length===4;
}
function openSkill250(s,j){
 if(!j.run||j.hunt||!skillBit250(j.wild))return;
 j.skill250=s.boons250&skillBit250(j.wild)?'known':'open';
 if(j.wild==='wood')for(const n of j.nodes)if(n.t==='wood'&&n.done)n.spentBefore=true;
}
function wildSkillState250(j){
 if(j.skill250==='earned'||j.skill250==='known')return 'known';
 if(j.cleared)return 'miss';
 if(j.wild==='wood')return j.nodes.some(n=>n.t==='wood'&&n.done&&!n.spentBefore)?'miss':'keep';
 if(j.wild==='coast')return j.skill250==='warmed'?'keep':'open';
 return j.skill250==='read'?'keep':j.found>0?'miss':'open';
}
function earnSkill250(s,j){
 if(!j.skill250||j.hp<=0||j.hunt||!j.run||wildSkillState250(j)!=='keep')return;
 s.boons250=(s.boons250||0)|skillBit250(j.wild);
 j.skill250='earned';
}
function skillCard250(k,phase,book=false){
 const spec=skills250[k];
 const note=book?wildRegions[k].name:phase==='known'?'Learned':phase==='miss'?'Try next visit':phase==='keep'?'Finish this trip':'Optional';
 return '<div class="skill250">'+icon(spec.pic)+'<div><b>'+escapeVale(phase==='known'?spec.title:spec.task)+'</b><small>'+note+' · +1.5 m sight here on Explore</small></div></div>';
}
function skillProgress250(j){
 if(!j.skill250)return '';
 return skillCard250(j.wild,wildSkillState250(j));
}
function skillJournal250(root,tab){
 const old=root.querySelector('.skills250'),expanded=old?.open;
 old?.remove();
 if(tab!=='active')return;
 const skills=wildKeys.filter(k=>state.explorations?.[k]&&!(state.boons250&skillBit250(k)));
 if(!skills.length)return;
 const nearby=root.querySelector('.nearby15');
 (nearby||root).insertAdjacentHTML(nearby?'beforebegin':'beforeend','<details class="skills250 ledger161"'+(expanded?' open':'')+'><summary>Wild lands · '+skills.length+' optional</summary>'+skills.map(k=>skillCard250(k,'open',true)).join('')+'</details>');
 const box=root.querySelector('.skills250');
 box.querySelector('summary').addEventListener('click',()=>{
  if(!box.open)requestAnimationFrame(()=>{if(box.open&&box.isConnected)box.scrollIntoView({block:'nearest'})});
 });
}
function activityRows250(s,filter,add){
 if(typeof placeGuide219==='function'){
  const q=placeGuide219(s),tab=q.done?'completed':s.places219?'active':'available';
  if(tab===filter)add({key:'lantern250',pic:'fire',title:q.title,progress:q.progress,local:true},q.done?'done':s.places219?'secondary':'offer',['zone:0']);
 }
 if(filter==='available')return;
 for(const k of wildKeys){
  if(!s.explorations?.[k])continue;
  const won=!!(s.boons250&skillBit250(k));
  if((filter==='completed')!==won)continue;
  const {title,pic}=skills250[k];
  add({key:'skill250_'+k,pic,title,progress:won?'1/1':'0/1',local:true},won?'done':'secondary',['wild:'+k]);
 }
}
function focusTrip250(sheet,key,data,destination){
 const a=atlas23;
 const g=a.rows175.find(row=>row.key===a.focus175&&row.areas.includes(key));
 const scroll=sheet.querySelector('.atlasScroll91');
 if(!scroll)return;
 const k=destination.wild;
 if(k&&skillBit250(k)&&state.explorations?.[k]){
  const html=skillCard250(k,state.boons250&skillBit250(k)?'known':'open');
  if(g?.key==='skill250_'+k)scroll.insertAdjacentHTML('afterbegin',html);
  else (scroll.querySelector('.pay11')||scroll.lastElementChild)?.insertAdjacentHTML('afterend',html);
 }
 if(!g||g.kind==='done'||g.ready)return;
 let target;
 if(g.key==='lantern250')target=scroll.querySelector('.enter219');
 else if(g.key==='pale')target=sheet.querySelector('[data-do="wolf11"]');
 else if(g.kind==='offer'){
  target=[...scroll.querySelectorAll('.take179')].find(el=>el.dataset.do==='take179:'+g.key);
  const list=target?.closest('details');
  if(list){list.open=true;list.parentElement.prepend(list)}
 }else{
  const side=g.kind==='secondary'&&!data.accepted.some(t=>t.key===g.key)&&g.key!=='main'&&!g.order&&!g.guard;
  if(!side&&!questMatches161(state,g,destination))return;
  if(side&&destination.expanse!=null){
   const task=stakes14(state,destination).find(r=>g.key===r.kind+'-'+key.replace(':','-'));
   const blocked=destination.under43||g.minRisk>destination.tier||sheet.querySelector('[data-do^="min179:"]');
   if(task?!task.eligible:blocked)return;
  }
  target=sheet.querySelector('.split [data-do="'+(key.startsWith('land:')?'venture':key)+'"]');
 }
 if(!target)return;
 target.classList.add('selected250');
 target.setAttribute('aria-label',(target.getAttribute('aria-label')||target.textContent.trim())+' · Map selection · '+g.title);
 const related=[...scroll.querySelectorAll('[data-matches161]')].find(el=>el.dataset.matches161===g.key);
 if(related)related.parentElement.prepend(related);
 if(g.key==='pale'&&g.kind==='secondary'){
  const label=scroll.querySelector('.hunt17 small');
  if(label)label.textContent='Selected · Special hunt';
 }
}
