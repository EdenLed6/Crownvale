'use strict';
function siteYield14(b){
 const {t,l}=b,shared=['forge','garden','granary'].includes(t),best=shared?lvl(state,t):l;
 const [key,name,val]=buildingStats(t,best,b)[0];
 const output=yields[t]?val+'/'+batch239(state,b)/60000+'min':t==='keep'?'Max Lv.'+val:val+' '+name.replace('/ saga','/ saga win');
 const info=yields[t]?'Max '+(typeof cap16==='function'?cap16(state,b):3*l):name.includes(' / ')?name:'Permanent · '+name;
 return '<small class="yield14" title="'+info+'">'+glyph(key)+'<span>'+output+'</span></small>';
}
function layoutHall14(root){
 const card=root.querySelector('.card'),row=card.querySelector('.realmRoad13');
 card.classList.add('hall14');
 const head=card.querySelector('.headrow');
 head.querySelector('h2').insertAdjacentHTML('beforebegin','<span class="king14">Kingdom</span>');
 const king=head.querySelector('.king14');
 king.remove();
 head.querySelector('.round').insertAdjacentHTML('beforebegin',btn('court219:open',icon('crown')+'Court'+(state.court219?.pending>=0?'<b class="dot">!</b>':''),'courtOpen219','Court and diplomacy'));
 const tabs=card.querySelector('.realmTabs9');
 const list=card.querySelector('.buildingList9');
 const scroll=document.createElement('div');
 scroll.className='shelf14';tabs.before(scroll);scroll.append(tabs,list);
 row.id='kingdomJourneys14';
 root.append(row);
 card.setAttribute('aria-owns',row.id);
 row.setAttribute('role','group');row.setAttribute('aria-label','Kingdom journeys');
 const nav=card.querySelectorAll('.hallFilter button');
 nav.forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));
}
function readHall14(root){
 return {purpose260:root.querySelector('.purpose260')?.value,search250:root.querySelector('.find250 input')?.value,tab:root.querySelector('.wards7[open]')?'wards7':root.querySelector('.paths8[open]')?'paths8':''};
}
function restoreHall14(root,memo){
 const input=root.querySelector('.find250 input');
 if(input&&(memo.search250||memo.purpose260)){
  const purpose=root.querySelector('.purpose260');
  if(purpose&&memo.purpose260)purpose.value=memo.purpose260;
  input.value=memo.search250||'';input.dispatchEvent(new Event('input'));
 }
 if(memo.tab)root.querySelector('.'+memo.tab+' > summary').click();
}
// Mirror the actual conditions at return. Looking at the exit must never award progress.
function leaveField14(s,j){
 const keep=[],reset=[],v=s.works13,q=j.survey13;
 const pact=j.pact172;
 if(pact&&v?.pacts172?.[pact.i>>1]<0&&!j.road&&!j.deep6?.below&&j.hp>0){
  (pact.done?keep:reset).push(pacts172[pact.i].name+(pact.done?' · Seal pact':' · Gold flag'));
 }
 if(q&&v&&v.focus===q.id&&!j.road&&!j.deep6?.below&&!j.under43&&j.expanse!=null&&j.hp>0){
  const p=workSpec13(s,q.id);
  if(surveyed13(j,p))keep.push(p.title+' · Plan');
  else reset.push(p.title+' · '+q.n+'/'+p.target);
 }
 const b=s.bonds13,i=b?.lead,m=b?.folk[i];
 if(m&&!m.ready&&m.step<6&&!j.road&&j.hp>0){
  const task=nextBond13(i,m),n=bondProgress13(task,j);
  if(n>=task.count)keep.push(bondNames13(i)+' · Story');
  else if(n)reset.push(bondNames13(i)+' · '+n+'/'+task.count);
 }
 if(j.watch13){
  const o=watchSelected13(s);
  if(o?.region===j.expanse&&j.watch13.done&&!j.road&&j.hp>0&&!j.deep6?.below&&validWatch13(s))keep.push('Night watch');
  else reset.push('Night watch');
 }
 const goal=missionTitle41(j);
 return '<div class="exit14"><div>'+glyph('check')+'Keep · Supplies & XP'+keep.map(k=>'<b>'+escapeVale(k)+'</b>').join('')+'</div>'+
 '<div>'+glyph('map')+'Reset · Field map'+[goal,...reset].filter(Boolean).map(k=>'<b>'+escapeVale(k)+'</b>').join('')+'</div></div>';
}
function results14(outcome,watch,city,companions){
 const gains=city+watch+companions;
 return (gains?'<div class="gains14">'+gains+'</div>':'')+outcome;
}
