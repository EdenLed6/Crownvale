'use strict';
const squad239={pike:['sword','Pikes'],bow:['bow','Bows'],horse:['helm','Riders']};
function ordersGuard239(r,cmd){
 return cmd('rally','shield','All')+[...new Set(r.roster)].map(t=>cmd(t,...squad239[t])).join('');
}
function paintPosts239(map,r,point,tell,alert){
 const selected=r.phase==='prepare'&&r.roster.includes(command16);
 if(selected)tell(squad239[command16][1]+' · Tap a position');
 else if(r.phase==='prepare'&&!alert&&r.posts239){
  tell(Object.keys(r.posts239).map(k=>squad239[k][1]).join(' + ')+' set · Start defense');
 }
 const layer=map.postLayer??=map.querySelector('.posted239');
 const art=r.phase==='prepare'?r.allies.map(u=>{
  const active=selected&&command16===u.t;
  if(!active&&!r.posts239?.[u.t])return '';
  const [x,y]=point(u);
  return '<circle cx="'+x+'" cy="'+y+'" r="'+(active?17:14)+'" class="'+(active?'chosen239':'set239')+'"></circle>';
 }).join(''):'';
 if(map.postArt!==art){layer.innerHTML=art;map.postArt=art}
}
// A short rolling track of actual positions. Neither replay nor selection changes the save.
const traceGuard239=new WeakMap();
const blowsGuard239=new WeakMap();
function blowGuard239(r,u){blowsGuard239.set(r,{x:u.x,z:u.z,time:r.time})}
function recordGuard239(r){
 if(!r.enemies.length&&r.keep.hp>0)return;
 let a=traceGuard239.get(r);
 if(!a){a=[];traceGuard239.set(r,a)}
 if(a.length&&a[a.length-1].time>r.time-.19&&r.keep.hp>0)return;
 const unit=n=>({id:n.id,x:n.x,z:n.z});
 const hit=blowsGuard239.get(r);
 a.push({time:r.time,hp:r.keep.hp,hit:hit&&r.time-hit.time<.37?hit:null,attack:r.enemies.map(unit),guard:r.allies.filter(n=>n.t!=='worker').map(unit)});
 if(a.length>25)a.shift();
}
function breachGuard239(r){
 const list=traceGuard239.get(r);
 if(!list?.length)return '';
 const points=new Map(),k=r.keep;
 for(let i=0;i<list.length;i++)for(const team of ['attack','guard'])for(const u of list[i][team]){
  if(!points.has(u.id))points.set(u.id,{team,first:i,path:[]});
  points.get(u.id).path.push(u);
 }
 const [dx,dz]=({North:[0,-1],South:[0,1],West:[-1,0],East:[1,0]})[r.bearing];
 const coords=n=>[(137+((n.z-k.z)*dx-(n.x-k.x)*dz)*10).toFixed(1),(98-((n.x-k.x)*dx+(n.z-k.z)*dz)*9).toFixed(1)];
 const fort=n=>{
  const [x,y]=coords(n),side=['gate','wall'].includes(n.t)?8:15;
  return '<rect x="'+(x-side/2)+'" y="'+(y-side/2)+'" width="'+side+'" height="'+side+'" rx="2" fill="'+(n.dead?'#8c6659':'#6b8183')+'"/>';
 };
 const marks=[...points.values()].map(({team,first,path})=>{
  const trail=path.map(n=>coords(n).join(','));
  return '<g class="'+team+'"><polyline points="'+trail.join(' ')+'"/><circle data-first="'+first+'" data-last="'+(first+path.length-1)+'" cx="0" cy="0" r="4.5" /></g>';
 }).join('');
 const hp=list.map(a=>a.hp).join(',');
 const strikes=list.map((a,i)=>{
  if(!a.hit)return '';
  const [x,y]=coords(a.hit);
  return '<path class="blow239" data-sample="'+i+'" d="M'+x+' '+y+'L137 98m-4 0l4-4 4 4-4 4Z"/>';
 }).join('');
 return '<div class="breach239"><svg class="trace239" viewBox="0 0 274 121" role="img" aria-label="Final approach to Highkeep. Red attackers, blue defenders." data-hp="'+hp+'">'+
  r.forts.filter(n=>Math.abs(n.x-k.x)<15&&Math.abs(n.z-k.z)<15).map(fort).join('')+
  '<path fill="#e8c883" d="M125 108V88h5v5h4v-5h6v5h4v-5h5v20h-8v-8h-8v8Z"/>'+marks+strikes+
  '<text x="8" y="19" class="loss239"></text></svg>'+btn('front16:replay','Replay','again239','Replay final approach')+'</div>';
}
function replayGuard239(){
 const svg=modal.querySelector('.trace239');if(!svg)return;
 if(svg.frame)cancelAnimationFrame(svg.frame);
 const health=svg.dataset.hp.split(',').map(Number),last=health.length-1;
 const dots=Array.from(svg.querySelectorAll('circle'),dot=>({dot,first:+dot.dataset.first,end:+dot.dataset.last,line:dot.previousElementSibling.points}));
 const blows=Array.from(svg.querySelectorAll('.blow239'));
 const start=performance.now(),still=state.motion6||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hp=svg.querySelector('text');
 function frame(now){
  if(!svg.isConnected)return;
  const n=still?last:Math.min(last,Math.max(0,(now-start)/100));
  for(const {dot,first,end,line} of dots){
   const show=n>=first&&n<end+1;
   dot.style.display=show?'':'none';
   if(!show)continue;
   const offset=Math.floor(n)-first,f=n%1;
   const a=line.getItem(offset),b=line.getItem(Math.min(offset+1,line.numberOfItems-1));
   dot.setAttribute('cx',a.x+(b.x-a.x)*f);
   dot.setAttribute('cy',a.y+(b.y-a.y)*f);
  }
  for(const line of blows)line.style.display=+line.dataset.sample===Math.floor(n)?'':'none';
  const label=Math.ceil(health[Math.floor(n)])+' HP';
  if(hp.textContent!==label)hp.textContent=label;
  if(n<last)svg.frame=requestAnimationFrame(frame);
 }
 frame(start);
 svg.parentElement.querySelector('button').hidden=!!still;
}

// Only patrol a run of connected tiles. A blocked gate never receives a phantom crossing.
function patrolGuard239(tile,register){
 const units=[];
 for(const gate of state.trim||[]){
  if(gate.t!=='gate')continue;
  const center=tile(gate.x,gate.z),line=[center];if(!center)continue;
  const dx=center.vertical?1:0,dz=1-dx;
  for(const side of [-1,1]){
   let prior=center;
   for(let d=1;d<=3;d++){
    const next=tile(gate.x+dx*d*side,gate.z+dz*d*side);
    if(!next||!roadLinked(prior,next))break;
    if(side<0)line.unshift(next);else line.push(next);
    prior=next;
   }
  }
  if(line[0]===center||line.at(-1)===center)continue;
  const body=new T.Object3D();
  body.userData.route=line;units.push(body);
  if(units.length===(state.quality?6:2))break;
 }
 if(!units.length)return null;
 const part=(name,count)=>{
  const m=register(new T.InstancedMesh(frontModel16(name),vertexMat,count));
  m.name='Patrol '+name;m.userData.batched=true;m.frustumCulled=false;
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);return m;
 };
 const body=part('body:pike',units.length),weapon=part('arm:pike',units.length),boots=part('leg',2*units.length);
 const limb=new T.Object3D(),joint=new T.Matrix4();
 function tick(t){
  if(state.motion6)t=0;
  units.forEach((u,i)=>{
   const path=u.userData.route,len=path.length-1,phase=(t*.92+i*1.7)%(2*len);
   const s=phase<len?phase:2*len-phase,j=Math.min(len-1,Math.floor(s)),a=path[j],b=path[j+1];
   const f=s-j,gait=Math.sin(phase*9);
   u.position.set(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f+.31+.03*Math.abs(gait),a.z+(b.z-a.z)*f);
   u.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)+(phase<len?0:Math.PI);
   u.scale.setScalar(.74);u.updateMatrix();body.setMatrixAt(i,u.matrix);
   const bind=(m,n,x,y,angle)=>{
    limb.position.set(x,y,0);limb.rotation.x=angle;limb.updateMatrix();
    m.setMatrixAt(n,joint.multiplyMatrices(u.matrix,limb.matrix));
   };
   bind(weapon,i,-.295,.38,-.09*gait);
   bind(boots,i*2,-.134,.01,.66*gait);
   bind(boots,i*2+1,.134,.01,-.66*gait);
  });
  boots.instanceMatrix.needsUpdate=weapon.instanceMatrix.needsUpdate=body.instanceMatrix.needsUpdate=true;
 }
 return {units,tick};
}
function turretGuard239(v,p){
 if(p.dead||p.t!=='tower'&&p.t!=='fortress')return;
 const x=p.x-v.dx*1.16,z=p.z-v.dz*1.16,y=1.95;
 const shot=v.run.shots.find(a=>a.team==='ally'&&a.x===p.x&&a.z===p.z);
 if(shot)(v.aim239??=new WeakMap()).set(p,Math.atan2(shot.tx-p.x,shot.tz-p.z));
 const yaw=v.aim239?.get(p)??Math.atan2(v.dx,v.dz);
 stampFront16(v,'#684123',x,y,z,Math.atan2(v.dx,v.dz),0,0,1,.16,.95);
 if(p.sentry240){
  stampFront16(v,'gold',x,y+.1,z,0,-PI/2,0,.62);
  stampFront16(v,'#ffca57',x,y-.1,z,Math.atan2(v.dx,v.dz),0,0,1,.13,.95);
 }
 const body=v.unit;
 body.position.set(x,y+.39,z);
 body.scale.setScalar(.76);body.rotation.set(0,yaw,0,'YXZ');body.updateMatrix();
 stampFront16(v,'body:bow',0,0,0,0,0,0,1,1,1,body.matrix);
 stampFront16(v,'arm:bow',-.295,.38,0,0,shot&&!v.still?.35:0,0,1,1,1,body.matrix);
 for(const side of [-1,1])stampFront16(v,'leg',side*.134,.01,0,0,0,0,1,1,1,body.matrix);
}
