'use strict';
// A camera belongs to one open atlas. Explicit quest reveals still reframe the destination.
function atlasCamera239(mode,switchLayer){
 const a=atlas23;
 if(!switchLayer||!a.cameras239){
  a.cameras239=new Map();return null;
 }
 a.cameras239.set(a.mode,{scale:a.scale,offset:[...a.offset]});
 return a.cameras239.get(mode);
}
function terrain239(field,places){
 for(const locked of field.querySelectorAll('.cvPin.shut')){
  locked.insertAdjacentHTML('afterbegin','<svg class="veil239" aria-hidden="true" viewBox="0 0 160 90"><g fill="#e9e6d4"><path opacity=".63" d="M3 56q2-17 22-16Q19 22 49 25Q55 2 84 15q19-9 27 10q23-7 25 11q20 1 19 19q-7 19-27 13q-13 16-31 4Q78 84 59 72Q35 80 26 64Q8 70 3 56Z"/><path opacity=".67" d="M29 48q-1-17 22-17q14-17 32-4q13-12 25 5q21-2 27 13q-43 19-106 3Z"/></g></svg>');
 }
 const focus=field.querySelector('.cvPin.focus175');
 if(!focus||focus.dataset.site179!=null)return;
 const key=places[focus.dataset.index]?.[0],rank=focus.dataset.rank175;
 if(!['primary','secondary','offer'].includes(rank))return;
 const g=atlas23.rows175.find(row=>row.kind===rank&&row.areas.includes(key)&&(row.key===atlas23.focus175||rank==='primary'||rank==='secondary'&&!atlas23.focus175));
 if(!g)return;
 const mark=focus.querySelector('.mark175');
 if(g.pic&&mark){
  mark.dataset.emblem239=g.pic;
  mark.innerHTML=icon(g.pic);
 }
 // The route is land already drawn by the cartographer. Never reveal puzzle sites.
 field.insertAdjacentHTML('afterbegin','<svg class="trail239" '+(rank==='primary'?'':'data-side250')+' aria-hidden="true" data-key="'+key+'" preserveAspectRatio="none"><path stroke="#472719" stroke-width="5"/><path stroke="#ffe69f" stroke-width="3" stroke-dasharray="2 6"/></svg>');
}
function trail239(field,v,w,h,sx,sy,a){
 const line=field.querySelector('.trail239');
 if(!line)return;
 const path=v.routes[line.dataset.key];
 if(!path)return;
 if(line.road239!==path){
  line.road239=path;
  const d=path.curves.map((curve,i)=>{
   const pt=p=>p.x.toFixed(3)+' '+p.z.toFixed(3);
   return (i?'':'M'+pt(curve.v0))+'Q'+pt(curve.v1)+' '+pt(curve.v2);
  }).join('');
  for(const el of line.children)el.setAttribute('d',d);
 }
 const vw=w*v.width/sx,vh=h*v.height/sy;
 const view=[-vw/2-a.offset[0]*v.width/sx,-vh/2-a.offset[1]*v.height/sy,vw,vh].join(' ');
 if(line.getAttribute('viewBox')!==view)line.setAttribute('viewBox',view);
}
function emblem239(area,pic){
 if((area.dataset.emblem239||'')===pic)return;
 area.querySelector('.emblem239')?.remove();
 area.dataset.emblem239=pic;
 if(pic){
  const badge=document.createElement('i');badge.className='emblem239';
  badge.setAttribute('aria-hidden','true');badge.innerHTML=art(pic);area.prepend(badge);
 }
}
function chooseTrip239(sheet,spec,paired,leads){
 const scroll=sheet.querySelector('.atlasScroll91'),go=sheet.querySelector('.go229[data-do^="zone:"]');
 if(!scroll)return;
 const risk=sheet.querySelector('.routeTag');
 if(risk){
  risk.dataset.risk239=spec.risk;
  risk.setAttribute('aria-label','Walk '+spec.seconds+' seconds, danger '+spec.risk+' of 5');
 }
 const offer=scroll.querySelector('.questList161 .offer161');
 if(offer){
  const title=offer.querySelector('summary');
  title.textContent=title.textContent.replace(/^! /,'').replace(/^1 quests/,'1 quest').replace(/^1 dungeon quests/,'1 dungeon quest');
 }
 const unrelated=scroll.querySelector('.else161');
 if(unrelated&&!unrelated.closest('.townElse190')){
  const list=unrelated.closest('.questList161');
  if(list.children.length===1)list.classList.add('separate239');
 }
 if(!go)return;
 const pay=scroll.querySelector('.pay11');
 if(!leads&&pay){
  const aim=scroll.querySelector('.aim11');
  if(aim)aim.after(pay);
 }
 if(paired&&leads){
  if(offer)offer.open=false;
  const details=scroll.querySelector('.other17 summary');
  if(details)details.textContent='Pack Leader rewards';
 }
 const target=go.querySelector('b');
 if(target&&spec.j.id!==0){
  target.textContent=spec.goal;
  go.setAttribute('aria-label',go.getAttribute('aria-label').replace('Prepare trip',spec.goal));
 }
}
function flameResponse239(card,prior,tap){
 const demo=card.querySelector('.pzDemo');
 if(!demo)return;
 const cells=[...card.querySelectorAll('.pzTorch')];
 const changed=cells.map((cell,i)=>prior[i]&&prior[i].classList.contains('pzLit')!==cell.classList.contains('pzLit'));
 const moved=tap?.startsWith('light:')&&changed.some(Boolean);
 if(!moved)return;
 demo.innerHTML=cells.map((cell,i)=>{
  const active=changed[i];
  return '<i class="'+(active?'changed239':'')+'">'+(active?iconLine('<path d="M16 27V5M7 14l9-9 9 9"/>'):'')+'</i>';
 }).join('');
 demo.classList.add('response239');
}
function puzzleResponse239(card,last,ready){
 const board=card.querySelector('.pz');
 card.addEventListener('click',e=>{board.dataset.action239=e.target.closest('button')?.dataset.do||''},true);
 const action=last?.dataset.action239;
 if(!action||/hint/i.test(action))return;
 const undo=board.querySelector('[data-do=undoNine15],[data-do=unseal],[data-do=unsky]');
 if(ready&&!last.classList.contains('pzReady')){
  board.dataset.result239='matched';
  if(typeof pulse9==='function')pulse9(true);
  if(typeof soundCue==='function')soundCue('gear');
 }else if(!ready&&undo&&!undo.disabled&&(board.querySelector('.pzFlag.pzBad,.pzSum.pzBad'))){
  board.dataset.result239='conflict';
  undo.classList.add('undo239');
 }else if(['clear','clearSky','nineReset'].includes(action))board.dataset.result239='reset';
}
