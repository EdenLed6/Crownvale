'use strict';
// Distance in walking seconds, then danger. A road belongs to a place, across its variants.
const trailTable={
 'zone:0':[4,1],'zone:1':[10,2],'zone:2':[16,3],'zone:3':[23,5],
 'wild:wood':[3,1],'wild:coast':[6,1],'wild:dunes':[11,2],'wild:frost':[16,3],
 'wild:ember':[20,4],'wild:marsh':[13,3],'wild:peaks':[15,3],'wild:isles':[17,3],
 'wild:ash':[25,5],'wild:hollow':[21,4],'wild:thorn':[18,4],'wild:veil':[24,5]
};
for(let r=0;r<12;r++)trailTable['saga:'+r]=[12+r,Math.min(5,2+Math.floor(r/3))];
regions23.forEach((r,i)=>trailTable['land:'+i]=[4+i,r.risk]);
const trailKey=j=>j.expanse!=null?'land:'+j.expanse:j.saga?'saga:'+j.saga.region:j.wild?'wild:'+j.wild:'zone:'+j.id;
function routeInfo(key,s=state){
 const [base,risk]=trailTable[key], [type,n]=key.split(':');
 const known=!!(s.routes?.includes(key)||(type==='land'?s.outlands?.[n]:type==='wild'?s.explorations?.[n]:type==='saga'?s.saga?.books[n]?.story:[s.alpha,s.seals,s.fire,s.boss][n]));
 const roads=Math.min(20,s.trim?.filter(p=>p.t==='road').length||0);
 const horse=lvl(s,'stable'),towns=(s.districts?.length||0)+(s.honors?.length||0);
 const seconds=Math.max(2,Math.ceil(base/(1+horse*.05)));
 let fast=known?Math.max(1,Math.round(base*.56*(1-(typeof pathBoon8==='function'?pathBoon8(s,2):0)/100)/(1+roads*.04+horse*.13+Math.min(2,towns*.14)))):0;
 if(fast>1&&typeof lampLit11==='function'&&lampLit11(s,key))fast=Math.max(1,fast-Math.ceil(fast*.25));
 if(fast>1&&typeof artReady179==='function'&&artReady179(s,'stable'))fast=Math.max(1,Math.round(fast*.8));
 const name=type==='land'?regions23[n].name:type==='saga'?sagaBooks[n].name:type==='wild'?wildRegions[n].name:zones[n][0];
 return {name,risk,seconds,known,fast,roads,horse,towns};
}

function packPreview(key){
 const c=state.council13;
 const council=c?'<small class="seal15">'+(c.recent.includes(key)?'Recent win · No seals':c.seals>=18?'Seals full · Win to refresh trade':'Win for council seals')+'</small>':'';
 const b=state.bonds13,i=b?.lead,p=b?.folk[i],task=p&&!p.ready&&nextBond13(i,p);
 const bond=task&&task.key===key?'<div class="bondField13"><i>'+bondBust13(i)+'</i><span>'+bondNames13(i)+' · '+task.hint+' ×'+task.count+'</span></div>':'';
 return bond+council+(state.lostPacks?.[key]?'<div class="lostAt">'+icon('bag')+'Recover on arrival'+prices(state.lostPacks[key])+'</div>':'');
}
function mountIcon15(){
 return '<i class="mount15" aria-hidden="true"><svg viewBox="0 0 32 32" fill="#e6b061" stroke="#3e2012"><path d="M4 29C6 19 9 17 12 15L5 19 1 15 12 5 11 1 17 4 22 1 21 6Q29 12 30 29H22Q23 22 18 19L15 29Z"/><circle cx="12" cy="10" r="1.5" fill="#231813"/></svg></i>';
}
function routeTag(key){
 const t=routeInfo(key);
 if(state.journey?.expanse!=null&&trailKey(state.journey)===key)t.risk=state.journey.tier;
 return packPreview(key)+'<div class="routeTag">'+icon('map')+'Walk '+t.seconds+'s <b>Road '+t.risk+'/5</b>'+(t.fast?mountIcon15()+'Ride '+t.fast+'s':'')+'</div>';
}
const crossings=[
 ['wood','Fallen oak','Climb','-HP'],['gold','Rope ferry','Pay','gold'],['food','A lost mule','Feed','food'],
 ['wolf','Wolves at the ford','Dash','-HP'],['food','Hungry scouts','Share','food'],['gold','Toll gate','Pass','gold'],
 ['stone','Rockslide','Scramble','-HP'],['heart','Thorn thicket','Push through','-HP']
];
function validRoad(s){
 if(s.routes!=null&&(!Array.isArray(s.routes)||s.routes.length>48||s.routes.some(k=>typeof k!=='string'||!Object.hasOwn(trailTable,k))||new Set(s.routes).size!==s.routes.length))return false;
 const j=s.journey,r=j?.road;
 if(r===undefined)return true;
 if(!r||typeof r!=='object'||!Object.hasOwn(trailTable,trailKey(j)))return false;
 const count=Math.ceil(routeInfo(trailKey(j),s).seconds/6);
 return (r.detour===undefined||typeof r.detour==='boolean')&&
  (r.riding?r.stage===0:r.progress>=r.stage/count&&r.progress<(r.stage+1)/count)&&Number.isFinite(r.progress)&&r.progress>=0&&r.progress<1&&
  Number.isInteger(r.stage)&&r.stage>=0&&r.stage<Math.ceil(routeInfo(trailKey(j),s).seconds/6)&&Number.isInteger(r.seed)&&r.seed>=0&&r.seed<crossings.length&&
  typeof r.riding==='boolean'&&(!r.riding||routeInfo(trailKey(j),s).known);
}
let roadMoving=false;
function startRoad(){
 const j=state.journey;
 j.road={progress:0,stage:0,seed:Math.floor(Math.random()*crossings.length),riding:false};
 keys.clear();goal=stick=null;buttonHeld=false;
 recenter();refresh();
}
function roadEvent(){
 const j=state.journey,r=j.road,t=routeInfo(trailKey(j)),count=Math.ceil(t.seconds/6);
 const index=(r.seed+3*(r.stage-1))%crossings.length,[pic,name,verb,cost]=crossings[index]||[];
 const pass=r.stage>0&&typeof freePass179==='function'?freePass179(state,index):'';
 if(j.tier)t.risk=j.tier;
 const hp=cost==='-HP',qty=hp?Math.ceil(health(state)*(.025+.012*t.risk)):1+Math.floor(t.risk/2);
 return {pic,name,verb,cost,hp,qty:pass?0:qty,t,count,pass,can:!!pass||(hp?j.hp>qty:state[cost]>=qty)};
}
function roadView(){
 const j=state.journey,r=j.road,ev=roadEvent(),{t,count}=ev;
 pins.innerHTML='';pinList=[];roadMoving=false;
 const matching10=matchingGoals41(state,j),single10=matching10.length===1&&matching10[0].title.toLowerCase()===missionTitle41(j).toLowerCase();
 const fork=r.stage>0&&!r.detour&&!r.riding&&r.progress===r.stage/count;
 const left=(p=r.progress)=>Math.ceil((1-p)*t.seconds)+'s';
 const balance=ev.hp?j.hp:state[ev.cost],remain=balance-ev.qty;
 const options=fork?'<strong>'+icon(ev.pic)+ev.name+'</strong><div class="split">'+
  cta('walkRoad',icon('shield')+'<span>Detour · '+left()+'<br>'+balance+(ev.hp?' HP':' '+ev.cost)+'</span>',ev.pass?'':'primary')+
  (ev.pass?cta('cutRoad',glyph('check')+'<span>'+ev.pass+'<br>Free · '+left(r.progress+.6/count)+'</span>','primary'):cta('cutRoad',icon(ev.hp?'heart':ev.cost)+'<span>'+ev.verb+' · '+left(r.progress+.6/count)+'<br>'+(ev.can?balance+' → '+remain:(ev.hp?'Need '+(ev.qty+1):'Need '+ev.qty))+(ev.hp?' HP':' '+ev.cost)+'</span>','',!ev.can))+'</div>':
  (!r.progress&&count>1&&lvl(state,'cartographer')?'<strong>'+icon('map')+'Ahead · '+crossings[r.seed][1]+'</strong>':'')+
  '<div class="split">'+cta('walkRoad',(r.riding?mountIcon15():icon('map'))+(r.riding?'Resume ride':r.progress?'Resume':'Walk · '+t.seconds+'s'),'primary')+
   (!r.progress&&!r.riding&&t.fast?cta('rideRoad',mountIcon15()+'Ride · '+t.fast+'s',''):'')+'</div>';
 hud.innerHTML='<div class="roadScene"><div class="roadName">'+btn('roadPause','‹','round','Travel options')+'<div><small>Risk '+(j.tier||t.risk)+'/5 · '+(r.riding?'Riding':t.known?'Charted':'Uncharted')+'</small><h2>'+t.name+'</h2><div class="roadAim41">'+escapeVale(typeof travelAim11==='function'?travelAim11(j):missionTitle41(j))+'</div></div><b id="roadETA"></b></div>'+
  '<section class="roadDesk"><div id="roadOptions">'+(r.progress?'':single10?'<div class="questTrip credited">★ Tracked · '+escapeVale(matching10[0].progress)+'</div>':journeyMark(state,j))+options+'</div>'+cta('roadPause','Pause','')+'</section></div>';
 drawRoad();drawAtlas(last*.001);
}
function drawRoad(){
 const j=state.journey,r=j.road,t=routeInfo(trailKey(j));
 const eta=Math.ceil((1-r.progress)*(r.riding?t.fast:t.seconds))+'s';
 if($('roadETA').textContent!==eta)$('roadETA').textContent=eta;
}
function tickRoad(dt){
 if(!roadMoving||document.hidden)return;
 const j=state.journey,r=j.road,{count,t}=roadEvent(),edge=r.riding?1:(r.stage+1)/count;
 r.progress=Math.min(edge,r.progress+dt/(r.riding?t.fast:t.seconds));
 if(r.progress>=1){
  const k=trailKey(j);if(!(state.routes??=[]).includes(k))state.routes.push(k);
  roadMoving=false;delete j.road;
  if(typeof recover179==='function')j.hp=recover179(state,j.hp);
  const recovered=state.lostPacks?.[k];
  if(recovered){give(state,recovered);delete state.lostPacks[k]}
  save();screen();animateWorld(last*.001);
  if(recovered)packReceipt(recovered);
  soundCue('gear');
  if(j.saga?.encounter)toast(sagaEvents[j.saga.encounter.id][0]);
  else if(j.oath)toast(oaths[j.id][2]);
  else if(j.trial)toast(j.rule280?'Trial · '+starRoute280(j)[0]:'Trial · All rooms + sanctum');
  else if(j.legend)toast('Find the pale king’s tracks');
  return;
 }
 if(r.progress>=edge){r.stage++;r.detour=false;save();roadView();return}
 drawRoad();
}
function roadAction(op){
 const j=state.journey,r=j.road,{t,can,qty,hp,cost,count}=roadEvent();
 if(op==='turnHome'){
  if(j.oath&&r.progress===0)state.food+=18;
  roadMoving=false;state.journey=null;recenter();refresh();return;
 }
 if(op==='roadPause'){
  roadMoving=false;save();roadView();
  const mode=r.riding?'Ride':r.progress?'Walk':t.known?'Walk or ride':'First walk';
  const fare=j.oath?'<div class="fare15">'+icon('shield')+oaths[j.id][0]+(r.progress?' · 18 food spent':' · Cancel for +18 food')+'</div>':'';
  const caption=j.oath?(r.progress?'Return · 18 food spent':'Cancel · Refund 18 food'):'Return to town';
  const timing=mode+' · '+Math.ceil((r.riding?t.fast:t.seconds)*(1-r.progress))+'s left · '+(j.tier?'Risk '+j.tier:'Road '+t.risk)+'/5';
  panel(t.name,'map','<h3>'+timing+'</h3><p>'+escapeVale(travelAim11(j))+'</p>'+fare+
   (t.known?'':'<small>Ride after reaching this destination once.</small>')+
   '<details class="fare15"><summary>Why this time?</summary><p>'+icon('build')+' Roads '+t.roads+'/20 · '+mountIcon15()+' Stables '+t.horse+' · '+icon('crown')+' Districts & charters '+t.towns+'</p><small>Stables shorten walks. All three speed up rides.</small></details>'+cta('close','Back to trail')+cta('turnHome',caption,''),false);return;
 }
 if(op==='close'){closePanel();return}
 if(roadMoving||!['walkRoad','cutRoad','rideRoad'].includes(op))return;
 if(op==='rideRoad'){if(!t.fast||r.progress)return;r.riding=true}
 if(op==='cutRoad'){
  if(!r.stage||r.detour||!can||r.progress!==r.stage/count)return;
  if(hp)j.hp-=qty;else state[cost]-=qty;
  r.progress+=.6/count;
 }
 if(op==='walkRoad'&&r.stage>0)r.detour=true;
 roadMoving=true;$('roadOptions').hidden=true;hud.querySelector('.roadName small').textContent='Risk '+(j.tier||t.risk)+'/5 · '+(r.riding?'Riding':'Walking');save();
}


// North is negative z. Work in plot coordinates so an annex or moved site changes the map immediately.
function cityMap(full=false){
 const s=state,span=72,mid=36,initial=full?1:span/Math.min(32,Math.max(19,...s.town.flatMap(b=>[Math.abs(b.x)*2+4,Math.abs(b.z)*2+4])));
 const water=Array.from({length:73},(_,i)=>river(i-36)+','+(i-36)).join(' ');
 const land=[];
 for(let z=-32;z<=33;z++){
  let start=-34;
  for(let x=-34;x<=35;x++){
   const a=districtAt(start,z);
   if(x===35||a!==districtAt(x,z)){
    if(!a||s.districts.includes(a))land.push('<rect x="'+(start-.5)+'" y="'+(z-.5)+'" width="'+(x-start)+'" height="1.05" fill="'+(!a?'#cca96b':'#b4b46a')+'"/>');
    start=x;
   }
  }
 }
 let contour='';
 for(let i=1;i<320;i++){
  const x=(i*11.391)%66-33,z=(i*i*17.832)%66-33;
  if(Math.abs(x-river(z))<2)continue;
  if(districtAt(x,z)&&!s.districts.includes(districtAt(x,z)))contour+='<path transform="translate('+x+' '+z+')" fill="#304e3e" d="M0 -1.25L-.72 .38H.72Z"/>';
  else contour+='<path transform="translate('+x+' '+z+')" stroke="#957834" stroke-width=".06" fill="none" d="M-.23 -.21L0 0L.13 -.25"/>';
 }
 const marks=s.trim.map(p=>'<rect x="'+(p.x-.52)+'" y="'+(p.z-.52)+'" width="1.04" height="1.04" fill="'+({wall:'#493332',gate:'#77351c',hedge:'#286342',road:'#ffe7a5',bridge:'#774d35',lamp:'#fff98c',flag:'#e64630'}[p.t])+'"/>').join('');
 const svg='<svg viewBox="'+[-mid,-mid,span,span].join(' ')+'" class="townSurvey"><rect x="-36" y="-36" width="72" height="72" fill="#456c54"/><g shape-rendering="crispEdges">'+land.join('')+'</g>'+contour+'<polyline points="'+water+'" fill="none" stroke="#e4ce8f" stroke-width="3.6"/><polyline points="'+water+'" fill="none" stroke="#459299" stroke-width="3.2"/>'+marks+'</svg>';
 const edge=[];
 const dots=s.town.map((b,i)=>{
  const distant=!full&&(Math.abs(b.x)>14||b.z>13||b.z< -12);
  const text=structures[b.t][0]+' · '+b.l;
  const dot='<button type="button" data-do="locate:'+i+'" aria-label="'+text+'" class="townDot" style="--size:'+(3.4/span*100)+'%;left:'+(50+100*b.x/span)+'%;top:'+(50+100*b.z/span)+'%">'+(full||distant?'<b></b>':modelTile(b.t,b,i))+(ready(b)?'<em></em>':'')+'</button>';
  if(distant){edge.push(dot);return ''}
  return dot;
 }).join('');
 panel('City map','build','<div class="townChart '+(full?'wide':'')+'"><div class="surveyPaper">'+svg+dots+'</div><button class="chartNorth" aria-label="Reset city map"><i>▲</i>N</button></div>'+
 '<div class="tierLine">'+s.town.length+' sites · '+s.districts.length+'/8 districts '+btn(full?'cityMap':'survey',full?'My city':'Full map','surveyZoom')+'</div>'+
 '<small>Pinch to zoom · Twist to turn</small><div class="hallTools">'+btn('build',icon('build')+'Build')+btn('streets',icon('map')+'Streets')+btn('travel',icon('crown')+'World')+'</div>',false);
 surveyGestures(modal.querySelector('.townChart'),initial,edge);
}

function surveyGestures(chart,initial,edge){
 const paper=chart.querySelector('.surveyPaper'),north=chart.querySelector('.chartNorth'),touches=new Map();
 let x=0,y=0,scale=initial,angle=0,drag=false,start;
 function paint(){
  const extent=chart.clientWidth/2*scale;
  x=clamp(x,-extent,extent);y=clamp(y,-extent,extent);
  paper.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'rad) scale('+scale+')';
  north.firstChild.style.transform='rotate('+angle+'rad)';
 }
 function reset(){x=y=angle=0;scale=initial;paint()}
 function grip(){
  const [a,b=a]=touches.values(),box=chart.getBoundingClientRect();
  return {cx:(a.x+b.x-box.width)/2-box.left,cy:(a.y+b.y-box.height)/2-box.top,
   width:Math.hypot(b.x-a.x,b.y-a.y),yaw:Math.atan2(b.y-a.y,b.x-a.x),x,y,scale,angle};
 }
 chart.onpointerdown=e=>{
  if(e.button!==0||touches.size>=2||north.contains(e.target))return;
  chart.setPointerCapture(e.pointerId);
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY,site:e.target.closest('.townDot')});
  start=grip();drag=touches.size>1;
 };
 chart.onpointermove=e=>{
  const p=touches.get(e.pointerId);if(!p)return;
  p.x=e.clientX;p.y=e.clientY;
  const g=grip();
  if(!drag&&Math.hypot(g.cx-start.cx,g.cy-start.cy)<6)return;
  drag=true;
  if(edge.length){paper.insertAdjacentHTML('beforeend',edge.join(''));edge.length=0}
  if(touches.size===2&&Math.min(start.width,g.width)<10){start=g;return}
  if(start.width){scale=clamp(start.scale*g.width/start.width,.7,8);angle=start.angle+g.yaw-start.yaw}
  const dx=(start.cx-start.x)*scale/start.scale,dy=(start.cy-start.y)*scale/start.scale;
  const c=Math.cos(angle-start.angle),s=Math.sin(angle-start.angle);
  x=g.cx-dx*c+dy*s;y=g.cy-dx*s-dy*c;
  paint();
 };
 chart.onpointerup=chart.onpointercancel=chart.onlostpointercapture=e=>{
  const p=touches.get(e.pointerId);
  if(!touches.delete(e.pointerId))return;
  if(touches.size)start=grip();
  if(!drag&&e.type==='pointerup'&&p.site?.contains(document.elementFromPoint(e.clientX,e.clientY)))openPane(p.site.dataset.do);
 };
 chart.addEventListener('touchend',e=>{
  if(e.cancelable)e.preventDefault();
  if(north.contains(e.target)&&!e.touches.length)reset();
 },{passive:false});
 north.onclick=reset;paint();
}

