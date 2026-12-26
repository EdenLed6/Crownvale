'use strict';
// Trade routes are chosen in town. Cargo settles only on a safe return.
const colonies9=[
 ['Marlbrook','food','Watermill','Hearth keeper','River factor'],
 ['Bell Tor','stone','Kiln','Quarry master','Guild smith'],
 ['Lightwater','quest','Beacon','Lore keeper','Toll warden']
];
const legacyTrades9=[[0,2],[4,1],[3,2]];
const rewards9=[['food',3,'gold',2],['stone',3,'ore',1],['ink',1,'gold',3]];
const emptyColony9=()=>({growth:0,heir:-1,era:0,pending:-1});
function validColonies9(w){
 const places=w.colonies9;
 if(places===undefined)return true;
 if(!Array.isArray(places)||places.length!==3||!Array.isArray(w.lots)||w.day<3||places.filter(c=>c?.pending>=0).length>1)return false;
 const integer=(x,l,h)=>Number.isSafeInteger(x)&&x>=l&&x<=h;
 let growth=0;
 for(const [n,c] of places.entries()){
  if(!c||!integer(c.era,0,1e7)||!integer(c.growth,0,12)||!integer(c.heir,-1,1)||!integer(c.pending,-1,4)||
   (c.era===0)!==(c.heir===-1)||c.pending>=0&&(c.growth===12||!orders9(null,n,c).includes(c.pending)))return false;
  growth+=12*c.era+c.growth;
 }
 return growth<=Math.max(0,w.day-3)*2;
}
function orders9(s,n,c=s.wards7?.colonies9?.[n]||emptyColony9()){
 const k=(n*2+2*c.era+c.growth*(1+c.era%4))%5;
 return [k,(k+1+(c.era+[1,0,1][n])%4)%5];
}
function readyCargo9(s,k){
 return s.wards7?.lots.some((a,i)=>a?.job===k&&a.star>=1&&wardView7(s,i,k).active);
}
function commission9(s,n,k){
 const w=s.wards7;
 if(!w||s.journey||!Number.isInteger(n)||!colonies9[n]||!orders9(s,n).includes(k)||!w.stock[k]||!readyCargo9(s,k))return false;
 const places=w.colonies9??Array.from({length:3},emptyColony9);
 if(places.some(c=>c.pending>=0)||places[n].growth===12)return false;
 w.stock[k]--;places[n].pending=k;w.colonies9=places;return true;
}
function inherit9(s,n,h){
 const town=s.wards7?.colonies9?.[n];
 if(s.journey||!Number.isInteger(n)||!town||town.growth!==12||town.pending!==-1||![0,1].includes(h))return false;
 town.era++;town.heir=h;town.growth=0;return true;
}
function settle9(s){
 const w=s.wards7,places=w.colonies9;
 if(!places)return '';
 let line='';
 places.forEach((c,n)=>{
  const k=c.pending,terms=rewards9[n];
  if(k>=0){
   const boom=k===orders9(s,n)[0];
   c.growth=Math.min(12,c.growth+(boom?2:1));c.pending=-1;
   s.xp+=boom?16:24;
   line+='<p>'+icon(colonies9[n][1])+colonies9[n][0]+' · '+(c.growth===12?'Choose heir':c.growth+'/12')+' · +'+(boom?16:24)+' XP</p>';
  }
  if(c.heir<0)return;
  // A legacy only produces while its trading house is physically operating.
  const kind=legacyTrades9[n][c.heir];
  if(!readyCargo9(s,kind))return;
  const key=terms[c.heir*2],amount=terms[c.heir*2+1];
  if(key==='ore'||key==='ink')s.domain[key]+=amount;
  else s[key]+=amount;
  line+=glyph(key)+' +'+amount+' ';
 });
 return line;
}
function cityPortrait9(n,c){
 const sky=['#6396a1','#ab7055','#62649b'][n],land=['#608553','#9b7246','#416859'][n],glow=['#ffd696','#ffb569','#eec4ac'][n];
 const stage=c.era?4:Math.floor(c.growth/3);
 const cot=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r+')"><rect x="-8" y="-12" width="16" height="12" fill="#f0c690"/><path fill="#913f34" d="M-11-12L0-23 11-12Z"/><path fill="#53333a" d="M-3 0v-6h6v6M-6-7v-3h3v3Z"/></g>';
 const town=[[38,56,.83],[190,56,.92],[70,61,1.12],[216,53,.78],[158,68,1.12],[87,74,.8],[184,71,.8],[51,76,1.05]];
 const homes=town.slice(0,stage*2).map(p=>cot(...p)).join('');
 const symbols=[
  '<circle cx="134" cy="54" r="14" stroke="#e0af68" stroke-width="4" fill="#613a2d"/><path stroke="#deab6a" stroke-width="3" d="M120 54h28m-14-14v28m-10-24 20 20m0-20-20 20"/>',
  '<path fill="#955342" d="M115 60v-8l9-14V17h11v22l8 13v8Z"/><path fill="#ffbd58" d="M122 60q-3-19 8-13l6 13Z"/>',
  '<path fill="#f3d8a5" d="M118 59l4-36h12l5 36Z"/><path fill="#5e3c37" d="M117 25l11-11 11 11Z"/><circle fill="#fff5a5" cx="128" cy="29" r="4"/>'
 ];
 return '<svg class="colonyScene9" viewBox="0 0 256 86" aria-hidden="true"><path fill="'+sky+'" d="M0 0h256v86H0Z"/><circle fill="'+glow+'" cx="73" cy="25" r="17"/><path fill="#445260" d="M0 35L14 12 43 36 79 25 139 46 183 13 246 42 256 29V86H0Z"/><path fill="'+land+'" d="M0 42Q63 30 138 48T256 42V86H0Z"/><path fill="#488991" d="M159 86Q74 66 138 55Q81 49 40 52Q168 38 155 56T235 86Z"/>'+homes+cot(113,56,1.43)+symbols[n]+(c.heir<0?'':'<path stroke="#482e32" stroke-width="2" d="M98 53V8"/><path fill="'+(c.heir?'#fff1a0':'#7de7dd')+'" d="M99 9l17 4-17 6Z"/>')+'</svg>';
}
function charterView9(s,n,confirm=-1){
 const w=s.wards7,c=w.colonies9?.[n]||emptyColony9(),region=colonies9[n],terms=rewards9[n],needs=orders9(s,n);
 const transit=w.colonies9?.findIndex(v=>v.pending>=0)??-1;
 const showReward=h=>glyph(terms[h*2])+'+'+terms[h*2+1]+' / win';
 const heir=(h)=>'<button data-house9="heir:'+h+'">'+region[3+h]+'<span>'+showReward(h)+'</span><small>'+(readyCargo9(s,legacyTrades9[n][h])?'✓ Active now':'Dormant · Need '+trades7[legacyTrades9[n][h]][0]+' ★')+'</small></button>';
 const cargo=(k,h)=>{
  const active=readyCargo9(s,k),name=trades7[k][0];
  const price=h?'+1 growth · 24 XP':'+'+Math.min(2,12-c.growth)+' growth · 16 XP';
  const blocked=!active?'Need '+name+' ★':!w.stock[k]?'Supply '+name:'';
  return '<button data-house9="send:'+k+'" '+(blocked?'disabled':'')+'><span>'+glyph(trades7[k][1])+trades7[k][3]+' · '+w.stock[k]+' owned</span><b>Send 1</b>'+
   (blocked?'<small class="need10">'+blocked+'</small>':'')+'<small>'+price+'</small><small class="next10">'+nextCargo10(s,n,c,k)+'</small></button>';
 };
 const heirActive=c.heir>=0?'<div class="wardLine7">'+region[c.heir+3]+' · '+showReward(c.heir)+'</div><small>'+(readyCargo9(s,legacyTrades9[n][c.heir])?'✓ ':'Needs ')+trades7[legacyTrades9[n][c.heir]][0]+' ★</small>':'';
 return '<div class="coasts9">'+colonies9.map(([name,pic],i)=>'<button data-house9="show:'+i+'" aria-pressed="'+(n===i)+'">'+glyph(pic)+name+'</button>').join('')+'</div>'+
  cityPortrait9(n,c)+'<div class="wardLine7"><b>'+region[2]+'</b> · House '+(c.era+1)+' · Growth '+c.growth+'/12</div>'+meter(c.growth,12)+heirActive+
  (transit>=0?'<div class="wardLine7">'+glyph(trades7[w.colonies9[transit].pending][1])+trades7[w.colonies9[transit].pending][3]+' → '+colonies9[transit][0]+' · Next victory</div>':'')+
  (confirm>=0?'<div class="review15" role="group" aria-label="Choose heir"><b>'+region[3+confirm]+' · Growth 12 → 0</b><small>Dormant · +0 until '+trades7[legacyTrades9[n][confirm]][0]+' ★</small><div class="split"><button data-house9="cancel:'+confirm+'">Keep house</button><button data-house9="accept:'+confirm+'">Confirm heir</button></div></div>':
  c.growth===12?'<small>Choose heir · Growth 12 → 0</small><div class="send9">'+heir(0)+heir(1)+'</div>':
  transit>=0?'':
  '<small>Send one crate · Arrives after a win</small><div class="send9">'+needs.map(cargo).join('')+'</div>');
}
function drawCharters9(box,s){
 if(!s.wards7?.lots.some(Boolean))return;
 const host=document.createElement('div');host.className='charters9';
 const ready=i=>orders9(s,i).some(k=>s.wards7.stock[k]>0&&readyCargo9(s,k));
 const waiting=s.wards7.colonies9?.findIndex(c=>c.growth===12||c.pending>=0)??-1;
 const first=colonies9.findIndex((_,i)=>ready(i));
 let confirm=-1,n=waiting>=0?waiting:Math.max(0,first);
 const draw=()=>{
  const c=s.wards7.colonies9;
  const hint=c?.some(x=>x.growth===12)?'Choose heir':c?.some(x=>x.pending>=0)?'At sea':first>=0?'Send cargo':s.wards7.lots.some(a=>a?.star)?'Trade needs':'Earn one ★';
  host.innerHTML='<button class="settlements9" aria-expanded="'+!!host.open+'">'+glyph('map')+' Settlements · '+hint+(host.open?' −':' +')+'</button>'+(host.open?'<div class="charterBody9">'+charterView9(s,n,confirm)+'</div>':'');
 };
 host.addEventListener('click',e=>{
  if(e.target.closest('.settlements9')){confirm=-1;host.open=!host.open;draw();if(host.open)host.scrollIntoView({block:'nearest'});return}
  const b=e.target.closest('[data-house9]');
  if(!host.open||!b?.isConnected||b.disabled||state!==s||s.journey)return;
  const [op,id]=b.dataset.house9.split(':'),k=Number(id);
  if(op==='show'){n=k;confirm=-1}
  else if(op==='cancel')confirm=-1;
  else if(op==='heir'&&!readyCargo9(s,legacyTrades9[n][k]))confirm=k;
  else{
   const changed=op==='send'?commission9(s,n,k):(op==='heir'||op==='accept'&&k===confirm)&&inherit9(s,n,k);
   if(!changed)return;
   save();screen();soundCue('seal7');
   box.querySelector('[data-ward7^="go:"][aria-pressed=true]')?.click();
   const next=box.querySelector('.charters9');next.querySelector('.settlements9').click();next.querySelector('[data-house9="show:'+n+'"]').click();return;
  }
  draw();if(confirm>=0)host.querySelector('.review15')?.scrollIntoView({block:'nearest'});
 });
 draw();
 box.querySelector('section').append(host);
}

// District boundaries use the same coordinates as districtAt. The map remains
// north-up when the player rotates the camera in the construction editor.
const valley9=[[-14,-12,28,25],[-14,-20,28,8],[14,-20,8,41],[-14,13,28,8],[-22,-20,8,41],[-22,-32,44,12],[22,-32,12,65],[-22,21,44,12],[-34,-32,12,65]];
function plots9(s,id,selected){
 const borders=valley9.map(([x,z,w,h],i)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" fill="'+(id===i?'#4b866b':wardOpen7(s,i)?'#436550':'#343639')+'" stroke="'+(id===i?'#ffdd9b':'#9e885a')+'" stroke-width=".34"/>').join('');
 const riverbed=Array.from({length:66},(_,i)=>river(i-32).toFixed(1)+','+(i-32)).join(' ');
 const homes=s.town.map(b=>{
  const {x,z}=b,c=selected.site===b?'#fff486':['house','keep','manor'].includes(b.t)?'#a2edf2':'#dfb887';
  return '<g transform="translate('+x+' '+z+')"><rect x="-1" y="-.8" width="2" height="1.7" fill="'+c+'"/><path fill="#9d4831" d="M-1.35-.8L0-2l1.35 1.2Z"/></g>';
 }).join('');
 const radius=selected.site?'<circle cx="'+selected.site.x+'" cy="'+selected.site.z+'" r="7" fill="#eac56a33" stroke="#fff09d" stroke-dasharray=".8 .4" stroke-width=".4"/>':'';
 const road=s.trim.filter(t=>t.t==='road'||t.t==='bridge').map(t=>'M'+t.x+' '+t.z+'h1').join('');
 const map='<svg preserveAspectRatio="none" viewBox="-35 -33 70 67" role="img" aria-label="'+wardName7(id)+' · '+(selected.local?'Home within 7 tiles':'No local trade bonus')+'">'+borders+'<polyline points="'+riverbed+'" stroke="#62b9c2" stroke-width="2.5" fill="none"/><path d="'+road+'" stroke="#d6bb87" stroke-width="1"/>'+radius+(selected.local?'<path stroke="#ffdd85" stroke-width=".7" d="M'+selected.site.x+' '+selected.site.z+'L'+selected.host.x+' '+selected.host.z+'"/>':'')+homes+'</svg>';
 const open=wardOpen7(s,id),job=trades7[specialty8[id]];
 const pins=[[50,50],[50,28],[73,50],[50,72],[27,50],[50,9],[92,50],[50,91],[8,50]];
 const tile=(i)=>{
  const a=s.wards7?.lots[i];
  const label=wardName7(i)+' · '+(!wardOpen7(s,i)?'Expand':!a?'Settle':wardAlert7(s,i)?'Needs care':trades7[a.job][0]);
  return '<button style="left:'+pins[i][0]+'%;top:'+pins[i][1]+'%" data-ward7="go:'+i+'" aria-pressed="'+(i===id)+'" aria-label="'+label+'" title="'+label+'">'+(!wardOpen7(s,i)?glyph(trades7[specialty8[i]][1])+'<span>'+glyph('lock')+'</span>':i===id?'':glyph(a?trades7[a.job][1]:'build'))+(a&&wardAlert7(s,i)?'<b>!</b>':'')+'</button>';
 };
 const summary='<div class="wardLine7"><b>'+wardName7(id)+'</b>'+(id?' · '+job[0]+' +1':'')+'</div>';
 const need=open?'':'<div class="wardLine7">'+glyph('lock')+' Highkeep '+districts[wards7[id]][1]+' · Build › Expand</div>'+prices(districts[wards7[id]][4],true);
 return '<div class="wardAtlas9">'+map+'<div class="districtPad9">'+[5,1,6,4,0,2,8,3,7].map(tile).join('')+'</div></div>'+summary+need;
}
function arrangeHall9(parent){
 const block=parent.querySelector('.buildingList9'),wards=parent.querySelector('.wards7'),paths=parent.querySelector('.paths8');
 if(!block||!wards||!paths)return;
 const nav=document.createElement('div');
 nav.className='realmTabs9';
 block.before(nav);
 const main=document.createElement('button');main.className='buildTab9';main.innerHTML=glyph('build')+'Buildings';
 nav.append(main,wards,paths);
 const update=active=>{
  main.setAttribute('aria-pressed',String(!active));
  block.hidden=!!active;
  for(const d of [wards,paths]){
   d.open=d===active;
   d.querySelector('summary').setAttribute('aria-expanded',String(d.open));
  }
 };
 nav.addEventListener('click',e=>{
  const sum=e.target.closest('summary');
  if(sum&&sum.parentElement.parentElement===nav){e.preventDefault();update(sum.parentElement)}
  else if(main.contains(e.target))update(null);
 });
 update(null);
}
function railGuide9(rail,e,id){
 const meter=document.createElement('div');
 meter.className='scrollGuide9';meter.innerHTML='<div></div>';meter.setAttribute('aria-hidden','true');
 rail.after(meter);
 const paint=()=>{
  if(!rail.isConnected||!rail.scrollWidth)return;
  const portion=rail.clientWidth/rail.scrollWidth;
  meter.hidden=portion>=1;
  meter.firstChild.style.width=(100*portion)+'%';
  meter.firstChild.style.transform='translateX('+100*rail.scrollLeft/rail.clientWidth+'%)';
  e.scroll[id]=rail.scrollLeft;
 };
 rail.onscroll=paint;paint();
}
function restorePrompt9(snap,editor){
 const owner=state,box=document.createElement('div');
 box.className='restorePrompt9 frame';
 box.innerHTML='<b>Edits reverted</b><button data-restore9>Restore</button><button aria-label="Confirm discard">×</button>';
 hud.append(box);
 box.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!box.isConnected||state!==owner||townEditor||state.journey)return;
  box.remove();
  if(!b.hasAttribute('data-restore9'))return;
  Object.assign(state,snap.data);townEditor=editor;
  workshopPage(snap.view.page,snap.view.selected,snap.view);save();rebuild();screen();
 });
}
