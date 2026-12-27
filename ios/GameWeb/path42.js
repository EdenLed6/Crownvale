'use strict';
// The route belongs to the current expedition. Only preferences survive a restart.
const pathDefaults42={first:'near',locks:false,caution:false};
const routeIcons42={near:'map',wood:'wood',stone:'stone',food:'food',chest:'chest'};
function validPath42(s){
 const p=s?.path42;
 return p===undefined||!!p&&(p.override6===undefined||typeof p.override6==='boolean')&&(p.scout===undefined||typeof p.scout==='boolean')&&typeof p.first==='string'&&Object.hasOwn(routeIcons42,p.first)&&
  typeof p.locks==='boolean'&&typeof p.caution==='boolean'&&!(p.first==='chest'&&p.locks);
}
function safety6(s,j){
 return !!s.path42?.caution||(!s.path42?.override6&&j?.expanse!=null&&j.tier<=2);
}
function trailMenu42(){
 const p=state.path42||pathDefaults42;
 const option=(k,title,active)=>'<button type="button" data-do="policy42:'+k+'" aria-pressed="'+active+'">'+title+'</button>';
 return '<summary>'+icon('map')+'Auto Run settings · '+(p.locks?'Skip locks':'Basic loot')+' · '+(safety6(state,state.journey)?'Stop 35%':'Fight on')+'</summary>'+
 '<small>First target</small><div>'+Object.keys(routeIcons42).map(k=>option(k,icon(routeIcons42[k])+(k==='near'?'Near':k[0].toUpperCase()+k.slice(1)),p.first===k)).join('')+'</div>'+
 '<div>'+option('locks',icon('brassKey')+(p.locks?'Skip chests':p.first==='chest'?'Basic · Skip resets to Near':'Basic loot'),p.locks)+option('caution',icon('heart')+(safety6(state,state.journey)?'Pause at 35%':'Fight on'),safety6(state,state.journey))+'</div>'+
 (state.journey?.wild?'<div>'+option('scout',icon('map')+'Scout the mist · '+(p.scout?'On':'Off'),!!p.scout)+'</div>':'');
}
function bindTrail42(){
 const controls=modal.querySelector('.chartReset')?.parentElement;
 if(controls&&!modal.querySelector('.trailSettings42'))controls.insertAdjacentHTML('afterend','<details class="trailSettings42">'+trailMenu42()+'</details>');
}
function choosePolicy42(k){
 if(k==='spend43'&&state.journey?.front43)return tradeFront43(state.journey);
 const form=modal.querySelector('.trailSettings42');
 if(!state.journey||!form||!form.open)return;
 const p=state.path42??={...pathDefaults42};
 if(Object.hasOwn(routeIcons42,k)){p.first=k;if(k==='chest')p.locks=false}
 else if(k==='caution'){p.caution=!safety6(state,state.journey);p.override6=true}
 else if(k==='locks'||k==='scout'&&state.journey.wild){p[k]=!p[k];if(p.locks&&p.first==='chest')p.first='near'}
 else return;
 save();form.innerHTML=trailMenu42();
}
function routeSupplies42(a,items,range){
 const pref=state.path42?.first;
 if(pref&&pref!=='near'&&walkRoute41(a,items.filter(n=>n.t===pref),range))return true;
 return walkRoute41(a,items,range);
}
function dangerPause42(j){
 if(!safety6(state,j)||j.hp>health(state)*.35)return false;
 panel('Low health','heart','<div class="kit">'+icon('heart')+j.hp+' / '+health(state)+icon('potion')+state.potion+'</div>'+
 '<div class="split">'+cta('leave','Retreat','')+cta('close','Take control')+'</div>'+(state.potion&&!(j.oath&&j.id===3)?cta('heal15','Use 1 tonic · Heal '+tonicAmount15(state)+' HP','green'):''),false);
 return true;
}
// Find a nearby safe point to leave a trap radius. Recovery cannot bypass a wall.
function recoverGround42(a){
 if(!a.j.rooms||a.open[a.cell(a.j)]||a.recovered)return false;
 const {j,cell,point,side,open}=a,seed=cell(j),todo=[seed],prev=new Map([[seed,seed]]);
 const hazards=j.nodes.filter(n=>!n.done&&(n.t==='trap'||n.plate));
 const clearance=q=>Math.min(...hazards.map(n=>dist(n,q)-(n.plate ? .75:1.62)));
 for(let i=0;i<todo.length;i++){
  const k=todo[i],p=point(k);
  if(open[k]){
   const path=[point(k)];
   for(let t=prev.get(k);t!==seed;t=prev.get(t))path.push(point(t));
   a.escape=path;a.path=path;a.stuck=0;a.recovered=true;return true;
  }
  for(const t of [k+1,k-1,k+side,k-side]){
   if(t<0||t>=open.length||prev.has(t))continue;
   const q=point(t),probe={...q};
   if(dist(q,j)>2.2||clearance(q)<clearance(p)-.001||Math.max(Math.abs(q.x),Math.abs(q.z))>5)continue;
   clipChamber(j,probe);if(dist(probe,q)>.001)continue;
   prev.set(t,k);todo.push(t);
  }
 }
 return false;
}


// Temporarily keep both rooms in world space. The midpoint of the shared
// corridor is the cut between the two scenery passes, with a single moving hero.
let crossing42=null;
function keepExit42(j,d){
 finishCross42();
 if(state.motion6||!j.rooms||!current(j).exits[d]||matchMedia('(prefers-reduced-motion: reduce)').matches)return null;
 const [x,z]=cardinal[d],rise=stairDelta(j,d)*1.204;
 return {j,x,z,rise,from:{x:j.x-x*14,z:j.z-z*14,y:hallRise(j,j)-rise},camera:cam.position.clone()};
}
function startCross42(c){
 if(!c)return;
 const {j,x,z,rise}=c,old=c.old=new T.Group(),actor=actors.find(a=>a.n===j);
 const omitted=new Set([heroRing,shot,actor?.shadow,actor?.obj]);
 for(const child of [...root3.children])if(!omitted.has(child))old.add(child);
 old.position.set(-14*x,-rise,-14*z);
 c.camera.add(old.position);
}
function crossingStones42(c){
 const g=new T.Group(),outdoor=c.j.id===0;
 // A common sill and flanking crags mask the two distinct landscape cuts.
 for(let i=-2;i<=2;i++){
  box3(g,i%2?0x938273:0xae9e83,0,-.126,i*.392,2.28,.234,.386);
  for(const f of [-1,1])box3(g,0x5e534d,f*1.23,.052,i*.392,.245,.31,.389);
 }
 for(const f of [-1,1]){
  const p=f*1.34;
  box3(g,0x604f47,p,.53,0,.53,1.16,.63);
  for(const h of [.21,.93,1.11])box3(g,h===.93?0xf3aa49:0x998475,p,h,0,.667,.122,.74);
  post(g,0xc4762c,p,1.27,0,.24,.24);blob(g,0xffd469,p,1.55,0,.217,.34,.217);
  for(let i=0;i<19;i++){
   const u=i*.61,shade=[0x1f2230,0x30343d,0x45424a,0x282838][i%4];
   blob(g,shade,f*(2.29+u),-.24,.28*Math.sin(3.5*i),.996,.7+.33*Math.sin(i),1.12+.255*Math.cos(i*2));
   if(i%3===1){
    const h=1.68+.61*Math.cos(i);
    if(outdoor){
     cone(g,0x1d4033,f*(2.44+u),h*.44,0,.78,h);
     cone(g,0x326044,f*(2.44+u),h*.84,0,.61,h*.76);
    }else blob(g,0x35323b,f*(2.32+u),.46,0,.69,h*.48,.65);
   }
  }
 }
 const gate=bake(g,false);
 gate.position.set(-c.x*7,-c.rise*.5,-c.z*7);gate.rotation.y=c.x?PI/2:0;
 return gate;
}
function showCross42(c){
 if(!c)return;
 c.sill=crossingStones42(c);
 c.arrival=c.j.room;c.t0=performance.now();crossing42=c;
 pins.style.opacity='0';
}
function finishCross42(){
 if(!crossing42)return;
 disposeTerrain42(crossing42.old);crossing42.sill.geometry.dispose();
 crossing42=null;pins.style.opacity='';
}
function crossingFrame42(t){
 const c=crossing42;
 if(!c)return false;
 if(state.motion6||c.j!==state.journey||c.j.room!==c.arrival||!modal.hidden||t-c.t0>=540||graphicsLost){
  finishCross42();return false;
 }
 const {x,z,rise,j,old,from}=c,u=clamp((t-c.t0)/540,0,1),smooth=u*u*(3-2*u);
 const avatar=actors.find(a=>a.n===j);
 if(!avatar){finishCross42();return false}
 const now=cam.position.clone(),auto=renderer.autoClear,bg=scene.background;
 const party=new T.Group(),parts=[avatar.obj,avatar.shadow,heroRing];
 const pose=parts.map(o=>o.position.clone()),face=avatar.obj.rotation.clone();
 const cast=renderer.shadowMap.enabled;
 try{
  cam.position.lerpVectors(c.camera,now,smooth);cam.updateMatrixWorld();
  const [sx,sy]=screenAt(-x*7,-rise*.5,-z*7);
  const w=innerWidth,h=innerHeight,k=Math.round(clamp(x?sx:h-sy,0,x?w:h));
  const lower=x>0||z<0;
  const mask=left=>x?renderer.setScissor(left?0:k,0,left?k:w-k,h):renderer.setScissor(0,left?0:k,w,left?k:h-k);
  renderer.shadowMap.enabled=false;
  scene.add(old);root3.visible=false;
  renderer.setScissorTest(true);mask(lower);renderer.render(scene,cam);
  old.visible=false;root3.visible=true;
  party.add(...parts,c.sill);
  mask(!lower);renderer.render(scene,cam);
  renderer.setScissorTest(false);renderer.autoClear=false;scene.background=null;
  const alt=u<.5?from.y+(-rise*.5-from.y)*2*u:hallRise(j,{x:from.x*(1-u)+j.x*u,z:from.z*(1-u)+j.z*u});
  parts.forEach((o,i)=>o.position.set(from.x*(1-u)+j.x*u,alt+(i===0 ? .06+Math.abs(Math.sin(u*PI*4))*.15:i===1 ? .09:.121),from.z*(1-u)+j.z*u));
  avatar.obj.rotation.set(0,Math.atan2(x,z)+.075*Math.sin(u*PI*4),0);
  scene.add(party);root3.visible=false;renderer.clearDepth();renderer.render(scene,cam);
 }finally{
  root3.add(...parts);parts.forEach((o,i)=>o.position.copy(pose[i]));avatar.obj.rotation.copy(face);
  root3.visible=true;old.visible=true;scene.remove(old,party);
  cam.position.copy(now);cam.updateMatrixWorld();
  renderer.shadowMap.enabled=cast;renderer.autoClear=auto;renderer.setScissorTest(false);scene.background=bg;
 }
 return true;
}
document.addEventListener('pointerdown',finishCross42,true);
window.addEventListener('keydown',finishCross42,true);

