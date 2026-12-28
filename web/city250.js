'use strict';
// Clockwork routines use passable ground. The inventory changes only on collection.
function supply250(g,from,tile){
 const {id,task,site}=g.userData;
 const destinations={farm:['granary','market'],mill:['carpenter','forge'],quarry:['forge','market']}[task];
 if(!destinations||quiet239()||crews240.children.length>(state.quality?10:4))return;
 const home=tile(from.x,from.z);
 if(!home)return;
 const targets=new Map();
 for(const t of [...destinations,'keep']){
  for(const b of state.town){
   if(b.t!==t||site===b)continue;
   for(const {x,z} of lot240(b,b.t==='keep'?3:2)){
    const n=tile(x,z);
    if(n&&n!==home&&!targets.has(n))targets.set(n,t);
   }
  }
  if(targets.size)break;
 }
 const q=[home],prev=new Map([[home,null]]);
 for(let i=0;i<q.length&&i<320;i++){
  const n=q[i];
  if(targets.has(n)){
   const path=[];
   for(let p=n;p;p=prev.get(p))path.unshift(p);
   const model=townsfolkModel(id%4);
   for(const d of [-1,1])box3(model,0x412923,d*.11,.145,0,.16,.29,.19);
   const actor=bake(model,false),pack=new T.Group();
   box3(pack,0x764127,0,.51,-.295,.56,.33,.36);
   for(const d of [-1,0,1]){
    if(task==='mill')post(pack,0xd3924d,0,.71,d*.14-.295,.08,.76).rotation.z=PI/2;
    else blob(pack,task==='farm'?0xf4b943:0xb2b5c4,.16*d,.72,-.295,.13,.13,.18);
   }
   const load=bake(pack,false);
   actor.add(load);actor.name='Supply run';actor.visible=false;g.add(actor);
   g.userData.route250={path,actor,load,to:targets.get(n),start:null};
   return;
  }
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=n.x+dx,z=n.z+dz,v=tile(x,z);
   if(v&&!prev.has(v)&&roadLinked(n,v)&&!reserved16(state,x,z,1.65)){prev.set(v,n);q.push(v)}
  }
 }
}
function errand250(g,t,still){
 const {id,route250:r}=g.userData,{actor,path,load}=r;
 if(r.start===null||t<r.start)r.start=t;
 const length=path.length-1,elapsed=(t-r.start)%(length*1.36+12+id%6)-10-id%6;
 const returning=elapsed>length*.68+2;
 actor.visible=!still&&elapsed>=0;
 g.children[0].visible=g.children[1].visible=!actor.visible;
 if(!actor.visible)return false;
 const u=returning?length-(elapsed-2-length*.68)/.68:Math.min(length,elapsed/.68);
 const i=Math.max(0,Math.min(length-1,Math.floor(u))),f=u-i,a=path[i],b=path[i+1];
 actor.position.set(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f+.048*Math.abs(Math.sin(u*6)),a.z+(b.z-a.z)*f);
 g.worldToLocal(actor.position);
 actor.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)-g.rotation.y+(returning?PI:0);
 load.visible=elapsed<=length*.68;
 return true;
}
// Skip offscreen machinery. Refresh only when the view or town changes.
const millView250=new T.Matrix4(),millFrame250=new T.Frustum(),millBall250=new T.Sphere();
let millFirst250=null;
function cullMills250(){
 clipMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 if(spinners[0]===millFirst250&&millView250.equals(clipMatrix))return;
 millView250.copy(clipMatrix);millFirst250=spinners[0];millFrame250.setFromProjectionMatrix(clipMatrix);
 for(const {part} of spinners){
  millBall250.center.copy(part.position).applyMatrix4(part.parent.matrixWorld);
  const b=part.geometry.boundingSphere;
  millBall250.radius=b?(b.radius+b.center.length())*part.scale.length()+2:9;
  part.visible=millFrame250.intersectsSphere(millBall250);
 }
}
function ledger250(list){
 for(const b of list.querySelectorAll('.people209 button')){
  const title=b.getAttribute('aria-label')||b.title||'';
  const resident=people190.find(p=>title.includes(p.name));
  if(!resident)continue;
  const name=document.createElement('span');name.textContent=resident.name;b.append(name);
 }
 const workplaces=workplaces240(state),sites=list.querySelector('.sites'),rows=[];
 if(!sites)return;
 for(const row of sites.querySelectorAll('.site[data-do^="inspect:"]')){
  const b=state.town[+row.dataset.do.split(':')[1]];
  if(!b)continue;
  const crew=workplaces.get(b)||[],names=crew.map(name239);
  if(names.length){
   const text=document.createElement('small');
   text.className='workerSite250';text.textContent=names[0]+(names.length>1?' +'+(names.length-1):'');
   row.querySelector('b:not(.siteMark b)').append(text);
   row.setAttribute('aria-label',row.getAttribute('aria-label')+', '+names.join(', '));
  }
  rows.push([row,[structures[b.t][0],yields[b.t]||'',...names,row.innerText].join(' ').toLowerCase()]);
 }
 if(rows.length<9)return;
 const box=document.createElement('div');
 box.className='find250';
 box.innerHTML='<input type="search" aria-label="Find a building, resource or worker" placeholder="Building, resource or worker" autocomplete="off">'+btn('','×','round','Clear search');
 const input=box.firstChild,clear=box.lastChild,miss=document.createElement('p');
 clear.removeAttribute('data-do');miss.className='miss250';miss.textContent='No match in this list';miss.hidden=true;
 sites.before(box,miss);
 input.oninput=()=>{
  const q=input.value.trim().toLowerCase();let matches=0;
  for(const [row,index] of rows){
   const match=index.includes(q);row.hidden=!match;
   if(match)matches++;
  }
  miss.hidden=matches!==0;clear.disabled=!input.value;
 };
 clear.onclick=()=>{input.value='';input.oninput();input.focus()};
 input.oninput();
}
