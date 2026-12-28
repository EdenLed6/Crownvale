'use strict';

// Physical work in town reflects the roster. Rendering never pays or advances a job.
let crews240=null,shipment240=null,forge240=null,dirty240=true;
function clearTown240(){
 crews240=shipment240=forge240=null;
 dirty240=true;
}
function builder240(id){
 const g=new T.Group(),body=townsfolkModel(id%4),tool=new T.Mesh(frontModel16('hammer'),vertexMat);
 for(const side of [-1,1])box3(body,0x49291c,side*.105,.135,0,.16,.27,.19);
 tool.userData.batched=true;tool.position.set(.24,.66,.1);
 g.add(bake(body,false),tool);g.scale.setScalar(.83);
 g.name=name239(id);g.userData.id=id;return g;
}
function animateBuilders240(site,j,t,moving,working){
 const {crew240:crew,a,stage}=site;
 if(site.dirty240||site.count240!==j.hands){
  site.count240=j.hands;site.dirty240=false;
  const ids=[];
  roster239(state).forEach((key,i)=>{if(key==='j'+j.id)ids.push(i)});
  for(let i=0;i<j.hands;i++){
   const id=ids[i]??i;
   if(crew[i]?.userData.id===id)continue;
   if(crew[i]){crew[i].removeFromParent();disposeTerrain42(crew[i])}
   crew[i]=builder240(id);site.g.add(crew[i]);
  }
  if(crew.length){site.worker=crew[0];site.hammer=crew[0].children[1]}
 }
 for(let i=0;i<crew.length;i++){
  const g=crew[i],id=g.userData.id;
  g.visible=working&&i<j.hands&&!(trip229?.body?.visible&&trip229.id===id);
  if(!g.visible)continue;
  const phase=moving?t*3+i*1.3:0,d=i%2?-1:1;
  g.position.set(a*d,1.68*stage.scale.y,a*((i<2?-.36:.36)+.19*Math.sin(phase*.42)));
  g.rotation.y=-PI/2*d;
  g.rotation.x=.09*(1+Math.sin(phase*2));
  g.children[1].rotation.x=-.74+.97*Math.sin(phase*2);
 }
}
function hand240(id,task){
 const body=townsfolkModel(id%4),g=new T.Group(),tool=new T.Group();
 for(const side of [-1,1])box3(body,0x412923,side*.11,.144,0,.164,.27,.196);
 box3(body,0x533526,-.23,.54,.12,.126,.25,.144);
 box3(tool,0x8b4d27,0,0,.27,.076,.073,.69);
 box3(tool,0xf3b675,0,0,.12,.16,.166,.22);
 const timber=task==='mill',grain=task==='farm',smith=task==='forge';
 if(grain){
  box3(tool,0xa27b37,0,0,.69,.38,.064,.38);
  for(let i=-1;i<=1;i++)blob(tool,0xeeb84c,i*.11,.105,.69,.08,.086,.17);
 }else{
  box3(tool,0x374152,0,.04,.57,.14,.31,.16);
  box3(tool,0xbed9df,0,-.103,.57,.16,.092,timber?.36:smith?.19:.5);
 }
 const stand=grain?0xa97630:timber?0x714125:0x505561;
 box3(body,stand,.18,.2,.79,.62,.36,.41);
 if(timber){
  post(body,0xac6a30,.18,.49,.79,.155,.92).rotation.z=PI/2;
  post(body,0xffcb7a,.65,.49,.79,.119,.037).rotation.z=PI/2;
 }else if(grain)box3(body,0xf1c780,.18,.39,.79,.8,.08,.57);
 else if(smith){
  box3(body,0x222c41,.18,.43,.79,.87,.14,.45);
  box3(body,0xff7933,.19,.53,.79,.45,.063,.19);
 }else blob(body,0xa19d9e,.18,.38,.78,.4,.22,.27);
 const hammer=bake(tool,false);hammer.position.set(.22,.65,.03);
 const person=bake(body,false);g.add(person,hammer);
 g.userData={id,task};g.name=id===-1?'Blacksmith':name239(id);
 g.scale.setScalar(.91);return g;
}
function lot240(b,r=2){
 const angle=(b.turn||0)*PI/2;
 return [0,1,-1,2].map(side=>{
  const a=angle+side*PI/2;
  return {x:Math.round(b.x+r*Math.sin(a)),z:Math.round(b.z+r*Math.cos(a)),a};
 });
}
function updateTrade240(){
 dirty240=false;
 const current=[],list=roster239(state);
 for(const [b,ids] of workplaces240(state)){
  for(const id of ids)if(list[id]?.startsWith('p'))current.push({id,b});
 }
 if(forge240&&state.town.includes(forge240.b))current.push({id:-1,b:forge240.b});
 const key=current.map(({id,b})=>[id,b.t,b.x,b.z,b.turn||0].join(',')).join('|');
 if(crews240?.userData.key===key)return;
 if(crews240){crews240.removeFromParent();disposeTerrain42(crews240);crews240=null}
 if(!current.length)return;
 const {tile}=townRoutes(),occupied=new Set();
 crews240=new T.Group();crews240.name='Trade crews';crews240.userData.key=key;root3.add(crews240);
 for(const {id,b} of current){
  const site=lot240(b).find(({x,z})=>tile(x,z)&&!occupied.has(x+128*z)&&!reserved16(state,x,z,1.65));
  if(!site)continue;
  const {x,z,a}=site;
  occupied.add(x+128*z);
  const o=hand240(id,b.t);o.position.set(x,tile(x,z).y,z);o.rotation.y=a+PI/2;
  o.userData.site=b;crews240.add(o);
  if(id>=0&&typeof supply250==='function')supply250(o,site,tile);
 }
}
function smithStrike240(t){
 const b=state.town.find(o=>o.t===t);
 if(t==='forge'&&b){forge240={b,start:null};dirty240=true}
}
function townShift240(t,editing){
 if(zone>=0)return;
 if(dirty240)updateTrade240();
 const still=state.motion6||reducedSiteMotion16.matches;
 if(crews240){
  crews240.visible=!editing;
  if(!editing)for(const g of crews240.children){
   const {id,task}=g.userData;
   g.visible=!(trip229?.body?.visible&&trip229.id===id);
   if(g.userData.route250&&errand250(g,t,still))continue;
   const step=still?0:t*(task==='farm'?2.2:4.2)+id;
   g.children[1].rotation.x=task==='farm'?-.35+.32*Math.sin(step):-.63+.88*Math.sin(step);
   g.children[0].rotation.x=still?0:.09*Math.sin(step);
  }
 }
 if(forge240&&!editing&&modal.hidden){
  forge240.start??=t;
  if(t-forge240.start>8){forge240=null;dirty240=true}
 }
 if(shipment240)moveCargo240(t,editing||still);
}
function delivery240(b){
 if(!b||quiet239()||townEditor||zone>=0||!modal.hidden||state.front16)return;
 const {tile}=townRoutes(),goals=lot240(state.town[0],3).map(({x,z})=>tile(x,z)).filter(Boolean);
 const prev=new Map(),q=[];
 for(const {x,z} of lot240(b)){
  const n=tile(x,z);
  if(n&&!reserved16(state,x,z,1.65)){prev.set(n,null);q.push(n)}
 }
 for(let i=0;i<q.length&&i<1100;i++){
  const n=q[i];
  if(goals.includes(n)&&prev.get(n)){
   const path=[];
   for(let v=n;v;v=prev.get(v))path.unshift(v);
   if(shipment240)moveCargo240(0,true);
   const model=townsfolkModel(1),cargo=yields[b.t];
   for(const d of [-1,1])box3(model,0x543223,d*.1,.14,0,.16,.28,.16);
   box3(model,0x603724,0,.54,-.33,.64,.32,.44);
   for(const d of [-1,0,1]){
    if(cargo==='wood')post(model,0xc38043,0,.78,d*.16-.33,.092,.81).rotation.z=PI/2;
    else blob(model,cargo==='stone'?0xe2dddb:0xffc32c,d*.18,.8,-.33,.15,.165,.18);
   }
   const g=bake(model,false);
   g.name='Goods in transit';g.userData.cargo=cargo;root3.add(g);
   shipment240={path,g,start:null};return;
  }
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=n.x+dx,z=n.z+dz;
   if(Math.abs(x)>42||Math.abs(z)>42||reserved16(state,x,z,1.65))continue;
   const v=tile(x,z);
   if(v&&!prev.has(v)&&roadLinked(n,v)){prev.set(v,n);q.push(v)}
  }
 }
}
function moveCargo240(t,stop){
 const {g,path}=shipment240;
 if(shipment240.start===null||t<shipment240.start)shipment240.start=t;
 const s=(t-shipment240.start)*Math.max(1.28,(path.length-1)/8),i=Math.floor(s),a=path[i],b=path[i+1];
 if(stop||!a||!b){
  g.removeFromParent();g.geometry.dispose();shipment240=null;return;
 }
 const f=s-i;
 g.position.set(a.x+f*(b.x-a.x),a.y+f*(b.y-a.y)+.052*Math.abs(Math.sin(s*6)),a.z+f*(b.z-a.z));
 g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
}

// Match the tracked object at the site, in the ledger and in the build tray.
function focusTown240(){
 const ribbon=hud.querySelector('.quest.ribbon190'),next=hud.querySelector('.guide17');
 if(!ribbon)return;
 const quest=activeQuest(state),step=nextStep(state);
 if(quest.key==='main'&&story[state.chapter]){
  const label=ribbon.querySelector('.tracking');
  if(label)label.textContent='Chapter '+(state.chapter+1)+(quest.progress.endsWith('/1')?'':' · '+quest.progress);
  if(quest.where.startsWith('Work')){
   const title=ribbon.querySelector('strong');
   if(title)title.textContent=(step.op.startsWith('plan:')?'Building ':'Upgrading ')+quest.title.split(' · ')[0];
  }
 }
 if(next){
  const target=next.dataset.do;
  ribbon.dataset.next240=target;
  ribbon.setAttribute('aria-label',ribbon.innerText.replaceAll('\n',' · ')+' · Open Journal');
 }
 const busy=hud.querySelector('.jobsToggle16');
 if(busy&&state.jobs16?.queue.length){
  const assigned=state.jobs16.queue.reduce((n,j)=>n+j.hands,0);
  busy.title=assigned+' on projects · '+freeHands(state)+' idle';
 }
}
function focusPlans240(){
 const step=nextStep(state);
 if(!step.op.startsWith('plan:')||activeQuest(state).key!=='main')return;
 const target=hud.querySelector('.plans [data-do="'+step.op+'"]');
 if(!target||target.disabled)return;
 target.classList.add('target240');target.setAttribute('aria-current','step');
}
function focusSite240(row){
 const work=row.closest('.work16');
 work.prepend(row);row.classList.add('selected240');row.tabIndex=-1;
 row.focus({preventScroll:true});modal.firstChild.scrollTop=0;
}
function townLedger240(){
 const list=modal.querySelector('.buildingList9');
 if(list&&typeof ledger250==='function')ledger250(list);
 if(!list)return;
 for(const button of list.querySelectorAll('.site[data-do^="inspect:"]')){
  const i=Number(button.dataset.do.split(':')[1]),site=state.town[i];
  if(!site)continue;
  if(yields[site.t]){
   const n=ready(site,Date.now(),state);
   if(n){
    const mark=button.querySelector('.siteMark');
    if(mark)mark.insertAdjacentHTML('beforeend','<span class="stored240">'+ledgerIcon(yields[site.t])+n+'</span>');
    button.setAttribute('aria-label',button.getAttribute('aria-label')+' · '+n+' ready to collect');
   }
  }
 }
}
