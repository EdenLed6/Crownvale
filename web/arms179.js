'use strict';
// Only the current physical press can earn a charge. Never save a held input.
const holds179=new WeakMap(),swings179=new WeakSet();
const weapons179={wolf:0,cat:0,raptor:0,hunter:0,knight:1,beetle:1,crab:1,golem:1,
 bear:2,ram:2,stag:2,boar:2,hawk:3,bat:3,drake:3,spider:4,serpent:4,scorpion:4,mage:4,
 wraith:5,giant:5,brute:5,toad:5};
function weakArms179(n){
 if(n.beast)return weapons179[bestiaryProfile(n.beast)[1]];
 if(n.heroType!=null)return [2,0,3,1,4,5][n.heroType%6];
 return n.t==='boss'?1:weapons179[n.t];
}
const floors179=[
 ['Grove','+10 stamina'],['Stone','1s ward'],['Water','2s slow'],['Dust','0.7s haste']
];
function floorArms179(j){
 if(j.under43||j.deep6?.below)return 1;
 if(j.rooms){
  const site=siteOf(j);
  if(['glade','thicket','den'].includes(site))return 0;
  if(['wharf','bog','glacier'].includes(site))return 2;
  return site==='mesa'||site==='caldera'?3:1;
 }
 const art=j.expanse!=null?regions23[j.expanse].art:j.wild;
 if(['mine','prism','ruin','tomb','fort','giant','curse'].includes(art))return 1;
 if(['coast','isles','reef','reed','ice','temple'].includes(art))return 2;
 if(['sand','lava','cloud','war','camp'].includes(art))return 3;
 return 0;
}
function phaseArms179(n){return n.beast?.boss>=0?n.beast.phase:0}
function badgeArms179(n){
 if(n.armored)return 'Parry to pierce';
 if(n.beast?.reply190&&!autoArms179())return n.beast.pulse190?'Strike · Stop':'Strike +25%';
 const phase=phaseArms179(n),weak=weakArms179(n);
 if(phase===3&&n.open>0)return 'III · Exposed +20%';
 if(phase===2)return 'II · Parry 2s';
 return weak!=null?(phase===3?'III · ':'')+heroWeapons[weak][0]+' +12%':'';
}
function shoreLeader179(j,n){return !!(j.formation7&&n.beast?.boss>=0)}
function readFoe179(s,n){
 const w=weakArms179(n),floor=floorArms179(s.journey),[name,benefit]=floors179[floor],phase=phaseArms179(n);
 const perk=floor===2&&shoreLeader179(s.journey,n)?'3s exposed':benefit;
 return '<small class="read179">'+(w!=null?'Weak to '+heroWeapons[w][0]+' +12% · ':'')+name+' parry '+perk+
  (phase===2&&!(floor===2&&shoreLeader179(s.journey,n))?' · Parry exposes for 2s':phase===3?' · +20% vs exposed':'')+'</small>';
}
function autoArms179(){return typeof autoGather!=='undefined'&&!!autoGather}
function parryArms179(s,n){
 if(!s.hero||autoArms179())return;
 const j=s.journey,f=floorArms179(j);
 if(!f){
  const cap=heroStats(s).stamina;
  j.stamina=Math.min(cap,(j.stamina??cap)+10);
 }else if(f===1)j.ward=Math.max(1,j.ward||0);
 // An actual snare interrupts the next formation. Open a counter window on captains.
 else if(f===2&&shoreLeader179(j,n))n.open=Math.max(3,n.open||0);
 else if(f===2)n.slow=Math.max(2,n.slow||0);
 else j.haste=Math.max(.7,j.haste||0);
 if(phaseArms179(n)===2)n.open=Math.max(n.open||0,2);
 if(typeof state!=='undefined'&&s===state)soundtrack.foil179('block');
}
function matchArms179(s){
 const kit=heroKit(s),item=heroCatalog[kit?.wear[0]];
 if(!item)return 0;
 let count=0;
 for(const id of kit.wear)if(heroCatalog[id]?.set===item.set)count++;
 return count;
}
function costArms179(s,count=matchArms179(s)){
 const practiced=typeof vow189==='function'&&vow189(s,activeArm189(s))?.vow189?.length>=2;
 return (count>=3?4:8)-(practiced?1:0);
}
function artArms179(s){
 const count=matchArms179(s),weapon=heroCatalog[heroKit(s)?.wear[0]];
 const set=weapon?'<small class="set179" data-on="'+(count>=3)+'">'+weapon.family+' '+Math.min(count,3)+'/3 · -4 charge cost</small>':'';
 return '<small>Hold Strike · +45% for '+costArms179(s,count)+' stamina · Manual only</small>'+set;
}
function holdArms179(j){
 if(typeof pressed10==='undefined'||!buttonHeld||autoArms179()||pressed10?.j!==j||
   pressed10.room!==j.room||j.road||j.hp<=0||j.mission8?.fuse)return null;
 const n=pressed10.n;
 return n&&!n.done&&enemy(n)&&j.nodes.includes(n)?pressed10:null;
}
function tickArms179(s,dt,hurt){
 const j=s.journey,press=holdArms179(j);
 if(!press||hurt||press.n!==reachable(j)){holds179.delete(j);return}
 let charge=holds179.get(j);
 if(charge?.press!==press){
  charge={press,elapsed:0,cost:costArms179(s)};
  holds179.set(j,charge);
 }
 charge.elapsed=Math.min(.74,charge.elapsed+dt);
}
function strikeArms179(s,n,damage,w){
 const j=s.journey,charge=holds179.get(j);
 swings179.delete(j);
 if(damage<=1||n.armored&&!(j.counter>0))return damage;
 let bonus=w===weakArms179(n) ? .12 : 0;
 if(phaseArms179(n)===3&&n.open>0)bonus+=.2;
 if(charge?.elapsed>=.74&&charge.press===holdArms179(j)&&charge.press.n===n){
  const energy=j.stamina??heroStats(s).stamina;
  // Keep enough to Brace even while holding the attack button.
  if(energy>=15+charge.cost){
   charge.elapsed=0;j.stamina=energy-charge.cost;bonus+=.45;
   swings179.add(j);
   if(typeof state!=='undefined'&&s===state){
    soundtrack.foil179('charged');
    pop(j,(typeof pathLabel189==='function'?pathLabel189(s):'Power')+' +45%');
   }
  }
 }
 return Math.round(damage*(1+bonus));
}
function cueArms179(s,n,button){
 const j=s.journey,c=holds179.get(j),foe=n&&!n.done&&enemy(n)&&!j.mission8?.fuse&&!j.deep6?.below;
 const armored=foe&&n.armored&&!(j.counter>0);
 const held=foe&&!armored&&c?.press.n===n&&c.press===holdArms179(j);
 const progress=held?Math.floor(c.elapsed/.74*24):0;
 if(button.dataset.draw179!==String(progress)){
  button.dataset.draw179=progress;
  button.style.setProperty('--fill179',progress*15+'deg');
 }
 const weak=foe?weakArms179(n):null,phase=foe?phaseArms179(n):0;
 const name=weak!=null?heroWeapons[weak][0]:'';
 const manual=foe&&!autoArms179();
 const spell=manual&&n.wind&&n.beast&&typeof order209==='function'&&order209(n)===1&&dist(j,n)<=heroReach(s);
 const combo=manual&&(spell||n.beast?.reply190);
 const text=combo?(spell||n.beast.pulse190?'Interrupt!':'+25%'):!foe?'':armored?'Parry':autoArms179()?'Auto':held&&j.stamina<15+c.cost?'Low ⚡':held?(typeof pathLabel189==='function'?pathLabel189(s):'Power'):'Hold +45%';
 const hint=spell?'Strike now to break the spell.':combo?(n.beast.pulse190?'Strike now for +25% damage and interrupt the blast.':'Strike now for +25% damage.'):armored?'Parry to pierce armor.':foe?'Hold Strike for power. '+(name?'Weak to '+name+'. ':'')+(phase?'Phase '+phase+'. ':'')+'Auto uses basic strikes.':'';
 if(button.dataset.edge179!==text)button.dataset.edge179=text;
 if(button.getAttribute('aria-description')!==hint)button.setAttribute('aria-description',hint);
}
function poseArms179(obj,n,type,u){
 if(!swings179.has(n))return;
 const lift=Math.sin(Math.PI*u),twist=Math.sin(2*Math.PI*u);
 const arm=obj.weaponArm13;
 if(type===0)obj.rotation.y+=twist*.6;
 if(type===1)obj.rotation.x-=twist*.42;
 if(type===2){obj.position.x+=Math.sin(n.face)*lift*.24;obj.position.z+=Math.cos(n.face)*lift*.24}
 if(type===3)obj.rotation.x-=lift*.16;
 if(type===4)obj.rotation.y+=twist*.49;
 if(type===5)obj.position.y+=lift*.19;
 if(arm){
  arm.rotation.x+=[.32,.72,.12,-.43,.5,-.55][type]*lift;
  arm.rotation.y+=[.46,.11,.08,.26,-.75,.61][type]*twist;
 }
}
