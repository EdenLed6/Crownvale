'use strict';
// The same orthographic world, marker coordinates and road curves serve inspection and transit.
const atlas23={mode:'',view:null,scale:1,offset:[0,0],tier:1,selection:null,drag:new Map()};
const atlasRealms=[
 ['zone:2','Frostmere Fort',2],['zone:3','Cinder Gate',3],['zone:0','Briarwood',0],['zone:1','Amber Pass',4],['outdoors','Wild lands',6],['cityMap','Crownvale',12]
];
const atlasWild=['peaks','frost','ember','wood','veil','thorn','coast','marsh','hollow','isles','dunes','ash'].map((k,i)=>['wild:'+k,['Peaks','Frostmere Wilds','Emberfall','Gloamwood','Veiled Crown','Thornwild','Windward','Marsh','Hollow','Isles','Saffron','Dominion'][i],[2,2,3,0,19,16,6,5,11,15,4,17][i]]);
function atlasPlaces(mode){
 if(mode==='royal')return atlasRealms;
 if(mode==='wild')return atlasWild;
 if(mode==='saga')return sagaBooks.map((a,i)=>['saga:'+i,a.name,(i+6)%20]);
 return regions23.map((a,i)=>['land:'+i,a.name,i]);
}
function atlasMode(key){return ({zone:'royal',wild:'wild',saga:'saga',land:'lands'})[key.split(':')[0]]}
function windRose(){
 const points=Array.from({length:8},(_,i)=>{
  const n=i%2?24:39,b=i%2?4:6;
  return '<g transform="rotate('+i*45+')"><path d="M0 0L-'+b+' -'+b+'L0 -'+n+'Z" fill="'+(i?'#785131':'#a43417')+'"/><path d="M0 0L'+b+' -'+b+'L0 -'+n+'Z" fill="#fbeabe"/></g>';
 }).join('');
 return '<svg viewBox="-50 -50 100 100" stroke="#583a21" stroke-width="1.3"><circle r="30" fill="#e1bd76"/><circle r="27" fill="#f9dfac" stroke-dasharray="1 3"/>'+points+'<circle r="5" fill="#603f24"/><circle r="2.5" fill="#e8b853"/></svg>';
}
function atlasPin(entry,id){
 const [key,label,idx]=entry,[kind,n]=key.split(':'),info=n==null?null:routeInfo(key),wild=kind==='wild';
 const gate=!info?0:wild?(wildRegions[n].route?2:0):kind==='zone'?zones[n][3]:0,locked=state.chapter<gate;
 if(key==='outdoors')return '<div class="atlasCompass" data-index="'+id+'" aria-hidden="true"><b>N</b>'+windRose()+'</div>';
 const op=wild?'wildBrief:'+n:kind==='zone'?'brief:'+n:kind==='land'?'country:'+n:key;
 const hunt=wild&&wildKeys.includes(n)&&state.explorations?.[n];
 const risk=info?'<span class="cvRisk">'+Array.from({length:5},(_,i)=>'<b class="'+(i<info.risk?'hot':'')+'"></b>').join('')+'</span>':'';
 const badge=locked?'Ch. '+gate:info?info.seconds+'s '+risk:key==='outdoors'?'12 lands':'City map';
 const mark=state.lostPacks?.[key]?'<span class="roamOffer lostMarker">'+icon('bag')+'</span>':hunt?'<span class="roamOffer">'+pawIcon()+'</span>':info?.known?'<em aria-label="Charted">⌖</em>':'';
 const lamp=!locked&&typeof storyPin229==='function'?storyPin229(state,key):'';
 const aria=(info?.name||label)+(lamp?', Lantern Road story':'')+(state.lostPacks?.[key]?', dropped supplies':'')+(locked?', finish chapter '+gate:info?', '+info.seconds+' seconds, danger '+info.risk+' of 5':'');
 return '<button type="button" data-do="'+op+'" class="cvPin'+(kind==='land'&&info.risk===1?' calm15':'')+(wild?' contract':'')+(locked?' shut':'')+(info?.known?' known':'')+'" aria-label="'+aria+'" data-index="'+id+'" '+(locked?'data-gate15="'+gate+'"':'')+'><span class="cvRibbon"><span>'+lamp+label+'</span><small>'+badge+'</small>'+mark+(locked?'':pinGlyph11(key))+'</span>'+glyph(locked?'lock':regions23[idx].pic)+'</button>';
}
function worldAtlas(mode='royal',filter='active',focus='',switchLayer=false){
 const a=atlas23,camera=typeof atlasCamera239==='function'?atlasCamera239(mode,switchLayer):null;
 a.find11=null;a.mode=mode;a.selection=null;a.under43=false;a.scale=camera?.scale||1;a.offset=camera?[...camera.offset]:[0,0];a.drag.clear();
 const royal=mode==='royal',places=atlasPlaces(mode);
 const nav=[['travel','crown','Realm','Dungeons'],['outdoors','map','Wild lands','Explore'],['expeditions','sword','Frontiers','Open fields']];
 const tools=[['tales','quest','Tales'],['sagas','crown','Sagas'],['oaths','shield','Oaths'],['steel','steel','Rewards'],['sagaCrew','helm','Allies'],...(state.chapter===10?[['trials','sword','Trials']]:[])];
 const guide=activeQuest(state),tracked=typeof guides41==='function'?guides41(state):[guide];
 const traceMode=mode==='lands'&&state.trace9?.focus>=0;
 const legend=typeof traceLegend9==='function'?traceLegend9(state,mode,guide,tracked):'<strong>✦ '+escapeVale(guide.title)+'</strong><small>'+escapeVale(guide.where)+' · '+escapeVale(guide.progress)+'</small>';
 const controls=arr=>arr.map(([op,pic,label,purpose])=>btn(op,icon(pic)+label+(purpose?'<small>'+purpose+'</small>':''),mode===({travel:'royal',outdoors:'wild',expeditions:'lands'})[op]?'chosen':'')).join('');
 modal.hidden=false;modal.innerHTML='<section role="dialog" aria-label="World map" class="card cvChart cvChartCard">'+
  '<header><div class="atlasTabs">'+controls(nav)+'</div>'+btn('find11',icon('search')+'Find','find11','Find a trip by reward')+btn('close',icon('citadel')+'City','atlasExit','Return to city')+'</header>'+
  '<div class="cvTerrain">'+places.map(atlasPin).join('')+'</div>'+
  '<footer><button type="button" data-do="quests175" class="atlasTask'+(traceMode?' case9':'')+'">'+legend+'</button><div class="atlasScale">'+btn('atlasOut','-','','Zoom out')+btn('atlasCenter','<span class="north15">⌖</span>','','Center map on home')+btn('atlasIn','+','','Zoom in')+'</div>'+
  '<div class="atlasTools">'+controls(tools)+'</div></footer></section>';
 const mark=(button,cls)=>{
  if(!button||button.classList.contains(cls))return;
  button.classList.add(cls);
  button.setAttribute('aria-label',(button.getAttribute('aria-label')||button.textContent)+', tracked quest');
 };
 markProjects10(state,mode,places);
 if(typeof echoMap43==='function')echoMap43(state,places,mark);
 if(filter==='active')for(const g of tracked){
  const areas=g.areas||[],section=g.tool?'royal':atlasMode(areas[0]||'');
  const op=mode===section?g.tool:({royal:'travel',wild:'outdoors',lands:'expeditions'})[section];
  if(op)mark(modal.querySelector('[data-do="'+op+'"]'),'questRoute');
  for(const key of areas){
   const index=places.findIndex(p=>p[0]===key);
   if(index>=0)mark(modal.querySelector('.cvPin[data-index="'+index+'"]'),'questArea');
  }
 }
 if(mode==='lands'&&state.trace9){
  for(const i of [state.trace9.focus,state.trace9.relay]){
   const pin=modal.querySelector('[data-do="country:'+i+'"]');
   if(pin){pin.classList.add('casePin9');pin.setAttribute('aria-label',pin.getAttribute('aria-label')+(i===state.trace9.focus?', case followed':', courier destination'))}
  }
 }
 if(filter==='active')stampDestinations14(state,places,tracked);
 const quests=mapGuides161(state);
 if(filter==='active')stampQuestMap161(state,places,quests);
 if(typeof stampRoads179==='function')stampRoads179(state,places);
 paintMap175(state,places,quests,filter,focus);
 if(typeof terrain239==='function')terrain239(modal.querySelector('.cvTerrain'),places);
 if(typeof focus209==='function')focus209();
 const field=modal.querySelector('.cvTerrain');
 field.classList.toggle('lands15',mode==='lands');
 function magnify(factor,origin,target=origin){
  const scale=clamp(a.scale*factor,1,3.8),r=field.getBoundingClientRect(),center=[r.left+r.width/2,r.top+r.height/2];
  a.offset=a.offset.map((d,k)=>target[k]-center[k]-(origin[k]-center[k]-d)*scale/a.scale);
  a.scale=scale;
 }
 field.onpointerdown=e=>{
  if(a.drag.size>=2)return;
  a.drag.set(e.pointerId,[e.clientX,e.clientY]);a.original=[e.clientX,e.clientY];a.panning=a.drag.size>1;
 };
 field.onpointermove=e=>{
  const old=a.drag.get(e.pointerId);if(!old)return;
  const pts=[...a.drag.values()],gap=()=>Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
  const middle=()=>[(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2];
  const span=pts.length>1?gap():0,origin=span>1?middle():null,dx=e.clientX-old[0],dy=e.clientY-old[1];
  if(!a.panning&&Math.hypot(a.original[0]-e.clientX,a.original[1]-e.clientY)<6)return;
  a.panning=true;field.setPointerCapture(e.pointerId);old[0]=e.clientX;old[1]=e.clientY;
  if(origin)magnify(gap()/span,origin,middle());
  else{a.offset[0]+=dx;a.offset[1]+=dy}
  drawAtlas(last*.001);
 };
 field.onpointercancel=field.onpointerup=e=>a.drag.delete(e.pointerId);
 field.onlostpointercapture=e=>{
  // A pin also loses its implicit capture when the field takes over a drag.
  if(!field.hasPointerCapture(e.pointerId))a.drag.delete(e.pointerId);
 };
 field.onclick=e=>{if(a.panning){e.stopPropagation();a.panning=false}else if(e.target===field)dismissWorldSheet()};
 field.onwheel=e=>{e.preventDefault();magnify(Math.exp(-.002*e.deltaY),[e.clientX,e.clientY]);drawAtlas(last*.001)};
 drawAtlas(last*.001);
}
function outdoorAtlas(){worldAtlas('wild')}
function dismissWorldSheet(){if(modal.querySelector('.places219'))return storyExit219();if(modal.querySelector('.chart209')){atlasPreview(atlas23.selection);return}if(dismissFinder11())return;modal.querySelector('.worldSheet')?.remove();atlas23.selection=null}
function atlasPreview(key){
 const a=atlas23,t=routeInfo(key),[kind,n]=key.split(':'),land=kind==='land',wild=kind==='wild',i=Number(n);
 if(a.selection!==key){a.tier=land&&a.find11?.filter==='best'&&typeof suggestedTier13==='function'?suggestedTier13(state,i,t.risk):t.risk;a.under43=false;
  const picked=a.rows175?.find(g=>g.key===a.focus175&&g.areas.includes(key));
  if(land&&picked?.minRisk&&!a.find11)a.tier=picked.minRisk;
 }
 a.selection=key;

 const locked=modal.querySelector('.cvPin[data-index="'+atlasPlaces(a.mode).findIndex(e=>e[0]===key)+'"]')?.dataset.gate15;
 if(locked){
  const parent=modal.querySelector('.cvChart');
  parent.querySelector('.worldSheet')?.remove();
  parent.insertAdjacentHTML('beforeend','<section class="worldSheet frame lock15"><div class="worldHead">'+glyph('lock')+'<h2>'+t.name+(wild?' · Wilds':' · Dungeon')+'</h2>'+btn('dismissWorld','×','round','Dismiss')+'</div><div class="atlasScroll91"><h3>Finish royal chapter '+locked+'</h3><p>✓ '+state.chapter+' completed · '+(locked-state.chapter)+' remaining</p></div></section>');
  return;
 }
 const extra=wild&&wildKeys.includes(n)&&state.explorations?.[n];
 const g=tripSpec11(state,key,a.tier,a.under43);

 const tier=land?dangerSheet15(state,i,a.tier,!!a.under43):'';
 const hunt=extra?'<button id="roamHunt" data-do="trackHunt:'+n+'" class="cta">'+pawIcon()+' '+quarryNames[n][(state.explorations[n]-1)%3]+' · +3 Starsteel</button>':'';
 const destination=land?{expanse:i,under43:a.under43,tier:a.tier}:wild?{wild:n}:{id:i};
 const surface=land&&!a.under43,bookmarked=surface&&(state.trace9?.focus===i||state.trace9?.relay===i);
 const trophy=land&&typeof relicPromise42==='function'?relicPromise42(i):'';
 const offers=
  (surface&&typeof localOffer9==='function'?localOffer9(i):'')+

  (surface&&typeof dominionPreview7==='function'?dominionPreview7(state,i):'');
 const season=surface&&typeof seasonPreview5==='function'?seasonPreview5(state,i):'';
 const story=surface&&typeof talePreview11==='function'?talePreview11(state,i):'';
 const extraInfo=(offers?'<details class="offers15"><summary>'+icon('quest')+'Optional jobs</summary>'+offers+'</details>':'')+
  (trophy||season?'<details class="atlasExtra91"><summary>'+icon('gem')+(season?'Relic & season':'Relic')+'</summary>'+trophy+season+'</details>':'');
 const lead=surface&&typeof traceBanner9==='function'?traceBanner9(state,i):'';
 const routes=land&&typeof routeChoice43==='function'?routeChoice43(state,i,a):'';
 const stakes=stakes14(state,destination),alongside=stakes.some(r=>r.eligible);
 const clues=land&&typeof leads189==='function'?leads189(state,key).map(f=>test189(state,f).risk):[];
 const blocked=clues.filter(tier=>a.under43||tier>a.tier);
 const warning=stakes.some(r=>!r.eligible)||blocked.length>0;
 const data=mapGuides161(state);
 const paired=key==='zone:0'&&state.chapter>=2&&(data.accepted.some(q=>q.key==='pale')||a.rows175?.some(q=>q.key==='pale'&&q.kind==='offer'));
 const shown=a.rows175?.find(g=>g.key===a.focus175);
 const leadWolf=paired&&(shown?.key==='pale'||data.tracked[0].key==='pale'&&!shown?.areas.includes('zone:0'));
 const wolfCard=paired?wolfChoice17(state,data.tracked[0].key==='pale',!data.tracked.some(q=>q.key==='pale')):'';
 const questList=tripQuests161(state,key,destination,data,bookmarked||alongside)+(typeof talePreview189==='function'?talePreview189(state,key):'')+(typeof citizenPreview190==='function'?citizenPreview190(state,key):'');
 const departure=paired?'':cta(land?'venture':key,icon('map')+(warning?'⚠ Task limits · Prepare':extra?'Explore':'Prepare trip')+' · '+t.seconds+'s');
 const wolf=paired?cta('wolf11',icon('wolf')+'Pale King',leadWolf?'primary':'alt17'):'';
 const pack=paired?cta(key,icon('brassKey')+'Pack Leader',leadWolf?'alt17':'primary'):'';
 const buttons=paired?(leadWolf?wolf+pack:pack+wolf):hunt+departure;
 const brief=(bookmarked?lead:'')+goalRows14(state,stakes)+correctRisk179(a.under43?stakes:[...stakes,...blocked.map(n=>({reason:'Risk '+n+'+ required'}))]);
 const bonus=surface&&a.find11?.filter!=='tale'?'<small class="conditional15">'+badge15('pennant')+(state.tales11?.[i]?'Service · '+benefit11(state.tales11[i],i):'Optional · Pennant +30 XP')+'</small>':'';
 const body='<div class="worldHead">'+(a.find11?.reading?btn('dismissWorld','‹','round','Back to trips'):'')+'<h2>'+t.name+'</h2>'+'<span class="routeTag">Walk '+t.seconds+'s · '+(land?'Danger '+a.tier:'Road '+t.risk)+'/5</span>'+btn(a.find11?.reading?'exitFind11':'dismissWorld','×','round','Dismiss')+'</div>'+
  '<div class="atlasScroll91">'+(leadWolf?wolfCard:'')+questList+(leadWolf?'<details class="other17"'+(warning?' open':'')+'><summary>Pack Leader · Dungeon details</summary>':'')+brief+(warning?tier:'')+tripFacts11(state,g,'',alongside)+(land?cargo14(state,destination):'')+bonus+(surface&&typeof roadOffer179==='function'?roadOffer179(state,i,a.tier):'')+source174(state,key)+packPreview(key)+
  (warning?'':tier)+routes+(land?mapRoad11(state,g):'')+lampCard11(state,destination)+(surface?optional11(state,i,bookmarked?'':lead,story):'')+extraInfo+(leadWolf?'</details>':'')+(paired&&!leadWolf?wolfCard:'')+'</div>'+
  '<div class="split'+(paired?' pair17':'')+'">'+buttons+'</div>'+(t.fast?'<small>Ride available · '+t.fast+'s</small>':'');
 const parent=modal.querySelector('.cvChart');
 if(!parent)return;
 const prior=parent.querySelector('.worldSheet'),same=prior?.dataset.destination===key;
 const charterOpen=!!(same&&prior.querySelector('details.road179[open]'));
 const scroll=same?prior.querySelector('.atlasScroll91').scrollTop:0;
 const open=same&&prior.querySelector('.atlasExtra91')?.open;
 prior?.remove();
 parent.insertAdjacentHTML('beforeend','<section class="worldSheet frame" data-destination="'+key+'">'+body+'</section>');
 if(typeof itinerary190==='function')itinerary190(parent,g,destination);
 if(surface&&typeof departChoice189==='function')departChoice189(parent,charterOpen);
 if(!land)parent.querySelector('.atlasFacts.pay11').insertAdjacentHTML('afterend',lootPreview161(state,destination));
 if(kind==='zone'&&typeof placeOffer219==='function'){
  const entrance=parent.querySelector('.worldSheet .atlasScroll91');
  const tag=entrance?.querySelector(':scope>.pay11')||entrance?.firstElementChild;
  if(tag)tag.insertAdjacentHTML('afterend',placeOffer219(state,key));
 }
 if(typeof activity229==='function')activity229(parent,key,data,destination);
 if(typeof chooseTrip239==='function')chooseTrip239(parent.querySelector('.worldSheet'),g,paired,leadWolf);
 if(typeof focusTrip250==='function')focusTrip250(parent.querySelector('.worldSheet'),key,data,destination);
 if(typeof arrangeTrip260==='function')arrangeTrip260(parent.querySelector('.worldSheet'),data,destination);
 if(typeof decorateTrip270==='function')decorateTrip270(parent.querySelector('.worldSheet'),key,g);
 if(key==='zone:0'&&typeof valleyOffer280==='function'){
  const list=parent.querySelector('.worldSheet .atlasScroll91'),lantern=list.querySelector('.enter219');
  (lantern||list).insertAdjacentHTML(lantern?'afterend':'afterbegin',valleyOffer280(state));
 }
 const pennant=parent.querySelector('.worldSheet .conditional15');
 if(pennant)parent.querySelector('.worldSheet .pay11')?.after(pennant);
 const extras=parent.querySelector('.atlasExtra91');
 if(open&&extras)extras.open=true;
 parent.querySelector('.atlasScroll91').scrollTop=scroll;
}
function worldAction(op,arg,i,input){
 if(state.journey)return false;
 if(typeof actionMap270==='function'&&actionMap270(op,arg,i))return true;
 if(op==='previewTrial15'){trialPreview15(i);return true}
 const a=atlas23;
 const chart=modal.querySelector('.cvChart');
 if(chart&&op==='enter219'){enterPlace219();return true}
 if(chart&&op==='exit219'){storyExit219();return true}
 if(chart&&op==='lens219'&&roadView219){
  roadView219.zoomed=!roadView219.zoomed;
  roadView219.box.querySelector('[data-do="lens219"]').innerHTML=roadView219.zoomed?icon('map'):'+';
  framePlaces219(0,performance.now()*.001);return true;
 }
 if(chart&&op==='use219'){usePlace219();return true}
 if(chart&&typeof voyageAction209==='function'&&voyageAction209(op,i))return true;
 if(chart&&mapAction175(op,arg))return true;
 if(chart&&['travel','outdoors','expeditions'].includes(op)){
  worldAtlas(({travel:'royal',outdoors:'wild',expeditions:'lands'})[op],a.filter175,a.focus175,true);return true;
 }
 if(op==='expeditions'){worldAtlas('lands');return true}
 if(!chart)return false;
 if(op==='backHunts17'&&modal.querySelector('.wolfSheet11')){atlasPreview('zone:0');return true}
 if(op==='wolf11'){wolfPreview11();return true}
 if(op==='find11'||op==='purpose11'){finder11(arg||'best',true);return true}
 if(op==='see11'){openPick11(input.slice(6));return true}
 if(op==='exitFind11'){if(a.find11)a.find11.reading=false;dismissWorldSheet();return true}
 if(op==='atlasOut'||op==='atlasIn'||op==='atlasCenter'){
  a.scale=op==='atlasCenter'?1:clamp(a.scale*(op==='atlasIn'?1.4:1/1.4),1,3.8);
  if(op==='atlasCenter')a.offset=[0,0];drawAtlas(last*.001);return true;
 }
 if(op==='brief'||op==='wildBrief'||op==='country'){
  a.find11=null;
  atlasPreview(({brief:'zone',wildBrief:'wild',country:'land'})[op]+':'+arg);return true;
 }
 if(op==='dismissWorld'){dismissWorldSheet();return true}
 if(op==='under43'&&a.selection?.startsWith('land:')&&halls43[+a.selection.split(':')[1]]){a.under43=!a.under43;atlasPreview(a.selection);return true}
 if(op==='risk'){
  if(!a.selection?.startsWith('land:')||!Number.isInteger(i)||i<1||i>5)return true;
  a.tier=i;atlasPreview(a.selection);return true;
 }
 if(op==='venture'&&a.selection?.startsWith('land:')){
  if(startExpanse(state,Number(a.selection.split(':')[1]),a.tier,a.under43)){
   if(state.journey.tale11&&a.find11?.filter==='tale')state.journey.tale11.follow=true;
   if(typeof scoutPost9==='function')scoutPost9(state,state.journey);
   startRoad();
  }return true;
 }
 if(op==='trackHunt'){if(startWild(state,arg,true))startRoad();return true}
 return false;
}


// Each baked triangle already has a face normal. Reuse it even on subpixel faces.
const travelFrustum174=new T.Frustum(),travelClip174=new T.Matrix4();
const chartMaterial=new T.MeshLambertMaterial({vertexColors:true});
function atlasChunks(land,royal){
 // Keep the six-stop chart in one draw. Cull local cells on larger routes.
 const cells=new Map(),stride=8;
 if(royal)cells.set('royal',land);
 else for(const part of land.children){
  const key=Math.floor(part.position.x/stride)+':'+Math.floor(part.position.z/stride);
  if(!cells.has(key))cells.set(key,new T.Group());
  cells.get(key).children.push(part);
 }
 return Array.from(cells.values(),cell=>{
  const chunk=bake(cell,false);
  chunk.material=chartMaterial;
  chunk.geometry.computeBoundingBox();
  chunk.geometry.computeBoundingSphere();
  return chunk;
 });
}
// Draw one continuous sheet of parchment in world space. During travel the same
// sheet sits immediately under the road mesh and three-dimensional landmarks.
function valeRiver(z,w,h){
 return w*(-.085+.078*Math.sin(8*z/h-.6)+.032*Math.sin(17*z/h+1.7)+.016*Math.sin(35*z/h));
}
const pageCache6=new Map();
function valePaper(w,h,points,city,roads,mode){
 const mobile=/Android/.test(navigator.userAgent);
 const stamp=[mode,w,h,lvl(state,'keep'),state.town[0].paint||0].join('/');
 const groundFor=paper=>{
  const tex=new T.CanvasTexture(paper);tex.colorSpace=T.SRGBColorSpace;
  const ground=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:tex}));
  ground.position.y=.016;ground.rotation.x=-Math.PI/2;
  return ground;
 };
 const royal=mode==='royal',rand=roll23(1709+points.length),range=(a,b)=>a+rand()*(b-a);
 const W=w+28,H=h+34,S=Math.min(32,(mobile?1440:1984)/Math.max(W,H));
 if(mobile&&pageCache6.has(stamp))return groundFor(pageCache6.get(stamp));
 const paper=document.createElement('canvas');
 paper.width=Math.round(W*S);paper.height=Math.round(H*S);
 const c=paper.getContext('2d',{willReadFrequently:mobile});
 c.translate(paper.width/2,paper.height/2);c.scale(paper.width/W,paper.height/H);
 c.lineCap=c.lineJoin='round';
 const ink='#513a29',light='#ffe6ad';
 function fill(color){c.fillStyle=color;c.fill()}
 function stroke(color,size){c.strokeStyle=color;c.lineWidth=size;c.stroke()}
 function line(pts,color,size,inside){
  c.beginPath();for(const p of pts)c.lineTo(...p);
  if(inside){c.closePath();fill(inside)}
  if(size)stroke(color,size);
 }
 function oval(x,y,rx,ry,color,a=0){
  c.beginPath();c.ellipse(x,y,rx,ry,a,0,2*PI);fill(color);
 }
 function stain(x,z,r,tint){
  const g=c.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,z-r,2*r,2*r);
 }
 function slope(x,y,r,snow){
  c.save();c.translate(x,y);c.scale(r,r);
  const a=range(-.3,.3);
  oval(.1,-.1,1.04,.26,'#62411f35');
  line([[-1,.08],[-.74,-.29],[-.59,-.35],[a-.35,-.85],[a-.2,-.97],[a,-1.41],[.41,-.76],[.55,-.68],[.79,-.22],[1,.0]],ink,.048,snow?'#d6d2b7':'#c2945f');
  line([[a,-1.4],[a-.04,-.83],[a+.14,-.75],[.09,-.31],[.65,-.02],[.98,0],[.79,-.22],[.55,-.68],[.41,-.76]],'',0,snow?'#777a72':'#77503a');
  line([[a-.31,-.83],[a,-1.4],[.41,-.76],[.31,-.77],[.34,-.53],[a+.02,-.91],[a-.17,-.69],[a-.17,-.82]],'',0,snow?'#fff8df':'#edcf8b');
  for(let i=0;i<4;i++)line([[a-.13-i*.09,-.57+i*.084],[-.23-i*.19,-.08]],'#5a392882',.035);
  c.restore();
 }
 function tree(x,z,r,tone){
  c.save();c.translate(x,z);c.scale(r,r);
  oval(.05,.02,.46,.15,'#39452166');
  line([[0,0],[0,-.48]],'#49311e',.093);
  line([[-.47,-.21],[-.22,-.61],[-.32,-.61],[0,-1.47],[.33,-.59],[.23,-.63],[.47,-.21],[.03,-.32]],'#2e3e29',.064,tone);
  line([[0,-1.37],[-.24,-.65],[-.11,-.7],[-.35,-.32],[.02,-.61]],'',0,'#c4cd73c9');
  c.restore();
 }
 function village(x,z,r,castle,roof){
  c.save();c.translate(x,z);c.scale(r,r);
  oval(0,.11,1.73,.39,'#4530145c');
  function tower(u,v,height,radius,keep){
   const top=v-height;
   line([[u-radius,v],[u-radius,top],[u+radius,top],[u+radius,v]],ink,.07,'#f1cf8a');
   line([[u+.02,v],[u+.02,top],[u+radius,top],[u+radius,v]],'',0,'#875f40');
   const apex=top-radius*(keep?2.42:1.36);
   line([[u-radius*1.32,top],[u,apex],[u+radius*1.32,top]],ink,.08,roof);
   line([[u-radius,top-.08],[u,apex+.12],[u-.2*radius,top-.1]],'',0,'#efb072');
   line([[u-radius*.27,top+.18],[u-radius*.27,top+.39]],ink,.125);
   if(keep){
    line([[u,apex],[u,apex-.75]],ink,.06);
    line([[u,apex-.76],[u+.49,apex-.63],[u+.96,apex-.67],[u+.76,apex-.5],[u+.96,apex-.28],[u+.43,apex-.26],[u,apex-.37]],ink,.043,'#c7442c');
   }
  }
  tower(-.77,-.1,castle?1.38:.73,.44,false);
  tower(.78,-.14,castle?1.58:.88,.43,false);
  tower(0,0,castle?1.92:1.2,.54,true);
  if(castle){
   line([[-1.41,.18],[-1.41,-.74],[1.41,-.74],[1.41,.18]],ink,.078,'#e9b763');
   for(let i=-4;i<=4;i++)line([[i*.31,-.75],[i*.31,-.9]],ink,.175);
   tower(-1.42,.2,1.12,.32,false);tower(1.42,.2,1.15,.32,false);
   oval(0,.07,.33,.59,ink);
  }else oval(-.09,-.04,.18,.35,ink);
  c.restore();
 }
 c.fillStyle='#e5c788';c.fillRect(-W/2,-H/2,W,H);
 for(const {x,z,biome} of points){
  const art=regions23[biome].art;
  const hue=art==='ice'?'#c0d6c2':art==='lava'||art==='ash'?'#bd7240':
   ['haunt','tomb','curse'].includes(art)?'#a2856d':art==='sand'?'#e59841':'#92a454';
  stain(x,z-1,13,hue+'ce');
 }
 for(let i=0;i<370;i++)stain(range(-W/2,W/2),range(-H/2,H/2),range(.3,5),i%2?'#ffd78134':'#7d662720');
 const coast=z=>w*(-.482+(royal?.105*Math.exp(-((z/h-.085)**2)*123):0)+.034*Math.sin(z*.47)+.022*Math.cos(z*.91)+.011*Math.sin(z*2.3));
 const river=z=>valeRiver(z,w,h);
 const clear=(x,z)=>Math.abs(x-river(z))>1.03&&x>coast(z)+.45&&
  !points.some(p=>Math.hypot(p.x-x,p.z-z)<1.55);
 const ridges=[],trees=[];
 for(const {x,z,biome} of points){
  const art=regions23[biome].art;
  const cold=art==='ice',crag=cold||['mine','ridge','sand','lava','ash'].includes(art);
  for(let j=0;j<(crag?19:5);j++){
   const u=range(-6.9,6.9),v=range(-.84,.84);
   const px=x+u,pz=z+v+Math.sin(u*.61)*.9-u*.35-3.5;
   if(clear(px,pz))ridges.push([px,pz,range(.64,crag?2.01:1.34),cold]);
  }
  for(let j=0;j<(crag?3:8);j++){
   const px=x+range(-6.1,6.1),pz=z+range(-6.3,6);
   stain(px,pz,2.6,'#6b853c86');
   for(let k=0;k<12;k++){
    const a=range(0,2*PI),r=range(.08,1.9),u=px+r*Math.sin(a),v=pz+r*Math.cos(a);
    if(clear(u,v))trees.push([u,v,range(.35,.92),rand()>.5?'#36543a':'#597136']);
   }
  }
 }
 ridges.sort((a,b)=>a[1]-b[1]).forEach(p=>slope(...p));
 trees.sort((a,b)=>a[1]-b[1]).forEach(p=>tree(...p));
 // Coastal shelf, with engraved soundings and a gold hairline.
 const shore=[];
 for(let z=-H/2;z<H/2;z+=.17)shore.push([coast(z)+range(-.081,.081),z]);
 c.beginPath();c.moveTo(-W/2,-H/2);
 for(const p of shore)c.lineTo(...p);
 c.lineTo(-W/2,H/2);c.closePath();
 stroke('#916e42',.52);stroke(light,.36);stroke(ink,.14);fill('#579596');
 c.save();c.clip();
 for(let i=1;i<5;i++)line(shore.map(([x,y])=>[x-i*.26,y]),'#f6e1a370',.036);
 for(let i=0;i<600;i++){
  const x=range(-w*.66,-w*.38),z=range(-h*.56,h*.55);
  line([[x,z],[x+range(.13,.67),z]],'#fff2c281',.031);
 }
 c.restore();
 const stream=[];
 for(let z=-H/2;z<=H/2;z+=.12)stream.push([river(z),z]);
 const branch=[];
 for(let t=0;t<=1.00001;t+=.005){
  branch.push([w*.72*(1-t)+river(-h*.19)*t,h*(-.144-t*.046)+.66*Math.sin(t*PI*4)+.21*Math.sin(t*PI*12)]);
 }
 for(const [path,r] of [[branch,.57],[stream,1]]){
  for(const [color,width] of [['#965e27',1.02],[light,.86],['#475950',.68],['#408996',.54],['#80bfc0',.31]])line(path,color,width*r);
 }
 if(royal){
  const coastPoint=coast(h*.106);
  // The ship at the western shelf and the mill on the central bend are bearings.
  c.save();c.translate(coastPoint-.58,h*.102);c.scale(.75,.75);
  line([[-1.3,0],[1.41,0],[.73,.69],[-.61,.69]],ink,.082,'#a05d2b');
  line([[0,0],[0,-2.91]],ink,.108);
  line([[.11,-2.5],[.94,-1.34],[1.12,-.3],[.12,-.3]],ink,.074,'#ffebba');
  line([[-.15,-2.32],[-1,-.36],[-.15,-.36]],ink,.07,'#c85836');
  line([[0,-2.89],[-.81,-2.56],[0,-2.49]],ink,.028,'#99311f');
  for(let i=0;i<3;i++)line([[-1.3+.32*i,.87+i*.18],[1.26-.34*i,.87+i*.18]],'#f7e9bb',.063);
  c.restore();
  c.save();c.translate(river(-h*.053)+2.03,-h*.053);c.scale(.68,.68);
  oval(0,0,1.14,.21,'#39220955');
  line([[-.71,0],[-.45,-1.46],[.43,-1.46],[.7,0]],ink,.099,'#ffe8b0');
  line([[-.67,-1.38],[0,-2.19],[.7,-1.38]],ink,.08,'#a64124');
  line([[.05,-.57],[.05,0]],ink,.25);
  c.translate(0,-1.41);c.rotate(.49);
  for(let k=0;k<4;k++){
   c.rotate(PI/2);
   line([[0,0],[0,-1.79]],ink,.097);
   line([[.02,-.73],[.02,-1.77],[.39,-1.77],[.26,-.73]],ink,.059,'#ffe9be');
  }
  oval(0,0,.2,.2,ink);c.restore();
 }
 const courses=[...roads.values()].map(curve=>curve.getPoints(21).map(p=>[p.x,p.z]));
 for(const [tone,size] of [['#5a3826',.46],['#ffdf96',.34],['#c08a49',.16]]){
  for(const path of courses)line(path,tone,size);
 }
 c.setLineDash([.08,.26]);
 for(const path of courses)line(path,'#7e4526',.115);
 c.setLineDash([]);
 for(const path of courses){
  for(let i=1;i<path.length;i++){
   const [x,y]=path[i],[u,v]=path[i-1];
   if((river(y)-x)*(river(v)-u)>=0)continue;
   c.save();c.translate((x+u)/2,(y+v)/2);c.rotate(Math.atan2(y-v,x-u));
   line([[-.76,-.31],[.76,-.31],[.76,.31],[-.76,.31]],ink,.11,'#ce9552');
   for(let a=-.61;a<.7;a+=.24)line([[a,-.33],[a,.33]],ink,.047);
   c.restore();
  }
 }
 for(const p of points){
  if(p.key==='outdoors'||p===city)continue;
  const {x,z,biome}=p,art=regions23[biome].art;
  const villageSize=royal?.93:.76;
  if(art==='lava'){
   slope(x-1.21,z,.94,false);slope(x+.93,z,1.49,false);slope(x,z,2.52,false);
   line([[x-.92,z-1.92],[x-.08,z-3.42],[x+.62,z-2.21],[x+.09,z-2.79],[x+.19,z-1.61],[x-.18,z-2.61]],ink,.063,'#e85121');
   for(let i=0;i<8;i++)oval(x-.05+i*.17,z-3.51-i*.19,.19+i*.047,.17+i*.027,'#57402ece');
  }else if(art==='ice'){
   slope(x-1.32,z,1.8,true);slope(x+.1,z-.6,2.31,true);slope(x+1.3,z,1.6,true);
   village(x,z+.27,.59,false,'#2a5d6a');
  }else{
   const forest=['giant','pine','rose','haunt'].includes(art);
   if(forest)for(let i=-3;i<=3;i++)tree(x+i*.63,z-.11,range(1.14,2.1),'#274a32');
   village(x,z+.34,villageSize,!forest&&art!=='grass',biome%2?'#a73e2c':'#365467');
  }
 }
 const roof=['#ae3325','#286476','#765474','#526130'][state.town[0].paint||0]||'#ae3325';
 const size=1.18+Math.min(lvl(state,'keep'),12)*.032;
 village(city.x,city.z+.09,size,true,roof);
 // Fine paper flecks avoid a flat digital fill. Randomness belongs to this map only.
 for(let i=0;i<9500;i++){
  c.fillStyle=i%2?'#38200d24':'#fff0bd6b';
  c.fillRect(range(-w*.64,w*.64),range(-h*.64,h*.64),range(.029,.114),.04);
 }
 if(mobile){
  if(pageCache6.size>=3)pageCache6.delete(pageCache6.keys().next().value);
  pageCache6.set(stamp,paper);
 }
 return groundFor(paper);
}
function chartScene(mode,landscape){
 const places=atlasPlaces(mode),wide=landscape,royal=mode==='royal',lands=mode==='lands';
 const nx=royal?(wide?3:2):lands?(wide?5:4):wide?4:3,ny=places.length/nx;
 const width=nx*12,height=ny*14,rand=roll23(924+places.length);
 const rowAt=i=>lands?ny-1-Math.floor(i/nx):Math.floor(i/nx);
 // Keep room for the destination ribbons even on the narrowest supported displays.
 const seats=wide?[[.185,.21],[.504,.28],[.826,.23],[.168,.714],[.49,.692],[.795,.73]]:
  [[.263,.173],[.758,.24],[.245,.472],[.695,.576],[.23,.815],[.72,.832]];
 const points=places.map(([key,label,biome],i)=>({
  key,biome,x:(i%nx-(nx-1)/2)*12+(rand()-.5)*(lands?.26:1.1),z:(rowAt(i)-(ny-1)/2)*14+(rand()-.5)*1.2
 }));
 if(royal)points.forEach((p,i)=>{p.x=(seats[i][0]-.5)*width;p.z=(seats[i][1]-.5)*height});
 const city=points.find(o=>o.key==='cityMap')||{x:0,z:height/2-1.7};
 const root=new T.Scene(),mapCam=new T.OrthographicCamera(-20,20,20,-20,.1,260);
 root.background=new T.Color(0x357d8b);
 const light=new T.DirectionalLight(0xfff3c2,2.18);light.position.set(-30,38,12);root.add(light,new T.HemisphereLight(0xfffcf4,0xd8b7c6,1.66));
 const land=new T.Group(),routes={};
 const patches=[];
 for(const p of points){
  const m=regions23[p.biome];
  if(p!==city&&p.key!=='outdoors'){
   for(let k=0;k<5;k++)fieldLandmark(land,m,p.x+(rand()-.5)*3.6,p.z-1-rand()*2.4,1+rand(),rand);
   for(let k=0;k<23;k++){
    const x=p.x+(rand()-.5)*10,z=p.z+(rand()-.5)*11;
    patches.push({x,z,m});
   }
  }
 }
 // Match the inked roads to the travel curves.
 const paths=[],joints=new Map();
 function segment(a,b){
  const tag=[a.x,a.z,b.x,b.z].join();
  if(joints.has(tag))return joints.get(tag);
  const dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz);
  const bend=Math.min(1.79,length*.19)*(rand()>.5?-1:1);
  const mid=new V((a.x+b.x)/2-dz/length*bend,.14,(a.z+b.z)/2+dx/length*bend);
  const curve=new T.QuadraticBezierCurve3(a,mid,b),count=Math.ceil(length/.72);let prior=a;
  for(let i=1;i<=count;i++){
   const next=curve.getPointAt(i/count),x=(prior.x+next.x)/2,z=(prior.z+next.z)/2;
   const gap=Math.abs(x-valeRiver(z,width,height))<.68;
   const yaw=Math.atan2(next.x-prior.x,next.z-prior.z),ds=next.distanceTo(prior);
   box3(land,gap?0x8f5428:0xb8844b,x,gap?.077:.07,z,gap?1.36:1.04,.09,ds+.09).rotation.y=yaw;
   box3(land,gap?0xe6b276:0xf6d78e,x,gap?.128:.121,z,gap?1.24:.76,.023,ds+(gap?-.052:.08)).rotation.y=yaw;
   if(gap&&i%3===0)for(const d of [-.62,.62])post(land,0x7a4227,x+d*Math.cos(yaw),-.22,z-d*Math.sin(yaw),.072,1.15);
   paths.push({x,z});prior=next;
  }
  joints.set(tag,curve);return curve;
 }
 const point=(x,z)=>new V(x,.14,z),cityGate=point(city.x,city.z+1.1);
 const spine=royal?city.x-5.8:(nx%2?5.7:0);
 const tradeJunction=row=>point(spine+(royal?row%2?1.72:-.58:row%2?.6:-.5),(row-(ny-1)/2)*14+2.74);
 if(!royal){city.z=height/2+3;cityGate.z=city.z+1.1}
 for(let index=0;index<points.length;index++){
  const p=points[index];if(p===city||p.key==='outdoors')continue;
  const target=rowAt(index),knots=[cityGate];
  if(!royal)knots.push(point(cityGate.x+4.5,cityGate.z+.94));
  for(let row=ny-1;row>=target;row--)knots.push(tradeJunction(row));
  const last=knots.at(-1);
  for(const q of points.filter((_,i)=>rowAt(i)===target).filter(q=>(q.x-spine)*(p.x-spine)>0&&Math.abs(q.x-spine)<Math.abs(p.x-spine)).sort((a,b)=>Math.abs(a.x-spine)-Math.abs(b.x-spine)))knots.push(point(q.x,last.z));
  knots.push(point(p.x,last.z),point(p.x,p.z+.75));
  const path=routes[p.key]=new T.CurvePath();
  for(let k=1;k<knots.length;k++)if(knots[k-1].distanceTo(knots[k])>.1)path.add(segment(knots[k-1],knots[k]));
 }
 for(const {x,z,m} of patches)if(!paths.some(q=>Math.hypot(q.x-x,q.z-z)<1.1)){
  if(rand()<.55)fieldLandmark(land,m,x,z,.29+rand()*.33,rand);
  else blob(land,m.leaf,x,.06,z,.25,.15,.28);
 }
 const capital=makeBuilding('keep',lvl(state,'keep'),state.town[0].paint||0,0,0,'');
 capital.position.set(city.x,0,city.z-1.45);capital.scale.setScalar(1.05);land.add(capital);
 for(let k=0;k<Math.min(9,state.town.length-1);k++){
  const plot=state.town[k+1],x=city.x+(k%2?1:-1)*(2.88+.54*(k%3)),z=city.z-4+Math.floor(k/2)*1.4;
  box3(land,0xf2d49b,x,.56,z,1,1.1,1);
  cone(land,plot.paint?0x367775:k%3?0xc5402c:0x47677f,x,1.49,z,.96,1.16);
 }
 const chunks=atlasChunks(land,royal);
 const ground=valePaper(width,height,points,city,joints,mode);root.add(ground);
 root.add(...chunks);
 const man=new T.Group(),body=pawn('hero'),legs=[];
 body.position.y=.21;man.add(body);
 for(const d of [-1,1]){
  const joint=new T.Group();joint.position.set(.128*d,.53,0);
  box3(joint,0x583025,0,-.2,0,.184,.42,.21);box3(joint,typeof gearPaint==='function'?gearPaint(state,4,0x332130):0x332130,0,-.38,.06,.21,.19,.31);
  legs.push(joint);man.add(joint);
 }
 const horse=new T.Group();blob(horse,0x7a412b,0,.52,0,.32,.34,.68);blob(horse,0x884826,0,.91,.48,.18,.37,.19);blob(horse,0x87432a,0,1.14,.62,.19,.19,.3);
 const torso=bake(horse,false);horse.clear();horse.add(torso);
 const hooves=[];for(const x of [-.19,.19])for(const z of [-.36,.36])hooves.push(box3(horse,0x452729,x,.26,z,.116,.54,.124));
 man.add(horse);root.add(man);
 const halo=post(root,0xffe284,0,.155,0,.7,.06),pennant=new T.Group();
 post(pennant,0x60301b,0,1.5,0,.057,3);box3(pennant,0xe23020,.58,2.54,0,1.23,.77,.11);
 root.add(pennant);
 return {mode,wide,root,mapCam,chunks,ground,points,city,width,height,routes,man,legs,body,horse,hooves,halo,pennant};
}
function drawAtlas(t){
 const a=atlas23,j=state.journey,travel=j?.road,key=travel?trailKey(j):null;
 const mode=travel?atlasMode(key):a.mode,wide=innerWidth>innerHeight*1.25;
 const skyline=state.town.slice(0,10).map(b=>b.l+':'+(b.paint||0)).join(',')+'|'+(typeof heroKit==='function'?heroKit(state)?.wear.join('.'):'')+'|'+state.blade+'|'+state.coat+'|'+(state.calling5?.kits?.[state.hero?.active]?.item??-1);
 if(!a.view||a.view.mode!==mode||a.view.wide!==wide||a.view.skyline!==skyline){
  const ground=a.view?.ground;
  if(ground){ground.material.map.dispose();ground.material.dispose();ground.geometry.dispose()}
  a.view?.root.traverse(o=>{if(o.userData.batched)o.geometry.dispose()});
  a.view=chartScene(mode,wide);a.view.skyline=skyline;
 }
 a.rendered=t;
 const v=a.view,{root,mapCam:c,city,width,height,man,legs,body,horse,hooves,halo,pennant}=v;
 const angle=travel?.86:.84;
 let w,h,x,z;
 if(travel){
  // CurvePath.getPoint already uses distance. A second arc-length remap skips tight corners.
  const route=v.routes[key],u=travel.progress,span=1.1/route.getLength();
  const p=route.getPoint(u),ahead=route.getPoint(Math.min(1,u+span));
  const f=ahead.clone().sub(route.getPoint(Math.max(0,u-span)));
  const y=roadMoving?Math.sin(t*(travel.riding?14:10)):0;
  man.position.copy(p);man.rotation.y=Math.atan2(f.x,f.z);man.scale.setScalar(1.28);
  horse.visible=travel.riding;body.position.y=(travel.riding?.72:.21)+Math.abs(y)*.078;
  legs.forEach((l,i)=>{l.rotation.x=(i?1:-1)*(travel.riding?1.1:y*.75);l.position.y=travel.riding?.89:.53});
  hooves.forEach((l,i)=>l.rotation.x=y*(i===0||i===3?.58:-.58));
  const radius=.74+.075*Math.sin(t*5);
  halo.position.set(p.x,.17,p.z);halo.scale.set(radius,.06,radius);
  pennant.position.copy(route.getPoint(1));
  const ease=Math.sin(travel.progress*PI);w=Math.max(10.2,innerWidth/innerHeight*10.8)+ease*3.5;h=w*innerHeight/innerWidth;
  x=(p.x+ahead.x)/2;z=(p.z+ahead.z)/2-.42;
 }else{
  const field=modal.querySelector('.cvTerrain');if(!field)return;
  const rect=field.getBoundingClientRect(),W=rect.width,H=rect.height;
  const sx=Math.max(W,v.points.length===20?(wide?500:320):W)*a.scale,sy=Math.max(H,v.points.length===20?(wide?220:276):H)*a.scale;
  const vx=(sx-W)/2,vy=(sy-H)/2;
  a.offset[0]=clamp(a.offset[0],-vx,vx);a.offset[1]=clamp(a.offset[1],-vy,vy);
  w=width*innerWidth/sx;h=height*angle*innerHeight/sy;
  x=-width*a.offset[0]/sx;z=-height*(rect.top+H/2-innerHeight/2+a.offset[1])/sy;
  const paperMode=/Android/.test(navigator.userAgent);
  const frame=paperMode?[W,H,sx,sy,...a.offset].join('/') : '';
  if(paperMode&&field.frame179===frame&&v.ground.material.map.image.parentElement===field)return;
  const bearing=modal.querySelector('.north15');
  const dx=city.x*sx/width+a.offset[0],dz=city.z*sy/height+a.offset[1];
  if(bearing){
   const arrow=a.scale>1?['→','↘','↓','↙','←','↖','↑','↗'][(8+Math.round(Math.atan2(dz,dx)*4/Math.PI))%8]:'⌖';
   if(bearing.textContent!==arrow)bearing.textContent=arrow;
  }
  if(field.classList.contains('overview15')!==(a.scale<1.2))field.classList.toggle('overview15',a.scale<1.2);
  for(const el of field.querySelectorAll('.cvPin,.hamlet179')){
   const seat=trailSeats270[wide?1:0][el.dataset.stop270]||seats179[wide?1:0][el.dataset.site179];
   const p=seat?{x:(seat[0]-.5)*width,z:(seat[1]-.5)*height}:v.points[+el.dataset.index],left=W/2+p.x*sx/width+a.offset[0],top=H/2+(p.z+Math.min(1.8,Math.max(0,6.25-22*height/sy)))*sy/height+a.offset[1];
   el.style.left=left+'px';el.style.top=top+'px';
  }
  if(fitCaption175(field,W,H))return drawAtlas(t);
  if(typeof trail239==='function')trail239(field,v,W,H,sx,sy,a);
  // Inspection uses the same ink and scene coordinates without a WebGL upload on mobile.
  if(/Android/.test(navigator.userAgent)){
   field.frame179=frame;
   const paper=v.ground.material.map.image;
   if(paper.parentElement!==field){
    field.querySelector('.atlasPaper7')?.remove();
    paper.className='atlasPaper7';paper.setAttribute('aria-hidden','true');field.prepend(paper);
    field.closest('.cvChart').classList.add('paperMode7');
   }
   const px=sx/width,pz=sy/height;
   Object.assign(paper.style,{width:px*(width+28)+'px',height:pz*(height+34)+'px',
    left:W/2+a.offset[0]+'px',top:H/2+a.offset[1]+'px'});
   return;
  }
  pennant.position.set(city.x,0,city.z);
 }
 man.visible=halo.visible=pennant.visible=!!travel;

 pennant.rotation.y=.18+.12*Math.sin(t*3);
 Object.assign(c,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});
 c.position.set(x,100*angle,z+100*Math.sqrt(1-angle*angle));c.lookAt(x,0,z);c.updateProjectionMatrix();
 // The chart is untransformed and has no shadow casters. A sphere around
 // a long bridge can intersect the view even when the bridge is offscreen.
 if(travel){
  c.updateMatrixWorld();
  travelFrustum174.setFromProjectionMatrix(travelClip174.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
 }
 for(const chunk of v.chunks)chunk.visible=!!travel&&travelFrustum174.intersectsBox(chunk.geometry.boundingBox);
 renderer.render(root,c);
}

