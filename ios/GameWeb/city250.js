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
// The same target and available actions drive the city markers and the building list.
function siteTarget260(s){
 if(s.journey||s.front16)return null;
 const quest=activeQuest(s);
 if(quest.key!=='main'||quest.ready||quest.done||quest.areas?.length||quest.tool)return null;
 if(!story[s.chapter])return quest.pic==='crown'?s.town.find(b=>b.t==='keep')||null:null;
 const {op}=nextStep(s);
 if(op.startsWith('inspect:')){
  const b=s.town[+op.split(':')[1]];
  return jobsHere16(s,b)?null:b||null;
 }
 if(op==='smith')return s.town.find(b=>b.t==='forge'&&b.l===lvl(s,'forge'));
 return null;
}
function siteAction260(s,b,target=siteTarget260(s)){
 if(!b||s.journey||s.front16)return null;
 if(b===target&&!jobsHere16(s,b))return {icon:'crown',label:'Quest'};
 const n=ready(b,Date.now(),s);
 if(n)return {icon:yields[b.t],label:'Collect '+n};
 if(posts17.some(([t])=>t===b.t)&&!postCount250(s,b)&&freeHands(s))return {icon:'helm',label:'Assign'};
 return null;
}
const siteUses260={
 keep:'Charters',mill:'Cut timber',farm:'Bake',quarry:'Kiln',house:'Housing',
 forge:'Forge gear · Ingots',market:'Trade',tower:'Hero attack',barracks:'Train hero',abbey:'Tonic healing',
 stable:'Travel speed',granary:'Field harvest',guild:'Dungeon loot',garden:'Cheaper tonics',
 council:'Workers',academy:'Research',manor:'Housing',carpenter:'Make tools',alchemist:'Brew tonics',
 mine:'Stone · Iron ore'
};
function siteUse260(t){
 return siteUses260[t]||expansions[t][3];
}
function siteGroup260(t){
 const groups=[];
 if(yields[t]||expansions[t]&&!['hands','health','power'].includes(expansions[t][4])||['guild','granary'].includes(t))groups.push('goods');
 if(stationInfo[t])groups.push('services');
 if(['house','manor','keep','council'].includes(t)||posts17.some(([type])=>type===t))groups.push('workers');
 if(['tower','barracks','keep','fortress','range','siege','armory','forge'].includes(t))groups.push('combat');
 return groups;
}
// Match what a player wants to make, including equipment and recipes discovered later.
function siteTerms260(){
 const names={forge:'craft weapon sword bow armor armour helmet smelt lockpick steel',alchemist:'craft potion healing',market:'buy sell exchange',farm:'bread baker flour bakery',house:'beds tax workers coins',keep:'level limit workers cap defense',academy:'study science technology',garden:'herb potion',barracks:'training talents',mill:'wood lumber'};
 for(const r of artisanRecipes(true))names[r.site]=(names[r.site]||'')+' '+r.name;
 return names;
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
 const target=siteTarget260(state),terms=siteTerms260();
 const equipment=heroCatalog.map(p=>p.name.toLowerCase());
 const indexFor=t=>[structures[t][0],siteUse260(t),yields[t],terms[t],stationInfo[t]?.[1]].join(' ').toLowerCase();
 const plans=Object.keys(structures).filter(t=>!lvl(state,t)).map(t=>({t,index:indexFor(t),groups:siteGroup260(t)}));
 for(const row of sites.querySelectorAll('.site[data-do^="inspect:"]')){
  const b=state.town[+row.dataset.do.split(':')[1]];
  if(!b)continue;
  const names=(workplaces.get(b)||[]).map(name239),task=siteAction260(state,b,target);
  const title=row.querySelector('b:not(.siteMark b)'),use=siteUse260(b.t);
  const note=document.createElement('small');
  note.className='use260';note.textContent=use;title.querySelector('.yield14').before(note);
  if(task){
   const action=document.createElement('small');
   action.className='task260';action.innerHTML=glyph(task.icon)+task.label;
   title.append(action);
  }
  if(names.length){
   const text=document.createElement('small');
   text.className='workerSite250';text.textContent=names[0]+(names.length>1?' +'+(names.length-1):'');
   title.append(text);
  }
  row.setAttribute('aria-label',[row.getAttribute('aria-label'),use,...names,task?.label].filter(Boolean).join(', '));
  const groups=siteGroup260(b.t);
  if(task||row.classList.contains('ready'))groups.push('tasks');
  rows.push({row,t:b.t,groups,index:[indexFor(b.t),...names,row.textContent].join(' ').toLowerCase()});
 }
 const box=document.createElement('div');
 box.className='find250';
 const options=[['all','All uses'],['tasks','To do'],['goods','Supplies'],['services','Services'],['workers','Workers'],['combat','Combat']];
 box.innerHTML='<input type="search" aria-label="Find a building, product, service or worker" placeholder="Find by use or name" autocomplete="off">'+btn('','×','round','Clear search')+
 '<select class="purpose260" aria-label="Filter buildings by purpose">'+options.map(([id,label])=>'<option value="'+id+'" label="'+label+'"></option>').join('')+'</select>';
 const input=box.firstChild,clear=box.querySelector('button'),filter=box.lastChild,miss=document.createElement('p');
 clear.removeAttribute('data-do');miss.className='miss250';miss.setAttribute('role','status');miss.textContent='No match in this list';miss.hidden=true;
 sites.before(box,miss);
 input.oninput=filter.onchange=()=>{
  const q=input.value.trim().toLowerCase();let matches=0;
  const byName=q.length>2&&equipment.some(name=>name.startsWith(q)||name.includes(' '+q));
  const relevant=({t,index,groups})=>(filter.value==='all'||groups.includes(filter.value))&&(index.includes(q)||t==='forge'&&byName);
  for(const item of rows){
   const match=relevant(item);item.row.hidden=!match;
   if(match)matches++;
  }
  miss.hidden=matches!==0;clear.disabled=!input.value;
  if(!matches){
   const suggested=q.length>1?plans.filter(relevant).slice(0,3):[];
   miss.innerHTML=suggested.length?suggested.map(({t})=>{
    const category=Object.keys(groups229).find(k=>groups229[k].split(' ').includes(t))||'All';
    const place=booked16(state,t)?'Work · Under construction':'Build › '+category;
    return '<span class="hint260">'+glyph(structures[t][1])+'<span>'+structures[t][0]+' · '+siteUse260(t)+'<small>'+place+'</small></span></span>';
   }).join(''):filter.value==='tasks'&&!q?'No tasks here':'No match in this list';
  }
 };
 clear.onclick=()=>{input.value='';input.oninput();input.focus()};
 input.oninput();
}
