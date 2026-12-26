'use strict';
// The same orthographic world, marker coordinates and road curves serve inspection and transit.
const atlas23={mode:'',view:null,scale:1,offset:[0,0],tier:1,selection:null,drag:new Map()};
const atlasRealms=[
 ['zone:2','Frostmere',2],['zone:3','Cinder Gate',3],['zone:0','Briarwood',0],['zone:1','Amber Pass',4],['outdoors','Wild lands',6],['cityMap','Crownvale',12]
];
const atlasWild=['peaks','frost','ember','wood','veil','thorn','coast','marsh','hollow','isles','dunes','ash'].map((k,i)=>['wild:'+k,['Peaks','Frostmere','Emberfall','Gloamwood','Veiled Crown','Thornwild','Windward','Marsh','Hollow','Isles','Saffron','Dominion'][i],[2,2,3,0,19,16,6,5,11,15,4,17][i]]);
function atlasPlaces(mode){
 if(mode==='royal')return atlasRealms;
 if(mode==='wild')return atlasWild;
 if(mode==='saga')return sagaBooks.map((a,i)=>['saga:'+i,a.name,(i+6)%20]);
 return regions23.map((a,i)=>['land:'+i,a.name,i]);
}
function atlasMode(key){return ({zone:'royal',wild:'wild',saga:'saga',land:'lands'})[key.split(':')[0]]}
function atlasPin(entry,id){
 const [key,label,idx]=entry,[kind,n]=key.split(':'),info=n==null?null:routeInfo(key),wild=kind==='wild';
 const gate=!info?0:wild?(wildRegions[n].route?2:0):kind==='zone'?zones[n][3]:0,locked=state.chapter<gate;
 if(key==='outdoors')return '<div class="atlasCompass" data-index="'+id+'" aria-hidden="true"><b>N</b><span>✥</span></div>';
 const op=wild?'wildBrief:'+n:kind==='zone'?'brief:'+n:kind==='land'?'country:'+n:key;
 const hunt=wild&&wildKeys.includes(n)&&state.explorations?.[n];
 const risk=info?'<span class="cvRisk">'+Array.from({length:5},(_,i)=>'<b class="'+(i<info.risk?'hot':'')+'"></b>').join('')+'</span>':'';
 const badge=locked?'Ch. '+gate:info?info.seconds+'s '+risk:key==='outdoors'?'12 lands':'City map';
 const mark=state.lostPacks?.[key]?'<span class="roamOffer lostMarker">'+icon('bag')+'</span>':hunt?'<span class="roamOffer">'+pawIcon()+'</span>':info?.known?'<em>✓</em>':'';
 const aria=(info?.name||label)+(state.lostPacks?.[key]?', dropped supplies':'')+(locked?', finish chapter '+gate:info?', '+info.seconds+' seconds, danger '+info.risk+' of 5':'');
 return '<button type="button" data-do="'+op+'" class="cvPin'+(wild?' contract':'')+(locked?' shut':'')+(info?.known?' known':'')+'" aria-label="'+aria+'" data-index="'+id+'" '+(locked?'disabled':'')+'><span class="cvRibbon"><span>'+label+'</span><small>'+badge+'</small>'+mark+'</span>'+glyph(locked?'lock':regions23[idx].pic)+'</button>';
}
function worldAtlas(mode='royal'){
 const a=atlas23;a.mode=mode;a.selection=null;a.scale=1;a.offset=[0,0];a.drag.clear();
 const royal=mode==='royal',places=atlasPlaces(mode);
 const nav=[['travel','crown','Realm'],['outdoors','map','Wild lands'],['expeditions','sword','Frontiers']];
 const tools=[['tales','quest','Tales'],['sagas','crown','Sagas'],['oaths','shield','Oaths'],['steel','steel','Steel'],...(state.chapter===10?[['trials','sword','Trials']]:[])];
 const controls=arr=>arr.map(([op,pic,label])=>btn(op,icon(pic)+label,mode===({travel:'royal',outdoors:'wild',expeditions:'lands'})[op]?'chosen':'')).join('');
 modal.hidden=false;modal.innerHTML='<section role="dialog" aria-label="World map" class="card cvChart cvChartCard">'+
  '<header><div class="atlasTabs">'+controls(nav)+'</div>'+btn('close',icon('citadel')+'City','atlasExit','Return to city')+'</header>'+
  '<div class="cvTerrain">'+places.map(atlasPin).join('')+'</div>'+
  '<footer><div class="atlasScale">'+btn('atlasOut','-','','Zoom out')+btn('atlasCenter','⌖','','Center map')+btn('atlasIn','+','','Zoom in')+'</div>'+
  (royal?'<div class="atlasTools">'+controls(tools)+'</div>':'<small>Walk · Risk &nbsp; '+places.filter(p=>routeInfo(p[0]).known).length+'/'+places.length+' charted</small>')+'</footer></section>';
 const guide=activeQuest(state),areas=guide.areas||[];
 const section=guide.tool?'royal':atlasMode(areas[0]||'');
 const op=mode===section?guide.tool:section==='royal'?'travel':section==='wild'?'outdoors':'';
 const mark=(button,cls)=>{
  if(!button)return;
  button.classList.add(cls);
  button.setAttribute('aria-label',(button.getAttribute('aria-label')||button.textContent)+', tracked quest');
 };
 if(op)mark(modal.querySelector('[data-do="'+op+'"]'),'questRoute');
 for(const key of areas){
  const index=places.findIndex(p=>p[0]===key);
  if(index>=0)mark(modal.querySelector('.cvPin[data-index="'+index+'"]'),'questArea');
 }
 const field=modal.querySelector('.cvTerrain');
 field.onpointerdown=e=>{
  a.drag.set(e.pointerId,[e.clientX,e.clientY]);a.original=[e.clientX,e.clientY];a.panning=a.drag.size>1;
 };
 field.onpointermove=e=>{
  const old=a.drag.get(e.pointerId);if(!old)return;
  const pts=[...a.drag.values()],gap=()=>Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
  const span=pts.length>1?gap():0,dx=e.clientX-old[0],dy=e.clientY-old[1];
  if(!a.panning&&Math.hypot(a.original[0]-e.clientX,a.original[1]-e.clientY)<6)return;
  a.panning=true;field.setPointerCapture(e.pointerId);old[0]=e.clientX;old[1]=e.clientY;
  if(span>1)a.scale=clamp(a.scale*gap()/span,1,3.8);
  else{a.offset[0]+=dx;a.offset[1]+=dy}
  drawAtlas(last*.001);
 };
 field.onpointercancel=field.onpointerup=e=>a.drag.delete(e.pointerId);
 field.onlostpointercapture=e=>{
  // A pin also loses its implicit capture when the field takes over a drag.
  if(!field.hasPointerCapture(e.pointerId))a.drag.delete(e.pointerId);
 };
 field.onclick=e=>{if(a.panning){e.stopPropagation();a.panning=false}else if(e.target===field)dismissWorldSheet()};
 field.onwheel=e=>{e.preventDefault();a.scale=clamp(a.scale*Math.exp(-.002*e.deltaY),1,3.8);drawAtlas(last*.001)};
 drawAtlas(last*.001);
}
function outdoorAtlas(){worldAtlas('wild')}
function dismissWorldSheet(){modal.querySelector('.worldSheet')?.remove();atlas23.selection=null}
function atlasPreview(key){
 const a=atlas23,t=routeInfo(key),[kind,n]=key.split(':'),land=kind==='land',wild=kind==='wild',i=Number(n);
 if(a.selection!==key)a.tier=t.risk;
 a.selection=key;
 const meta=land?regions23[i]:wild?wildRegions[n]:null;
 const extra=wild&&wildKeys.includes(n)&&state.explorations?.[n];
 const label=land?meta.title:wild?meta.story:['Pack leader','Stone choir','Frost beacon','Orrek'][i];
 const detail=land?icon(meta.pic)+meta.gift+(state.outlands?.[i]?' ✓ ':' · ')+relicEffect(i):wild?icon(meta.pic)+meta.gift:icon('steel')+' +'+(i+1)+' steel';
 const tier=land?'<div class="riskLevels">'+[1,2,3,4,5].map(r=>btn('risk:'+r,['Scout','Hunt','Veteran','Elite','Legend'][r-1],r===a.tier?'chosen':'' )).join('')+'</div>':'';
 const hunt=extra?'<button id="roamHunt" data-do="trackHunt:'+n+'" class="cta">'+pawIcon()+' '+quarryNames[n][(state.explorations[n]-1)%3]+' · +3 steel</button>':'';
 const body='<div class="worldHead"><h2>'+t.name+'</h2>'+'<span class="routeTag">Risk '+(land?a.tier:t.risk)+'/5</span>'+btn('dismissWorld','×','round','Dismiss')+'</div><div class="atlasFacts">'+label+'<b>'+detail+'</b></div>'+packPreview(key)+tier+
 '<div class="split">'+hunt+cta(land?'venture':key,icon('map')+(extra?'Explore':'Travel')+' · '+t.seconds+'s')+'</div>'+(t.fast?'<small>Ride available · '+t.fast+'s</small>':'');
 const parent=modal.querySelector('.cvChart');
 if(!parent)return;
 parent.querySelector('.worldSheet')?.remove();
 parent.insertAdjacentHTML('beforeend','<section class="worldSheet frame">'+body+'</section>');
}
function worldAction(op,arg,i){
 if(state.journey)return false;
 const a=atlas23;
 if(op==='expeditions'){worldAtlas('lands');return true}
 if(!modal.querySelector('.cvChart'))return false;
 if(op==='atlasOut'||op==='atlasIn'||op==='atlasCenter'){
  a.scale=op==='atlasCenter'?1:clamp(a.scale*(op==='atlasIn'?1.4:1/1.4),1,3.8);
  if(op==='atlasCenter')a.offset=[0,0];drawAtlas(last*.001);return true;
 }
 if(op==='brief'||op==='wildBrief'||op==='country'){
  atlasPreview(({brief:'zone',wildBrief:'wild',country:'land'})[op]+':'+arg);return true;
 }
 if(op==='dismissWorld'){dismissWorldSheet();return true}
 if(op==='risk'){a.tier=i;atlasPreview(a.selection);return true}
 if(op==='venture'&&a.selection?.startsWith('land:')){
  if(startExpanse(state,Number(a.selection.split(':')[1]),a.tier))startRoad();return true;
 }
 if(op==='trackHunt'){if(startWild(state,arg,true))startRoad();return true}
 return false;
}


// Each baked triangle already has a face normal. Reuse it even on subpixel faces.
const chartMaterial=new T.MeshLambertMaterial({vertexColors:true});
function atlasChunks(land,royal){
 // The six-pin map fits one batch. Splitting it saves few triangles on the short ride.
 const cells=new Map();
 if(royal)cells.set('royal',land);
 else for(const part of [...land.children]){
  const key=Math.floor(part.position.x/9)+':'+Math.floor(part.position.z/9);
  if(!cells.has(key))cells.set(key,new T.Group());
  cells.get(key).add(part);
 }
 return Array.from(cells.values(),cell=>{
  const chunk=bake(cell,false);
  chunk.material=chartMaterial;
  chunk.geometry.computeBoundingSphere();
  return chunk;
 });
}
function chartScene(mode,landscape){
 const places=atlasPlaces(mode),wide=landscape,royal=mode==='royal',lands=mode==='lands';
 const nx=royal?(wide?3:2):lands?(wide?5:4):wide?4:3,ny=places.length/nx;
 const width=nx*12,height=ny*14,rand=roll23(924+places.length);
 const rowAt=i=>lands?ny-1-Math.floor(i/nx):Math.floor(i/nx);
 const points=places.map(([key,label,biome],i)=>({
  key,biome,x:(i%nx-(nx-1)/2)*12+(rand()-.5)*(lands?.26:1.1),z:(rowAt(i)-(ny-1)/2)*14+(rand()-.5)*1.2
 }));
 const city=points.find(o=>o.key==='cityMap')||{x:0,z:height/2-1.7};
 const root=new T.Scene(),mapCam=new T.OrthographicCamera(-20,20,20,-20,.1,260);
 root.background=new T.Color(0x357d8b);
 const light=new T.DirectionalLight(0xfff3c2,2.18);light.position.set(-30,38,12);root.add(light,new T.HemisphereLight(0xfffcf4,0xd8b7c6,1.66));
 const land=new T.Group(),routes={};
 box3(land,0x388c98,0,-1.22,0,240,.7,240);
 for(let i=0;i<310;i++)box3(land,i%2?0x6cbab8:0x90d2ca,(rand()-.5)*width*1.75,-.85,(rand()-.5)*height*1.75,.26+rand(),.02,.068);
 const patches=[];
 for(const p of points){
  const m=regions23[p.biome];
  const isle=p.key==='outdoors'||['cloud','reef','temple'].includes(m.art);
  const color=p===city?0x81aa54:m.ground;
  // Neighbouring island caps overlap. Give their top faces distinct depths.
  const index=points.indexOf(p),layer=(index%nx%2)+2*(Math.floor(index/nx)%2);
  const lift=(layer-1.5)*.01;
  for(let i=0;i<7;i++){
   const a=i*1.0472,x=p.x+(i===6?0:Math.cos(a)*(isle?2.8:3.8)),z=p.z+(i===6?0:Math.sin(a)*(isle?3.1:4));
   const f=i===6?5.45:3.05+rand()*1.55;
   post(land,0xbd9257,x,-.66,z,f+.14,.95);
   post(land,color,x,-.33+lift,z,f,.72);
  }
  if(p!==city){
   for(let k=0;k<5;k++)fieldLandmark(land,m,p.x+(rand()-.5)*3.6,p.z-1-rand()*2.4,1+rand(),rand);
   for(let k=0;k<23;k++){
    const x=p.x+(rand()-.5)*10,z=p.z+(rand()-.5)*11;
    patches.push({x,z,m});
   }
  }
 }
 // Generate roads as a continuous strip over land and timber spans over the inlets.
 const paths=[],joints=new Map();
 function segment(a,b){
  const tag=[a.x,a.z,b.x,b.z].join();
  if(joints.has(tag))return joints.get(tag);
  const dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz);
  const bend=Math.min(1,length*.14)*(rand()>.5?-1:1);
  const mid=new V((a.x+b.x)/2-dz/length*bend,.14,(a.z+b.z)/2+dx/length*bend);
  const curve=new T.QuadraticBezierCurve3(a,mid,b),count=Math.ceil(length/.72);let prior=a;
  for(let i=1;i<=count;i++){
   const next=curve.getPointAt(i/count),x=(prior.x+next.x)/2,z=(prior.z+next.z)/2;
   const gap=points.every(q=>Math.hypot(q.x-x,q.z-z)>5.8);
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
 if(!royal){city.z=height/2+3;cityGate.z=city.z+1.1}
 for(let index=0;index<points.length;index++){
  const p=points[index];if(p===city)continue;
  const target=rowAt(index),knots=[cityGate];
  const side=royal?-1:1;
  knots.push(point(cityGate.x+side*6.45,cityGate.z+.94));
  if(!royal)knots.push(point(knots[1].x,city.z-6.1));
  for(let row=ny-1;row>=target;row--)knots.push(point(spine,(row-(ny-1)/2)*14+2.74));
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
 if(!points.includes(city))post(land,0x91ac54,city.x,-.43,city.z-1,5.7,.94);
 for(let k=0;k<Math.min(9,state.town.length-1);k++){
  const plot=state.town[k+1],x=city.x+(k%2?1:-1)*(2.88+.54*(k%3)),z=city.z-4+Math.floor(k/2)*1.4;
  box3(land,0xf2d49b,x,.56,z,1,1.1,1);
  cone(land,plot.paint?0x367775:k%3?0xc5402c:0x47677f,x,1.49,z,.96,1.16);
 }
 const chunks=atlasChunks(land,royal);
 root.add(...chunks);
 const man=new T.Group(),body=pawn('hero'),legs=[];
 body.position.y=.21;man.add(body);
 for(const d of [-1,1]){
  const joint=new T.Group();joint.position.set(.128*d,.53,0);
  box3(joint,0x583025,0,-.2,0,.184,.42,.21);box3(joint,0x332130,0,-.38,.06,.21,.19,.31);
  legs.push(joint);man.add(joint);
 }
 const horse=new T.Group();blob(horse,0x7a412b,0,.52,0,.32,.34,.68);blob(horse,0x884826,0,.91,.48,.18,.37,.19);blob(horse,0x87432a,0,1.14,.62,.19,.19,.3);
 const hooves=[];for(const x of [-.19,.19])for(const z of [-.36,.36])hooves.push(box3(horse,0x452729,x,.26,z,.116,.54,.124));
 man.add(horse);root.add(man);
 const halo=post(root,0xffe284,0,.155,0,.7,.06),pennant=new T.Group();
 post(pennant,0x60301b,0,1.5,0,.057,3);box3(pennant,0xe23020,.58,2.54,0,1.23,.77,.11);
 root.add(pennant);
 return {mode,wide,root,mapCam,chunks,points,city,width,height,routes,man,legs,body,horse,hooves,halo,pennant};
}
function drawAtlas(t){
 const a=atlas23,j=state.journey,travel=j?.road,key=travel?trailKey(j):null;
 const mode=travel?atlasMode(key):a.mode,wide=innerWidth>innerHeight*1.25;
 const skyline=state.town.slice(0,10).map(b=>b.l+':'+(b.paint||0)).join(',');
 if(!a.view||a.view.mode!==mode||a.view.wide!==wide||a.view.skyline!==skyline){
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
  const sx=Math.max(W,v.points.length===20?(wide?500:320):W)*a.scale,sy=Math.max(H,v.points.length===20?(wide?220:370):H)*a.scale;
  const vx=(sx-W)/2,vy=(sy-H)/2;
  a.offset[0]=clamp(a.offset[0],-vx,vx);a.offset[1]=clamp(a.offset[1],-vy,vy);
  w=width*innerWidth/sx;h=height*angle*innerHeight/sy;
  x=-width*a.offset[0]/sx;z=-height*(rect.top+H/2-innerHeight/2+a.offset[1])/sy;
  for(const el of field.querySelectorAll('.cvPin,.atlasCompass')){
   const p=v.points[+el.dataset.index],left=W/2+p.x*sx/width+a.offset[0],top=H/2+(p.z+Math.min(1.8,Math.max(0,6.25-22*height/sy)))*sy/height+a.offset[1];
   el.style.left=left+'px';el.style.top=top+'px';
  }
  pennant.position.set(city.x,0,city.z);
 }
 man.visible=halo.visible=!!travel;
 pennant.rotation.y=.18+.12*Math.sin(t*3);
 Object.assign(c,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});
 c.position.set(x,100*angle,z+100*Math.sqrt(1-angle*angle));c.lookAt(x,0,z);c.updateProjectionMatrix();
 renderer.render(root,c);
}

