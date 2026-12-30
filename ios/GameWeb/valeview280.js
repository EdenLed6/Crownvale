'use strict';
function valeHUD280(j){
 pins.innerHTML='';pinList=[];
 const control=(act,iconKey,name,css)=>btn('vale:'+act,icon(iconKey)+'<span>'+name+'</span>','action '+css,name);
 hud.innerHTML=btn('vale:pause',icon('map')+'<span><b></b><small></small></span>Ⅱ','valeGoal280 smallframe')+
 '<div class="valeLife280">'+icon('heart')+'<b></b></div><div class="valeArrow280" aria-hidden="true">➤</div>'+
 (j.vale280.ready||j.vale280.failed?btn('vale:pause',j.vale280.ready?'Claim victory':'Defeat · Return','cta primary valeReturn280'):
 '<div class="stick" aria-label="Move"><div></div></div><div class="actions">'+control('roll','shield','Dodge','mini dodge')+control('hit','sword','Strike','valeHit280')+control('use','quest','Inspect','mini tonic')+'</div>');
 paintValeHUD280(j);
}
function paintValeHUD280(j){
 const v=j.vale280,host=hud.querySelector('.valeGoal280');
 if(!host)return;
 const put=(el,t)=>{if(el.textContent!==t)el.textContent=t};
 const t=nextVale280(j),hit=valeStrikeTarget280(j);
 put(host.querySelector('b'),valeTask280(j));
 put(hud.querySelector('.valeLife280 b'),String(Math.ceil(j.hp)));
 const dest=t||v.foes.filter(n=>n.hp).sort((a,b)=>dist(j,a)-dist(j,b))[0];
 const range=dest?dist(j,dest):0;
 const near=t&&range<=2.45;
 const arrow=hud.querySelector('.valeArrow280');
 arrow.hidden=!dest||!!near||v.ready||v.failed;
 if(!arrow.hidden){
  const [x,y]=screenAt(dest.x,.2,dest.z),[cx,cy]=screenAt(j.x,.3,j.z),a=Math.atan2(y-cy,x-cx);
  const r=Math.min(Math.hypot(x-cx,y-cy),innerWidth*.32,innerHeight*.22);
  arrow.style.transform='translate('+Math.round(cx+Math.cos(a)*r)+'px,'+Math.round(cy+Math.sin(a)*r)+'px) rotate('+a+'rad)';
 }
 let text=v.id===1&&!v.phase?(v.alarm>=100?'Spotted · Escape pursuit':'Stay outside torchlight'):
 v.id===2&&v.phase?'Carts '+v.carts.map(c=>Math.ceil(c.hp)+'/70').join(' · '):
 v.id===4&&v.phase?'Gate '+v.gate+'% · '+Math.ceil(12-v.clock)+'s':valeStories280[v.id].title;
 if(v.id===1&&!v.phase&&v.alarm>0)text=v.alarm>=100?'Alarm raised · Guards closing in':'Suspicion '+Math.ceil(v.alarm)+'%';
 if(v.ready||v.failed)text='Return to Highkeep';
 else if(near&&t.verb!=='Mend')text=t.name+' · '+t.verb;
 else if(hit&&v.id!==2&&v.id!==4)text='In reach · Strike or dodge';
 put(host.querySelector('small'),text);
 const use=hud.querySelector('[data-do="vale:use"]');
 if(!use)return;
 const swing=hud.querySelector('[data-do="vale:hit"]'),roll=hud.querySelector('[data-do="vale:roll"]');
 const verb=t?t.verb:'Inspect';
 if(use.getAttribute('aria-label')!==verb){
  use.setAttribute('aria-label',verb);put(use.querySelector('span'),verb);
 }
 use.hidden=!t;
 use.disabled=!near||t.name==='Captain'&&j.cool>0||t.verb==='Mend'&&(j.cool>0||!v.carts.some(c=>c.hp>0&&c.hp<70&&dist(c,j)<2.45));
 swing.disabled=!hit||j.cool>0;
 roll.disabled=j.evade>0;
 put(roll.querySelector('span'),j.evade?Math.ceil(j.evade)+'s':'Dodge');
}
function valeCamera280(j,a){
 viewH=Math.max(14,11.8/a)/clamp(zoom,.75,1.45);viewW=viewH*a;
 Object.assign(cam,{left:-viewW/2,right:viewW/2,top:viewH/2,bottom:-viewH/2});
 cam.position.set(j.x,30,j.z+20);cam.lookAt(j.x,0,j.z);cam.updateProjectionMatrix();cam.updateMatrixWorld();
}
function valeHouse280(p,x,z,color,isInn=false){
 const w=isInn?3.9:2.6,h=isInn?2.35:1.7;
 box3(p,0x705037,x,h*.5,z,w,h,2.3);
 box3(p,0xffda9b,x,h*.54,z,w-.18,h*.8,2.34);
 for(const d of [-1,1]){
  box3(p,0x674129,x+d*w*.39,h*.5,z+1.2,.15,h,.13);
  box3(p,0x684330,x+d*w*.27,h*.56,z+1.21,.53,.68,.08);
  box3(p,0xffc451,x+d*w*.27,h*.56,z+1.26,.37,.51,.08);
  box3(p,color,x,h+.53,z+d*.74,w+.54,.2,1.97).rotation.x=d*.61;
  for(let k=0;k<5;k++)box3(p,0x653d2e,x-w*.5+k*w*.25,h+.36,z+d*.54,.084,.28,.17);
 }
 box3(p,0x482d29,x,.6,z+1.22,.72,1.2,.11);
 box3(p,0x5b3733,x,h+1.09,z,w+.64,.21,.21);
 box3(p,0x8b7869,x+w*.28,h+.94,z-.53,.41,1.48,.42);
 if(isInn){
  box3(p,0x9f3f31,x,h*.8,z+1.49,2.4,.13,.65).rotation.x=.32;
  for(const d of [-1,1])post(p,0x623827,x+d,h*.36,z+1.75,.068,h*.75);
 }
}
function valeWagon280(timber){
 const g=new T.Group();
 box3(g,0x613c24,0,.47,0,1.25,.21,1.94);
 for(const d of [-1,1]){
  box3(g,0xbd8242,d*.57,.72,0,.12,.4,1.9);
  for(const e of [-1,1]){
   post(g,0x43282b,d*.69,.34,e*.61,.37,.14).rotation.z=PI/2;
   post(g,0xd39945,d*.78,.34,e*.61,.17,.06).rotation.z=PI/2;
  }
  if(timber)post(g,0xd59c60,d*.23,1,0,.22,2.18).rotation.x=PI/2;
  else for(const e of [-1,1])blob(g,0xf6ce84,d*.25,.92,e*.36,.32,.43,.46);
 }
 return bake(g,false);
}
function valeLandscape280(j){
 const v=j.vale280,id=v.id,snow=id===4,night=id===1,river=id===3;
 const field=new T.Group(),palette=[0x85a855,0x395861,0xc19b55,0x71936c,0xc4dce5];
 const path=night?0x85735a:snow?0xa2b7bf:0xd9b372;
 box3(field,palette[id],0,-.22,0,90,.4,90);
 for(let k=-18;k<=18;k++){
  const bend=id===2?2*Math.sin((k-8)*.27):id===0?3*Math.sin(k*-.41):0;
  if(river){
   const x=stream280(k);
   const water=box3(field,0x378794,x,.003,k,2.6,.013,1.48);
   water.rotation.y=Math.atan(.78*Math.cos(k*.36));
   for(let i=0;i<3;i++)box3(field,k<0?0x76be97:0x9bd7cb,x-1+rnd()*2,.023,k+rnd()*.7,.075,.016,.25);
  }else{
   const width=id===2?4.45:2.05;
   post(field,path,bend,-.025,k,width*.68,.062).scale.z=1.54;
   if(id===2)for(const d of [-1,1])box3(field,0xaa7941,bend+d*.91,.02,k,.083,.015,1.12).rotation.y=Math.atan(.54*Math.cos((k-8)*.27));
  }
 }
 for(let k=0;k<480;k++){
  const x=rnd()*36-18,z=rnd()*36-18;
  if(Math.max(Math.abs(x),Math.abs(z))>13.8){
   if(k%2)tree(field,x,z,.83+rnd()*.65,k%4===1);
   else blob(field,night?0x434e57:snow?0xe3f4f6:0x6a7859,x,.12,z,1,1.3*rnd(),1);
  }else if((!river||Math.abs(stream280(z)-x)>1.6)&&Math.abs(x)>2.3){
   for(let b=0;b<3;b++)cone(field,snow?0xf5fbff:night?0x617976:k%8?0x607f40:0xf6cc58,x+.12*b,.08,z,.072,.14+rnd()*.17);
  }
 }
 // Stagger hedges and roofs beside the walking lines, with shadow pools for the terrain.
 for(let i=0;i<64;i++){
  const x=(i%2?1:-1)*(4.8+rnd()*8),z=rnd()*26-13;
  if(sites280[id].some(([a,b])=>Math.hypot(a-x,b-z)<3.1))continue;
  const r=.55+rnd()*.76;
  post(field,night?0x263d46:snow?0x99bacb:id===2?0x987639:0x547742,x,-.035,z,r*1.17,.081);
  if(Math.abs(x)>8.5||i%4===0){
   tree(field,x,z,r*.87,i%3===0);
   if(snow)cone(field,0xeaf6ff,x,1.65*r,z,.42*r,.91*r);
  }else{
   blob(field,river?0x567b63:night?0x354555:snow?0xbad1e0:0x739338,x,.11,z,.58,.4,.59);
   blob(field,snow?0xfafcff:night?0x45535a:0x8cab43,x+.42,.18,z+.2,.39,.4,.36);
   if(!snow)for(let b=0;b<4;b++)blob(field,night?0xa391ee:b%2?0xffe696:0xe56e53,x+rnd()*.63,.47,z+rnd()*.32,.074);
  }
 }
 for(let i=0;i<130;i++){
  const z=rnd()*24-12,x=(rnd()-.5)*4.2+(id===2?2*Math.sin((z-8)*.27):id===0?3*Math.sin(z*-.41):0);
  if(river&&Math.abs(x-stream280(z))<1.55)continue;
  blob(field,snow?0xebe9e6:night?0x706654:i%2?0xc89f6a:0xb78d54,x,.021,z,.03+rnd()*.11,.026,.048+rnd()*.085);
 }
 const buildings=[];
 const home=(x,z,c,inn=false)=>{
  const h=new T.Group();valeHouse280(h,0,0,c,inn);const obj=bake(h,false);
  obj.position.set(x,0,z);root3.add(obj);buildings.push(obj);
 };
 if(id===0){
  home(-3,3.7,0xae4534,true);home(3,-12.3,0x426870);
  for(let i=0;i<7;i++){const x=3+i*.62;post(field,0x4d4434,x,.035,2-i*.91,.16,.04).scale.z=.25}
  for(const x of [-2.5,2.5]){
   for(const k of [0,1,2])post(field,0x6b442a,x+k*(x>0?1:-1),.42,9,.082,.84);
   for(const y of [.28,.62])box3(field,0xa6723c,x+Math.sign(x),y,9,2.17,.12,.1);
   post(field,0xffca4a,x,.99,9,.16,.24);
  }
  box3(field,0xc5272e,7,.18,-4,1.12,.18,.6).rotation.y=.7;
 }else if(night){
  home(-7,-8.2,0x40455d,true);
  for(const x of [-10,-3,3,10]){
   post(field,0x827478,x,1,-10,.87,2);cone(field,0x49384b,x,2.61,-10,1.13,1.4);
   box3(field,0xffa856,x,1.45,-9.13,.14,.49,.12);
  }
  box3(field,0xe5c192,-7,.5,-6,1.24,1,.84);
  box3(field,0xfff3d0,-7,1.02,-6,.55,.05,.68);
  box3(field,0x3c7b96,0,.003,12.8,34,.028,3.6);
  for(let z=10;z<15;z+=.5)box3(field,0x955f35,0,.097,z,2,.13,.43);
 }else if(river){
  home(-1,-12.1,0x536544,true);
  for(const [x,z] of sites280[3].slice(0,2)){
   for(let k=0;k<7;k++)post(field,0x9fbd47,x+rnd()-.5,.23,z+rnd()-.5,.1,.52);
   post(field,0x76388c,x,.51,z,.24,.6);post(field,0xc89be0,x,.89,z,.13,.24);
  }
 }else if(id===2){
  for(const x of [-3,3]){post(field,0x664031,x,1.4,-11,.19,2.8);box3(field,0xa6412d,x+.48,2.55,-11,1,.64,.09)}
 }else{
  for(let x=-11;x<=11;x++)if(Math.abs(x)>1)box3(field,0x865c47,x,.82,6,.92,1.8,.68);
  for(const x of [-2,2]){post(field,0x78858e,x,1.25,6,1,2.5);cone(field,0x456381,x,3,6,1.3,1.65)}
 }
 root3.add(bake(field,false));
 const details=[];
 const add=(obj,x,z)=>{root3.add(obj);obj.position.set(x,0,z);details.push(obj);return obj};
 const marker=new T.Group();
 post(marker,0xffd55e,0,.064,0,.78,.033);
 post(marker,0x825735,0,.091,0,.66,.024);
 for(let i=0;i<4;i++)box3(marker,0xffefaa,.47*Math.sin(i*PI/2),.12,.47*Math.cos(i*PI/2),.15,.05,.15);
 const ring=add(bake(marker,false),0,0);
 const child=id===0?add(pawn('man',0xd64138),3,-10):null;
 if(id===0){
  const keeper=add(pawn('man',0x558c6b),-4,5.7);keeper.scale.setScalar(1.24);
 }
 const flakes=[];
 if(snow||river||night){
  const g=new T.Group();
  for(let i=0;i<90;i++)blob(g,snow?0xffffff:river?0xf4d37b:0xffab50,rnd()*22-11,rnd()*3,rnd()*27-13,.032);
  const air=add(bake(g,false),0,0);flakes.push(air);
 }
 const carts=id===2?v.carts.map((c,i)=>add(valeWagon280(i),c.x,c.z)):null;
 const walls=id===4?[-4,4].map(x=>{
  const g=new T.Group();
  for(let k=-2;k<=2;k++)box3(g,0x784225,k*.65,.57,0,.55,1.4,.24).rotation.x=.33;
  box3(g,0xb07636,0,.83,.21,3.74,.24,.22);
  return add(bake(g,false),x,1);
 }):null;
 const guardModels=new Map();
 return t=>{
  if(flakes.length)flakes[0].position.set(.57*Math.sin(t*.5),snow?1.5-(t*.64)%1.5:.19*Math.cos(t*1.6),.37*Math.sin(t));
  for(const h of buildings)h.visible=!(Math.abs(j.x-h.position.x)<2.45&&j.z<h.position.z+.6&&j.z>h.position.z-3.5);
  const next=nextVale280(j);
  ring.visible=!!next;
  if(next){ring.position.set(next.x,0,next.z);ring.scale.setScalar(1+Math.sin(t*4)*.09)}
  if(child){child.scale.setScalar(.82);child.position.set(v.nell.x,v.phase===4?.06*Math.abs(Math.sin(t*10)):0,v.nell.z);child.rotation.y=v.nell.face||0}
  if(walls)walls.forEach((w,i)=>w.visible=!!(v.bits&1<<i));
  if(carts)carts.forEach((obj,i)=>{
   const c=v.carts[i];obj.position.set(c.x,.04*Math.sin(t*8+i),c.z);obj.visible=c.hp>0;
  });
  for(const [n,model] of guardModels)if(!v.foes.includes(n))model.visible=false;
  for(const n of v.foes){
   let obj=guardModels.get(n);
   if(!obj){
    const g=new T.Group();
    const body=pawn(n.kind==='wolf'?'wolf':n.kind==='captain'?'boss':'foe',n.kind==='mage'?0x962bb3:0xb73223);
    body.scale.setScalar(n.kind==='captain'?1.62:1.27);g.add(body);
    const bar=box3(g,0xee5146,0,1.95,0,1,.14,.14);
    const pulse=post(g,0xc33329,0,.053,0,1.65,.019);
    if(night)for(let k=1;k<=16;k++){
     const side=k%2?1:-1,step=Math.ceil(k/2);
     box3(body,0xf0ad46,side*.303*step/body.scale.x,.045,.496*step/body.scale.x,.12,.031,.12);
    }
    g.userData={body,bar,pulse};obj=add(g,n.x,n.z);guardModels.set(n,g);
   }
   obj.visible=n.hp>0;
   if(!n.hp)continue;
   const {body,bar,pulse}=obj.userData;
   obj.position.set(n.x,0,n.z);body.rotation.y=n.angle;body.rotation.x=n.wind?-.26:0;
   bar.scale.x=n.hp/n.max;bar.visible=n.kind!=='mage'||v.phase===3;
   pulse.visible=n.wind>0;
   if(pulse.visible){const f=n.kind==='mage'?4.1:1.65;pulse.scale.x=pulse.scale.z=f*(1-.42*n.wind)}
  }
 };
}
