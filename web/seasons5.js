'use strict';
// Freeze the season on departure. A long absence never consumes a season.
const climate5=[
 ['Spring','Rain','+2 food on victory',0x71be7d,0xbff5ff],
 ['Summer','Sun','+1 sight',0xc3b949,0xffe17d],
 ['Autumn','Leaves','+4 wood on victory',0xba6f33,0xf9a03b],
 ['Winter','Snow','Frozen passage',0xa7cfe5,0xedffff]
];
const visits5=[
 ['Lost fawn','Track','Follow three hoofprints','wolf'],
 ['Buried mosaic','Brush','Uncover three shards','search'],
 ['Reed crossing','Sail','Steer through currents','map'],
 ['Night patrol','Sneak','Slip past the sentry','helm']
];
const works5=[
 ['Camp','',0xd0a77b,'map'],
 ['Shelter','Heal 20 on first crossing',0x97d49f,'heart'],
 ['Watchpost','+2 sight',0xa4dfff,'fire'],
 ['Smithy','+1 ore on victory',0xffb258,'anvil']
];
function seasonWins5(s){
 const sum=a=>Object.values(a||{}).reduce((n,v)=>n+v,0);
 return (s?.victories||0)+sum(s?.explorations)+sum(s?.outlands);
}
function season5(s){
 return Math.floor(seasonWins5(s)/3)%4;
}
function sky5(i,w){
 const art=regions23[i].art;
 if(['mine','prism','tomb'].includes(art))return ['Drips','Dust','Embers','Frost'][w];
 if(['sand','lava'].includes(art))return ['Ash','Heat','Dust','Frost'][w];
 return climate5[w][1];
}
function visitKind5(i,run){
 // The same site changes jobs, but only waterways host a crossing and open tracks host fawns.
 const pool=[[0,3,1],[3,1,0],[1,0,3],[1,3],[1,3],[2,0,3,1],[2,3,1],[1,3],[1,3],[3,1],[3,1],[1,3],[3,1],[0,1,3],[2,1,3],[3,1],[0,3,1],[3,1],[0,1,3],[3,1]][i];
 return pool[run%pool.length];
}
function seasonPreview5(s,i){
 const w=season5(s),[name,,effect]=climate5[w],sky=sky5(i,w),project=s.seasons5?.[i]?.project||0;
 const next=visits5[visitKind5(i,s.outlands?.[i]||0)];
 const wins=3-seasonWins5(s)%3;
 return '<div class="weather5">'+icon(project?works5[project][3]:next[3])+'<div><b>'+name+' · '+sky+'</b><small>'+effect+'</small><small>'+wins+(wins===1?' win to ':' wins to ')+climate5[(w+1)%4][0]+'</small></div><div><b>'+next[0]+'</b><small>'+(project?works5[project][0]+' · '+works5[project][1]:'Win to build')+'</small></div></div>';
}
function initSeason5(s,j,list){
 const i=j.expanse,project=s.seasons5?.[i]?.project||0;
 const kind=visitKind5(i,j.run),weather=season5(s),info=routeLand42(i,j.seed);
 const rng=roll23(j.seed^Math.imul(j.run+1,70417)),start=fieldId(0,12);
 const avoid=[start,...j.hazards,j.land42.cache,...j.nodes.map(n=>fieldCell(n.x,n.z)),...j.front43?.sites||[],...info.gates.map(g=>g.cell)];
 const apart=(k,n,d)=>Math.hypot(k%29-n%29,Math.floor(k/29)-Math.floor(n/29))>=d;
 const sites=[],safe=j.grid.slice();
 for(const k of j.hazards)safe[k]=0;
 let from=start;
 for(let step=0;step<(kind===0?3:1);step++){
  const route=fieldFlood(safe,from);
  const room=list.filter(k=>j.grid[k]===1&&!avoid.includes(k)&&sites.every(n=>apart(k,n,3)));
  const reachable=room.filter(k=>route.dist[k]>=3&&route.dist[k]<=(step?8:6));
  const open=reachable.filter(k=>avoid.every(n=>apart(k,n,2)));
  const pool=open.length?open:reachable.length?reachable:room.filter(k=>route.dist[k]>0);
  const valid=pool.length?pool:room;
  if(!valid.length)return;
  from=valid[Math.floor(rng()*valid.length)];sites.push(from);avoid.push(from);
 }
 const talent=name=>typeof skill5==='function'&&!!skill5(s,name);
 let ford=-1;
 if(weather===3||typeof legend5==='function'&&legend5(s,'lantern')){
  // Open a fourth lane, never close an existing crossing or spawn on an isolated island.
  const columns=[-5,5,-4,4,-6,6].filter(x=>info.gates.every(g=>Math.abs(g.x-x)>1));
  if(columns.length){
   const x=columns[j.seed%columns.length],z=info.bed[x+14];
   for(let b=z-4;b<=z+4;b++)j.grid[fieldId(x,b)]||=1;
   ford=fieldId(x,z);
  }
 }
 j.season5={weather,kind,sites,project,ford,actions:[],grant:0,paid:false,
  ranger:talent('Ranger'),scholar:talent('Scholar'),legacy:typeof legacy5==='function'?legacy5(s):0};
}
function seasonSight5(f){
 return (f.weather===1?1:0)+(f.ranger?2:0)+(f.project===2?2:0);
}
function bankSeason5(s,j){
 if(!j.season5||!j.cleared||j!==s.journey)return;
 const f=j.season5,history=s.seasons5??=Array(20).fill(null);
 if(!history[j.expanse])history[j.expanse]={seed:j.seed,works:0,project:0};
 if(f.project===3){j.ore++;s.domain.ore++}
 if(f.weather===0)loot(s,{food:2},0);
 if(f.weather===2)loot(s,{wood:4},0);
 payWorks5(s,j);
}
function payWorks5(s,j){
 const f=j.season5,h=s.seasons5?.[j.expanse];
 if(!h||j!==s.journey||!j.cleared||!f.grant||f.paid||j.hp<=0)return false;
 f.paid=true;h.works++;h.project=f.grant;
 loot(s,cost(),20+(f.legacy===2?10:0));
 recordDeed(s,regions23[j.expanse].name+' · '+works5[f.grant][0]+' on the next visit');
 return true;
}
function chooseWorks5(s,j,n){
 const f=j.season5;
 if(j!==s.journey||j.hp<=0||j.road||f.grant||![1,2,3].includes(n)||!replay5(j).won)return false;
 f.grant=n;
 if(f.legacy===1)j.hp=Math.min(health(s),j.hp+18);
 payWorks5(s,j);return true;
}
function validSeasons5(s){
 const h=s?.seasons5;
 const validSeed=n=>Number.isInteger(n)&&n>=0&&n<=4294967295;
 if(h!==undefined&&(!Array.isArray(h)||h.length!==20||!h.every((q,i)=>q===null||
  !!q&&validSeed(q.seed)&&[0,1,2,3].includes(q.project)&&Number.isSafeInteger(q.works)&&q.works>=0&&
  !!q.works===!!q.project&&s.outlands?.[i]>0&&q.works<=s.outlands[i])))return false;
 const j=s?.journey,f=j?.season5;
 if(f===undefined)return true;
 if(!f||!Number.isInteger(j.tier)||j.tier<1||j.tier>5||!Number.isInteger(j.expanse)||!regions23[j.expanse]||!validSeed(j.seed)||j.under43||!Number.isSafeInteger(j.run)||j.run<0||
  ![0,1,2,3].includes(f.weather)||f.kind!==visitKind5(j.expanse,j.run)||!Array.isArray(f.sites)||f.sites.length!==(f.kind===0?3:1)||
  new Set(f.sites).size!==f.sites.length||!f.sites.every(k=>Number.isInteger(k)&&k>=0&&k<841&&j.grid?.[k]===1)||
  !(f.ford===-1||Number.isInteger(f.ford)&&f.ford>=0&&f.ford<841&&j.grid?.[f.ford]===1)||
  ![0,1,2,3].includes(f.project)||![0,1,2,3].includes(f.grant)||f.paid!==!!(j.cleared&&f.grant)||
  ![0,1,2].includes(f.legacy)||typeof f.ranger!=='boolean'||typeof f.scholar!=='boolean'||
  !Array.isArray(f.actions)||f.actions.length>64||!f.actions.every(n=>Number.isInteger(n)&&n>=0&&n<25))return false;
 const history=h?.[j.expanse];
 if(history&&history.seed!==j.seed||f.paid&&history?.project!==f.grant||!f.paid&&f.project!==(history?.project||0))return false;
 const p=replay5(j);
 return !!p&&(!f.grant||p.won);
}

// The player stores moves, never a mutable board. Each tile position derives from the outing.
function puzzleSeason5(j){
 const f=j.season5,rng=roll23(j.seed^Math.imul(58889,j.run+1));
 const challenge=Math.floor(((j.tier||1)-1)/2);
 if(f.kind===0)return {start:{step:0},move:(p,i)=>i===p.step?{step:i+1,won:i===2}:null};
 if(f.kind===1){
  const shards=[];
  while(shards.length<3){const n=Math.floor(rng()*16);if(!shards.includes(n))shards.push(n)}
  return {shards,start:{taps:[],found:0},move:(p,i)=>{
   if(i>15||p.taps.includes(i))return null;
   const found=p.found+Number(shards.includes(i)),taps=p.taps.concat(i);
   return {found,taps,won:found===3,lost:found<3&&taps.length>=9};
  }};
 }
 if(f.kind===2){
  // Guaranteed route through each current. Every other course is resolved by the same drift rules.
  let lane=2;
  const left=[],tide=[];
  for(let y=0;y<4+challenge;y++){
   const drift=rng()<.5?-1:1;
   const moves=[-1,0,1].filter(d=>lane+d>=0&&lane+d<5&&lane+d+drift>=0&&lane+d+drift<5);
   lane+=moves[Math.floor(rng()*moves.length)]+drift;
   tide.push(drift);
   const block=[0,1,2,3,4].filter(v=>v!==lane);
   left.push(block.splice(Math.floor(rng()*4),1).concat(block[Math.floor(rng()*3)]));
  }
  return {left,tide,start:{lane:2,step:0},move:(p,i)=>{
   if(i>2)return null;
   const from=p.lane+i-1;
   if(from<0||from>=5)return null;
   const lane=from+tide[p.step],step=p.step+1;
   const lost=lane<0||lane>=5||left[p.step].includes(lane);
   return {lane,step,lost,won:!lost&&step===tide.length};
  }};
 }
 const phase=Math.floor(rng()*8),walls=[5+Math.floor(rng()*5),15+Math.floor(rng()*5)];
 const patrol=t=>{
  const x=(t+phase)%8,u=x>4?8-x:x;
  const guards=[10+u,10+(u===4?3:u+1)];
  if(challenge)guards.push(5+(phase+2*t)%5);
  return guards;
 };
 return {patrol,walls,start:{k:22,time:0},move:(p,i)=>{
  const k=p.k;
  if(i!==k&&!([k-5,k+5,k-1,k+1].includes(i)&&Math.abs(k%5-i%5)<=1)||walls.includes(i))return null;
  const time=p.time+1,lost=patrol(time).includes(i)||time===32&&i!==2;
  return {k:i,time,lost,won:i===2};
 }};
}
function replay5(j,rule=puzzleSeason5(j)){
 let p=rule.start;
 for(const i of j.season5.actions){
  if(!p||p.won||p.lost)return null;
  p=rule.move(p,i);
 }
 return p;
}
function climateLabel5(f,i){
 return climate5[f.weather][0]+' · '+sky5(i,f.weather);
}
function siteCell5(f){
 return f.sites[f.kind===0?Math.min(2,f.actions.length):0];
}
function seasonHint5(j){
 const f=j.season5;
 if(!f||f.grant||j.road||j.hp<=0)return;
 const p=fieldPoint(siteCell5(f));
 if(dist(j,p)>1.85||!bestiarySight(j,p))return;
 const [name,label]=visits5[f.kind];
 return {label:f.kind===0&&f.actions.length===3?'Build':label,hint:f.kind===0&&f.actions.length<2?'Hoofprints · '+(f.actions.length+1)+'/3':name};
}
function chartSeason5(c,map,j,mini){
 const f=j.season5,k=siteCell5(f);
 if(!f.grant&&j.fog[k]){
  const [x,y]=map.pos(fieldPoint(k)),r=mini?4:7;
  chartCircle(c,x,y,r,'#492136','#ffadb6',1.55);
  c.fillStyle='#ffe9ce';c.textAlign='center';c.font='bold '+(mini?8:12)+'px Nunito';c.fillText('!',x,y+r*.54);
 }
 if(f.ford!==-1){
  const [x,y]=map.pos(fieldPoint(f.ford));
  chartLine(c,[[x,y-13],[x,y+13]],'#173441',6);
  chartLine(c,[[x,y-13],[x,y+13]],f.weather===3?'#bfebff':'#ffdb7c',3);
 }
}
function seasonCard5(j){
 const f=j.season5,q=visits5[f.kind],site=fieldPoint(siteCell5(f)),d=dist(j,site);
 const built=f.grant||f.project,next=built&&works5[built];
 const clue=f.grant?(f.paid?'Next visit · ':'Win to build · ')+next[0]:
  q[0]+' · '+(d<=1.85&&bestiarySight(j,site)?'Here':heading(j,site)+' '+Math.round(d)+' m');
 const effect=f.grant?next[1]:next?next[0]+' · '+next[1]:climate5[f.weather][2];
 const herd=bestiaryRegions[j.expanse][3+(j.expanse+f.weather)%5][0];
 const ford=f.ford>=0&&f.weather!==3?' · Lantern path':'';
 return '<div class="weather5 activity5">'+icon(q[3])+'<div><b>'+clue+'</b><small>'+climateLabel5(f,j.expanse)+' · '+effect+ford+'</small><small>'+herd+' migration</small></div></div>';
}
function puzzleButton5(i,text,aria,off=false,cls=''){
 return '<button type="button" class="'+cls+'" data-visit5="'+i+'" aria-label="'+aria+'"'+(off?' disabled':'')+'>'+text+'</button>';
}
function visitBoard5(j,rule,p){
 const f=j.season5;
 const cells=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('');
 if(p.won){
  const tip=f.legacy===1?' · Haven +18 HP':f.legacy===2?' · School +10 XP':'';
  return '<h3>Choose next visit bonus</h3>'+[1,2,3].map(i=>{
   const [name,desc,,pic]=works5[i];
   return puzzleButton5('keep'+i,icon(pic)+'<div>'+name+'<small>'+desc+'</small></div>'+(f.project===i?'✓':'Choose'),name+' · '+desc,false,'decision5');
  }).join('')+'<p>'+(j.cleared?'Victory · +20 XP':'Win to build · +20 XP')+tip+'</p>';
 }
 let body='';
 if(f.kind===1){
  const visible=k=>p.taps.includes(k)||f.scholar&&k===rule.shards[0];
  body='<p>'+icon('gem')+' '+p.found+'/3 · '+(9-p.taps.length)+' digs left</p><div class="dig5">'+cells(16,i=>{
   const dug=p.taps.includes(i),gift=rule.shards.includes(i),count=rule.shards.filter(k=>Math.max(Math.abs(k%4-i%4),Math.abs((k>>2)-(i>>2)))===1).length;
   return puzzleButton5(i,visible(i)?gift?icon('gem'):count:'✧',visible(i)?gift?'Shard':'Adjacent shards '+count:'Dig square '+(i+1),dug||p.lost,dug?'dug5':'');
  })+'</div><small>Each number counts neighboring shards.</small>';
 }else if(f.kind===2){
  body='<div class="currents5">'+cells(5*(rule.tide.length+1),i=>{
   const x=i%5,y=rule.tide.length-Math.floor(i/5);
   return '<b class="'+(y===p.step?'wake5':'')+'">'+(y===p.step&&p.lane===x?'⛵':y>0&&rule.left[y-1].includes(x)?'▲':y>0?rule.tide[y-1]===1?'→':'←':'≈')+'</b>';
  })+'</div><small>1 Steer ↑ · 2 Drift with current · Avoid ▲</small><div class="rudder5">'+
   cells(3,i=>{
    const m=rule.move(p,i),button=puzzleButton5(i,['↖','↑','↗'][i],['Left','Straight','Right'][i],p.lost||!m);
    if(!m)return button;
    const start=(rule.tide.length-m.step)*5;
    return button.replace('<button ','<button data-trace15="'+(start+p.lane+i-1)+','+(m.lane<0||m.lane>4?-1:start+m.lane)+'" ');
   })+'</div>';
 }else{
  const guard=rule.patrol(p.time),next=rule.patrol(p.time+1);
  body='<div class="patrol5">'+cells(25,i=>{
   const wall=rule.walls.includes(i),hot=guard.includes(i),you=p.k===i;
   return puzzleButton5(i,you?'Ⅱ':wall?'▧':hot?icon('sword'):i===2?icon('crown'):next.includes(i)?'!':'·',
    you?'Wait':wall?'Wall':next.includes(i)?'Danger':'Move '+(i+1),p.lost||!rule.move(p,i),next.includes(i)?'danger5':you?'safe5':'');
  })+'</div><small>Reach the crown · ! Next patrol · Ⅱ Wait</small>'+puzzleButton5(p.k,'Ⅱ Wait','Wait one step',p.lost||!rule.move(p,p.k),'reset5');
 }
 return body+(p.lost?'<p>Try a different route</p>':'')+puzzleButton5('reset','↶ Restart','Restart',!f.actions.length,'reset5');
}
function showVisit5(j){
 const f=j.season5,rule=puzzleSeason5(j),p=replay5(j,rule),[title,,,pic]=visits5[f.kind];
 panel(title,pic,'<section class="visit5">'+visitBoard5(j,rule,p)+'</section>',false);
 const board=modal.querySelector('.visit5');
 board.onclick=event=>{
  const b=event.target.closest('[data-visit5]');
  if(!b||!board.isConnected||b.disabled||state.journey!==j||!seasonHint5(j))return;
  const key=b.dataset.visit5;
  if(key.startsWith('keep')&&f.project&&Number(key.slice(4))!==f.project&&board.dataset.replace!==key){
   board.dataset.replace=key;
   for(const q of board.querySelectorAll('[data-visit5]'))q.classList.toggle('linked15',q===b);
   let info=board.querySelector('.replace15');
   if(!info){info=document.createElement('p');info.className='replace15';board.prepend(info)}
   info.textContent='Replace '+works5[f.project][0]+' with '+works5[+key.slice(4)][0]+'? Tap again to confirm';return;
  }
  if(key.startsWith('keep')&&chooseWorks5(state,j,Number(key.slice(4)))){
   save();closePanel();soundCue('gear');fieldHUD();
   toast(works5[f.grant][0]+(f.paid?' · Built':' · Win to build'));return;
  }
  if(key==='reset')f.actions=[];
  else if(!p.won&&!p.lost&&Number.isInteger(+key)&&+key>=0&&+key<25&&rule.move(p,+key))f.actions.push(+key);
  else return;
  save();soundCue('tap');showVisit5(j);
 };
}
function useSeason5(j){
 if(state.journey!==j||!seasonHint5(j))return false;
 const f=j.season5;
 if(f.kind===0&&f.actions.length<3){
  f.actions.push(f.actions.length);save();soundCue('gear');
  if(f.actions.length<3){
   const p=fieldPoint(siteCell5(f));
   toast('Hoofprints '+f.actions.length+'/3 · '+heading(j,p)+' '+Math.round(dist(j,p))+' m');
   fieldHUD();return true;
  }
 }
 showVisit5(j);return true;
}

function palette5(j,r){
 const w=j.season5.weather;
 const mix=(color,tone,n)=>new T.Color(color).lerp(new T.Color(tone),n).getHex();
 return {...r,ground:mix(r.ground,climate5[w][3],[.06,.11,.22,.48][w]),
  leaf:mix(r.leaf,climate5[w][3],[.18,.13,.41,.55][w]),water:mix(r.water,climate5[w][4],w===3?.35:.04)};
}
function fordTile5(j,g,k,x,z){
 const f=j.season5;
 if(!f||f.ford===-1||k%29!==f.ford%29||Math.abs(k-f.ford)>116)return false;
 const c=f.weather===3?0xacd4e1:0xf9c26b;
 const height=landRise42(j,{x,z});
 box3(g,c,x,height-.08,z,2.42,.2,2.46);
 for(const d of [-1,1]){
  box3(g,0x493d44,x+d*.98,height+.064,z,.11,.046,2.45);
  box3(g,0xffedd3,x+d*.23,height+.038,z,.62,.044,.13).rotation.y=-d*.53;
 }
 return true;
}
function siteModel5(f){
 const g=new T.Group();
 if(f.kind===0){
  for(const d of [-1,1])for(const z of [-.35,.35]){
   post(g,0x643831,d*.19,.42,z,.073,.84);
   blob(g,0xf2d29a,d*.19,.6,z,.13,.31,.15);
  }
  blob(g,0xc27947,0,.86,0,.39,.37,.65);
  blob(g,0xffefbf,0,.96,-.63,.14,.17,.22);
  blob(g,0xcd8957,0,1.15,.42,.21,.44,.23);
  blob(g,0xf3b372,0,1.42,.63,.28,.27,.35);
  blob(g,0x493431,0,1.36,.92,.13,.097,.09);
  for(const d of [-1,1]){
   blob(g,0x432632,d*.204,1.46,.81,.04,.055,.06);
   blob(g,0xc58355,d*.23,1.63,.53,.1,.235,.102).rotation.z=-d*.65;
   for(const z of [-.3,0,.3])blob(g,0xffebc8,d*.25,1.03,z,.086,.069,.062);
  }
 }else if(f.kind===1){
  for(const d of [-1,1]){
   box3(g,0x75402b,0,.24,d*.68,1.56,.27,.17);
   box3(g,0x804f30,d*.68,.24,0,.17,.27,1.52);
   box3(g,0xe3d19f,d*.41,.35,0,.13,.09,.83);
  }
  post(g,0xcca76d,0,.26,0,.64,.19);
  piece3(g,floretGeo,0x8eeee4,0,.74,0,.34,.45,.33);
  box3(g,0x693c28,-.34,.83,-.42,.13,1.58,.13).rotation.z=.54;
  box3(g,0xced9da,-.74,1.52,-.42,.77,.14,.21).rotation.z=.54;
 }else if(f.kind===2){
  for(const d of [-1,1])box3(g,0xb26f37,d*.34,.3,0,.15,.34,1.67);
  box3(g,0x62402c,0,.17,0,.82,.27,1.65);
  for(const d of [-1,1])box3(g,0xb58a47,0,.4,d*.57,.85,.08,.32);
  post(g,0x482321,0,1.17,0,.058,1.88);
  for(let i=0;i<5;i++)box3(g,i===1?0xe66448:0xffedbb,.08*(5-i),.95+i*.204,0,.16*(5-i),.219,.11);
 }else{
  for(const d of [-1,1])box3(g,0x62402c,d*.42,1,0,.12,2,.15).rotation.z=d*.11;
  box3(g,0x492a27,0,2,0,1.55,.14,.26);
  box3(g,0xa33137,0,1.34,0,.63,1.24,.078);
  box3(g,0xffb756,0,1.4,.07,.31,.31,.089).rotation.z=.79;
 }
 return bake(g,false);
}
function campCell5(j){
 const start=fieldId(0,12);
 const occupied=[...j.hazards,...j.nodes.map(n=>fieldCell(n.x,n.z)),...j.season5.sites,...j.front43?.sites||[]];
 const near=[-1,1,-28,-30,30,28,-2,2,-27,-31,27,31,57,59,58].map(n=>start+n);
 return near.find(k=>!j.grid[k])??near.find(k=>!occupied.includes(k))??start+58;
}
function workModel5(j,cell){
 const f=j.season5,i=f.project,g=new T.Group(),gold=0xf0b941,wood=0x604035;
 const h=i===2?2.21:1.2;
 for(const x of [-1,1])for(const z of [-1,1])post(g,wood,x*.69,h/2,z*.57,.117,h);
 box3(g,0xcb9766,0,h/2,0,1.33,h*.92,1.1);
 box3(g,wood,0,h*.38,.58,.54,h*.75,.11);
 for(const d of [-1,1])box3(g,works5[i][2],d*.45,h+.27,0,1.26,.18,1.69).rotation.z=-d*.57;
 if(i===2){box3(g,wood,0,h-.56,0,1.97,.16,1.88);box3(g,gold,0,h-.22,.62,.71,.38,.13)}
 if(i===3){box3(g,0x713932,.58,1.81,-.38,.42,1.53,.45);blob(g,0xff9623,0,.36,.73,.36,.45,.38)}
 if(i===1){box3(g,0xfadc98,0,.69,.67,.46,.125,.1);box3(g,0xfadc98,0,.69,.67,.12,.52,.1)}
 const obj=bake(g,false);
 const p=fieldPoint(cell);
 const y=landRise42(j,p);
 if(!j.grid[cell]){
  const plinth=new T.Group();
  post(plinth,0x7d6a59,p.x,y-.6,p.z,1.33,1.2);
  post(plinth,0xcdbc88,p.x,y-.06,p.z,1.35,.14);
  root3.add(bake(plinth,false));
 }
 obj.position.set(p.x,y,p.z);root3.add(obj);return {obj,p};
}
function hoofprints5(){
 const g=new T.Group();
 for(let k=-1;k<=1;k++){
  const x=k===0?.2:-.2;
  for(const d of [-1,1]){
   blob(g,0x773c26,x+d*.103,.08,k*.56,.103,.104,.211).rotation.y=d*.22;
   blob(g,0xffdfa2,x+d*.103,.15,k*.56,.06,.061,.16).rotation.y=d*.22;
  }
 }
 return bake(g,false);
}
function seasonModels5(j,camp){
 const f=j.season5,site=siteModel5(f),g=new T.Group(),built=f.project?workModel5(j,camp):null;
 const tracks=f.kind===0?hoofprints5():null;
 if(tracks)root3.add(tracks);
 post(g,0xffda73,0,.41,0,.09,.61);blob(g,0xffd883,0,0,0,.14,.14,.14);
 const marker=bake(g,false);
 root3.add(site,marker);
 return (t,animate)=>{
  const p=fieldPoint(siteCell5(f));
  site.visible=marker.visible=!f.grant&&dist(j,p)<sight(j)&&bestiarySight(j,p);
  if(built)built.obj.visible=dist(j,built.p)<sight(j)&&dist(j,built.p)>1.5;
  if(tracks)tracks.visible=site.visible&&f.actions.length<2;
  if(!site.visible)return;
  const y=landRise42(j,p),motion=animate?.065*Math.sin(t*3):0;
  site.position.set(p.x,y+(f.kind%2===0?Math.abs(motion):0),p.z);
  if(tracks?.visible){
   const next=fieldPoint(f.sites[f.actions.length+1]);
   site.visible=false;tracks.position.set(p.x,y,p.z);tracks.rotation.y=Math.atan2(next.x-p.x,next.z-p.z);
  }else if(f.kind===0)site.rotation.y=1+motion*3;
  marker.position.set(p.x,y+2.47+motion*2,p.z);
 };
}
