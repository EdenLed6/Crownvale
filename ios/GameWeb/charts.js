'use strict';
// Coordinates in this layer use one north-up, 320 unit map. Only the moving
// markers are redrawn while a player walks over previously surveyed ground.
const trailCharts=new WeakMap();
function adventureMini(){
 return btn('status','<canvas id="radar" width="180" height="180"></canvas>','radar','Adventure map');
}
function updateMini(j){
 if(j.wild)return;
 const el=$('radar');if(!el)return;
 let marker=[j.room,Math.round(j.x*6),Math.round(j.z*6),Math.round(j.face*20),j.tracked,j.kills].join('/');
 for(const n of j.nodes){
  if(n.done||n.t==='trap'||n.legend&&!j.tracked)continue;
  marker+='|'+n.t+':'+Math.round(n.x*4)+','+Math.round(n.z*4);
 }
 if(el.dataset.stamp===marker)return;
 el.dataset.stamp=marker;paintChart(el,j,true);
}
function chartContext(j){
 const room=!!j.rooms,front=j.expanse!=null;
 const rooms=room?Object.entries(j.rooms).filter(([key,r])=>r.seen||j.saga&&r.charted&&(key!=='hollow'||j.tracked)):[];
 const xs=rooms.map(([,r])=>r.gx),ys=rooms.map(([,r])=>r.gy);
 const mid=v=>(Math.max(...v)+Math.min(...v))*.5;
 const size=v=>Math.max(...v)-Math.min(...v)+1;
 const gap=room?Math.min(278,302/Math.max(size(xs),size(ys))):0;
 const points=Object.fromEntries(rooms.map(([key,r])=>[key,[160+gap*(r.gx-mid(xs)),160+gap*(r.gy-mid(ys))]]));
 const unit=room?gap/12.6:front?320/(29*fieldScale):j.wild?320/33:320/15;
 const pos=n=>{
  const [x,y]=points[j.room]||[160,160];
  return [x+n.x*unit,y+n.z*unit];
 };
 return {room,front,gap,unit,points,pos,rooms};
}
function chartCircle(c,x,y,r,color,border,width=1){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
 if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke()}
}
function chartLine(c,points,color,width,fill){
 c.beginPath();
 for(const [x,y] of points)c.lineTo(x,y);
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
}
// Trace the exposed edges once per region. Keep diagonally touching banks separate.
function frontierOutline(grid,rand){
 const edges=new Set(),step=320/29,path=new Path2D(),stride=[1,30,-1,-30];
 for(let i=0;i<841;i++)if(grid[i]){
  const x=i%29,v=i+Math.floor(i/29);
  if(!grid[i-29])edges.add(v*4);
  if(x===28||!grid[i+1])edges.add((v+1)*4+1);
  if(!grid[i+29])edges.add((v+31)*4+2);
  if(!x||!grid[i-1])edges.add((v+30)*4+3);
 }
 while(edges.size){
  let edge=edges.values().next().value;
  const start=edge>>2,points=[];
  do{
   edges.delete(edge);
   const v=edge>>2,d=edge%4,end=v+stride[d];
   points.push([(v%30+(rand()-.5)*.26)*step,(Math.floor(v/30)+(rand()-.5)*.26)*step]);
   if(end===start)break;
   edge=[1,0,3].map(turn=>end*4+(d+turn)%4).find(k=>edges.has(k));
  }while(edge!=null);
  let prev=points.at(-1);
  for(const p of points){
   const x=(prev[0]+p[0])/2,y=(prev[1]+p[1])/2;
   if(p===points[0])path.moveTo(x,y);
   else path.quadraticCurveTo(...prev,x,y);
   prev=p;
  }
  path.quadraticCurveTo(...prev,(prev[0]+points[0][0])/2,(prev[1]+points[0][1])/2);
  path.closePath();
 }
 return path;
}
function chartGround(c,j,map){
 const {room,front,rooms,gap,points}=map,rand=roll23((j.seed||3)+j.id*193);
 const colors=['#385e53','#8f6245','#497994','#753d3c'];
 c.lineCap=c.lineJoin='round';
 const sea=c.createRadialGradient(160,134,30,160,160,224);
 sea.addColorStop(0,'#233644');sea.addColorStop(1,'#101523');
 c.fillStyle=sea;c.fillRect(0,0,320,320);
 const mountain=(x,y,r,color)=>{
  chartLine(c,[[x-r,y],[x-r*.32,y-r*.7],[x,y-r],[x+r,y]],'#141b2b7a',.7,color);
  chartLine(c,[[x-r,y],[x,y-r],[x-r*.25,y]],null,0,'#ffffff32');
  chartLine(c,[[x-r*.34,y-r*.6],[x,y-r],[x+r*.48,y-r*.52],[x,y-r*.72]],null,0,'#fff3d8a1');
 };
 const pine=(x,y,r)=>{
  chartCircle(c,x,y,r*.46,'#17232c5e');
  chartLine(c,[[x,y],[x,y+r*.19]],'#493829',1.2);
  chartLine(c,[[x-r*.42,y-r*.12],[x-r*.19,y-r*.53],[x-r*.32,y-r*.52],[x,y-r*1.23],[x+r*.41,y-r*.12]],'#122e32',.55,'#27665a');
  chartLine(c,[[x-r*.34,y-r*.14],[x,y-r*1.23],[x,y-r*.28]],null,0,'#a4cc76');
 };
 for(let i=0;i<92;i++){
  const x=rand()*320,y=rand()*320;c.beginPath();
  c.ellipse(x,y,6+rand()*48,4+rand()*9,-.6,0,Math.PI*2);
  c.strokeStyle='#75b6cf0e';c.lineWidth=.8;c.stroke();
 }
 if(room){
  // One continuous ink outline seals joins where passages meet chamber walls.
  const unit=map.unit,climate=j.saga?sagaStyles[j.saga.region]?.weather:['leaf','sand','snow','fire'][j.id];
  const pigment={snow:'#839fb5',fire:'#bf7960',leaf:'#899870',sand:'#bc975f',aurora:'#9680af',rain:'#5898a0',mist:'#907e77'}[climate]||'#a47d5c';
  const paper=c.createRadialGradient(157,143,20,160,158,193);
  paper.addColorStop(0,'#634938');paper.addColorStop(1,'#231f27');
  c.fillStyle=paper;c.fillRect(0,0,320,320);
  for(let i=0;i<640;i++){
   const x=rand()*320,y=rand()*320,h=rand()*7+2;
   chartLine(c,[[x-h,y+h],[x+h,y-h]],i%2?'#07091f24':'#ffebb015',.61);
  }
  if(typeof siteAtlas==='function')siteAtlas(c,j,map,pine,mountain,pigment);
  const path=new Path2D(),links=[];
  for(const [k,r] of rooms){
   const [x,y]=points[k],plan=floorPlan(j,r);
   if(plan.site&&r.seen)continue;
   for(const [i,[u,v]] of plan.outline.entries()){
    const a=x+u*unit,b=y+v*unit;
    if(!i)path.moveTo(a,b);else path.lineTo(a,b);
   }
   path.closePath();
   for(const [d,key] of Object.entries(r.exits)){
    if(!points[key]||k>=key||j.rooms[key].seen&&floorPlan(j,j.rooms[key]).site)continue;
    const [u,v]=points[key],back=opposite[d],target=j.rooms[key];
    if(x===u)path.rect(x-unit*1.17,Math.min(y,v),2.34*unit,gap);
    else path.rect(Math.min(x,u),y-unit*1.17,gap,2.34*unit);
    links.push({x,y,angle:Math.atan2(v-y,u-x),start:plan.edges[d].a*unit,end:gap-floorPlan(j,target).edges[back].a*unit,rise:hallLevel(target)-hallLevel(r)});
   }
   const niche=reliefDoor(r);
   if(niche){
    const [dx,dy]=cardinal[niche];
    path.rect(x+unit*(Math.min(0,dx*5.1)-Math.abs(dy)),y+unit*(Math.min(0,dy*5.1)-Math.abs(dx)),unit*(dx?5.1:2),unit*(dy?5.1:2));
   }
  }
  c.lineJoin='round';
  for(const [size,hue] of [[1.76,'#1f1921'],[1.36,'#d2b584'],[.91,'#4c3930'],[.65,'#98785a'],[.34,'#291f22']]){
   c.lineWidth=Math.max(.9,size*unit);c.strokeStyle=hue;c.stroke(path);
  }
  c.save();c.clip(path);c.fillStyle='#e4c996';c.fillRect(0,0,320,320);
  for(const [k,r] of rooms){
   const [x,y]=points[k],shade=c.createRadialGradient(x,y,0,x,y,gap*.5);
   const active=k===j.room;
   shade.addColorStop(0,!r.seen?'#937554':active?'#fff2be':'#dcc69b');
   shade.addColorStop(.72,active?'#e9ce92':pigment+'ab');
   shade.addColorStop(1,'#4f3a2261');
   c.fillStyle=shade;c.fillRect(x-gap*.5,y-gap*.5,gap,gap);
   if(!r.seen||gap<49)continue;
   if(['lair','shrine','entry'].includes(r.kind)){
    const size=1.86*unit;
    chartCircle(c,x,y,size,'#60433321','#70533491',unit*.11);
    for(let i=0;i<8;i++){
     const a=PI*i*.25;
     chartLine(c,[[x+Math.cos(a)*size*.68,y+Math.sin(a)*size*.68],[x+Math.cos(a)*size,y+Math.sin(a)*size]],'#76552da1',unit*.132);
    }
   }
   if(['vault','lair','trial'].includes(r.kind)){
    for(const sign of [-1,1])for(const f of [-1,1])chartCircle(c,x+sign*unit*2.81,y+f*unit*2.41,unit*.353,'#624532','#fae5a5',.65);
   }
  }
  for(let i=0;i<430;i++){
   const x=320*rand(),y=320*rand();
   chartLine(c,[[x-2,y],[x+rand()*3,y-.52]],'#5d392032',.73);
  }
  const interval=Math.max(6,unit*1.15);
  c.strokeStyle='#39241027';c.lineWidth=.71;
  for(let i=0;i*interval<320;i++){
   for(let t=0;t*interval<320;t++)c.strokeRect(i*interval,t*interval,interval,interval);
  }
  for(const {x,y,angle,start,end,rise} of links){
   c.save();c.translate(x,y);c.rotate(angle);
   for(const d of [start,end]){
    chartLine(c,[[d,-unit],[d,unit]],'#654a36',Math.max(.8,unit*.14));
    for(const f of [-1,1])chartCircle(c,d,f*unit,unit*.239,'#462e23');
   }
   if(rise){
    const steps=Math.max(3,Math.min(7,Math.floor((end-start)/2.32)));
    for(let i=1;i<steps;i++){
     const a=start+(end-start)*i/steps,w=(rise>0?1-i/steps:i/steps)*.51+.45;
     chartLine(c,[[a,-unit*w],[a,unit*w]],'#62422a',Math.max(.9,unit*.162));
    }
   }
   c.restore();
  }
  c.lineWidth=.37*unit;c.strokeStyle='#5233208f';c.stroke(path);c.restore();
  for(const [k,r] of rooms){
   const [x,y]=points[k],size=Math.min(1.2,unit/5.25);
   c.save();c.translate(x,y);c.scale(size,size);
   if(!r.seen)chartLine(c,[[-5,4],[-5,-4],[0,-7],[5,-4],[5,4],[0,7],[-5,4]],'#8cccd7',1.8,'#233644');
   else if(k!==j.room){
    const camp=r.nodes.some(n=>n.t==='camp'&&!n.done),cache=r.nodes.some(n=>n.t==='chest'&&!n.done);
    if(camp)chartLine(c,[[-7,4],[0,-8],[7,4],[2,4],[0,0],[-2,4]],'#241b29',1.5,'#d35f30');
    else if(cache){
     c.fillStyle='#312623';c.fillRect(-7,-5,14,10);
     c.fillStyle='#efb458';c.fillRect(-6,-4,12,3);c.fillRect(-6,0,12,4);
     c.fillStyle='#543731';c.fillRect(-1,-2,2,4);
    }else chartCircle(c,0,0,3.5,'#685037','#fbe3af',1.25);
   }
   c.restore();
  }
  return;
 }
 if(!j.wild){c.fillStyle=colors[j.id];c.fillRect(18,18,284,284);return}
 const meta=regions23[j.expanse],tone=n=>'#'+n.toString(16).padStart(6,'0');
 if(front){
  const step=320/29;
  c.fillStyle=tone(meta.water);c.fillRect(0,0,320,320);
  for(let i=0;i<180;i++){
   const x=320*rand(),y=320*rand();chartLine(c,[[x-2,y],[x+3,y]],'#ffefbe40',.7);
  }
  const coast=frontierOutline(j.grid,roll23(j.seed));
  c.save();c.translate(0,2);c.strokeStyle='#15182dad';c.lineWidth=3;c.stroke(coast);c.restore();
  c.fillStyle=tone(meta.ground);c.fill(coast,'evenodd');
  c.save();c.clip(coast,'evenodd');
  for(const [width,color] of [[12,'#38223920'],[6,'#281f342d'],[2,'#ffebadcd']]){
   c.lineWidth=width;c.strokeStyle=color;c.stroke(coast);
  }
  for(let i=0;i<340;i++){
   const x=320*rand(),y=320*rand(),r=rand()*6+1;
   c.beginPath();c.ellipse(x,y,r*1.6,r*.44,-.45,0,Math.PI*2);
   c.fillStyle=i%3?'#fffbc91a':'#38213813';c.fill();
  }
  c.restore();
  for(let i=0;i<841;i++)if(j.grid[i]){
   const x=(i%29+.5)*step,y=(Math.floor(i/29)+.5)*step;
   if(!j.cleared&&j.hazards.includes(i))chartCircle(c,x,y,4,'#c75334','#ffc989');
   else if(j.grid[i]===2)chartCircle(c,x,y,1.7,'#ffedb5');
   else if(rand()<.19){
    const u=x+rand()*5-2.5,v=y+rand()*5-2.5,r=rand()*5+4;
    if(['ice','ridge','mine','lava','sand','ash'].includes(meta.art))mountain(u,v+2,r,tone(meta.leaf));
    else if(['pine','rose','reed','giant','haunt'].includes(meta.art))pine(u,v+1,r);
    else chartLine(c,[[x-2,y],[x+1,y-2],[x+2,y]],tone(meta.leaf),1.2);
   }
  }
 }else{
  // Reuse the actual 3D ground texture, including the region's trails and fords.
  const texture=root3.children.find(o=>o.geometry?.parameters?.width===50&&o.userData.owned)?.material?.map?.image;
  if(texture){const w=texture.width;c.drawImage(texture,w*.17,w*.17,w*.66,w*.66,0,0,320,320)}
  else{c.fillStyle='#436449';c.fillRect(0,0,320,320)}
  const forest=['wood','thorn','marsh','veil'].includes(j.wild),sand=j.wild==='dunes';
  for(let i=0;i<130;i++){
   const x=rand()*320,y=rand()*320;
   if(forest)pine(x,y,6+rand()*7);
   else if(sand||j.wild==='coast'||j.wild==='isles')chartLine(c,[[x-4,y],[x,y-1.2],[x+5,y+1]],'#fff7cc80',1);
   else if(i%2)mountain(x,y,4+rand()*7,'#424e58');
  }
 }
}
function chartPaper(j,map){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=640;
 const c=sheet.getContext('2d');c.scale(2,2);
 chartGround(c,j,map);
 return sheet;
}
function paintChart(el,j,mini=false){
 const c=el.getContext('2d'),w=el.width;
 const stamp=j.rooms?[j.room,j.tracked,current(j).relief,...Object.values(j.rooms).map(r=>r.seen?2:r.charted?1:0)].join(':'):j.expanse!=null?'front:'+(j.cleared?'safe':j.hazards.join(',')):j.wild;
 let cache=trailCharts.get(j);
 if(!cache||cache.stamp!==stamp){
  const map=chartContext(j);cache={stamp,map,sheet:chartPaper(j,map)};
  trailCharts.set(j,cache);
 }
 const {sheet,map}=cache,{pos,unit,front,room}=map;
 const [px,py]=pos(j),zoom=mini?(room?Math.max(1.6,172/map.gap):front?2.55:1.87):1;
 c.setTransform(w/320,0,0,w/320,0,0);c.fillStyle='#121b2b';c.fillRect(0,0,320,320);
 c.save();
 if(mini){c.translate(160,160);c.scale(zoom,zoom);c.translate(-px,-py)}
 if(j.wild){
  const n=front?29:33,step=320/n;
  // Fog is monotonic during a journey. Reuse the contour until a cell opens.
  const count=front?j.fog.reduce((a,b)=>a+b,0):j.fog.reduce((s,row)=>s+row.reduce((a,b)=>a+b,0),0);
  if(cache.count!==count){
   cache.count=count;cache.mask=new Path2D();
   for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    if(!(front?j.fog[row*n+col]:j.fog[row]?.[col]))continue;
    const x=(col+.5)*step,y=(row+.5)*step;
    cache.mask.moveTo(x+step*.754,y);cache.mask.arc(x,y,step*.754,0,Math.PI*2);
   }
  }
  if(count<n*n)c.clip(cache.mask);
 }
 c.drawImage(sheet,0,0,320,320);
 if(front&&j.land42){
  // Surveyed ground outside the lantern stays visible as a dim memory.
  const radius=sight(j)*unit,shade=c.createRadialGradient(px,py,radius*.72,px,py,radius*1.77);
  shade.addColorStop(0,'#09152600');shade.addColorStop(1,'#09152676');
  c.fillStyle=shade;c.fillRect(0,0,320,320);
  drawGateChart42(c,map,j,mini);
 }
 if(j.wild)chartCircle(c,px,py,sight(j)*unit,'#ffedac12','#fff0bd99',1/zoom);
 const m=mini?2.55/zoom:1;
 for(const n of j.nodes){
  if(n.done||n.legend&&!j.tracked||n.t==='trap'||n.t==='survivor'||n.t==='stag')continue;
  if(j.wild&&(!(front?activeField(j,n):wildActive(j,n))||!n.seen&&!inSight(j,n)||enemy(n)&&!inSight(j,n)))continue;
  const [x,y]=pos(n),big=n.site!=null||n.trail!=null||wildProps[n.t]||['track','chest','rune','shrine','camp'].includes(n.t);
  const r=room&&!mini?Math.min(5,map.gap*.037):mini?3.7*m:4.5;
  if(big&&!enemy(n))chartLine(c,[[x-r*1.3,y],[x,y-r*1.5],[x+r*1.3,y],[x,y+r*1.5]],'#4a2717',1.6*m,'#ffd46e');
  else if(enemy(n))chartLine(c,[[x,y-r*1.3],[x-r*1.3,y+r],[x+r*1.3,y+r]],'#351927',m,'#ff806b');
  else{
   chartLine(c,[[x-r,y+r],[x-r,y-r*.6],[x-r*.5,y-r],[x+r*.5,y-r],[x+r,y-r*.6],[x+r,y+r],[x-r,y+r]],'#18313c',1.4*m,'#89e5ce');
   chartLine(c,[[x-r,y],[x+r,y]],'#18313c',1.2*m);
  }
 }
 if(room&&current(j).relief===3){
  const [gx,gy]=pos(reliefTargets(j)[3]);
  chartCircle(c,gx,gy,4.4*m,'#ffcf51','#743b16',1.51*m);
 }
 if(j.hunt&&huntActive(j)){
  const target=wildObjective(j).n;
  if(target){
   const a=Math.atan2(target.z-j.z,target.x-j.x),r=Math.min(dist(j,target),sight(j)*.76)*unit;
   c.save();c.setLineDash([3*m,3*m]);chartLine(c,[[px,py],[px+r*Math.cos(a),py+r*Math.sin(a)]],'#ffcc74',2*m);c.restore();
  }
 }
 c.restore();
 const x=mini?160:px,y=mini?160:py,k=mini?2.95:1;
 c.save();c.translate(x,y);c.scale(k,k);c.rotate(-(j.face||0));
 chartCircle(c,0,0,9,'#123233','#ffdd8e',1.5);
 chartLine(c,[[-6.3,-5],[0,-2],[6.3,-5],[0,12]],'#142c3b',1.5,'#fefff6');
 c.restore();
}


function adventureChart(j){
 const map=chartContext(j);
 let stops='';
 for(const [k,r] of map.rooms){
  const d=Object.keys(current(j).exits).find(dir=>current(j).exits[dir]===k),[x,y]=map.points[k];
  const label=k===j.room?'You':r.seen?'Visited':'Charted';
  stops+='<button type="button" style="left:'+x/3.2+'%;top:'+y/3.2+'%" data-do="'+(d?'door:'+d:'status')+'" class="cell '+(k===j.room?'you':r.seen?'known':'charted')+'" aria-label="'+(d?compass[d]+' · ':'')+label+'"'+(d?'':' disabled')+'></button>';
 }
 const floor=map.room?['Lower','Ground','Upper'][hallLevel(current(j))+1]:'';
 const type=j.saga?'sagaMap':map.room?'mapgrid':'surveyMap';
 const id=map.front?'class="survey23"':j.wild?'id="atlas"':'';
 return '<section class="adventureChart"><div class="chartView"><div class="chartLayer '+type+'"><canvas '+id+' width="640" height="640"></canvas>'+stops+'</div>'+
 '<div class="chartNorth" aria-hidden="true">N<svg viewBox="0 0 24 27"><path d="M12 1L22 24L12 18L2 24Z" fill="#ffe19c"/><path d="M12 1L12 18L22 24Z" fill="#cb6644"/></svg></div>'+(floor?'<span class="chartFloor">'+floor+'</span>':'')+'</div>'+
 '<div class="chartTools"><div class="chartKey"><span><b>◆</b> Find</span><span><b>▲</b> Foe</span><span><b>⊟</b> Loot</span><span><b>⬡</b> Unknown</span></div>'+
 '<button class="chartMinus" aria-label="Zoom out">−</button><button class="chartReset" aria-label="Reset map">⌖</button><button class="chartPlus" aria-label="Zoom in">+</button></div></section>';
}
const camera15=new WeakMap();
function bindAdventureChart(j,aim=null,direction=''){
 if(!aim&&typeof bindTrail42==='function')bindTrail42();
 const view=modal.querySelector('.chartView');
 if(!view)return;
 const layer=view.firstChild,canvas=layer.firstChild;
 paintChart(canvas,j);
 let x=0,y=0,k=1,start,drag=false;
 const fingers=new Map();
 function draw(){
  const cap=aim&&k>1?k/2:(k-1)/2+(j.expanse!=null?Math.min(.37,(k-1)*.5):0);
  x=clamp(x,-cap,cap);y=clamp(y,-cap,cap);
  layer.style.transform='translate('+x*100+'%,'+y*100+'%) scale('+k+')';
  view.dataset.zoom=k;
  if(j.wild&&!aim)camera15.set(j,{x,y,k});
 }
 function scale(next,origin={x:0,y:0},target=origin){
  const q=clamp(next,1,4),ratio=q/k;
  x=target.x+(x-origin.x)*ratio;y=target.y+(y-origin.y)*ratio;k=q;draw();
 }
 const controls=view.nextElementSibling;
 controls.querySelector('.chartMinus').onclick=()=>scale(k/1.4);
 controls.querySelector('.chartReset').onclick=()=>scale(1);
 controls.querySelector('.chartPlus').onclick=()=>scale(k*1.4);
 function local(e){
  const r=view.getBoundingClientRect();
  return {x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};
 }
 function position(){
  const [a,b=a]=fingers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
 }
 view.onpointerdown=e=>{
  if(e.button!==0||fingers.size===2)return;
  fingers.set(e.pointerId,local(e));start=position();drag=fingers.size>1;
  if(drag)for(const id of fingers.keys())view.setPointerCapture(id);
 };
 view.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,local(e));
  const now=position();
  if(!drag&&Math.hypot(now.x-start.x,now.y-start.y)*view.clientWidth<5)return;
  if(!drag)view.setPointerCapture(e.pointerId);
  drag=true;scale(start.d&&now.d?k*now.d/start.d:k,start,now);start=now;
 };
 view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  if(e.type==='lostpointercapture'&&view.hasPointerCapture(e.pointerId))return;
  if(fingers.delete(e.pointerId)&&fingers.size)start=position();
 };
 view.onwheel=e=>{e.preventDefault();scale(k*Math.exp(-e.deltaY*.0025),local(e))};
 view.addEventListener('click',e=>{
  if(aim||drag&&e.detail){e.stopPropagation();return}
  if(!j.wild||e.target!==canvas)return;
  const p=local(e),front=j.expanse!=null,side=front?29:33;
  const col=Math.floor(side*((p.x-x)/k+.5)),row=Math.floor(side*((p.y-y)/k+.5)),id=row*side+col;
  if(col<0||row<0||col>=side||row>=side)return;
  if(front?!j.fog[id]:!j.fog[row]?.[col])return toast('That land is still unknown');
  if(front&&!j.grid[id])return toast('Impassable ground');
  closePanel();goal=front?fieldPoint(id):{x:col-16,z:row-16};
 },true);
 if(aim){
  for(const cell of layer.querySelectorAll('button.cell'))cell.disabled=true;
  const [u,v]=chartContext(j).pos(aim);
  k=j.rooms?1.6:1.85;x=(.5-u/320)*k;y=(.5-v/320)*k;
  const ring=document.createElement('i');
  ring.className='aim151';ring.style.left=u/3.2+'%';ring.style.top=v/3.2+'%';
  if(direction)ring.textContent=heading({x:0,z:0},aim).split(' ')[1];
  layer.append(ring);
 }else if(j.wild){
  const last=camera15.get(j);
  if(last)({x,y,k}=last);
  else if(j.expanse!=null&&exploration(j)<20){
   const visible=[];
   j.fog.forEach((seen,i)=>{if(seen)visible.push(i)});
   const xs=visible.map(i=>i%29),ys=visible.map(i=>Math.floor(i/29));
   const span=arr=>Math.max(...arr)-Math.min(...arr)+1;
   const [u,v]=chartContext(j).pos(j);
   k=clamp(24/Math.max(1,span(xs),span(ys)),1.25,3.25);
   x=(.5-u/320)*k;y=(.5-v/320)*k;
  }
 }
 draw();
}

