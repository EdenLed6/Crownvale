'use strict';
// A trophy permanently shortens this opponent's reaction cooldown on future runs.
const rivals41={
 pack:{name:'Pack leader',move:'Pounce',second:'Claw',act:'Snare',hint:'Pin the wolf',cd:6,prize:'Thorn claw',bonus:'+4 food'},
 pale:{name:'Pale King',move:'Moon rush',second:'Ghost pack',act:'Decoy',hint:'Turn his rush',cd:6,prize:'Moonfang',bonus:'+1 tonic'},
 alchemist:{name:'Veil brewer',move:'Venom',second:'Spill',act:'Distill',hint:'Drink the mist',cd:7,prize:'Glass heart',bonus:'+2 ink'},
 quarry:{name:'Stoneheart',move:'Cave-in',second:'Fault line',act:'Fracture',hint:'Break the shell',cd:6,prize:'Deep crystal',bonus:'+2 ore'},
 fire:{name:'Cinder mage',move:'Fire ring',second:'Flash fire',act:'Reflect',hint:'Catch a spark',cd:5,prize:'Forge spark',bonus:'+1 bar'},
 captain:{name:'Orrek',move:'Great cleave',second:'Backswing',act:'Disarm',hint:'Stop his combo',cd:6,prize:'Iron oath',bonus:'+2 bars'}
};
const marks41={
 pack:'M3 4l4 7 5-8 5 8 4-7M3 4v12l9 5 9-5V4M6 13l6 4 6-4',
 pale:'M12 2c-11 4-8 18 0 20-5-6-4-14 0-20zM17 6l1 4 4 1-4 1-1 4-1-4-4-1 4-1z',
 alchemist:'M8 3h8M10 3v6L4 19l1 2h14l1-2-6-10V3M8 14h8M12 17h1',
 quarry:'M3 12l5-8h8l5 8-4 8H7zM14 5l-5 7h6l-5 8',
 fire:'M3 11h13m-5-5 5 5-5 5M20 3v18M5 6l2-3M5 16l2 3',
 captain:'M5 18L18 3l3 1-1 4L8 20M3 14l7 7M6 18l-3 3M17 14l4 5M20 13l-5 7'
};
const furyMoves41={pack:'Maul',pale:'Ice rush',alchemist:'Toxic cloud',quarry:'Collapse',fire:'Ash ring',captain:'Axe storm'};
function vaultHealth41(id,n){
 if(id>0&&n)n.hp=n.max=[0,216,294,362][id];
}
function bossKind41(j,n){
 if(!j?.rooms||j.saga||!n||n.heroType!=null||n.beast||!enemy(n))return '';
 if(j.room==='lair'&&n.elite)return j.id===0?n.legend?'pale':'pack':j.id===3?'captain':'';
 if(j.room==='vault')return ['','alchemist','quarry','fire'][j.id]||'';
 return '';
}
const bossName41=(j,n)=>rivals41[bossKind41(j,n)]?.name||'';
function bossReceipt41(j,n){
 const b=rivals41[bossKind41(j,n)];
 return b&&n.done&&n.duel?.first?' · '+b.prize+' · '+b.bonus+' · '+b.act+' -1s':'';
}
function bossPrize41(s,n){
 const kind=bossKind41(s.journey,n);
 if(!kind)return;
 if(n.duel)delete n.duel.aim;
 const trophies=s.trophies41??=[];
 if(trophies.includes(kind))return;
 trophies.push(kind);
 (n.duel??={cd:0}).first=true;
 if(kind==='pack')loot(s,cost(0,0,4,0),0);
 else if(kind==='pale')s.potion++;
 else if(s.domain){
  if(kind==='alchemist')s.domain.ink+=2;
  else if(kind==='quarry')s.domain.ore+=2;
  else s.domain.bars+=kind==='fire'?1:2;
 }
}
// Store the actual attack footprint once. Movement and a phase change never
// retarget a visible warning. Each ellipse uses the attacker's local axes.
function bossWind41(j,n){
 const kind=bossKind41(j,n),spec=rivals41[kind];
 if(!spec)return;
 const fx=j.x-n.x,fz=j.z-n.z,l=Math.hypot(fx,fz);
 const dx=l>.001?fx/l:0,dz=l>.001?fz/l:1;
 const d=n.duel??={cd:0},aim=d.aim=[],rage=!!n.enraged,follow=n.follow;
 const mark=(x,z,w,h,hole=0)=>aim.push({x,z,w,h,hole,dx,dz});
 const lane=(offset,length,width)=>mark(n.x+dx*length/2+dz*offset,n.z+dz*length/2-dx*offset,width,length/2+.48);
 n.moveName=follow?spec.second:rage?furyMoves41[kind]:spec.move;
 n.face=Math.atan2(dx,dz);
 n.chain=!follow&&(rage||kind==='captain'||kind==='pale'||kind==='pack'&&n.cycle%2===1);
 // A counter opens one fifth into the tell. The first pounce allows 1.2s,
 // the visibly enraged pounce 0.9s. Never shorten an assisted warning.
 const assisted=typeof state!=='undefined'&&state.journey===j&&state.hero?.assist;
 n.wind=n.windTotal=follow?1.12:kind==='pack'?(rage&&!assisted?1.125:1.5):rage?1.26:1.55;
 switch(kind){
  case 'pack':
   if(follow)mark(n.x,n.z,2.45,2.45);
   else lane(0,4.9,rage?1.38:1.04);
   break;
  case 'pale':
   lane(0,6.1,follow?.86:1.15);
   if(follow||rage)for(const side of [-1,1])lane(side*2.54,5.7,.86);
   break;
  case 'alchemist':
   mark(j.x,j.z,1.25,1.25);
   if(rage)for(const side of [-1,1])mark(j.x+side*dz*2.05,j.z-side*dx*2.05,1.18,1.18);
   break;
  case 'quarry':
   if(follow)lane(0,5.35,1.61);
   else mark(j.x,j.z,rage?2.25:1.8,rage?2.25:1.8);
   break;
  case 'fire':
   if(follow)mark(n.x,n.z,2.37,2.37);
   else mark(n.x,n.z,4.2,4.2,.22);
   break;
  case 'captain':
   if(follow)mark(n.x,n.z,3.12,3.12);
   else mark(n.x+dx*1.35,n.z+dz*1.35,rage?3.6:3,1.94);
 }
}
function bossPursue41(j,n,dist,dt){
 const kind=bossKind41(j,n);
 const reach=kind==='alchemist'||kind==='quarry'?7:kind==='fire'?3.8:kind==='pale'?3.7:2.12;
 if(dist<=reach){
  if(!n.rest)windUp(j,n);
  return;
 }
 const speed=kind==='pale'?3.45:kind==='captain'?2.24:2.68;
 moveTo(n,j.x-n.x,j.z-n.z,dt*speed*(n.slow>0?.4:1));
}
function bossThreat41(j,n){
 return n.duel.aim.some(a=>{
  const x=j.x-a.x,z=j.z-a.z;
  const q=((x*a.dz-z*a.dx)/a.w)**2+((x*a.dx+z*a.dz)/a.h)**2;
  return q<1&&q>=a.hole*a.hole;
 });
}
function bossImpact41(j,n,landed){
 const d=n.duel,kind=bossKind41(j,n),aim=d.aim?.[0];
 if(!landed&&aim&&!n.follow&&j.hp>0&&(typeof clearRoom10!=='function'||clearRoom10(j,n))){
  const cloud=dist(j,aim),inside=bossThreat41(j,n);
  // A perfect dodge alone is not a near miss. Reward the actual safe ground.
  if(kind==='alchemist'&&!inside&&cloud>=aim.w&&cloud<aim.w+.95&&d.cd>0){
   d.cd=0;footwork11(j,'Distill ready');
  }else if(kind==='quarry'&&!inside&&dist(n,aim)<aim.w){
   d.exposed=2.6;n.chain=false;footwork11(j,'Shell cracked · +50%');
  }else if(kind==='fire'&&cloud<aim.w*aim.hole){
   d.spark=3.2;footwork11(j,'Fire charged');
  }
 }
 delete d.aim;
 if(!landed&&kind==='captain')d.exposed=1.15;
}
function footwork11(j,msg){
 if(typeof state==='undefined'||state.journey!==j||typeof hud==='undefined'||!modal.hidden)return;
 toast(msg);soundCue('counter10');pulse9(true);
}
function bossTick41(n,dt){
 const d=n.duel;
 d.cd=Math.max(0,d.cd-dt);
 if(d.exposed>0)d.exposed=Math.max(0,d.exposed-dt);
 if(d.spark>0)d.spark=Math.max(0,d.spark-dt);
}
function bossDamage41(s,n,damage){
 const kind=bossKind41(s.journey,n);
 if(!kind)return damage;
 if(kind==='captain'&&n.follow&&n.wind&&n.duel?.exposed>0&&s.journey.counter>0){
  n.follow=n.chain=false;n.rest=1.9;n.wind=0;delete n.duel.aim;
  footwork11(s.journey,'Backswing stopped');
 }
 if(n.duel?.spark>0){n.duel.spark=0;return damage+n.damage}
 if(n.duel?.exposed>0)return Math.ceil(damage*1.5);
 if(kind==='quarry'&&n.wind&&!(s.journey.counter>0))return Math.ceil(damage*.65);
 return damage;
}
function reactionReady41(n){
 return !!(n?.duel?.aim&&n.wind>0&&!n.duel.cd&&n.wind<=n.windTotal*.8);
}
function react41(s,n){
 const j=s.journey,kind=bossKind41(j,n);
 if(!kind||j.hp<=0||j.road||n.done||!j.nodes.includes(n)||!reactionReady41(n)||typeof clearRoom10==='function'&&!clearRoom10(j,n))return '';
 const d=n.duel;
 d.cd=rivals41[kind].cd-(s.trophies41?.includes(kind)?1:0);
 n.wind=0;n.follow=n.chain=false;delete d.aim;
 j.cool=0;j.swing=.18;n.hit=.16;n.rest=.9;
 switch(kind){
  case 'pack':n.rest=2.3;n.slow=3.6;return 'Pinned · Strike now';
  case 'pale':j.counter=2.1;d.exposed=1.65;n.rest=1.65;return 'Decoy · Counter now';
  case 'alchemist':{
   const gain=Math.max(0,Math.min(health(s)-j.hp,Math.ceil(health(s)*.13)));
   j.hp+=gain;return gain?'Distilled · +'+gain+' HP':'Mist cleared';
  }
  case 'quarry':d.exposed=3.1;n.rest=1.65;return 'Shell broken · +50% damage';
  case 'fire':d.spark=3.2;return 'Next hit · +'+n.damage+' fire';
  case 'captain':n.rest=2.55;j.counter=2.35;return 'Disarmed · Counter now';
 }
}
function bossAction41(a){
 if(a==='takeDodge11'){
  const j=state.journey;
  if(!modal.hidden&&modal.querySelector('[data-do="takeDodge11"]')?.owner11===j&&canTakeDodge11(j)&&evade(j,null)){
   closePanel();goal=null;tone(244,.23,'triangle');save();fieldHUD();
  }
  return true;
 }
 if(a.startsWith('bond43:')&&typeof chooseBond43==='function'){
  if(!modal.hidden&&hrPage.view==='relics'&&!hrPage.site&&chooseBond43(state,a)){
   save();screen();relicPanel42();
  }
  return true;
 }
 if(a!=='bossSkill41')return false;
 const j=state.journey;
 if(!modal.hidden||!j?.rooms)return true;
 const n=threat(j),kind=bossKind41(j,n);
 if(!kind)return true;
 const msg=react41(state,n);
 if(msg){soundCue('counter10');pulse9(true);toast(msg);save();fieldHUD()}
 else if(!n.duel?.cd)toast(rivals41[kind].hint+' · Tap when lit');
 return true;
}
function bossHUD41(j){
 const n=j.rooms&&!j.saga&&j.hp>0?threat(j):null,kind=bossKind41(j,n);
 let button=hud.querySelector('.bossAct41');
 if(!kind){
  if(button){button.remove();watchControls()}
  return;
 }
 const spec=rivals41[kind];
 if(!button){
  const crest='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+marks41[kind]+'"/></svg>';
  hud.insertAdjacentHTML('beforeend',btn('bossSkill41','<b></b>'+crest+'<span></span>','bossAct41 smallframe',spec.act+' · '+spec.hint));
  button=hud.querySelector('.bossAct41');
  watchControls();
 }
 const ready=reactionReady41(n)&&clearRoom10(j,n),cd=n.duel?.cd||0;
 const fill=n.wind?Math.ceil(100*n.wind/n.windTotal):0;
 if(fill!==button.remaining10){
  button.remaining10=fill;button.style.setProperty('--wind10',fill+'%');
 }
 button.classList.toggle('ready',ready);
 button.classList.toggle('fury',!!n.enraged);
 const line=button.firstChild,sub=button.lastChild;
 const title=spec.act;
 const alternative=n.wind&&!n.follow&&({alchemist:'Skim',quarry:'Bait',fire:'Center',captain:'Dodge'})[kind];
 const detail=cd?(alternative?alternative+' · ':'')+Math.ceil(cd)+'s':ready?'Tap now':'When lit';
 if(line.textContent!==title)line.textContent=title;
 if(sub.textContent!==detail)sub.textContent=detail;
}
function validBoss41(s){
 const t=s?.trophies41;
 if(t!==undefined&&(!Array.isArray(t)||t.length>6||new Set(t).size!==t.length||!t.every(k=>typeof k==='string'&&Object.hasOwn(rivals41,k))))return false;
 const j=s?.journey;
 if(!j)return true;
 if(j.result10!==undefined&&!['triumph','coronation'].includes(j.result10))return false;
 const valid=n=>{
  const d=n?.duel;
  if(d===undefined)return true;
  const timer=x=>Number.isFinite(x)&&x>=0&&x<=7;
  if(!d||!timer(d.cd)||d.spark!==undefined&&!timer(d.spark)||d.exposed!==undefined&&!timer(d.exposed)||d.first!==undefined&&typeof d.first!=='boolean')return false;
  if(d.aim===undefined)return true;
  return Array.isArray(d.aim)&&d.aim.length>0&&d.aim.length<=3&&d.aim.every(a=>a&&[a.x,a.z,a.w,a.h,a.dx,a.dz].every(x=>Number.isFinite(x)&&Math.abs(x)<=24)&&a.w>0&&a.h>0&&(a.hole===0||a.hole===.22)&&Math.abs(Math.hypot(a.dx,a.dz)-1)<.001);
 };
 return Array.isArray(j.nodes)&&j.nodes.every(valid)&&Object.values(j.rooms||{}).every(r=>Array.isArray(r?.nodes)&&r.nodes.every(valid));
}
function bossModel41(j,n){
 const kind=bossKind41(j,n);
 if(kind==='captain')return pawn('boss',0xb63225,n);
 const p=new T.Group();
 if(kind==='pack'||kind==='pale'){
  const pale=kind==='pale',metal=pale?0xffcc64:0xbe7449;
  const wolf=pawn('wolf',pale?0xfff9ea:0x695362,n);
  post(p,metal,0,.68,.375,.343,.086);
  if(pale){
   post(p,metal,0,.925,.473,.229,.08);
   for(let i=-2;i<=2;i++)cone(p,i?0x8ae2ff:metal,i*.1,1.027,.602-.033*i*i,.069,.46-.084*Math.abs(i));
   blob(p,0x4ceaff,0,.93,.697,.065);
  }else for(let i=-1;i<2;i++)cone(p,0xffdeae,i*.158,.855,.041,.08,.409).rotation.x=-.57;
  wolf.add(bake(p,false));return wolf;
 }
 if(kind==='quarry'){
  blob(p,0x536778,0,.69,0,.5,.55,.355);
  box3(p,0x3d454d,0,1.1,0,.46,.45,.465).rotation.x=.18;
  box3(p,0x8bfcff,0,1.09,.237,.34,.077,.03);
  for(const d of [-1,1]){
   blob(p,0x607d8c,d*.236,.223,0,.24,.32,.29);
   blob(p,0x8795a3,d*.463,.836,0,.301,.301,.327);
   blob(p,0x475460,d*.59,.467,.145,.261,.281,.307);
   cone(p,0x8bfcff,d*.475,1.116,0,.169,.617).rotation.z=-.312*d;
  }
  box3(p,0x77eceb,0,.739,.348,.185,.185,.054).rotation.z=PI/4;
 }else{
  const mage=kind==='fire',cloth=mage?0x9d2430:0x245040,accent=mage?0xff8f26:0xacff62;
  cone(p,cloth,0,.54,0,.423,1.05);
  blob(p,cloth,0,.812,0,.365,.253,.241);
  post(p,0xd59954,0,.524,0,.259,.074);
  blob(p,0x24182c,0,1.026,.03,.238,.231,.241);
  if(mage)for(const d of [-1,1])cone(p,accent,d*.149,1.237,0,.112,.51).rotation.z=-d*.54;
  else{
   cone(p,0x153b35,0,1.252,0,.364,.519);
   cone(p,0xe7d594,0,.975,.32,.093,.273).rotation.x=1.2;
  }
  for(const d of [-1,1]){
   blob(p,accent,d*.103,1.073,.231,.064,.049,.051);
   blob(p,cloth,d*.356,.742,.067,.173,.14,.232);
  }
  post(p,0xc28c50,.449,.677,.237,.046,1.299);
  blob(p,accent,.449,1.282,.237,.156,.189,.156);
  if(mage)cone(p,0xffdb6a,.449,1.434,.237,.108,.365);
  else{
   blob(p,0x97f645,-.394,.71,.318,.151);
   post(p,0xf0d266,-.394,.856,.318,.069,.127);
  }
 }
 return bake(p,false);
}
// Reuse immutable geometry. Keep all markers attached to this scene so room
// rebuilds discard them, including an interrupted or newly resolved warning.
let halo41,edge11;
function bossPose41(n,ring){
 let marks=ring.userData.aim41;
 if(marks)marks.visible=false;
 if(!ring.visible||!n.duel?.aim)return;
 ring.visible=false;
 if(!marks){
  marks=ring.userData.aim41=new T.Group();root3.add(marks);
  halo41??=new T.RingGeometry(.22,1,44);
 }
 marks.visible=true;
 const aim=n.duel.aim;
 while(marks.children.length<aim.length){
  const mark=new T.Mesh(dangerGeo,warnMat);
  mark.rotation.order='YXZ';mark.rotation.x=-PI/2;
  mark.add(new T.Mesh(outlineGeo,warningEdge),new T.Mesh(outlineGeo,warningEdge));
  edge11??=new T.MeshBasicMaterial({color:0xa7ffdf,transparent:true,depthWrite:false});
  mark.add(new T.Mesh(outlineGeo,edge11));
  marks.add(mark);
 }
 for(let i=0;i<marks.children.length;i++){
  const m=marks.children[i],a=aim[i];
  m.visible=!!a;
  if(!a)continue;
  m.geometry=a.hole?halo41:dangerGeo;
  m.position.set(a.x,ring.position.y,a.z);
  m.rotation.y=Math.atan2(a.dx,a.dz);
  m.scale.set(a.w,a.h,1);
  m.children[1].scale.setScalar(1-(1-a.hole)*(n.wind/n.windTotal));
  const edge=m.children[2],kind=bossKind41(state.journey,n);
  edge.visible=!i&&!n.follow&&(kind==='fire'||kind==='alchemist'&&n.duel.cd>0||kind==='quarry'&&dist(n,a)<a.w);
  if(edge.visible){
   edge.position.z=.004;
   edge.scale.setScalar(kind==='fire'?a.hole:kind==='alchemist'?1+.95/a.w:1.05);
  }
 }
}
