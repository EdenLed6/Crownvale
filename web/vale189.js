'use strict';
// A bounded local history affects optional recommendations only.
function trailStamp189(s,j,result){
 const region=j.expanse,r=region!=null?regions23[region]:null;
 const place=j.saga?'s'+j.saga.region:j.legend?'pale':j.trial?'bells':r?'r'+region:j.wild||'z'+(j.id||0);
 const contract=j.road179?.kind;
 const goal=contract!=null?'charter'+contract:j.saga?'task'+j.saga.objective:j.hunt?'hunt':r?'job'+r.job:place;
 const biome=r?.art||j.wild||(j.saga?'saga':'keep');
 const quarry=j.nodes?.find(n=>n.beast?.boss>=0||n.t==='boss')?.beast;
 const foe=quarry?String(quarry.boss):r?.pic||'';
 const prize=contract!=null?routes179[contract][3]:r?relicKinds[region]:j.wild?'supplies':'steel';
 const weapon=s.hero?heroWeapon(s):0;
 return [place,goal,biome,foe,prize,weapon,result].map(x=>String(x).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,28)).join('/');
}
function validRecent189(s){
 const queue=s.rotation1810;
 if(queue!==undefined&&(!Array.isArray(queue)||queue.length>48||new Set(queue).size!==queue.length||
  !queue.every(k=>typeof k==='string'&&/^[a-zA-Z0-9_-]{1,28}$/.test(k))))return false;
 return s.recent189===undefined||Array.isArray(s.recent189)&&s.recent189.length<=24&&s.recent189.every(x=>typeof x==='string'&&x.length<=202&&/^[\w-]{1,28}(\/[\w-]{0,28}){5}\/[012]$/.test(x));
}
function remember189(s,j,fell){
 if(j.road||j.trial||!j.nodes)return;
 const outcome=fell?0:j.cleared||j.trophy||j.road179?.step===3?2:1;
 const stamp=trailStamp189(s,j,outcome),place=stamp.split('/')[0];
 const previous=s.rotation1810||new Set((s.recent189||[]).map(x=>x.split('/')[0]));
 s.rotation1810=[place,...Array.from(previous).filter(x=>x!==place)].slice(0,48);
 s.recent189=[stamp,...(s.recent189||[])].slice(0,24);
}
function variedTrips189(s,items){
 if(!s.recent189?.length)return items;
 const past=s.recent189.map(x=>x.split('/'));
 const visited=s.rotation1810||Array.from(new Set(past.map(row=>row[0])));
 const age=new Map(visited.map((key,i)=>[key,i]));
 const score=g=>{
  const v=trailStamp189(s,g.j,1).split('/');
  let total=g.risk*.8+(g.first?-5:0);
  for(let i=0;i<past.length;i++){
   const p=past[i],w=1/(i+1);
   for(let k=0;k<5;k++)if(v[k]&&p[k]===v[k])total+=w*[46,20,11,6,4][k];
   if(p[0]===v[0]&&p[6]==='0')total-=12*w;
  }
  // Unvisited first. Within the oldest few options prefer different jobs and terrain.
  const index=age.get(v[0]);
  return index===undefined?total:1000+total-4*index;
 };
 const rank=new Map(items.map(g=>[g,score(g)]));
 return [...items].sort((a,b)=>rank.get(a)-rank.get(b));
}
const lanes189={
 all:['map','All'],campaign:['crown','Story'],investigation:['search','Adventures'],
 kingdom:['build','Kingdom'],contract:['sword','Challenges']
};
function lane189(g){
 if(g.key==='main'||g.key==='lantern250'||/^chapter|^book/.test(g.key))return 'campaign';
 if(g.guard||/^guard/.test(g.key))return 'contract';
 if(g.price||/^house/.test(g.key))return 'kingdom';
 if(g.key==='moon'||g.key.startsWith('mystery189')||g.key.startsWith('case')||g.lane===2)return 'investigation';
 if(g.key==='pale'||g.key==='bells'||g.order&&g.lane===0)return 'contract';
 return 'investigation';
}
function filters189(host,groups,change){
 const shown=new Set(groups.map(pair=>pair[1]));
 if(host.matches('.tabs161')&&typeof placeGuide219==='function'&&!state.places219&&placeGuide219(state))shown.add('campaign');
 if(shown.size<2)return;
 const bar=document.createElement('div');bar.className='lanes189';bar.setAttribute('role','group');bar.setAttribute('aria-label','Quest type');
 for(const [key,[pic,label]] of Object.entries(lanes189)){
  if(key!=='all'&&!shown.has(key))continue;
  const b=document.createElement('button');b.type='button';b.dataset.kind189=key;
  b.setAttribute('aria-pressed',String(key==='all'));b.setAttribute('aria-label',label);
  b.innerHTML=glyph(pic)+'<span>'+label+'</span>';
  b.onclick=()=>{
   for(const n of bar.children)n.setAttribute('aria-pressed',String(n===b));
   for(const [row,kind] of groups)row.classList.toggle('dim189',key!=='all'&&kind!==key);
   change(key);
  };
  bar.append(b);
 }
 host.after(bar);
}
function bookFilters189(chart,rows){
 const section=chart.querySelector('.questRows175');
 const groups=Array.from(section.children).map((el,i)=>[el,rows[i]&&lane189(rows[i])]);
 filters189(chart.querySelector('.book175 nav'),groups,()=>section.scrollTop=0);
}
function journalFilters189(root,available){
 root.querySelector('.lanes189')?.remove();
 for(const el of root.querySelectorAll('.dim189'))el.classList.remove('dim189');
 if(!available)return;
 const groups=[];
 for(const row of root.querySelectorAll('[data-entry161]:not([hidden])')){
  const lane=lane189(questGuide(state,row.dataset.entry161));
  groups.push([row,lane]);
  if(row.previousElementSibling?.matches('.step41'))groups.push([row.previousElementSibling,lane]);
 }
 for(const el of root.querySelectorAll(':scope>.nearby15:not([hidden])'))groups.push([el,'investigation']);
 filters189(root.querySelector('.tabs161'),groups,key=>{
  for(const g of root.querySelectorAll('.sideQuests,.guards161,.board41,.earlier161,.locked161')){
   const match=g.querySelector('[data-entry161]:not([hidden],.dim189)');
   g.classList.toggle('dim189',key!=='all'&&!match);
   if(g.matches('.locked161')){
    g.querySelector('summary').textContent='Locked · '+g.querySelectorAll('[data-entry161]:not([hidden],.dim189)').length;
    g.open=key!=='all'&&!!match;
   }else if(match)g.open=true;
  }
  for(const g of root.querySelectorAll('.projects15')){
   const match=g.querySelector('[data-entry161]:not([hidden],.dim189)');
   g.classList.toggle('dim189',!match&&!['kingdom','investigation','all'].includes(key));
   if(match)g.open=true;
  }
  root.closest('.card').scrollTop=0;
 });
}
function caseJournal189(s){
 const leads=typeof allLeads1810==='function'?allLeads1810(s):[];
 const row=g=>'<div class="case189note">'+icon('quest')+'<span><b>'+escapeVale(g.title)+'</b><small>'+escapeVale(g.where)+' · '+escapeVale(g.task)+'</small></span><strong>'+escapeVale(g.progress)+'</strong></div>';
 return leads.length?row(leads[0])+(leads.length>1?'<details class="offerWitness1810"><summary>Other leads · '+(leads.length-1)+'</summary>'+leads.slice(1).map(row).join('')+'</details>':''):'';
}
function departChoice189(parent,priorOpen){
 const sheet=parent.querySelector('.worldSheet'),offer=sheet.querySelector('details.road179');
 const normal=sheet.querySelector('.split [data-do="venture"]'),charter=offer?.querySelector('[data-do^="charter179:"]');
 if(!normal||!charter)return;
 const footer=normal.parentElement,summary=offer.querySelector('summary');
 footer.classList.add('departure189');footer.append(charter);
 const title=routes179[regions179[+atlas23.selection.split(':')[1]]][0];
 const label=summary.innerHTML;
 const update=()=>{
  const on=offer.open;
  normal.hidden=on;charter.hidden=!on;
  const selected=on?charter:normal;
  if(footer.lastElementChild!==selected)footer.append(selected);
  summary.innerHTML=on?glyph('check')+escapeVale(title)+' · Remove':label;
  sheet.classList.toggle('booked189',on);
  if(on)charter.innerHTML=icon('map')+'Prepare · '+escapeVale(title);
 };
 offer.open=priorOpen;offer.addEventListener('toggle',update);
 // Keep rapid taps on the summary and the departure control in sync.
 summary.onclick=e=>{
  e.preventDefault();offer.open=!offer.open;update();
  if(offer.open)offer.scrollIntoView({block:'nearest'});
 };
 update();
}

function journalArt189(root){
 const g=activeQuest(state),note=root.querySelector('.questNote');
 if(note&&/^case[0-2]$/.test(g.key)){
  const i=+g.key.slice(4),data=caseRecord(state,i),room=data.room||0;
  const cut=document.createElement('template');cut.innerHTML=dossierArt(i,room,data);
  const scene=cut.content.querySelector('svg');scene.classList.add('scene189');
  scene.setAttribute('viewBox','0 25 320 156');scene.setAttribute('preserveAspectRatio','xMidYMid slice');
  note.prepend(scene);
 }
 for(const pin of root.querySelectorAll('.pin41')){
  if(pin.disabled)continue;
  const on=pin.getAttribute('aria-pressed')==='true';
  pin.innerHTML='<span aria-hidden="true">'+(on?'✓':'+')+'</span>'+(on?'Pinned':'Pin');
 }
}
