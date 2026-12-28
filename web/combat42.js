'use strict';
// Paired relics share a family. Either half works independently in a kit.
const relics42=[
 ['Antler clasp','Stag',0,6],['Wisp lantern','Stag',1,.5],
 ['Glacier pin','Tempest',3,.05],['Cinder seal','Tempest',10,8],
 ['Dawn mirror','Wayfarer',9,.18],['Reed crown','Wayfarer',7,1],
 ['Foam pearl','Harbour',2,2],['Shaft lamp','Harbour',6,6],
 ['Quartz eye','Aurora',4,4],['Mason knot','Aurora',14,.3],
 ['Rook quill','Raven',11,6],['Bell shard','Raven',8,4],
 ['Gate medal','Vanguard',12,6],['Wind braid','Vanguard',5,4],
 ['River bead','Monsoon',1,.6],['Storm feather','Monsoon',0,7],
 ['Rose thorn','Thistle',13,8],['Dusk banner','Thistle',3,.04],
 ['Titan tooth','Sovereign',10,10],['Sunken diadem','Sovereign',12,7]
];
const bonds42=['+16 life','+4 attack','+12 stamina','-5% damage taken','-10% art cost',
 '+4 life per kill','+0.45 m reach','+2 stamina/s','+20% counter','+12% vs elites'];
const bondTraits42=[null,null,[0,12],[2,5],[4,10],[7,4],[9,.45],[1,2],[10,20],[12,12]];
const relicRank42=t=>t>=5?3:t>=3?2:1;
const relicKit42=s=>s.armory42?.kits?.[s.hero?.active];
const relicPair42=kit=>kit&&kit[0]>=0&&kit[1]>=0&&(kit[0]>>1)===(kit[1]>>1)?kit[0]>>1:-1;
function validCombat42(s){
 const h=s?.armory42,j=s?.journey;
 if(j?.tempo42!==undefined&&(!Number.isFinite(j.tempo42)||j.tempo42<0||j.tempo42>2))return false;
 if(h===undefined)return j?.relic42===undefined;
 if(!h||!s.hero||!Array.isArray(h.ranks)||h.ranks.length!==20||!h.ranks.every((n,i)=>
   Number.isInteger(n)&&n>=0&&n<=3&&(!n||s.outlands?.[i]>0)))return false;
 if(!Array.isArray(h.kits)||h.kits.length!==3||!h.kits.every(k=>Array.isArray(k)&&k.length===2&&
   k.every(i=>Number.isInteger(i)&&(i===-1||i>=0&&i<20&&h.ranks[i]>0))&&(k[0]===-1||k[0]!==k[1])))return false;
 if(h.modes43!==undefined&&(!Array.isArray(h.modes43)||h.modes43.length!==3||
   !h.modes43.every((mode,i)=>mode===false||mode===true&&relicPair42(h.kits[i])>=0)))return false;
 return j?.relic42===undefined||j.cleared&&j.relic42===j.expanse&&Number.isInteger(j.relic42)&&
  h.ranks[j.relic42]===relicRank42(j.tier)&&Array.isArray(j.nodes)&&j.nodes.some(n=>n?.role==='lord'&&n.done);
}
function takeRelic42(s,n){
 const j=s.journey;
 if(!s.hero||j.expanse==null||!n.done||n.role!=='lord'||j.found!==3||j.hp<=0||j.cleared||n.beast.region!==j.expanse)return;
 const h=s.armory42??={ranks:Array(20).fill(0),kits:[[-1,-1],[-1,-1],[-1,-1]]};
 const rank=relicRank42(j.tier);
 if(h.ranks[j.expanse]>=rank)return;
 h.ranks[j.expanse]=rank;j.relic42=j.expanse;
}
function pinRelic42(s,id){
 const k=relicKit42(s);
 if(!k||s.journey||!Number.isInteger(id)||id<0||id>=20||!s.armory42.ranks[id])return false;
 const at=k.indexOf(id),slot=at<0?k.indexOf(-1):at;
 if(slot<0)return false;
 k[slot]=at<0?id:-1;
 if(s.armory42.modes43)s.armory42.modes43[s.hero.active]=false;
 return true;
}
function applyRelics42(s,traits){
 const k=relicKit42(s);
 if(!k)return -1;
 for(const i of k)if(i>=0){
  const [, ,index,value]=relics42[i];traits[index]+=value*s.armory42.ranks[i];
 }
 if(s.armory42.modes43?.[s.hero.active])return -1;
 const pair=relicPair42(k),bonus=bondTraits42[pair];
 if(bonus)traits[bonus[0]]+=bonus[1];
 return pair;
}
// Twenty die-cut silhouettes are also used in the map preview.
const seals42=[
 'M3 3v7l6 4 3 7 3-7 6-4V3M3 8l5 1V5m13 3-5 1V5M9 14l3-3 3 3',
 'M6 7l6-5 6 5M4 8h16M7 9v9h10V9M5 21h14M12 12v3',
 'M12 2v20M3 7l18 10M3 17L21 7M9 5l3 3 3-3M9 19l3-3 3 3',
 'M13 2Q1 12 7 19Q12 24 17 19Q23 14 18 8L15 12Z M12 15l-2 4 2 2 2-2Z',
 'M12 2l7 6-7 8-7-8ZM12 16v6M9 21h6M12 6l-2 2',
 'M3 7l4 5 5-9 5 9 4-5-3 11H6ZM6 21h12M12 12v2',
 'M2 13Q12 4 22 13L17 20H7ZM8 19l-2-5m10 5 2-5M9 6a3 3 0 1 1 6 0a3 3 0 1 1-6 0',
 'M4 17V9l5-4 5 4v8M2 17h14M6 12h6M15 6l5-3m-4 9h6m-6 4 5 4',
 'M2 12Q12 0 22 12Q12 24 2 12ZM12 8l-3 4 3 4 3-4Z',
 'M5 6l7-4 7 4v12l-7 4-7-4ZM5 6l14 12M19 6L5 18',
 'M3 21L16 8M7 17L6 9 13 3l8-1-2 10-6 5Z',
 'M3 17h18l-3-4V9Q12 1 6 9v4ZM10 21h4M12 3V2',
 'M4 3h16v17h-5v-7Q12 8 9 13v7H4ZM3 7h18',
 'M2 9h12q5 0 3-5q-3-3-5 1M6 13h11q6 0 4-5M3 17h10q5 2 1 5',
 'M12 2Q-3 20 12 22Q27 20 12 2ZM8 14l4 4 4-4',
 'M3 21l14-14M6 18l1-9 6-5 8-2-1 8-4 4-3-1 1 3-5 2Z',
 'M12 6Q7 0 4 6Q0 13 7 13Q3 21 12 20Q21 21 17 13Q24 13 20 6Q17 0 12 6ZM12 9l-2 3 2 2 2-2Z',
 'M5 22V2M6 5h15l-4 5 4 5H6M11 8v4',
 'M4 3l4 4 8-4 4 4-8 15-2-10-5-2Z',
 'M3 8l5 3 4-8 4 8 5-3-2 11H5ZM12 12l-2 3 2 2 2-2Z'
];
function relicBadge42(s,i){
 const tier=s.armory42?.ranks[i]||0;
 return '<i class="relicGem42" style="--jewel:'+gearHex(bestiaryRegions[i][2])+'">'+
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#2b1824" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="'+seals42[i]+'"/></svg></i>'+
  '<span><strong>'+relics42[i][0]+(tier?' '+hrRoman[tier-1]:'')+'</strong><small>'+regions23[i].name+'</small></span>';
}
function relicPromise42(i){
 if(!relics42[i])return '';
 const rank=state.armory42?.ranks[i]||0;
 return '<div class="relicPromise42">'+relicBadge42(state,i)+'<b>'+(rank===3?'✓':'Risk '+[1,3,5][rank]+'+')+'</b></div>';
}
function combatReceipt42(j){
 const i=j.relic42;
 if(i==null)return '';
 return '<div class="relicGain">'+icon(regions23[i].pic)+relics42[i][0]+' '+hrRoman[relicRank42(j.tier)-1]+' · Bag › Relics</div>';
}
function relicDoor42(s){
 const k=relicKit42(s)||[-1,-1],pair=relicPair42(k);
 return btn('hr:relics',icon('gem')+'<span>Relics · '+(s.armory42?.ranks.filter(Boolean).length||0)+'/20</span>'+
  (pair>=0?relics42[k[0]][1]+' ✓':k.filter(i=>i>=0).length+'/2')+' ›','relicDoor42');
}
function relicPanel42(){
 const s=state,k=relicKit42(s)||[-1,-1],pair=relicPair42(k);
 const scroll=modal.querySelector('.relicList42')?.closest('.card')?.scrollTop||0;
 const cells=k.map(i=>i<0?'<div class="socket42">'+icon('gem')+'Empty</div>':btn('hr:relic:'+i,relicBadge42(s,i)+'×','socket42','Remove '+relics42[i][0])).join('');
 const summary=pair>=0&&typeof bondPanel43==='function'?bondPanel43(s,pair):
  pair>=0?relics42[2*pair][1]+' · '+bonds42[pair]:!k.includes(-1)?'Remove a relic to swap':'Match a pair for a bonus';
 const groups=Array.from({length:10},(_,i)=>i),weight=i=>k.some(n=>n>=0&&(n>>1)===i)?2:(s.armory42?.ranks.slice(i*2,2*i+2).some(Boolean)?1:0);
 const rows=relics42.map(([name,set,trait,value],i)=>{
  const rank=s.armory42?.ranks[i]||0,on=k.includes(i);
  const [label,sign,,,unit='']=heroTraits[trait];
  const valueText=sign+(+(value*(rank||1)).toFixed(2))+unit+' '+label;
  return (i%2?'':'<div class="bond42">'+set+' · '+bonds42[i>>1]+
   (typeof arts43==='undefined'?'':'<small>or '+arts43[i>>1]+' on counter</small>')+'</div>')+
   btn('hr:relic:'+i,relicBadge42(s,i)+'<b>'+valueText+(rank<3?'<small>Risk '+[1,3,5][rank]+'+</small>':'')+'</b>'+(on?'✓':rank?'+':glyph('lock')),
    'relicRow42'+(on?' fitted42':''),name+' · '+regions23[i].name+' · '+valueText,!rank||!on&&!k.includes(-1));
 });
 const group=i=>rows[2*i]+rows[2*i+1],owned=groups.filter(weight).sort((a,b)=>weight(b)-weight(a)),hidden=groups.filter(i=>!weight(i));
 heroBook('Relics','gem','home','<section class="relicList42"><h3>Relics · Kit '+(s.hero.active+1)+'</h3>'+
  '<div class="rack42">'+cells+'</div><div class="bonus42">'+summary+(pair>=0?'<small>Remove either to lose the pair bonus and reset its mode.</small>':'')+'</div>'+
  '<small>Win in Frontiers · Rank I / II / III at risk 1 / 3 / 5</small>'+owned.map(group).join('')+(hidden.length?'<details class="fold"><summary>Discoveries · '+2*hidden.length+'</summary>'+hidden.map(group).join('')+'</details>':'')+'</section>','relics');
 modal.querySelector('.card').scrollTop=scroll;
}

// A defensive opening buys one weapon-specific technique, triggered by a manual strike.
const arts42=[
 ['Riposte','+40% damage · 0.4s guard'],
 ['Sunder','Break shells · expose for 2.2s'],
 ['Skewer','Pierce a second foe in line'],
 ['Pin','Slow for 4s · +50% at range'],
 ['Flurry','Next strike immediately · 2s haste'],
 ['Tempest','Shock nearby enemies · +15 stamina']
];
function readyArt42(j){
 return j?.counter>0&&!(j.tempo42>0)&&(typeof autoGather==='undefined'||!autoGather);
}
function counter42(s,n,dmg){
 const j=s.journey;
 if(!readyArt42(j))return dmg;
 const weapon=heroWeapon(s);
 j.tempo42=2;
 if(weapon===0){j.guard=Math.max(j.guard||0,.4);dmg*=1.4}
 if(weapon===1){n.shell=0;n.open=2.2;dmg*=1.12}
 if(weapon===2||weapon===5){
  const reach=heroReach(s),d=dist(n,j)||1,dx=(n.x-j.x)/d,dz=(n.z-j.z)/d;
  const nearby=j.nodes.filter(q=>{
   if(q===n||q.done||!enemy(q)||q.legend&&!j.tracked||j.wild&&!inSight(j,q))return false;
   if(weapon===5)return dist(n,q)<=2.6;
   const x=q.x-j.x,z=q.z-j.z;
   return x*dx+z*dz>=0&&Math.abs(x*dz-z*dx)<.93&&dist(j,q)<reach+1.8;
  }).sort((a,b)=>dist(n,a)-dist(n,b));
  for(const q of nearby.slice(0,weapon===2?1:3)){
   const chain=hitEnemy(s,q,Math.max(1,Math.round(dmg*(weapon===2?.75:.42))));
   if(chain&&typeof pop==='function')pop(q,'-'+chain);
  }
  if(weapon===2&&!nearby.length)dmg*=1.28;
  if(weapon===5)j.stamina=Math.min(heroStats(s).stamina,(j.stamina??heroStats(s).stamina)+15);
 }
 if(weapon===3){n.slow=4;if(dist(n,j)>4)dmg*=1.5}
 if(weapon===4){j.haste=Math.max(j.haste||0,2);j.cool=0}
 if(typeof bondCounter43==='function')dmg=bondCounter43(s,n,dmg);
 if(typeof pop==='function'&&typeof state!=='undefined'&&s===state)pop(j,arts42[weapon][0]);
 return Math.round(dmg);
}
function strikeCue42(s){
 const button=hud.querySelector('.strike');
 if(!button)return;
 const j=s.journey,ready=readyArt42(j)&&!j.cool&&!j.shot;
 const label=ready?arts42[heroWeapon(s)][0]:'';
 if(label!==button.dataset.technique42)button.dataset.technique42=label;
}
function showArt42(s){
 const [name,effect]=arts42[heroWeapon(s)];
 const extra=s.armory42?.modes43?.[s.hero.active]?'<small>+ '+arts43[relicPair42(relicKit42(s))]+'</small>':'';
 return '<details class="technique250"><summary>'+icon(heroWeapons[heroWeapon(s)][1])+'<b>'+name+'</b> · Combat moves</summary><div class="technique42"><span>Strike after a parry or dodge<small>'+effect+'</small>'+extra+(typeof artArms179==='function'?artArms179(s):'')+'</span></div></details>';
}
function relicDye42(s,slot){
 const id=relicKit42(s)?.[slot];
 return id>=0?bestiaryRegions[id][2]:null;
}

// Warden footprints reuse the same geometric tests as normal attacks.
// Each terrain has a warning at 65% health and a different one at 30%.
const terrainWards42={
 roots:['Thorn knot','mark',5.5,1.34,.83,1.64],
 veil:['Black mist','ring',4.83,1.5,1.02,1.55],
 rift:['Ice crack','lane',5.7,1.23,1.08,.84],
 ash:['Ash rain','fan',4.22,1.36,1.18,1.21],
 drag:['Rip tide','ring',5.13,1.43,1.19,1.94],
 glass:['Sun beam','lane',6.16,1.16,1.34,.61],
 rock:['Rockfall','mark',5.2,1.59,1.39,1.86],
 rot:['Spore cloud','disc',3.59,1.42,.89],
 gale:['Gale','fan',4.89,1.11,.95,.93],
 lance:['Spear wall','lane',4.9,1.41,1.02,1.21]
};
Object.assign(bestiaryMoves,terrainWards42);
const wardPairs42=[
 ['roots','rot'],['veil','roots'],['rift','rock'],['ash','glass'],['glass','gale'],
 ['rot','drag'],['drag','gale'],['rock','lance'],['glass','rift'],['lance','rock'],
 ['lance','ash'],['veil','rot'],['rock','ash'],['gale','lance'],['drag','rift'],
 ['gale','glass'],['roots','veil'],['ash','lance'],['rock','roots'],['veil','glass']
];
function wardenMove42(b,code){
 if(b.boss<0||b.phase===1||b.turn%(b.phase===2?3:2)!==0)return code;
 const key=b.phase-2;
 return wardPairs42[b.region][b.boss?1-key:key];
}
// Derive the opening from the locked aim. Save files need no new state.
const steps174=new WeakMap(),stepRadius174=.7;
function wardStep174(j,n){
 const b=n.beast,t=terrainWards42[b.code];
 if(!j||!t||b.boss<0||b.form43!==undefined)return null;
 if(steps174.has(n))return steps174.get(n);
 const [,shape,,,,width]=t,x=b.aimX,z=b.aimZ,sn=Math.sin(n.face),cs=Math.cos(n.face);
 const gap=width+.88,d=Math.hypot(x-n.x,z-n.z);
 // Use each terrain's visibility floor so a changing fog clock cannot
 // move a telegraph when the player saves and resumes mid-attack.
 const art=j.expanse!=null?regions23[j.expanse].art:'';
 const limit=j.watch13?.rule===0?3.88:art==='sand'?4.48:art==='ice'?4.78:art==='tomb'||art==='haunt'?5.58:5.85;
 const candidates=shape==='ring'?[[0,0]]:
  shape==='disc'?[[n.range+.9,0]]:
  shape==='fan'?[[-.8,1.8],[-.8,-1.8]]:
  shape==='lane'?[[d,gap],[d,-gap]]:
  [[d,gap],[d,-gap],[d-gap,0],[d+gap,0]];
 for(const [a,h] of candidates){
  const spot={x:n.x+sn*a+cs*h,z:n.z+cs*a-sn*h};
  if(dist(n,spot)>limit||dist({x,z},spot)>4.25||bestiaryThreat(spot,n))continue;
  let clear=true;
  if(j.grid)for(let i=1;i<=12&&clear;i++){
   const px=x+(spot.x-x)*i/12,pz=z+(spot.z-z)*i/12;
   for(const u of [-.4,.4])for(const v of [-.4,.4])if(!j.grid[fieldCell(px+u,pz+v)])clear=false;
   if(!bestiarySight({grid:j.grid,x:px,z:pz},n))clear=false;
  }
  if(clear){steps174.set(n,spot);return spot}
 }
 steps174.set(n,null);return null;
}
function stepReward174(s,n){
 const j=s.journey,b=n.beast;
 if(j.hp<=0||typeof autoGather!=='undefined'&&autoGather)return;
 const spot=wardStep174(j,n);
 if(!spot||dist(j,spot)>stepRadius174)return;
 j.cool=j.tempo42=0;j.counter=Math.max(1.9,j.counter||0);
 j.sightBuff=Math.max(j.sightBuff||0,1.9);
 switch(b.code){
  case 'roots':case 'rot':{
   const cap=heroStats(s).stamina;
   j.stamina=Math.min(cap,(j.stamina??cap)+18);break;
  }
  case 'rock':case 'lance':n.open=2.8;break;
  case 'drag':case 'veil':j.roll=0;break;
  case 'gale':case 'ash':j.haste=Math.max(1.1,j.haste||0);break;
  case 'rift':case 'glass':n.slow=Math.max(n.slow||0,3.2);break;
 }
 if(typeof state!=='undefined'&&s===state&&typeof pop==='function')pop(j,'✦ '+arts42[heroWeapon(s)][0]);
}
let stepGeo174,stepLine174,stepMat174;
function drawStep174(j,n,ring){
 const point=wardStep174(j,n);
 if(!point||typeof autoGather!=='undefined'&&autoGather)return;
 let mark=ring.userData.ward174;
 if(!mark){
  stepGeo174??=new T.RingGeometry(.57,stepRadius174,24);
  stepLine174??=new T.RingGeometry(.21,.39,4);
  stepMat174??=new T.MeshBasicMaterial({color:0x62ffce,transparent:true,opacity:.95,depthWrite:false,depthTest:false});
  mark=ring.userData.ward174=new T.Mesh(stepGeo174,stepMat174);
  mark.add(new T.Mesh(stepLine174,stepMat174));ring.add(mark);
  mark.renderOrder=mark.children[0].renderOrder=4;
 }
 const dx=point.x-ring.position.x,dz=point.z-ring.position.z,sn=Math.sin(n.face),cs=Math.cos(n.face);
 const rise=typeof landRise42==='function'&&j.expanse!=null?landRise42(j,point):0;
 mark.position.set((dx*sn+dz*cs)/ring.scale.x,(dx*cs-dz*sn)/ring.scale.y,(.27+rise-ring.position.y)/ring.scale.z);
 mark.scale.set(1/ring.scale.x,1/ring.scale.y,1/ring.scale.z);
 mark.visible=true;
 mark.children[0].rotation.z=typeof reduce14!=='undefined'&&reduce14?0:Math.PI*n.wind/n.windTotal;
 mark.children[0].scale.setScalar(dist(j,point)<=stepRadius174?1.37:1);
}
function wardImpact42(s,n,hit,contact){
 const j=s.journey,b=n.beast,key=b.code;
 if(!Object.hasOwn(terrainWards42,key))return;
 if(!contact){n.open=1.55;stepReward174(s,n);return}
 if(!hit)return;
 const shove=(x,z,d)=>moveTo(j,x,z,d),drain=amount=>{j.stamina=Math.max(0,(j.stamina??heroStats(s).stamina)-amount)};
 switch(key){
  case 'roots':drain(12);j.cool=Math.max(j.cool,.75);break;
  case 'veil':bestiarySignal(j,n);j.ward=0;break;
  case 'rift':j.roll=Math.max(j.roll,.64);break;
  case 'ash':j.haste=0;drain(18);break;
  case 'drag':shove(n.x-j.x,n.z-j.z,1.52);break;
  case 'glass':j.might=0;j.counter=0;break;
  case 'rock':shove(j.x-b.aimX,j.z-b.aimZ,2.05);break;
  case 'rot':drain(26);break;
  case 'gale':shove(j.x-n.x,j.z-n.z,2.25);break;
  case 'lance':j.cool=Math.max(.53,j.cool);shove(j.x-n.x,j.z-n.z,1.27);break;
 }
}
// While an ally winds up, a second hunter tries to cut off the hero's escape.
// No off-screen coordination. Grid collision stays in expanseMove.
function bracket42(j,n,d,sn,cs,drift,speed){
 if(n.elite||d>5.8||d<1.77||!inSight(j,n))return false;
 const mate=j.nodes.find(q=>q!==n&&q.beast&&!q.done&&q.wind>.25&&dist(q,n)<6&&inSight(j,q));
 if(!mate)return false;
 const dx=mate.x-j.x,dz=mate.z-j.z;
 const side=dx*cs-dz*sn<0?1:-1;
 drift(sn+side*cs*2,cs-side*sn*2,speed*.96);
 return true;
}
