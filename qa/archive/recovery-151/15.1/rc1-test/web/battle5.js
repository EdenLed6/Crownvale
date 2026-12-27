'use strict';
// Timers run on the expedition clock. Only one foe can carry the oil mark or the pack order.
const battleTimers5=['lock','brace','veil','coat','oil','ride','snare','hunt','fire'];
const battleEnabled5=j=>!!j&&!j.road&&!j.deep6?.below&&j.hp>0;
const trained5=(s,name)=>typeof skill5==='function'&&skill5(s,name);
const wearing5=(s,name)=>typeof legend5==='function'&&legend5(s,name);
const battleRoom5=j=>String(j.room??'');
const tactics5=j=>j?.battle5?.room===battleRoom5(j)?j.battle5:null;
const mountPace5=j=>j.mission8?.fuse&&typeof goal!=='undefined'&&goal?.escape9?1.45:tactics5(j)?.ride>0?1.35:1;
const phaseDodge5=j=>typeof state!=='undefined'&&state?.journey===j&&wearing5(state,'boots');
function validBattle5(s){
 const b=s.journey?.battle5;
 if(b===undefined)return true;
 return !!b&&typeof b==='object'&&!Array.isArray(b)&&typeof b.room==='string'&&b.room.length<=48&&
  battleTimers5.every(k=>Number.isFinite(b[k])&&b[k]>=0&&b[k]<=12)&&
  ['oilId','huntId'].every(k=>Number.isInteger(b[k])&&b[k]>=-1&&b[k]<1024)&&
  ['x','z','lastX','lastZ','angle','run'].every(k=>Number.isFinite(b[k])&&Math.abs(b[k])<=96)&&b.run>=0&&b.run<=3;
}
function setupBattle5(j){
 if(!tactics5(j))j.battle5={room:battleRoom5(j),x:j.x,z:j.z,lastX:j.x,lastZ:j.z,run:0,angle:0,oilId:-1,huntId:-1,
  lock:0,brace:0,veil:0,coat:0,oil:0,ride:0,snare:0,hunt:0,fire:0};
 return j.battle5;
}
const battleFoe5=(j,n)=>n&&enemy(n)&&!n.done&&(!n.legend||j.tracked)&&(!j.wild||inSight(j,n));
const captain5=n=>n.t==='boss'||n.legend||n.beast?.boss>=0||n.heroBoss!=null;
function packMate5(j,n){
 if(!(j.tier>=3)||n.open>0||n.slow>0||!n.beast||!(n.wind>0||captain5(n)))return;
 return j.nodes.find(q=>q!==n&&q.beast&&!(q.slow>0||q.open>0||q.wind>0)&&dist(q,n)<3.9&&battleFoe5(j,q));
}
function rallyForce5(j,n){
 return n.beast.phase===3&&packMate5(j,n)?Math.ceil(n.force*1.25):n.force;
}
function commands5(s){
 const j=s.journey,b=tactics5(j),pack=wearing5(s,'horn')||trained5(s,'Beastmaster')||s.saga?.followers?.some(v=>v>=0);
 const mount=!j.rooms&&!j.under43&&lvl(s,'stable')>0;
 return [
  ['brace','shield','Brace',15,'Block facing foe',!b?.brace],
  ['snare','anvil','Snare',24,'Trap underfoot',!b?.snare],
  ['veil','map','Vanish',27,'Ambush on hit',!b?.veil&&!b?.ride],
  ['coat','fire','Oil',22,trained5(s,'Elementalist')?'Ignite on hit':'Hit twice to ignite',!b?.coat],
  ['hunt','wolf',wearing5(s,'horn')?'Wolf':'Hunt',30,pack?'Distract a foe':'Needs ally or horn',pack&&!b?.hunt],
  ['ride','horse','Ride',32,j.rooms||j.under43?'Outdoors only':mount?'Charge after 3 m':'Needs stable',mount&&!b?.ride]
 ];
}
function battleOrder5(s,key,n){
 const j=s.journey;
 if(!battleEnabled5(j)||tactics5(j)?.lock>0)return false;
 const entry=commands5(s).find(c=>c[0]===key);
 if(!entry||!entry[5])return false;
 const mana=j.stamina??heroStats(s).stamina;
 if(mana<entry[3]||n&&(!j.nodes.includes(n)||!battleFoe5(j,n))||key==='hunt'&&(!n||dist(j,n)>7))return false;
 const b=setupBattle5(j);
 j.stamina=mana-entry[3];b.lock=1.4;
 switch(key){
  case 'brace':
   b.angle=n?Math.atan2(n.x-j.x,n.z-j.z):j.face||0;
   b.brace=trained5(s,'Knight')?2.2:1.55;j.face=b.angle;break;
  case 'snare':b.x=j.x;b.z=j.z;b.snare=trained5(s,'Engineer')?12:8;break;
  case 'veil':b.veil=trained5(s,'Ranger')?7:4;break;
  case 'coat':b.coat=10;break;
  case 'hunt':
   b.huntId=j.nodes.indexOf(n);b.hunt=trained5(s,'Beastmaster')?6:3;
   n.open=Math.max(n.open||0,b.hunt);n.slow=Math.max(n.slow||0,b.hunt);break;
  case 'ride':b.ride=10;b.veil=0;b.lastX=j.x;b.lastZ=j.z;b.run=0;break;
 }
 return true;
}
function willIntercept5(s,n,impact){
 const j=s.journey,b=tactics5(j);
 if(!b?.brace||b.brace<impact)return false;
 const bearing=Math.atan2(n.x-j.x,n.z-j.z);
 return Math.cos(bearing-b.angle)>=(trained5(s,'Knight')?0:.5);
}
function intercept5(s,n,impact){
 if(!willIntercept5(s,n,impact))return false;
 const b=tactics5(s.journey);
 b.brace=0;
 if(wearing5(s,'shield'))b.fire=6;
 n.open=Math.max(n.open||0,trained5(s,'Knight')?3:1.55);
 if(trained5(s,'Knight'))n.shell=0;
 return true;
}
function unaware5(j,n,d){
 const b=tactics5(j);
 if(!b||captain5(n))return false;
 if(b.veil>0&&d>1.3)return true;
 return b.hunt>0&&j.nodes[b.huntId]===n;
}
function coatTonic5(s){
 if(trained5(s,'Alchemist')&&battleEnabled5(s.journey))setupBattle5(s.journey).coat=10;
}
function strikeBattle5(s,n,dmg,weapon){
 const j=s.journey,b=tactics5(j);
 let bonus=0;
 if(typeof schoolBonus7==='function'&&dmg>1&&selected7(s)>=0)bonus+=schoolBonus7(s,n,weapon,{
  ambush:b?.veil>0,charge:b?.ride>0&&b.run>=3,oil:b?.coat>0||b?.oil>0&&j.nodes[b.oilId]===n
 });
 if(trained5(s,'Assassin')&&Number.isFinite(n.face)&&Math.cos(Math.atan2(j.x-n.x,j.z-n.z)-n.face)<-.6)bonus+=.55;
 if(b){
  if(b.veil>0){bonus+=weapon===3&&trained5(s,'Ranger')?.9:.5;b.veil=0}
  if(b.ride>0&&b.run>=3){bonus+=.65;b.run=0}
  if(b.fire>0){bonus+=.6;b.fire=0}
  const oiled=b.oil>0&&j.nodes[b.oilId]===n;
  const coated=b.coat>0;
  if(coated){b.coat=0;b.oil=6;b.oilId=j.nodes.indexOf(n)}
  if(oiled||coated&&trained5(s,'Elementalist')){
   bonus+=trained5(s,'Elementalist')?.85:.65;
   if(n.slow>0)bonus+=.45;
   b.oil=0;
  }
 }
 if(packMate5(j,n))bonus-=.28;
 if(j.formation7)bonus+=readStrike7(s,n,bonus>.25);
 return dmg<=1?dmg:Math.max(1,Math.round(dmg*(1+bonus)));
}
function tickBattle5(s,dt,hurt){
 const j=s.journey,b=tactics5(j);
 if(j.combat7)schoolTick7(j,dt);
 if(!b){delete j.battle5;return}
 if(hurt>0){b.run=0;b.veil=0}
 if(b.ride>0){
  if(j.walk&&!hurt)b.run=Math.min(3,b.run+Math.min(dt*8,Math.hypot(j.x-b.lastX,j.z-b.lastZ)));
  b.lastX=j.x;b.lastZ=j.z;
 }
 if(b.snare>0){
  const n=j.nodes.find(q=>battleFoe5(j,q)&&dist(q,b)<=1.55&&(!j.grid||bestiarySight({...j,x:b.x,z:b.z},q)));
  if(n){
   const strong=trained5(s,'Engineer');
   n.slow=Math.max(n.slow||0,strong?6:3.5);n.open=Math.max(n.open||0,strong?4:2);
   if(strong)n.shell=0;
   b.snare=0;
  }
 }
 if(b.hunt>0&&!battleFoe5(j,j.nodes[b.huntId]))b.hunt=0;
 for(const k of battleTimers5)b[k]=Math.max(0,b[k]-dt);
}


function incoming151(s){
 const j=s.journey;
 if(!battleEnabled5(j))return;
 let first;
 for(const n of j.nodes){
  if(!(n.wind>0)||first&&first.wind<=n.wind||j.immune>=n.wind||j.guard>=n.wind)continue;
  if(battleFoe5(j,n)&&threatened(j,n)&&!willIntercept5(s,n,n.wind))first=n;
 }
 return first;
}
function canBrace151(s,n){
 const j=s.journey,b=tactics5(j);
 return !!n&&n.wind<=(trained5(s,'Knight')?2.2:1.55)&&!b?.lock&&!b?.brace&&(j.stamina??heroStats(s).stamina)>=15;
}
function planButton5(s){
 if(!battleEnabled5(s.journey))return '';
 return btn('hr:skills151',icon('sword')+'<span>Skills</span>','skills151 smallframe','Combat skills and styles')+
  '<button type="button" data-do="hr:guard151" class="guard151 smallframe" aria-label="Brace for 15 stamina" hidden>Brace<b>⚡15</b></button>'+
  btn('hr:plan5','<b>Ⅱ</b><span>Pause</span>','tactics5 smallframe','Pause expedition')+(typeof jobButton9==='function'?jobButton9(s.journey):'');
}
function planVitals5(s,alert=incoming151(s)){
 const j=s.journey,b=tactics5(j),label=document.querySelector('.tactics5 span');
 if(!label)return;
 const guard=document.querySelector('.guard151');
 if(guard&&guard.hidden===canBrace151(s,alert))guard.hidden=!guard.hidden;
 // Badge writes are sparse. Avoid ally lookups for off-screen and ordinary foes.
 const occupied=[];
 if(typeof pinList!=='undefined')for(const {el,n,hit} of pinList){
  if(!hit||el.hidden||n.done)continue;
  const role=j.formation7?formationBadge7(j,n):'';
  const badge=role?role:b?.oil&&j.nodes[b.oilId]===n?'Ignite':b?.hunt&&j.nodes[b.huntId]===n?'Hunt':n.slow>0&&n.open>0?'Exposed':
   n.beast&&(n.wind||captain5(n))&&dist(j,n)<9&&packMate5(j,n)?n.beast.phase===3?'Rally!':'Linked':'';
  if(badge){if(el.dataset.mark5!==badge)el.dataset.mark5=badge}
  else if(el.dataset.mark5)delete el.dataset.mark5;
  const x=el._px42,y=el._py42,half=el._half43||64;
  if(!Number.isFinite(x+y)||x<0||y<0||x>innerWidth||y>innerHeight)continue;
  let top=y;
  for(let layer=0;layer<3;layer++){
   let limit=top;
   for(const pin of occupied){
    if(Math.abs(x-pin.x)<half+pin.half&&top>pin.y-pin.h&&top-(badge?48:29)<pin.y)limit=Math.min(limit,pin.y-pin.h);
   }
   if(top===limit)break;
   top=limit;
  }
  const offset=Math.max(-99,Math.round(top-y));
  if(el._offset5!==offset){el._offset5=offset;el.style.marginTop=offset+'px'}
  occupied.push({x,y:y+offset,half,h:badge?48:29});
 }
 const text=b?.brace?'Block':b?.run===3&&b.ride?'Charge':b?.fire?'Flame':b?.veil?'Hidden':b?.hunt?'Hunt':b?.coat?'Oil':b?.oil?'Ignite':b?.snare?'Trap':b?.ride?'Ride':'Pause';
 const lit=typeof badgeStyle7==='function'?badgeStyle7(s,label):'';
 const action=lit&&text==='Pause'?lit:text;
 if(label.textContent!==action)label.textContent=action;
}
const safeName5=t=>String(t).replace(/[<>&"']/g,'');
function planAction5(s,op,value){
 if(op==='jobs9'&&typeof jobOffers9==='function'){jobOffers9(s);return true}
 if(op==='guard151'){
  const foe=incoming151(s);
  if(modal.hidden&&canBrace151(s,foe)&&battleOrder5(s,'brace',foe)){fieldHUD();save()}
  return true;
 }
 if(!['plan5','aim5','order5','skills151'].includes(op))return false;
 const j=s.journey,menu=modal.querySelector('.orders5');
 const starting=op==='plan5'||op==='skills151',quick=starting?op==='skills151':menu?.classList.contains('skillBook151');
 if(!battleEnabled5(j)||(starting?!modal.hidden:!menu))return true;
 if(op==='order5'){
  const n=j.nodes[Number(menu.dataset.foe)];
  if(battleOrder5(s,value,n)){closePanel();fieldHUD();save()}
  return true;
 }
 const b=tactics5(j),mana=Math.floor(j.stamina??heroStats(s).stamina);
 const targets=j.nodes.filter(n=>battleFoe5(j,n)&&dist(j,n)<=9)
  .sort((a,c)=>(a.wind||20+dist(j,a))-(c.wind||20+dist(j,c))).slice(0,3);
 const focus=op==='aim5'?j.nodes[Number(value)]:targets[0];
 if(op==='aim5'&&!targets.includes(focus))return true;
 let h='<div class="orders5'+(quick?' skillBook151':'')+'" data-foe="'+j.nodes.indexOf(focus)+'"><div class="pause5"><span>'+j.hp+' / '+health(s)+' HP</span><b>'+mana+' stamina</b></div>';
 if(focus){
  h+='<div class="aim5">'+targets.map(n=>{
   const name=safeName5(n.heroName||n.t),stat=n.wind>0?n.wind.toFixed(1)+'s':dist(j,n).toFixed(1)+' m';
   return btn('hr:aim5:'+j.nodes.indexOf(n),'<b>'+name+'</b><small>'+stat+'</small>',n===focus?'chosen5':'',name+' '+stat);
  }).join('')+'</div>';
  const pair=packMate5(j,focus),scholar=trained5(s,'Scholar');
  const tell=focus.wind>0?safeName5(focus.moveName||'Strike')+' in '+focus.wind.toFixed(1)+'s':'HP '+focus.hp+'/'+focus.max;
  const lesson=j.trial9&&j.nodes[j.trial9.index]===focus&&typeof trialTips9!=='undefined'?trialTips9[j.trial9.kind]:
   j.formation7?readHint7(j,focus):'';
  const tactical=lesson?lesson:pair?(focus.beast.phase===3?'Rally +25% · Snare to break':'Linked guard · Snare to break'):b?.oil&&j.nodes[b.oilId]===focus?'Oiled · Strike to ignite':focus.open>0?'Exposed · Strike':focus.beast?.phase===3?'Last stand · Brace or evade':'Face to block';
  h+='<div class="foe5"><b>'+safeName5(focus.heroName||focus.t)+'</b> · '+tell+' · '+tactical+(scholar?' · '+(focus.beast?safeName5(bestiaryPlan(focus.beast).mode)+' · ':'')+(focus.wind>0&&focus.beast?rallyForce5(j,focus):focus.wind>0?focus.force||focus.damage:focus.damage)+' power':'')+'</div>';
 }
 if(quick&&typeof rank9==='function'){
  const w=heroWeapon(s),rank=rank9(s,w),marks=s.shell9?.stars[w]||0;
  const next=ranks9[rank+1],style=styles9[w]?.[s.shell9?.choices[w]]?.[0];
  h+='<details class="mastery151"><summary>'+icon(heroWeapons[w][1])+heroWeapons[w][0]+' mastery<b>'+(next?marks+'/'+next:'★ '+rank)+'</b></summary>'+
   '<p>'+(style?style+' · ':'')+'Win a fight, clear the objective and return for +1 mark. Choose weapon traits in Hero.</p></details>';
 }
 if(typeof paths7==='function')h+=paths7(s,!!menu?.querySelector('.school7[open]'));
 h+='<details class="skills91"'+(quick||menu?.querySelector('.skills91[open]')?' open':'')+'><summary>'+icon('shield')+'Combat actions</summary><div class="options5">';
 for(const [id,pic,name,cost,hint,ok] of commands5(s)){
  const label=id==='hunt'&&ok&&(!focus||dist(j,focus)>7)?'Needs foe in 7 m':hint;
  const tag=b?.[id]>0?Math.ceil(b[id])+'s':'⚡'+cost;
  const muted=!ok||b?.lock>0||mana<cost||label!==hint;
  h+=btn('hr:order5:'+id,(id==='ride'?'<i class="steed5">♞</i>':icon(pic))+'<strong>'+name+'</strong><b>'+tag+'</b><small>'+label+'</small>',
   'order5',name+' · '+label+' · '+cost+' stamina',muted);
 }
 const tip=b?.lock>0?'Recovering · '+b.lock.toFixed(1)+'s':b?.fire?'Emberguard · Strike to release':b?.brace?'Guard holds for '+b.brace.toFixed(1)+'s':b?.ride?'Charge '+Math.floor(b.run)+'/3 m · '+Math.ceil(b.ride)+'s':b?.snare?'Trap armed · '+Math.ceil(b.snare)+'s':'';
 panel(quick?'Combat skills':'Paused','shield',h+'</div></details>'+(tip?'<div class="hint5">'+tip+'</div>':'')+'</div>'+cta('close','Resume'),false);
 if(typeof hookPaths7==='function')hookPaths7(s,!quick);
 // While paused the field autosave clock is stopped.
 if(starting)save();
 return true;
}


// Parts are owned by root3 so a room rebuild disposes every batched geometry.
const figures5=new WeakMap();
function charger5(){
 const horse=new T.Group(),g=new T.Group(),chestnut=0xb06439,mane=0x43253a;
 blob(g,chestnut,0,.87,0,.51,.42,1.06);
 blob(g,chestnut,0,1.28,.73,.33,.71,.44).rotation.x=.38;
 blob(g,mane,0,1.4,.53,.18,.58,.28).rotation.x=.45;
 blob(g,chestnut,0,1.74,1.08,.309,.35,.51).rotation.x=.28;
 blob(g,0xf2cb98,0,1.59,1.4,.24,.24,.24);
 blob(g,mane,0,.66,-1.13,.16,.22,.56).rotation.x=-.62;
 box3(g,0x186974,0,.95,-.1,1,.42,1.02);
 box3(g,0xf2bd5f,0,.77,-.1,1.02,.085,1.04);
 for(const side of [-1,1]){
  cone(g,chestnut,side*.15,2.05,.95,.12,.34);
  blob(g,0x24182b,side*.25,1.82,1.22,.062);
  blob(g,mane,side*.43,.97,-.48,.16,.22,.24);
  box3(g,0xf8b943,side*.575,.99,-.48,.05,.16,.16).rotation.x=.78;
  box3(g,0x6b3426,side*.29,1.56,.71,.045,.05,1.2).rotation.x=-.25;
 }
 horse.add(bake(g,false));
 for(const side of [-1,1])for(const end of [-1,1]){
  const leg=new T.Group();
  box3(leg,chestnut,0,-.33,0,.2,.69,.22);box3(leg,mane,0,-.69,.02,.21,.22,.27);
  const limb=bake(leg,false);limb.position.set(.245*side,.81,.56*end);horse.add(limb);
 }
 return horse;
}
function battleRing5(arc){
 const g=new T.Group();
 for(let i=-6;i<=6;i++){
  const a=i*(arc?.17:2*Math.PI/13),r=arc?1.22:1.46;
  const x=Math.sin(a)*r,z=Math.cos(a)*r;
  box3(g,arc?0x77ffff:0xffbb39,x,0,z,arc?.22:.57,arc?.28:.08,.1).rotation.y=a;
  if(!arc&&i%2===0)cone(g,0xffdf8a,x,.13,z,.128,.29);
 }
 return bake(g,false);
}
function animateBattle5(j,obj,t,rise){
 if(typeof animateSchool7==='function')animateSchool7(j,obj,t,rise);
 const b=tactics5(j);
 let f=figures5.get(obj);
 if(!b&&!f)return;
 if(!f){f={};figures5.set(obj,f)}
 for(const k in f)f[k].visible=false;
 if(!b||!(b.ride||b.brace||b.snare||b.hunt))return;
 const place=(key,create,x,y,z,angle)=>{
  if(!f[key]){f[key]=create();root3.add(f[key])}
  const mesh=f[key];mesh.visible=true;mesh.position.set(x,y,z);mesh.rotation.y=angle;
  return mesh;
 };
 const low=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(b.ride>0){
  const h=place('ride',charger5,j.x,rise,j.z,j.face||0);
  h.scale.setScalar(1.13);
  obj.position.y+=.96;
  const gait=j.walk&&!low?.48*Math.sin(t*15):0;
  for(let i=1;i<=4;i++)h.children[i].rotation.x=(i===1||i===4)?gait:-gait;
 }
 if(b.brace>0)place('brace',()=>battleRing5(true),j.x,rise+.31,j.z,b.angle);
 if(b.snare>0&&(!j.wild||dist(j,b)<sight(j)&&bestiarySight(j,b))){
  const floor=j.rooms?hallRise(j,b):j.land42?landRise42(j,b):0;
  place('snare',()=>battleRing5(false),b.x,floor+.145,b.z,low?0:t*.13);
 }
 const n=j.nodes[b.huntId];
 if(b.hunt>0&&battleFoe5(j,n)){
  const d=Math.max(.01,dist(n,j)),r=Math.min(.48,1.2/d);
  const x=n.x+(j.x-n.x)*r,z=n.z+(j.z-n.z)*r;
  const y=j.rooms?hallRise(j,{x,z}):j.land42?landRise42(j,{x,z}):0;
  place('hunt',()=>pawn(wearing5(state,'horn')||trained5(state,'Beastmaster')?'wolf':'foe',0x52ffe8),x,y+(low?0:.16*Math.abs(Math.sin(t*7))),z,Math.atan2(n.x-x,n.z-z));
 }
}

