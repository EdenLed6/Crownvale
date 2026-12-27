'use strict';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const enemy=n=>['wolf','boar','boss'].includes(n.t);
function nextTarget(j,hostile=false){
 return j.nodes.filter(n=>(!j.wild||wildCanTap(j,n)&&wildRelevant(j,n))&&n.t!=='trap'&&!n.done&&(!n.legend||j.tracked)&&(!hostile||enemy(n))).sort((a,b)=>dist(a,j)-dist(b,j))[0];
}
function loot(s,c,xp){
 const j=s.journey;give(j.loot,c);give(s,c);s.xp+=xp;j.xp+=xp;
}
function harvest(s,n,prize=null){
 const j=s.journey;if(!j||j.hp<=0||j.road||j.expanse!=null||!n||!j.nodes.includes(n)||n.done||enemy(n)||dist(n,j)>2.15)return;
 let c=cost();
 switch(n.t){
  case 'track':j.tracked=true;break;
  case 'rune':j.rune=true;c.gold=2;break;
  case 'chest':{
   if(prize&&typeof prize==='object'){
    if(typeof claimTumbler!=='function'||!claimTumbler(n,prize))return;
    c.gold=prize.gold;s.potion+=prize.tonics;
   }else{
    if(n.pins)return;
    // A legacy field can carry a resolved perfect result. Room chests default to the safe reward.
    const perfect=!j.rooms&&prize===20;
    c.gold=perfect?7:3;
    if(perfect)s.potion+=2;
   }
   if(goods.includes(n.reserve))c[n.reserve]+=2+j.id;
   if(j.rooms&&!j.fieldFind&&chestSite(j)!=='coffer')j.fieldFind=chestSite(j);
   break;
  }
  case 'wood':case 'stone':case 'food':c[n.t]=(s.explorations?.[({wood:'wood',food:'coast',stone:'dunes'})[n.t]]?3:0)+rankOf(s,'supply')*2+(j.boon==='forage'?3:0)+(n.t==='food'?lvl(s,'granary'):0)+3+j.id+lvl(s,n.t==='wood'?'mill':n.t==='food'?'farm':'quarry')+(typeof scholarYield==='function'?scholarYield(s,n.t):0)+(typeof heroTraining==='function'?heroTraining(s,2,2):0);break;
  case 'shrine':
   if(j.id===1&&j.order.join()===answer.join())s.seals=true;
   else if(j.id===2&&j.lights.every(Boolean))s.fire=true;
   else return;
   c=cost(5,6,1,4);break;
  default:return;
 }
 if(typeof siteYield==='function')siteYield(s,j,n,c);
 useSupplies(s,j,n);n.done=true;finishRoom(s);loot(s,c,n.t==='shrine'?42:n.t==='track'?0:2);return c;
}
function attack(s,n){
 const j=s.journey;
 const equipped=typeof heroWeapon==='function'&&s.hero;
 if(!j||j.hp<=0||!n||!j.nodes.includes(n)||!enemy(n)||n.legend&&!j.tracked||n.done||j.cool>0||j.shot>0||dist(j,n)>(equipped?heroReach(s):2.24))return 0;
 if(j.road||j.wild&&!inSight(j,n)||j.rooms&&typeof clearRoom10==='function'&&!clearRoom10(j,n))return 0;
 const base=power(s)+(n.elite&&s.policy===0?5:0)+(j.tracked?5:0)+(j.boon==='steel'?7:0)+(j.fieldFind==='armory'?3:0);
 let dmg=n.armored&&!(j.counter>0)?1:equipped?heroDamage(s,n,base):base;
 if(j.watch13?.rule===1&&!j.deep6?.below)dmg=Math.max(1,Math.round(dmg*(dist(j,n)>4?.65:1.2)));
 j.face=Math.atan2(n.x-j.x,n.z-j.z);j.swing=.18;j.cool=.48;
 if(equipped){
  const w=heroWeapon(s);
  j.cool=heroWeapons[w][3]*(1-.02*heroTraining(s,0,3))/(j.haste>0?3:1);
  if(typeof counter42==='function')dmg=counter42(s,n,dmg);
  if(typeof strikeBattle5==='function')dmg=strikeBattle5(s,n,dmg,w);
  if(typeof strikeArms179==='function')dmg=strikeArms179(s,n,dmg,w);
  const charge=typeof usePath189==='function'&&typeof swings179!=='undefined'&&swings179.has(j)&&activeArm189(s)?.id;
  if(w===3||w===5){
   j.shot=.22;j.mark={index:j.nodes.indexOf(n),room:j.room,x:n.x,z:n.z,damage:dmg,slow:w===5};
   if(Number.isInteger(charge))j.mark.charge189=charge;
   if(n.beast?.reply190&&typeof autoArms179==='function'&&!autoArms179())j.mark.reply190=true;
   if(j.rooms)j.mark.from11={x:j.x,z:j.z};
   return dmg;
  }
  if(Number.isInteger(charge))usePath189(s,n,charge);
  if(typeof counterPulse190==='function')dmg=counterPulse190(s,n,dmg);
 }
 return hitEnemy(s,n,dmg);
}
function hitEnemy(s,n,dmg){
 const j=s.journey;
 if(!j||j.road||j.hp<=0||!n||!enemy(n)||n.done||!j.nodes.includes(n)||n.legend&&!j.tracked||!Number.isFinite(dmg)||dmg<=0||j.wild&&!inSight(j,n))return 0;
 if(n.beast){
  dmg=bestiaryDamage(s,n,dmg);
  if(j.trial9&&typeof trialStrike9==='function')dmg=trialStrike9(j,n,dmg);
 }
 if(typeof bossDamage41==='function')dmg=bossDamage41(s,n,dmg);
 n.hp=Math.max(0,n.hp-dmg);n.hit=.16;
 if(dmg>0&&n.hp>0&&typeof landWing209==='function'){breakOrder209(j,n);landWing209(s,n)}
 if(typeof regaliaImpact13==='function')regaliaImpact13(s,n,dmg);
 if(n.heroType!==undefined)n.alert=true;
 // Phase changes never shorten or widen a warning that is already visible.
 if((n.elite||n.legend||n.t==='boss'||typeof bossKind41==='function'&&bossKind41(j,n))&&n.hp&&n.hp<=n.max*.5)n.enraged=true;
 if(!n.hp){
  if(j.trial9&&j.nodes[j.trial9.index]===n)delete j.trial9;
  n.done=true;n.wind=0;n.follow=false;n.chain=false;j.kills++;s.kills++;
  if(n.beast){
   delete n.beast.pulse190;delete n.beast.reply190;delete n.beast.omen219;
   if(s.hero&&typeof heroOnKill==='function')heroOnKill(s);
   loot(s,cost(0,0,0,(n.beast.boss>=0?4:1)*n.beast.tier),n.deadXP);
   if(typeof takeRelic42==='function')takeRelic42(s,n);
   if(n.role)resolveField(s);
   return dmg;
  }
  if(!j.saga&&j.id===0){s.wolves++;if(!j.rooms&&!j.wild&&s.wolves>=2)s.alpha=true}
  if(!j.saga&&n.t==='boss')s.boss=true;
  if(s.hero&&typeof heroOnKill==='function')heroOnKill(s);
  if(typeof bossPrize41==='function')bossPrize41(s,n);
  endLegend(s,n);finishRoom(s);
  loot(s,cost(0,0,0,2+j.id),n.t==='boss'?100:12);
 }
 return dmg;
}
function moveTo(n,dx,dz,step){
 if(n.beast||n.expanse!=null)return expanseMove(n,dx,dz,step);
 const l=Math.hypot(dx,dz);
 if(l<.001)return;
 const f=Math.min(1,step/l);
 n.face=Math.atan2(dx,dz);n.walk=true;
 const x=n.wild||n.openAir?16:9,z=n.wild||n.openAir?16:10;
 n.x=Math.max(-x,Math.min(x,n.x+dx*f));n.z=Math.max(-z,Math.min(z,n.z+dz*f));
 if(n.rooms)clipChamber(n,n);
}
const dodgeWindow=.42;
function threatened(j,n){
 if(j.rooms&&typeof clearRoom10==='function'&&!clearRoom10(j,n))return false;
 return n.beast?bestiaryThreat(j,n):n.duel?.aim&&typeof bossThreat41==='function'?bossThreat41(j,n):dist(j,n)<n.range;
}
function combatCue(j){
 let n;
 for(const foe of j.nodes){
  if(!enemy(foe)||foe.done||!foe.wind||foe.legend&&!j.tracked||j.wild&&!inSight(j,foe))continue;
  if(!n||threatened(j,foe)&&!threatened(j,n)||threatened(j,foe)===threatened(j,n)&&foe.wind<n.wind)n=foe;
 }
 if(!n)return '';
 if(n.beast?.pulse190){
  const answer=!threatened(j,n)?'Clear':j.immune>=n.wind||j.guard>=n.wind?'Safe':!(j.roll>0)&&n.wind<=dodgeWindow?'Dodge!':'Move';
  return n.moveName+' · '+answer;
 }
 const move=n.moveName||'Bite',hit=n.follow?' 2/2':n.chain?' 1/2':'';
 const prompt=!threatened(j,n)?'Clear':j.immune>=n.wind?'Safe':j.roll>=n.wind?'Move!':n.wind<=dodgeWindow?'Dodge!':Math.ceil(n.wind*10)/10+'s';
 return (n.wind>dodgeWindow&&prompt.endsWith('s')?move:move.split(' · ')[0])+hit+' · '+prompt;
}
function evade(j,dir){
 if(!j||j.road||j.hp<=0||j.roll>0)return false;
 const timely=j.nodes.some(n=>enemy(n)&&!n.done&&n.wind>0&&n.wind<=dodgeWindow&&(!j.wild||inSight(j,n))&&threatened(j,n));
 const phase=typeof phaseDodge5==='function'&&phaseDodge5(j);
 const a=j.face||0,steer=dir&&Math.hypot(dir.x,dir.z)>.08;
 // A timed tap ducks in place, keeping the enemy in reach for the counter.
 if(steer||!timely)moveTo(j,steer?dir.x*4:-4*Math.sin(a),steer?dir.z*4:-4*Math.cos(a),phase?4:3.25);
 if(timely){j.cool=0;j.counter=1.15;if(j.expanse!=null&&typeof guildGift13==='function'&&state.journey===j&&guildGift13(state,4))j.haste=Math.max(j.haste||0,2)}
 boundRoom(j);j.roll=(timely ? .68 : 1.8)-(j.agility||0)*.2;j.immune=Math.max(j.immune||0,phase?.69:.48);if(j.watch13)watchDodge13(j,timely);return true;
}
function tonicAmount15(s){
 const j=s.journey;
 const healing=typeof heroTraining==='function'?4*heroTraining(s,4,0)+3*heroStats(s).sets[4]:0;
 const restoreHP=45+(s.houses174?.[0]===4?10:0)+5*lvl(s,'abbey')+10*bellRank(s,3)+healing+(typeof bondPower13==='function'?bondPower13(s,1):0);
 return Math.min(health(s)-j.hp,j.watch13?.rule===2&&!j.deep6?.below?Math.ceil(restoreHP/2):restoreHP);
}
function tonic(s){
 const j=s.journey;
 if(!j||j.oath&&j.id===3||j.hp<=0||j.hp>=health(s)||s.potion<=0)return false;
 if(typeof coatTonic5==='function')coatTonic5(s);
 if(j.expanse!=null&&!j.guildDose13&&typeof guildGift13==='function'&&guildGift13(s,1)){j.immune=Math.max(j.immune||0,2);j.guildDose13=true}
 const gain=tonicAmount15(s);s.potion--;j.hp+=gain;return true;
}
function windUp(j,n,follow=false){
 const boss=n.t==='boss',alpha=n.elite||n.legend||boss,boar=n.t==='boar';
 const rage=!!n.enraged,cycle=n.cycle||0;
 n.baseRange??=n.range;
 n.follow=follow;
 n.chain=!follow&&(alpha?(rage||cycle%2===0):!boar&&j.id>=2&&cycle%2===0);
 if(!follow)n.cycle=cycle+1;
 n.range=n.baseRange+(rage ? .36 : 0)+(follow ? .22 : 0);
 n.moveName=follow?'Reversal':boss?rage?'Quake':'Hammer':alpha?rage?'Frenzy':'Rend':boar?'Gore':j.id===2?'Frostbite':'Bite';
 const first=boss?1.32:alpha?1.12:boar?1.24:.94;
 n.windTotal=n.wind=follow?(boss?1.04:.94):first-(rage ? .14 : 0);
 n.force=n.damage+(rage?6:0);
 if(n.heroType!==undefined&&typeof heroWind==='function')heroWind(n);
 if(typeof bossWind41==='function')bossWind41(j,n);
}
function fatalBlow(j,n,damage){
 if(j.hp>0||damage<=0)return;
 const name=n.t==='trap'?'Floor spikes':(typeof bossName41==='function'&&bossName41(j,n))||n.heroName||(n.legend?'Pale King':n.t==='boss'?'Orrek':n.t==='boar'?'Boar':zones[j.id][4]);
 j.lastBlow={name,attack:n.moveName||'',damage,icon:n.t==='trap'?'sword':n.t==='wolf'?'wolf':'sword'};
}
function advance(s,dt){
 const j=s.journey,protectedFor=j.immune||0,guardFor=j.guard||0;
 // A moving target can duck behind a corner during the projectile's flight.
 if(j.rooms&&j.shot>0&&j.shot<=dt&&j.mark?.room===j.room&&typeof clearRoom10==='function'){
  const target=j.nodes[j.mark.index],p=j.mark.from11;
  const origin=p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.max(Math.abs(p.x),Math.abs(p.z))<=10?p:j;
  if(target&&!target.done&&!clearRoom10(j,target,origin)){j.shot=0;delete j.mark}
 }
 for(const k of ['cool','immune','roll','swing','hit','counter'])j[k]=Math.max(0,(j[k]||0)-dt);
 if(s.hero&&typeof heroAdvance==='function')heroAdvance(s,dt);
 let hurt=0;
 for(const n of j.nodes){
  if(j.hp<=0)break;
  if(n.t==='trap'){const loss=danger(j,n,dt,protectedFor);hurt+=loss;fatalBlow(j,n,loss);continue}
  if(!enemy(n)||n.done||n.legend&&!j.tracked)continue;
  if(n.beast){const loss=bestiaryTick(s,n,dt,protectedFor,guardFor);hurt+=loss;fatalBlow(j,n,loss);continue}
  if(n.duel&&typeof bossTick41==='function')bossTick41(n,dt);
  if(n.slow>0)n.slow=Math.max(0,n.slow-dt);
  if(n.shell>0)n.shell=Math.max(0,n.shell-dt);
  if(n.open>0)n.open=Math.max(0,n.open-dt);
  n.walk=false;n.hit=Math.max(0,(n.hit||0)-dt);n.rest=Math.max(0,(n.rest||0)-dt);
  const d=dist(n,j),boss=n.t==='boss',boar=n.t==='boar';
  if(n.wind){
   const impact=n.wind;
   n.wind=Math.max(0,n.wind-dt);
   if(!n.wind){
    const hits=threatened(j,n),parried=hits&&(guardFor>=impact||typeof intercept5==='function'&&intercept5(s,n,impact));
    if(n.heroType!==undefined&&typeof heroRecover==='function')heroRecover(j,n,d,parried,protectedFor>=impact);
    if(parried){j.cool=0;j.counter=1.65;if(typeof parryArms179==='function')parryArms179(s,n)}
    else if(hits&&protectedFor<impact){
     const force=n.force??n.damage;
     const guarded=j.boon==='guard'?Math.ceil(force*.7):force;
     const damage=j.fieldFind==='archive'?Math.max(1,guarded-2):guarded;
     const loss=Math.min(j.hp,s.hero&&typeof heroMitigate==='function'?heroMitigate(s,damage):damage);
     j.hp-=loss;j.hit=.15;hurt+=loss;fatalBlow(j,n,loss);
     if(n.heroType!==undefined&&typeof heroImpact==='function')heroImpact(s,n);
    }
    if(typeof impactCue15==='function')impactCue15(j,parried?'◆ Parry':!hits?'↗ Miss':protectedFor>=impact?'◇ Evade':'✹ Hit');
    if(n.duel&&typeof bossImpact41==='function')bossImpact41(j,n,hits&&!parried&&protectedFor<impact);
    if(n.chain&&j.hp>0)windUp(j,n,true);
    else{
     n.rest=n.enraged ? .68 : n.elite||boss ? .85 : boar ? 1.3 : 1.04;
     n.follow=false;n.chain=false;
    }
   }
  }else if(typeof unaware5==='function'&&unaware5(j,n,d))continue;
  else if(n.heroType!==undefined&&typeof heroPursue==='function')heroPursue(j,n,d,dt);
  else if(n.hp<n.max&&typeof bossKind41==='function'&&bossKind41(j,n))bossPursue41(j,n,d,dt);
  else if(d<(boss?6:4.45)){
   if(d>Math.min(2.12,n.range-.24))moveTo(n,j.x-n.x,j.z-n.z,dt*(n.legend?2.8:boss?1.86:boar?2.08:2.5)*(n.slow>0?.4:1));
   else if(!n.rest)windUp(j,n);
  }
 }
 if(j.battle5&&typeof tickBattle5==='function')tickBattle5(s,dt,hurt);
 if(j.trial9&&typeof tickTrial9==='function')tickTrial9(s,dt);
 if(j.mission8&&typeof tickMission8==='function')tickMission8(s,dt,hurt);
 if(j.oath&&j.id===2&&hurt>0)j.broken=true;
 if(j.wild&&j.hp>0)updateWild(j,dt);
 boundRoom(j);
 if(j.rooms)for(const n of j.nodes)if(enemy(n))clipChamber(j,n);
 if(typeof tickArms179==='function')tickArms179(s,dt,hurt);
 return hurt;
}

