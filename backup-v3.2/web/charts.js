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
 const unit=room?gap*.069:front?320/(29*fieldScale):j.wild?320/33:320/15;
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
  const climate=j.saga?sagaStyles[j.saga.region]?.weather:['leaf','sand','snow','fire'][j.id];
  const forest=climate==='leaf'||climate==='rain';
  const tone=j.saga?sagaStyles[j.saga.region]?.floor:colors[j.id];
  // A location's silhouette and room detail come only from mapped rooms.
  for(const [k,r] of rooms){
   const [x,y]=points[k],radius=gap*.378;
   const shape=[];
   if(forest||climate==='snow'||climate==='fire'){
    // The terrain hugs the explored edge, without hinting at unvisited gates.
    for(let i=0;i<9;i++){
     const a=rand()*Math.PI*2;
     const u=x+Math.cos(a)*radius*1.15,v=y+Math.sin(a)*radius*1.15;
     if(Math.abs(Math.cos(a))<.23||Math.abs(Math.sin(a))<.23)continue;
     const scale=6+Math.min(18,gap*.12)*rand();
     if(forest)pine(u,v,scale);
     else mountain(u,v,scale,climate==='snow'?'#60829e':'#713e34');
    }
   }
   for(let i=0;i<22;i++){
    const a=i/22*Math.PI*2,h=radius*(.82+rand()*.21)*(climate==='leaf'?1:Math.pow(Math.max(.72,Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),-.53));
    shape.push([x+Math.cos(a)*h,y+Math.sin(a)*h]);
   }
   chartLine(c,shape,'#101924',12,'#151b24');
   chartLine(c,shape,'#6e6150',7);
   chartLine(c,shape,r.seen?'#d7b77c':'#7f9ca7',2.7,r.seen?tone||'#4e5d61':'#203e50');
   c.save();c.clip();
   for(let i=0;i<50;i++)chartCircle(c,x+(rand()-.5)*gap,y+(rand()-.5)*gap,rand()*2,'#ffdc9b23');
   if(r.seen){
    c.lineCap='round';
    const shade=c.createRadialGradient(x,y,0,x,y,radius);
    shade.addColorStop(0,k===j.room?'#a6ffc44a':'#ffcd6620');
    shade.addColorStop(.72,'#121a2114');shade.addColorStop(1,'#0e1b298c');
    chartCircle(c,x,y,radius*1.2,shade);
    if(!forest){
     const step=Math.max(8,gap*.091);
     for(let i=-5;i<=5;i++)for(let d=-4;d<=4;d++){
      c.strokeStyle='#2c253037';c.lineWidth=.9;
      c.strokeRect(x+(i+(d%2)*.5)*step,y+d*step*.71,step,step*.71);
     }
    }
    for(let i=0;i<22;i++){
     if(rand()<(gap<100?.7:.31))continue;
     const a=i*Math.PI*2/22,dx=Math.cos(a),dy=Math.sin(a);
     if(Math.min(Math.abs(dx),Math.abs(dy))<.24)continue;
     const u=x+radius*.79*dx,v=y+radius*.79*dy;
     if(forest)pine(u,v,Math.min(14,gap*.072));
     else if(i%2===0){
      const d=Math.min(6,gap*.042);
      c.fillStyle='#49383c';c.fillRect(u-d,v-d,d*2,d*2);
      c.fillStyle='#dbc69a';c.fillRect(u-d*.84,v-d*1.4,d*1.68,d*1.68);
     }
    }
   }
   c.restore();
  }
  for(const [key,r] of rooms)for(const k of Object.values(r.exits)){
   if(!points[k]||key>=k)continue;
   const [x,y]=points[key],[tx,ty]=points[k],a=Math.atan2(ty-y,tx-x);
   c.save();c.translate(x,y);c.rotate(a);
   if(forest){
    const bend=gap*(rand()-.5)*.18;
    const segment=Array.from({length:15},(_,i)=>[gap*(.24+i*.52/14),Math.sin(i*Math.PI/14)*bend]);
    chartLine(c,segment,'#2c2825',gap*.132);
    chartLine(c,segment,'#a48052',gap*.093);
    chartLine(c,segment,'#d2af73',gap*.061);
    for(let i=2;i<14;i+=3)chartCircle(c,...segment[i],gap*.017,'#9b6943');
   }else{
    const ice=climate==='snow',magma=climate==='fire';
    const segment=[[gap*.26,0],[gap*.74,0]];
    chartLine(c,segment,'#2b2428',gap*.178);
    chartLine(c,segment,ice?'#a1ccda':magma?'#ee8544':'#d1b17c',gap*.144);
    chartLine(c,segment,'#3c3543',gap*.098);
    for(let d=.28;d<.75;d+=.067)chartLine(c,[[gap*d,-gap*.037],[gap*d,gap*.037]],ice?'#688b9b':magma?'#834035':'#ad8455',gap*.046);
    for(const d of [.29,.71]){
     const u=d*gap,h=.08*gap;
     chartLine(c,[[u,-h],[u,h]],'#423440',gap*.051);
     for(const sign of [-1,1])chartCircle(c,u,h*sign,gap*.035,ice?'#e2f4ff':'#ffdf89','#442b25',1);
    }
   }
   c.restore();
  }
  for(const [key,r] of rooms){
   const [x,y]=points[key];
   if(!r.seen){chartLine(c,[[x-4,y],[x,y-6],[x+4,y],[x,y+6]],'#fce9ae',1.2,'#8cccd7');continue}
   if(key!==j.room){
    const camp=r.nodes.some(n=>n.t==='camp'&&!n.done),cache=r.nodes.some(n=>n.t==='chest'&&!n.done);
    if(camp)chartLine(c,[[x-7,y+4],[x,y-8],[x+7,y+4],[x+2,y+4],[x,y],[x-2,y+4]],'#241b29',1.5,'#f4c06f');
    else if(cache){
     c.fillStyle='#312623';c.fillRect(x-7,y-5,14,10);
     c.fillStyle='#efb458';c.fillRect(x-6,y-4,12,3);c.fillRect(x-6,y,12,4);
     c.fillStyle='#543731';c.fillRect(x-1,y-2,2,4);
    }else chartCircle(c,x,y,4,'#ffe5a5','#211f26',2);
   }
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
   if(j.hazards.includes(i))chartCircle(c,x,y,4,'#c75334','#ffc989');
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
 const stamp=j.rooms?[j.room,j.tracked,...Object.values(j.rooms).map(r=>r.seen?2:r.charted?1:0)].join(':'):j.wild;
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
 if(j.wild)chartCircle(c,px,py,sight(j)*unit,'#ffedac12','#fff0bd99',1/zoom);
 const m=mini?2.55/zoom:1;
 for(const n of j.nodes){
  if(n.done||n.legend&&!j.tracked||n.t==='trap'||n.t==='survivor'||n.t==='stag')continue;
  if(j.wild&&(!(front?activeField(j,n):wildActive(j,n))||!n.seen&&!inSight(j,n)||enemy(n)&&!inSight(j,n)))continue;
  const [x,y]=pos(n),big=n.site!=null||n.trail!=null||wildProps[n.t]||['track','chest','rune','shrine','camp'].includes(n.t);
  const r=room&&!mini?Math.min(5,map.gap*.037):mini?3.7*m:4.5;
  if(big&&!enemy(n))chartLine(c,[[x-r*1.3,y],[x,y-r*1.5],[x+r*1.3,y],[x,y+r*1.5]],'#4a2717',1.6*m,'#ffd46e');
  else chartCircle(c,x,y,r,enemy(n)?'#ef654e':'#89e5ce','#18313c',1.4*m);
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
 const type=j.saga?'sagaMap':map.room?'mapgrid':'surveyMap';
 const id=map.front?'class="survey23"':j.wild?'id="atlas"':'';
 return '<section class="adventureChart"><div class="chartView"><div class="chartLayer '+type+'"><canvas '+id+' width="640" height="640"></canvas>'+stops+'</div>'+
 '<div class="chartNorth" aria-hidden="true">N<svg viewBox="0 0 24 27"><path d="M12 1L22 24L12 18L2 24Z" fill="#ffe19c"/><path d="M12 1L12 18L22 24Z" fill="#cb6644"/></svg></div></div>'+
 '<div class="chartTools"><div class="chartKey"><b>◆</b> Find <b>●</b> Foe <b>●</b> Loot</div>'+
 '<button class="chartMinus" aria-label="Zoom out">−</button><button class="chartReset" aria-label="Reset map">⌖</button><button class="chartPlus" aria-label="Zoom in">+</button></div></section>';
}
function bindAdventureChart(j){
 const view=modal.querySelector('.chartView');
 if(!view)return;
 const layer=view.firstChild,canvas=layer.firstChild;
 paintChart(canvas,j);
 let x=0,y=0,k=1,start,drag=false;
 const fingers=new Map();
 function draw(){
  const cap=(k-1)/2;
  x=clamp(x,-cap,cap);y=clamp(y,-cap,cap);
  layer.style.transform='translate('+x*100+'%,'+y*100+'%) scale('+k+')';
  view.dataset.zoom=k;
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
  if(drag&&e.detail){e.stopPropagation();return}
  if(!j.wild||e.target!==canvas)return;
  const p=local(e),front=j.expanse!=null,side=front?29:33;
  const col=Math.floor(side*((p.x-x)/k+.5)),row=Math.floor(side*((p.y-y)/k+.5)),id=row*side+col;
  if(front?!j.fog[id]:!j.fog[row]?.[col])return toast('That land is still unknown');
  if(front&&!j.grid[id])return toast('Impassable ground');
  closePanel();goal=front?fieldPoint(id):{x:col-16,z:row-16};
 },true);
 draw();
}

