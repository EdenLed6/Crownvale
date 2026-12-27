'use strict';
// Locations group journeys. Only the selected trip decides quest credit.
const mapTabs175={active:'Active',available:'Available',completed:'Completed'};
const mapMarks175={primary:'◆',secondary:'◇',offer:'!',done:'✓',ready:'✓',locked:'▣'};
const mapNames175={royal:'Realm',wild:'Wild lands',lands:'Frontiers'};
function landmark175(g){
 if(/^case[0-2]$/.test(g.key))return casePlaces[+g.key.slice(4)];
 return g.key==='moon'?'Ninth stone':'';
}
function mapAreas175(g){
 if(g.key==='pale')return ['zone:0'];
 if(g.ready)return [];
 return g.areas||[];
}
function opening175(s){
 const g=activeQuest(s),key=g.ready?rewardRoute161(s):mapAreas175(g)[0];
 return atlasMode(key||'')||'royal';
}
function questRows175(s,data,filter){
 const rows=[],add=(g,kind,keys=mapAreas175(g))=>{
  if(rows.some(r=>r.key===g.key))return;
  const areas=keys.filter(k=>['royal','wild','lands'].includes(atlasMode(k)));
  const where=areas.length?areas.map(k=>routeInfo(k,s).name).join(' / '):targetName161(g);
  rows.push({...g,kind,areas,where});
 };
 if(filter==='completed'){
  for(let i=s.chapter-1;i>=0;i--){
   const z=({1:0,3:1,5:2,8:3})[i];
   add({key:'chapter'+i,title:story[i][0],where:'Chapter '+(i+1)},'done',z==null?[]:['zone:'+z]);
  }
  for(const g of sideKeys161.map(k=>questGuide(s,k)))if(g.done)add(g,'done');
  for(const k of [...s.jobs41?.done||[]].reverse())add(orderGuide41(s,k),'done');
  for(let i=0;i<13;i++){
   const g=guardGuide161(s,'guard'+i);
   if(g.done)add(g,'done');
  }
  for(const [i,b] of s.saga.books.entries())if(b.story)add({key:'book'+i,title:sagaBooks[i].name,progress:b.story+'/8',where:'Sagas',tool:'sagas'},'done');
 }else if(filter==='available'){
  for(const g of data.available)add(g,'offer');
  for(let i=0;i<13;i++){
   const g=guardGuide161(s,'guard'+i);
   if(!g.done&&!g.lock&&!data.accepted.some(a=>a.key===g.key))add(g,'offer');
  }
 }else{
  const main=questGuide(s,'main');
  for(const g of [...data.accepted,main]){
   if(g.done||g.lock)continue;
   const kind=g.ready?'ready':g.key===data.tracked[0].key?'primary':'secondary';
   add(g,kind,g.ready&&data.reward?[data.reward]:mapAreas175(g));
  }
  if(s.trace9?.focus>=0){
   const i=s.trace9.focus;
   add({key:'trace'+i,title:chronicles9[i][0],progress:bitCount9(s.trace9.mask[i])+'/2'},'secondary',['land:'+i]);
  }
  for(const mode of ['lands','wild'])for(const [key] of atlasPlaces(mode)){
   const spec=tripSpec11(s,key,5);
   if(spec.gate>s.chapter)continue;
   for(const r of stakes14(s,spec.j))if(r.eligible){
    add({key:r.kind+'-'+key.replace(':','-'),title:r.title,progress:r.kind==='pact'?'Pact':''},'secondary',[key]);
   }
  }
 }
 if(filter!=='available'){
  houses174.forEach(([title,key],i)=>{
   const level=s.houses174?.[i]||0;
   if(filter==='completed'?level>=3:level===1||level===2)
    add({key:'house'+i,title,where:'Work › Supplies',progress:level===2?'Choose legacy':''},level===2?'ready':level===1?'secondary':'done',level===2?[]:[key]);
  });
  if(filter==='completed')for(const p of pacts172){
   if(s.works13?.pacts172?.[p.i>>1]===1+p.i%2)add({key:'pact'+p.i,title:p.name},'done',['land:'+p.region]);
  }
 }
 return rows;
}
function paintMap175(s,places,data,filter,focus){
 const a=atlas23,chart=modal.querySelector('.cvChart');
 a.filter175=filter;a.focus175=focus;
 const rows=a.rows175=questRows175(s,data,filter);
 const viewed=rows.find(g=>g.key===focus);
 const order=viewed?[viewed,...rows.filter(g=>g!==viewed)]:rows;
 const dock=chart.querySelector('.atlasTask');
 chart.dataset.filter175=filter;
 const pinAt=i=>chart.querySelector('.cvPin[data-index="'+i+'"]');
 // The realm compass reserves one map slot for a local investigation.
 const landmark=order.find(g=>landmark175(g));
 const rose=chart.querySelector('.atlasCompass');
 if(rose&&landmark){
  const op=landmark.key==='moon'?'nine':'inquiry:'+landmark.key.slice(4);
  const name=landmark175(landmark);
  rose.outerHTML='<button class="cvPin site175" data-index="'+rose.dataset.index+'" data-do="'+op+'" aria-label="'+name+'"><span class="cvRibbon"><span>'+name+'</span><small>Tales</small><span class="sigil11">'+icon(landmark.pic)+'</span></span></button>';
 }
 const targets=new Map();
 const link=(el,g)=>{
  if(!el)return;
  if(!targets.has(el))targets.set(el,[]);
  const group=targets.get(el);if(!group.includes(g))group.push(g);
 };
 for(const g of order){
  if(g===landmark)link(chart.querySelector(rose?'.site175':'.atlasTabs [data-do=travel]'),g);
  if(g.tool&&!g.areas.length)link(chart.querySelector('[data-do="'+g.tool+'"]'),g);
  for(const key of g.areas){
   const mode=atlasMode(key);
   if(mode!==a.mode){
    const op={royal:'travel',lands:'expeditions',wild:'outdoors'}[mode];
    link(chart.querySelector('.atlasTabs [data-do="'+op+'"]'),g);
   }else link(pinAt(places.findIndex(p=>p[0]===key)),g);
  }
 }
 const prominent=viewed||order.find(g=>g.kind==='primary'||g.kind==='ready')||order[0];
 const named=prominent?.areas.length||prominent?.tool?prominent:order.find(g=>g.areas.length||landmark175(g));
 let label=false;
 for(const [el,group] of targets){
  const g=group[0],pin=el.classList.contains('cvPin'),kind=el.dataset.gate15?'locked':g.kind;
  const selected=g===named&&!label&&pin&&kind!=='locked';
  el.dataset.rank175=kind;
  const name=el.getAttribute('aria-label')||el.textContent.trim();
  el.setAttribute('aria-label',name+', '+group.slice(0,3).map(x=>x.title).join(', ')+(group.length>3?', +'+(group.length-3):''));
  const mark=kind==='locked'?glyph('lock'):mapMarks175[kind];
  el.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="mark175">'+mark+'</span>');
  if(selected){
   label=true;el.classList.add('focus175');
   const info=g.ready?'':g.progress;
   el.insertAdjacentHTML('beforeend','<span class="lead175" aria-hidden="true"><b>'+escapeVale(g.title)+'</b>'+(info?'<em>'+escapeVale(info)+'</em>':'')+'</span>');
  }
 }
 const g=label?named:prominent,world=g&&(g.areas.length||g.tool||g.kind==='ready');
 const title=filter==='active'?'Quests':mapTabs175[filter];
 const line=world?(g.ready?'Claim in Journal':g.key==='pale'?'Briarwood':g.where):'Town · Check Journal';
 const hint=world?(label?line:g.title):filter==='active'&&g?'Town objective':rows.length+' quests';
 const text=world&&!label?line:g?.ready?'Reward ready':g&&landmark175(g)?g.progress+' · '+category161(g):filter==='active'?'Active · '+rows.length:rows.length+' quests';
 const tag='<span class="tab175">'+title+' <b>⌃</b></span>';
 const detail=world&&g.key==='pale'?'Pale King · Briarwood':hint;
 if(filter==='active'&&dock.classList.contains('case9')&&!world&&!viewed){
  dock.insertAdjacentHTML('afterbegin',tag);
 }else{
  dock.innerHTML=tag+'<strong>'+escapeVale(detail)+'</strong><small>'+escapeVale(text)+'</small>';
 }
 dock.setAttribute('aria-label','Quest filters. '+title+'. '+(g?g.title+'. '+line:'No quests'));
 if(filter==='active'&&a.mode!=='royal'&&g?.areas.some(k=>atlasMode(k)===a.mode))
  chart.querySelector('.atlasTabs .chosen')?.classList.add('questRoute');
}
function mapBook175(){
 const a=atlas23,chart=modal.querySelector('.cvChart');
 const tabs=Object.entries(mapTabs175).map(([k,name])=>'<button data-do="filter175:'+k+'" aria-pressed="'+(a.filter175===k)+'">'+name+'</button>').join('');
 const rows=a.rows175.map(g=>{
  const mode=landmark175(g)?'royal':atlasMode(g.areas[0]||''),kind=g.kind;
  const info=g.ready?'Claim in Journal':g.key==='pale'?'Briarwood · Special hunt':(mode&&!landmark175(g)?mapNames175[mode]+' › ':'')+g.where;
  const tag=mode?'button':'div';
  return '<'+tag+' data-id175="'+g.key+'" data-rank175="'+kind+'" '+(mode?'data-do="show175:'+g.key+'"':'')+'><b>'+mapMarks175[kind]+'</b><span><strong>'+escapeVale(g.title)+'</strong><small>'+escapeVale(info)+'</small></span><em>'+escapeVale(g.progress||'')+'</em>'+(mode?'<i>⌖</i>':'')+'</'+tag+'>';
 }).join('');
 chart.querySelector('.worldSheet')?.remove();
 chart.insertAdjacentHTML('beforeend','<section class="worldSheet frame book175"><div class="worldHead">'+glyph('quest')+'<h2>Map quests</h2>'+btn('dismissWorld','×','round','Show map')+'</div><nav>'+tabs+'</nav><div class="questRows175">'+(rows||'<p>No '+a.filter175+' quests yet</p>')+'</div></section>');
}
function mapAction175(op,arg){
 const a=atlas23;
 if(op==='quests175'){mapBook175();return true}
 if(op==='filter175'&&Object.hasOwn(mapTabs175,arg)){
  const view={offset:[...a.offset],scale:a.scale};
  worldAtlas(a.mode,arg);Object.assign(a,view);drawAtlas(last*.001);mapBook175();return true;
 }
 if(op==='show175'){
  const g=a.rows175.find(g=>g.key===arg);
  if(g&&landmark175(g))worldAtlas('royal',a.filter175,g.key);
  else if(g?.areas.length)worldAtlas(atlasMode(g.areas[0]),a.filter175,g.key);
  return true;
 }
 return false;
}

// Lay out at most one callout. Reuse the fit while the camera is stationary.
function fitCaption175(field,w,h){
 const a=atlas23,caption=field.querySelector('.lead175');
 if(!caption)return;
 const key=[w,h,a.scale,...a.offset].join('/');
 if(field.fit175===key)return;
 const first=!field.fit175;
 field.fit175=key;
 const host=caption.parentElement,cx=parseFloat(host.style.left),cy=parseFloat(host.style.top);
 const width=caption.offsetWidth,height=caption.offsetHeight,half=host.offsetHeight/2;
 const x=clamp(cx,6+width/2,w-6-width/2);
 const boxes=Array.from(field.querySelectorAll('.cvPin'),pin=>({
  x:parseFloat(pin.style.left),y:parseFloat(pin.style.top),w:pin.offsetWidth/2,h:pin.offsetHeight/2
 }));
 const free=y=>y>=5&&y+height<=h-5&&!boxes.some(b=>
  Math.abs(x-b.x)<width/2+b.w&&y<b.y+b.h+3&&y+height>b.y-b.h-15);
 const above=free(cy-half-height-19),below=!above&&free(cy+half+7);
 const fits=(above||below)&&Math.abs(cx-x)<width/2-4;
 if(first&&!fits&&a.scale===1){
  // At phone widths a full frontier can leave no line between adjacent rows.
  a.scale=a.mode==='lands'?2:a.mode==='wild'?1.7:1.35;
  a.offset=[(w/2-cx)*a.scale,(h/2-cy)*a.scale];
  return true;
 }
 caption.style.visibility=fits?'visible':'hidden';
 caption.classList.toggle('below175',below);
 const dx=x-cx;
 caption.style.left='calc(50% + '+dx+'px)';
 caption.style.setProperty('--tail','calc(50% - '+dx+'px)');
}
