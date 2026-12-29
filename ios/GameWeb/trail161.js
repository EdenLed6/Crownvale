'use strict';
// Snapshot identity at departure. A completed order can disappear from the pins during a fight.
function startTrail161(s,j){
 if(j.road||j.trail161)return;
 const visible=guides41(s),all=acceptedGuides161(s);
 if(!all.some(g=>g.key==='main'))all.push(questGuide(s,'main'));
 j.trail161=[];
 for(const g of all){
  const match=questMatches161(s,g,j),rank=visible.findIndex(t=>t.key===g.key);
  if(rank!==0&&!match)continue;
  j.trail161.push({key:g.key,rank,match,title:(match?objective260(s,g).action:g.title).slice(0,96),before:String(g.progress).slice(0,24),ready:!!g.ready});
 }
}
function validTrail161(a){
 return a===undefined||Array.isArray(a)&&a.length>0&&a.length<=56&&new Set(a.map(t=>t?.key)).size===a.length&&
  a.every((t,i)=>t&&typeof t.key==='string'&&(/^(main|moon|pale|bells|case[0-2]|guard(?:[0-9]|1[0-2]))$/.test(t.key)||!!orderId41(t.key))&&
  Number.isInteger(t.rank)&&t.rank>=-1&&t.rank<=3&&(i===0)===(t.rank===0)&&typeof t.match==='boolean'&&typeof t.ready==='boolean'&&
  typeof t.before==='string'&&t.before.length<=24&&typeof t.title==='string'&&t.title.length<=96);
}
function trailOutcome161(s,j,t){
 const g=questGuide(s,t.key),paid=g.order&&g.done,finished=paid||g.done||g.ready&&!t.ready;
 const progress=paid?g.progress.split('/').at(-1):g.progress;
 return {g,paid,finished,progress:paid?progress+'/'+progress:String(progress)};
}
const trailFrames161=new WeakMap();
function trailCaption161(j,fallback){
 if(!j.trail161||j.saga||j.oath||j.deep6?.below)return fallback;
 const now=performance.now(),cache=trailFrames161.get(j);
 if(cache&&cache.at>now&&lastSave===cache.saved)return cache.label||fallback;
 const candidates=j.trail161.filter(t=>t.match);
 let label='',tone='',pic='';
 for(const t of candidates){
  const {finished,progress,g}=trailOutcome161(state,j,t);
  if(label&&finished)continue;
  pic=g.pic||'quest';
  tone=finished?'won':t.rank===0?'main':'side';
  label=(finished?'✓ ':'◆ ')+t.title+' · '+progress;
  if(!finished)break;
 }
 trailFrames161.set(j,{at:now+280,saved:lastSave,label});
 const area=hud.querySelector('.area');
 if(area&&typeof emblem239==='function')emblem239(area,pic);
 if(area&&area.dataset.trail161!==tone)area.dataset.trail161=tone;
 return label||fallback;
}
function wildTrail161(j){
 if(!j.trail161||j.deep6?.below)return;
 const title=hud.querySelector('.area strong');
 if(!title)return;
 title.dataset.land161??=title.textContent;
 const caption=trailCaption161(j,title.dataset.land161);
 if(title.textContent!==caption){title.textContent=caption;hudBounds=null}
}
function trailList161(s,j,returning=false){
 if(!j.trail161)return '';
 const rows=[];
 for(const t of j.trail161){
  const {g,finished,paid,progress}=trailOutcome161(s,j,t);
  const done=finished&&t.match;
  let note='';
  if(t.ready)note='Reward ready · Journal';
  else if(!t.match)note=(g.areas?.length||g.tool?'Different trip · ':'Town goal · ')+targetName161(g);
  else if(paid)note='+'+g.xp+' XP · +1 seal';
  else if(done)note=g.ready?'Claim reward · Journal':'Completed';
  else if(returning&&g.order)note='This run · '+progress+' · Retry from zero';
  else if(returning&&progress!==t.before)note=t.before+' → '+progress;
  else if(returning)note='Unfinished · '+progress;
  else note=category161(g)+' · '+progress;
  const mark=done||t.ready?'✓':t.match?'◆':'◇',tone=done||t.ready?'won':!t.match?'away':t.rank===0?'main':'side';
  const title=t.key==='pale'&&!t.match?'Pale King':t.title;
  rows.push('<div class="'+tone+'"><b aria-hidden="true" data-emblem239="'+(g.pic||'quest')+'">'+(typeof emblem239==='function'?icon(g.pic||'quest'):mark)+'</b><div><strong>'+escapeVale(title)+'</strong><small>'+escapeVale(note)+'</small></div></div>');
 }
 const shown=rows.slice(0,3).join(''),more=rows.length>3?'<details><summary>+'+(rows.length-3)+' objectives</summary>'+rows.slice(3).join('')+'</details>':'';
 return '<section aria-label="Quest progress" class="trailList161'+(returning?' returnTrail161':'')+'">'+shown+more+'</section>';
}
