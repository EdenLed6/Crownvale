'use strict';
// A line is a region. Its first five species support ten adaptations each.
// The two named wardens have a second hunting style and an extra attack phase.
const bestiaryRegions=[
 ['Pine',0x326348,0xb0d759,
  ['Fernhound','wolf','pack','BCS'],['Honey thief','bear','guard','MKG'],['Mossback','stag','roam','HSC'],['Briar weaver','spider','hide','NBA'],['Branch hawk','hawk','wheel','JPF'],
  ['Old Blackoak','giant','guard','GKMQC','rush'],['Hollow Antler','stag','wheel','HCBOS','pack']],
 ['Dusk',0x514569,0xaaf3e1,
  ['Hushling','wraith','hide','DJZ'],['Pallid lynx','cat','flank','JBS'],['Mist moth','bat','kite','IZD'],['Witch root','serpent','guard','LND'],['Bone picker','hawk','pack','PBJ'],
  ['The Candle Widow','spider','hide','NAJDL','kite'],['Lord of Moss','wraith','kite','ZIDQH','flank']],
 ['Rime',0x45719d,0xbcfaff,
  ['Glacier ram','ram','rush','CHK'],['Blue mane','wolf','flank','BIC'],['Snow prowler','cat','hide','JIB'],['Drift bear','bear','guard','MQI'],['Ice warden','knight','roam','GIS'],
  ['The Avalanche','giant','roam','QKIGM','rush'],['Frostbeak','drake','wheel','IJFCP','kite']],
 ['Cinder',0x933b31,0xffb02e,
  ['Slag crawler','beetle','guard','GAC'],['Scorchwing','bat','wheel','FAJ'],['Ash tusk','boar','rush','CKA'],['Lava strider','raptor','kite','APC'],['Kiln spawn','golem','roam','QMG'],
  ['Crown of Embers','mage','kite','AFZQE','hide'],['The Smelter','golem','guard','MKGEQ','flank']],
 ['Saffron',0xaf6632,0xffe47e,
  ['Dune asp','serpent','hide','LBA'],['Salt sting','scorpion','guard','YLS'],['Copper vulture','hawk','wheel','PFJ'],['Sand raider','hunter','kite','VNC'],['Glass jaw','raptor','rush','BCY'],
  ['Queen of Thorns','scorpion','hide','YNLCA','rush'],['Sunseeker','knight','flank','CSVQG','guard']],
 ['Fen',0x567431,0xe1f25b,
  ['Mud gullet','toad','hide','LAJ'],['Reed strangle','serpent','flank','NLB'],['Leech bat','bat','pack','DBP'],['Mire mother','spider','guard','NAO'],['Muck snapper','crab','roam','SKL'],
  ['The Drowned Bell','toad','hide','LOJAQ','wheel'],['Alder Witch','mage','kite','DANZI','pack']],
 ['Tide',0x216477,0xffad74,
  ['Razor claw','crab','flank','SGL'],['Gull thief','hawk','kite','PJV'],['Tide runner','raptor','wheel','HBP'],['Wreck reaver','hunter','roam','VSL'],['Current fang','serpent','pack','BIL'],
  ['Reefbreaker','crab','guard','GKSCQ','rush'],['The Gale Singer','hawk','wheel','FIPJK','kite']],
 ['Iron',0x6a514e,0xff9f4f,
  ['Pickhand','hunter','guard','MSG'],['Mine bat','bat','hide','PBZ'],['Tin scarab','beetle','pack','CBS'],['Ore glutton','boar','roam','KHC'],['Cave maul','brute','rush','CMQ'],
  ['Foreman Bronn','brute','guard','MQCGL','flank'],['Deep Lantern','beetle','pack','OZBCG','rush']],
 ['Prism',0x535da2,0xf98ec7,
  ['Spark leaper','toad','wheel','JZA'],['Mirror shard','wraith','kite','ZFI'],['Facet carver','golem','guard','GZS'],['Bright spine','scorpion','flank','YZB'],['Glass moth','bat','hide','ZJP'],
  ['The Splinter','drake','kite','ZIFCJ','wheel'],['Rose Sentinel','golem','roam','GEZSQ','guard']],
 ['Ruin',0x825036,0xe4b098,
  ['Roof stalker','cat','wheel','JBK'],['Street rat','wolf','hide','BSJ'],['Broken guard','knight','roam','SGH'],['Window bow','hunter','kite','VFS'],['Dust speaker','mage','guard','NEZ'],
  ['The Last Bailiff','knight','guard','GSHVK','rush'],['Leaden Gargoyle','drake','hide','JCBEF','wheel']],
 ['Outlaw',0x7d3539,0xf6ca83,
  ['Brush archer','hunter','hide','VNP'],['Cutpurse','hunter','flank','SPV'],['Pit dog','wolf','pack','OBJ'],['Red axe','brute','rush','MSK'],['Buckler','knight','guard','GSK'],
  ['Iron Nell','hunter','kite','VNFSJ','flank'],['The Tithe Hound','wolf','pack','OCBJH','rush']],
 ['Ossuary',0x706576,0xe5e6c9,
  ['Dust revenant','wraith','roam','DIE'],['Bone centurion','knight','guard','GHM'],['Grave borer','beetle','hide','BDC'],['Vigil keeper','mage','kite','DZN'],['Carrion crow','hawk','flank','PDB'],
  ['Lady of Ashes','wraith','hide','DIJOE','pack'],['The Rattling Host','giant','guard','OMEGK','rush']],
 ['Bastion',0x3f5564,0xf7aa69,
  ['Portcullis guard','knight','guard','GHL'],['Siege hound','wolf','rush','CBS'],['Crossbowman','hunter','kite','VGH'],['Ram carrier','brute','roam','HKM'],['Crenel lurker','spider','hide','LBN'],
  ['The Gatekeeper','knight','guard','GHMLQ','flank'],['Towerbreaker','giant','rush','CHKMQ','guard']],
 ['Steppe',0x88642e,0xebd580,
  ['Amber lion','cat','pack','OBK'],['Plainstrider','stag','roam','CHK'],['Gale mare','ram','wheel','JCH'],['Kite hawk','hawk','kite','FJP'],['Burrow fang','serpent','hide','BLY'],
  ['The Thunderhoof','ram','rush','HCQKJ','wheel'],['Golden Pride','cat','pack','OJBCS','flank']],
 ['Lotus',0x286455,0xfaa4ac,
  ['Water acolyte','mage','kite','INA'],['Bell frog','toad','guard','OJL'],['Lotus mantis','beetle','flank','PSL'],['Altar snake','serpent','wheel','ISB'],['Votive shade','wraith','hide','DEZ'],
  ['The River Oracle','mage','guard','IDZLE','kite'],['Monsoon Maw','serpent','wheel','LIBHQ','hide']],
 ['Sky',0x675699,0x9cf6ff,
  ['Cloud ray','bat','wheel','FZP'],['Gale drake','drake','kite','FJC'],['Spire goat','ram','roam','JHK'],['Thunder kite','hawk','rush','ZJP'],['Wind walker','wraith','flank','EKZ'],
  ['Tempest Wing','drake','wheel','FZCJK','rush'],['Keeper of Heights','hawk','kite','ZVFPJ','flank']],
 ['Bloom',0x47702d,0xff8cbd,
  ['Rose biter','cat','hide','NBJ'],['Pollen moth','bat','pack','ONP'],['Thornback','boar','guard','HNG'],['Petal golem','golem','roam','LNM'],['Vine strangler','spider','kite','NAL'],
  ['Heart of Thorns','golem','guard','NLQDG','pack'],['Perfumed Fang','serpent','hide','ANBYJ','kite']],
 ['Rust',0x813e2c,0xe2c270,
  ['Pike deserter','knight','pack','OHS'],['War boar','boar','rush','CHK'],['Field carrion','hawk','wheel','DPS'],['Hollow veteran','brute','flank','MSD'],['Banner wraith','wraith','guard','OEG'],
  ['The Red Standard','giant','pack','OHMGQ','rush'],['Marshal Orsa','knight','roam','GCVHL','kite']],
 ['Titan',0x59493c,0xc9d595,
  ['Stone lifter','giant','guard','AQK'],['Greyback','bear','roam','KMB'],['Cliff charger','ram','rush','HCK'],['Boulder tick','beetle','hide','GDB'],['Crag talon','raptor','flank','JHK'],
  ['The Mountain Son','giant','roam','AMQCK','rush'],['Antler of the Rift','stag','wheel','HJCEK','guard']],
 ['Blight',0x4d285c,0xff5575,
  ['Rot hound','wolf','pack','ODB'],['Veil knight','knight','flank','HDS'],['Dusk seer','mage','kite','ZDE'],['Rift drake','drake','wheel','FJD'],['Abyssal claw','scorpion','hide','YDN'],
  ['Crownless King','knight','guard','GDLQC','rush'],['Night Unbound','drake','kite','ZDJEF','pack']]
];
const bestiaryAdaptations=['','Caller','Plated','Echo','Lurking','Twin','Raging','Vampiric','Nimble','Stoic'];
// Name, footprint, reach, tell duration, force, half width or inner radius.
// Each impact checks the very same locked footprint as the painted warning.
const bestiaryMoves={
 A:['Pitch','mark',5.9,1.47,1.22,1.53],B:['Bite','disc',2.03,.82,.83],
 C:['Charge','lane',4.7,1.21,1.19,.86],D:['Drain','fan',3.72,1.13,.81,1.08],
 E:['Ripple','ring',4.84,1.41,1.33,1.68],F:['Gust','fan',4.55,1.23,.99,.66],
 G:['Guard','disc',2.28,1.42,1.05],H:['Impale','lane',3.32,1.05,1.02,.6],
 I:['Frost','mark',5.1,1.22,.79,1.77],J:['Leap','mark',4.31,1.16,1.12,1.32],
 K:['Repel','disc',2.69,1.04,.88],L:['Hook','lane',4.63,1.19,.91,.69],
 M:['Maul','disc',2.28,1.33,1.41],N:['Snare','mark',5.2,1.17,.67,1.41],
 O:['Howl','ring',5,1.51,.78,1.17],P:['Jab','lane',2.58,.83,.75,.54],
 Q:['Quake','disc',3.55,1.63,1.57],S:['Sweep','fan',3.16,1.08,1.08,1.62],
 V:['Bolt','lane',6.14,1.05,.91,.47],Y:['Sting','lane',3.19,1.11,1.18,.54],
 Z:['Storm','mark',5.9,1.04,1.03,1.07]
};
function bestiaryProfile(b){return bestiaryRegions[b.region][3+(b.boss>=0?5+b.boss:b.variant%5)]}
function bestiaryFoe(region,variant,tier,x,z,boss=-1){
 if(!Number.isFinite(x+z)||![region,variant,tier,boss].every(Number.isSafeInteger)||region<0||region>=20||variant<0||variant>=50||tier<1||tier>5||boss< -1||boss>1)throw RangeError('Unknown regional foe');
 const mutation=boss>=0?0:Math.floor(variant/5);
 const beast={region,variant,tier,boss,mutation,homeX:x,homeZ:z,turn:0,beat:0,sense:0,alarm:0,phase:1};
 const [name,body,style]=bestiaryProfile(beast),large=['golem','giant','brute','bear','ram','boar'].includes(body);
 const factor=(1+region*.009)*(large?1.16:style==='kite'?.86:1);
 const max=Math.round([0,58,148,421,1109,2450][tier]*factor*(boss>=0?4.8:1));
 const damage=Math.round([0,17,34,77,175,334][tier]*(1+region*.006)*(boss>=0?1.39:1));
 const heroName=(mutation?bestiaryAdaptations[mutation]+' ':'')+name;
 return {beast,heroName,t:large?'boar':'wolf',x,z,openAir:true,face:0,walk:false,hp:max,max,damage,elite:boss>=0,range:2,wind:0,rest:.54,deadXP:(boss>=0?38:4)*tier};
}
function bestiaryValid(n){
 if(typeof validOmen219==='function'&&!validOmen219(n))return false;
 if(!n||!n.beast)return false;
 const b=n.beast;
 let base;
 try{base=bestiaryFoe(b.region,b.variant,b.tier,b.homeX,b.homeZ,b.boss)}catch(e){if(e instanceof RangeError)return false;throw e}
 return (typeof validPack209!=='function'||validPack209(b))&&(typeof validPulse190!=='function'||validPulse190(n))&&['heroName','t','max','damage','elite','deadXP'].every(k=>base[k]===n[k])&&b.mutation===base.beast.mutation&&
  [n.x,n.z,b.homeX,b.homeZ].every(k=>Number.isFinite(k)&&Math.abs(k)<36)&&
  [n.swing,n.open,n.hit,n.slow].every(k=>k===undefined||Number.isFinite(k)&&k>=0&&k<=8)&&
  (b.lunge===undefined||Number.isFinite(b.lunge)&&b.lunge>=0&&b.lunge<=.29&&Number.isFinite(b.toX+b.toZ)&&Math.abs(b.toX)<=44&&Math.abs(b.toZ)<=44)&&
  [n.x,n.z,n.face,n.hp,n.range,n.wind,n.rest,b.turn,b.beat,b.sense,b.alarm].every(Number.isFinite)&&n.hp>=0&&n.hp<=n.max&&!!n.done===(n.hp===0)&&
  n.range>0&&n.range<=8&&n.wind>=0&&n.wind<=2&&n.rest>=0&&n.rest<=5&&Number.isSafeInteger(b.turn)&&b.turn>=0&&b.beat>=0&&b.sense>=0&&b.alarm>=0&&[1,2,3].includes(b.phase)&&
  (!b.code||typeof b.code==='string'&&Object.hasOwn(bestiaryMoves,b.code))&&
  (b.swipe14===undefined||b.swipe14===true&&b.mutation>0&&b.boss<0&&b.turn%4===1&&!!b.code&&
   [b.aimX,b.aimZ].every(v=>Number.isFinite(v)&&Math.abs(v)<36))&&
  (b.form43===undefined||typeof duels43!=='undefined'&&b.boss>=0&&Number.isInteger(b.form43)&&
   b.form43>=0&&b.form43<duels43.length&&b.code===duelMoves43[b.form43]&&(n.wind>0||n.done)&&
   [b.aimX,b.aimZ].every(v=>Number.isFinite(v)&&Math.abs(v)<36))&&
  (!n.wind||b.code&&[b.aimX,b.aimZ,n.windTotal,n.force].every(Number.isFinite)&&n.wind<=n.windTotal&&n.force>=1&&n.force<=n.damage*4);
}

function bestiarySight(j,n){
 if(!j.grid)return true;
 const floor=j.deep6?.below?caves6(j).grid:j.grid;
 // Follow tile boundaries exactly so narrow corners don't admit an arrow.
 let x=Math.round(n.x/fieldScale),z=Math.round(n.z/fieldScale);
 const tx=Math.round(j.x/fieldScale),tz=Math.round(j.z/fieldScale),dx=j.x-n.x,dz=j.z-n.z;
 const sx=Math.sign(dx),sz=Math.sign(dz);
 for(let pass=0;pass<=fieldSide*2;pass++){
  if(!floor[fieldId(x,z)])return false;
  if(x===tx&&z===tz)return true;
  const a=x===tx?Infinity:((x+.5*sx)*fieldScale-n.x)/dx;
  const c=z===tz?Infinity:((z+.5*sz)*fieldScale-n.z)/dz;
  if(Math.abs(a-c)<1e-8&&(!floor[fieldId(x+sx,z)]||!floor[fieldId(x,z+sz)]))return false;
  if(a<=c)x+=sx;
  if(c<=a)z+=sz;
 }
 return false;
}
function bestiaryThreat(j,n){
 if(n.beast.pulse190&&typeof pulseContact190==='function')return pulseContact190(j,n);
 if(n.beast.form43!==undefined)return duelThreat43(j,n);
 if(n.beast.swipe14)return insideStrike14(j,n);
 const b=n.beast,[,kind,,,,width]=bestiaryMoves[b.code],dx=j.x-n.x,dz=j.z-n.z;
 if(kind==='mark')return Math.hypot(j.x-b.aimX,j.z-b.aimZ)<=width;
 if(kind==='lane'){
  const sn=Math.sin(n.face),cs=Math.cos(n.face),along=dx*sn+dz*cs;
  return along>=0&&along<=n.range&&Math.abs(dx*cs-dz*sn)<=width;
 }
 const d=Math.hypot(dx,dz);
 if(d>n.range)return false;
 if(kind==='ring')return d>=width;
 if(kind==='fan')return dx*Math.sin(n.face)+dz*Math.cos(n.face)>=Math.cos(width)*d;
 return true;
}
function bestiarySignal(j,n){
 for(const q of j.nodes)if(q!==n&&q.beast&&!q.done&&dist(n,q)<6.4)q.beast.alarm=4;
}
function bestiaryDamage(s,n,force){
 const b=n.beast,j=s.journey;
 b.sense=3.2;
 if(b.omen219&&typeof omenBlock219==='function')force=omenBlock219(b,force);
 if(b.boss>=0&&j.deep6?.delivered>=0&&j.deep6.cargo===1)force*=1.24;
 if(b.mutation===1&&!b.called){bestiarySignal(j,n);b.called=true}
 if(n.wind&&b.code==='G'&&!(j.counter>0))force*=.28;
 if(b.mutation===2&&n.hp>n.max*.7&&!(j.counter>0||n.open>0))force*=.5;
 if(b.mutation===9&&n.hp<n.max*.36&&!(j.counter>0||n.open>0))force*=.68;
 if(b.mutation===7&&j.counter>0)force*=1.41;
 return Math.max(1,Math.round(force));
}
function bestiaryPlan(b){
 const [,body,style,rotation,final]=bestiaryProfile(b);
 const phase=b.phase,turn=b.turn,mode=phase===1||!final?style:final;
 let code=rotation[turn%(b.boss<0?3:phase===1?2:phase===2?4:5)];
 if(b.boss>=0&&phase===3&&turn%3===0)code=rotation[4];
 else if(b.mutation===3&&turn%3===2)code=rotation[0];
 else if(b.mutation===5&&turn%3===1)code='P';
 else if(b.mutation===8&&turn%4===2)code='J';
 if(typeof wardenMove42==='function')code=wardenMove42(b,code);
 return {mode,code,body};
}
function bestiaryWind(j,n,code){
 const b=n.beast,[name,kind,r,tell,force]=bestiaryMoves[code],d=dist(j,n);
 delete b.form43;delete b.swipe14;delete b.pulse190;
 if(typeof steps174!=='undefined')steps174.delete(n);
 n.face=d<.001?n.face:Math.atan2(j.x-n.x,j.z-n.z);
 n.range=r*(b.boss>=0?1.09:1);
 b.code=code;b.aimX=j.x;b.aimZ=j.z;
 n.moveName=name;n.wind=n.windTotal=Math.max(.67,tell+.09-.036*b.tier-(b.phase-1)*.053);
 n.force=Math.round(n.damage*force*(b.phase===3||b.mutation===6&&n.hp<n.max*.5?1.27:1));
 if(b.boss>=0&&typeof wardStep174==='function'&&wardStep174(j,n)){
  n.wind=n.windTotal=Math.max(n.wind,1.35);
  n.moveName=name+' → ✦';
 }
 b.turn++;n.walk=false;
 if(code==='O')bestiarySignal(j,n);
}
function bestiaryImpact(s,n,immune,guard,impact=0){
 const j=s.journey,b=n.beast,contact=bestiaryThreat(j,n),phase=b.phase;
 if(contact&&!guard&&typeof intercept5==='function')guard=intercept5(s,n,impact);
 let hit=0;
 if(contact&&guard){
  j.cool=0;j.counter=1.65;n.open=Math.max(n.open||0,1.48);
  if(typeof parryArms179==='function')parryArms179(s,n);
 }
 else if(contact&&!immune){
  const baseForce=typeof rallyForce5==='function'?rallyForce5(j,n):n.force;
  const force=j.watch13?.rule===4&&!j.deep6?.below&&!j.found?Math.ceil(baseForce*1.25):baseForce;
  const damage=j.boon==='guard'?Math.ceil(force*.7):force;
  hit=Math.min(j.hp,s.hero&&typeof heroMitigate==='function'?heroMitigate(s,damage):damage);
  j.hp-=hit;j.hit=.15;
  if(['K','Q','F'].includes(b.code))moveTo(j,j.x-n.x,j.z-n.z,2.46);
  if(b.code==='L')moveTo(j,n.x-j.x,n.z-j.z,1.81);
  if(b.code==='N')j.cool=Math.max(j.cool,.92);
  if(b.code==='I')j.roll=Math.max(j.roll,.59);
  if(b.code==='D'||b.mutation===7)n.hp=Math.min(n.max,n.hp+Math.min(Math.ceil(hit*.62),Math.ceil(n.max*.04)));
  if(b.code==='Y')j.counter=0;
 }
 if(typeof wardImpact42==='function')wardImpact42(s,n,hit,contact);
 if(b.swipe14)breakStrike14(n,contact);
 if(b.form43!==undefined)resolveDuel43(s,n,contact);
 n.swing=.25;
 if(b.code==='C'||b.code==='J'){
  b.lunge=.29;
  b.toX=b.code==='C'?n.x+Math.sin(n.face)*n.range:b.aimX;
  b.toZ=b.code==='C'?n.z+Math.cos(n.face)*n.range:b.aimZ;
  b.jumping=b.code==='J';
 }
 const rapid=b.mutation===5&&b.turn%3===1||b.mutation===3&&b.turn%3===2;
 n.rest=(rapid?.24:.95)+.13*(5-b.tier)-(phase-1)*.14+(guard?.5:0);
 if(typeof settleOrder209==='function')settleOrder209(s,n,hit,contact,guard);
 if(j.formation7)settleVolley7(j,n,hit);
 if(!contact&&['M','G','Q','C'].includes(b.code))n.open=Math.max(n.open||0,n.rest);
 if(typeof pulseNext190==='function'){
  if(j.hp<=0)clearPulse190(b);
  else pulseNext190(s,n,!hit);
 }
 return hit;
}
function bestiaryTick(s,n,dt,protectedFor,guardFor){
 const j=s.journey,b=n.beast;
 if(j.deep6?.below||n.role==='lord'&&j.found<3)return 0;
 n.walk=false;
 if(b.reply190!==undefined&&(b.reply190-=dt)<=0)delete b.reply190;
 for(const k of ['rest','hit','swing','open','slow'])n[k]=Math.max(0,(n[k]||0)-dt);
 b.beat+=dt;b.sense=Math.max(0,b.sense-dt);b.alarm=Math.max(0,b.alarm-dt);
 const dx=j.x-n.x,dz=j.z-n.z,d=Math.hypot(dx,dz),sn=dx/(d||1),cs=dz/(d||1);
 const visible=inSight(j,n);
 if(b.boss>=0&&typeof tickOmen219==='function'&&tickOmen219(s,n,dt,visible,d))return 0;
 if(b.boss>=0&&j.formation7?.volley===2&&!n.wind&&(!visible||n.slow>0||n.open>0))clearVolley7(j.formation7);
 if(n.wind){
  // Do not fire a hidden shot from the fog after the hero retreats.
  if(!visible){n.wind=0;n.rest=.58;delete b.pulse190;delete b.reply190;delete b.form43;delete b.swipe14;if(j.formation7&&b.boss>=0)clearVolley7(j.formation7);return 0}
  if(b.form43!==undefined)n.moveName=onStar43(j,n)?'★ Hold':duels43[b.form43][0]+' → ★';
  if(typeof wardStep174==='function'&&b.boss>=0&&Object.hasOwn(terrainWards42,b.code)){
   const point=wardStep174(j,n),name=terrainWards42[b.code][0];
   if(point)n.moveName=typeof autoGather!=='undefined'&&autoGather?name:dist(j,point)<=stepRadius174?'✦ Hold':name+' → ✦';
  }
  const impact=n.wind;
  n.wind=Math.max(0,n.wind-dt);
  return n.wind?0:bestiaryImpact(s,n,protectedFor>=impact,guardFor>=impact,impact);
 }
 if(b.lunge>0){
  moveTo(n,b.toX-n.x,b.toZ-n.z,dt*dist(n,{x:b.toX,z:b.toZ})/b.lunge);
  b.lunge=Math.max(0,b.lunge-dt);return 0;
 }
 if(typeof unaware5==='function'&&unaware5(j,n,d))return 0;
 if(b.boss>=0){
  const phase=n.hp<=n.max*.3?3:n.hp<=n.max*.65?2:1;
  if(phase>b.phase){
   b.phase=phase;b.turn=0;n.rest=.55;
   if(j.deep6)awaken6(s,n,phase);
   if(phase===3)bestiarySignal(j,n);
  }
 }
 const plan=bestiaryPlan(b);
 const {mode,code,cue}=typeof response189==='function'?response189(j,n,d,plan):plan;
 const hidden=mode==='hide'||b.mutation===4;
 const alert=hidden?2.88:mode==='guard'?3.85:mode==='kite'?6.4:4.98;
 const hearing=j.walk?1.46:j.swing>0?2.21:0;
 if(visible&&d<alert+hearing+.18*b.tier){
  if(!b.sense&&mode==='pack')bestiarySignal(j,n);
  b.sense=2.82;
 }
 // Far encounters remain dormant. Nearby guards and ambushers hold a real post.
 const sign=(b.homeX<0?-1:1)*(b.variant%2?-1:1);
 const drift=(a,c,rate)=>{if(Math.hypot(a,c)>.035)moveTo(n,a,c,dt*rate*(n.slow>0?.4:1))};
 if((!b.sense&&!b.alarm)||d>11||Math.hypot(n.x-b.homeX,n.z-b.homeZ)>12){
  if(d>19&&Math.hypot(n.x-b.homeX,n.z-b.homeZ)<3)return 0;
  const path=hidden||mode==='guard'?0:mode==='roam'?2.65:1.46;
  const angle=b.beat*.54+sign*b.region;
  drift(b.homeX+Math.sin(angle)*path-n.x,b.homeZ+Math.cos(angle)*path*.73-n.z,1.16);
  return 0;
 }
 const [,kind,reach]=bestiaryMoves[code];
 const speed=(mode==='rush'?3.1:mode==='guard'?1.81:2.42)+b.tier*.11+(b.phase-1)*.22;
 const ready=d<reach*(b.boss>=0?1.04:.94);
 const other=j.nodes.some(m=>m!==n&&m.beast&&!m.done&&m.wind>.04&&m.windTotal-m.wind<.62);
 if(visible&&b.tier>=4&&b.boss<0&&typeof screenLord190==='function'&&screenLord190(j,n,d,sn,cs,drift,speed))return 0;
 if(typeof relay209==='function'&&relay209(j,n,dt,visible,drift,speed))return 0;
 if(visible&&!n.rest&&!other&&j.formation7&&warbandWind7(j,n,d))return 0;
 if(visible&&!n.rest&&!other&&typeof openOrder209==='function'&&openOrder209(j,n,d))return 0;
 if(visible&&ready&&!n.rest&&!other){
  const form=typeof duelChoice43==='function'?duelChoice43(b):-1;
  if(form>=0&&armDuel43(j,n,form))return 0;
  bestiaryWind(j,n,code);
  if(cue){n.wind=n.windTotal=Math.max(1.15,n.wind);n.moveName+=' · '+cue}
  if(typeof lockStrike14==='function')lockStrike14(n);
  return 0;
 }
 if(b.mutation===8&&n.hit>.07){drift(cs*sign,-sn*sign,4.1);return 0}
 if(other&&j.formation7&&visible&&advancePack7(j,n,d,sn,cs,drift,speed))return 0;
 if(other&&typeof bracket42==='function'&&bracket42(j,n,d,sn,cs,drift,speed))return 0;
 if(mode==='kite'&&d<2.9&&reach>=4&&n.rest>.2)drift(-dx,-dz,speed*.97);
 else if(mode==='flank'&&d>2.2&&d<5.5)drift(dx+cs*sign*d,dz-sn*sign*d,speed*1.17);
 else if(mode==='wheel'&&d<4.6&&n.rest>.22)drift(cs*sign,-sn*sign,speed);
 else if(mode==='pack'&&d>2.3)drift(dx+cs*sign*1.31,dz-sn*sign*1.31,speed*1.11);
 else if(mode==='guard'&&ready&&n.rest>.1)n.face=Math.atan2(dx,dz);
 else if(d>Math.min(1.41,reach*.65)||!visible)drift(dx,dz,speed);
 else if(kind==='ring'&&d<1.4&&n.rest>.24)drift(-dx,-dz,speed);
 else n.face=Math.atan2(dx,dz);
 return 0;
}


// Shared warning geometry has a finite lifetime per attack shape. It does not grow
// with the number of generated maps. All coordinates use the combat footprint.
const bestiaryWarnings=new Map();
function bestiaryWarning(n,ring){
 if(ring.userData.ward174)ring.userData.ward174.visible=false;
 if(n.beast.form43!==undefined)return drawDuel43(n,ring);
 if(ring.userData.star43)ring.userData.star43.visible=false;
 if(n.beast.pulse190&&typeof drawPulse190==='function')return drawPulse190(n,ring);
 if(n.beast.swipe14)return drawStrike14(n,ring);
 const b=n.beast,[,shape,,,,size]=bestiaryMoves[b.code],key=shape+':'+(size||0);
 if(!bestiaryWarnings.has(key)){
  let fill=dangerGeo,edge=outlineGeo;
  if(shape==='lane'){
   fill=new T.PlaneGeometry(1,2).translate(.5,0,0);
   const path=new T.Shape();
   path.moveTo(0,-1);path.lineTo(1,-1);path.lineTo(1,1);path.lineTo(0,1);path.closePath();
   const hole=new T.Path();
   hole.moveTo(.016,-.935);hole.lineTo(.016,.935);hole.lineTo(.984,.935);hole.lineTo(.984,-.935);hole.closePath();
   path.holes.push(hole);edge=new T.ShapeGeometry(path);
  }else if(shape==='fan'){
   fill=new T.CircleGeometry(1,36,-size,size*2);
   edge=new T.RingGeometry(.96,1.01,36,1,-size,size*2);
  }
  bestiaryWarnings.set(key,[fill,edge]);
 }
 let [fill,edge]=bestiaryWarnings.get(key);
 if(shape==='ring'){
  const id='hollow'+n.range+':'+size;
  if(!bestiaryWarnings.has(id))bestiaryWarnings.set(id,new T.RingGeometry(size/n.range,1,44));
  fill=bestiaryWarnings.get(id);
 }
 ring.geometry=fill;ring.children[0].geometry=edge;
 ring.rotation.set(-Math.PI/2,0,n.face-Math.PI/2);
 if(shape==='mark'){
  const rise=typeof landRise42==='function'&&state.journey?.expanse!=null?landRise42(state.journey,{x:b.aimX,z:b.aimZ}):0;
  ring.position.set(b.aimX,.179+rise,b.aimZ);ring.scale.setScalar(size);
 }else if(shape==='lane')ring.scale.set(n.range,size,1);
 const progress=n.wind/n.windTotal;
 ring.children[0].scale.setScalar(1+.021*Math.sin(progress*13));
 if(b.boss>=0&&typeof drawStep174==='function'&&typeof state!=='undefined')drawStep174(state.journey,n,ring);
}
function bestiaryModel(n){
 const b=n.beast,[,body]=bestiaryProfile(b),[,skin,shine]=bestiaryRegions[b.region];
 const root=new T.Group(),core=new T.Group(),mask=new T.Group(),legs=[new T.Group(),new T.Group()];
 const large=b.boss>=0,iron=large?0xffb94d:0x959490,dark=0x2a2432,bone=0xffe2a1;
 const fur=({bear:0x644236,boar:0x7b4331,stag:0xb57946,wolf:0x75747d,ram:0xcabb9b,hawk:0x995931,knight:0x777788,hunter:0x624636,cat:0xc88d4a,giant:0x937669,brute:0x997252,golem:0x797681,wraith:0x3f4364})[body]||skin;
 const side=[-1,1],flight=['hawk','bat','drake'].includes(body),floating=body==='wraith'||body==='mage';
 const human=['giant','brute','knight','hunter','mage','golem','wraith'].includes(body);
 const crawler=['crab','scorpion','spider','beetle'].includes(body);
 const slim=body==='serpent',big=['giant','brute','golem'].includes(body);
 const y=human?(big?.74:.73):flight?.87:crawler?.4:slim?.69:body==='raptor'?.72:body==='toad'?.32:.53;
 const hx=0,hy=y+(human?.47:crawler?.08:slim?.26:flight?.14:.21),hz=human?.03:flight?.31:crawler?.37:slim?.13:.42;
 const horn=(g,c,x,y,z,r,h,a=0)=>{const m=cone(g,c,x,y,z,r,h);m.rotation.x=a;return m};
 const spike=(g,c,x,y,z,size,a)=>{const m=horn(g,c,x,y,z,.087,size);m.rotation.z=a;return m};
 if(human){
  const w=big?.432:.297;
  if(body==='golem'){
   box3(core,fur,0,y,0,.81,.627,.49);
   for(const d of side){
    box3(core,skin,d*.37,y+.24,0,.248,.26,.48).rotation.z=-.21*d;
    box3(core,shine,0,y-.176*d,.25,.46,.042,.04);
   }
  }else{
   blob(core,fur,0,y,0,w,.412,.215);
   post(core,dark,0,y-.13,0,w*.89,.074);
   box3(core,iron,0,y-.126,.228,.102,.098,.034);
  }
  if(floating){
   horn(core,skin,0,y-.04,0,.359,.85);
   for(let k=-2;k<=2;k++)horn(core,dark,k*.109,y-.38,-.173,.088,.478-.045*(k+2),Math.PI-.29);
  }else{
   box3(core,skin,0,y+.07,-.226,w*1.79,.64,.098).rotation.x=.216;
   for(const [i,d] of side.entries()){
    post(legs[i],dark,d*w*.502,-.202,0,w*.31,.415);
    box3(legs[i],fur,d*w*.502,-.434,.062,w*.725,.185,.307);
   }
  }
  for(const [i,d] of side.entries()){
   blob(core,skin,d*w,y+.16,0,w*.561,.172,.197);
   box3(legs[i],fur,d*(w+.082),.201,.07,w*.576,.37,.153).rotation.x=-.418;
   blob(legs[i],big?skin:bone,d*(w+.082),.044,.149,big?.162:.083);
  }
  const grip=w+.082;
  if(body==='knight'){
   post(legs[0],iron,-grip,.19,.296,.296,.076).rotation.x=Math.PI/2;
   post(legs[0],skin,-grip,.19,.345,.225,.043).rotation.x=Math.PI/2;
   box3(legs[0],bone,-grip,.19,.378,.072,.411,.03);
   box3(legs[1],iron,grip,.264,.262,.091,.635,.041).rotation.x=.45;
   box3(legs[1],bone,grip,.089,.191,.252,.052,.071);
  }else if(body==='mage'||body==='wraith'){
   post(legs[1],iron,grip,.15,.22,.033,1.265);
   blob(legs[1],shine,grip,.83,.22,.137,.206,.137);
   if(body==='wraith')for(const d of side){
    const mantle=horn(core,skin,d*.328,y+.245,-.257,.171,.736,-.82);
    mantle.rotation.z=-.68*d;
   }
  }else if(body==='hunter'&&bestiaryProfile(b)[2]==='flank'){
   for(const [i,d] of side.entries()){
    box3(legs[i],iron,d*grip,.097,.339,.059,.073,.455).rotation.x=-.31;
    box3(legs[i],shine,d*grip,.087,.235,.154,.069,.05);
   }
   box3(mask,skin,0,-.093,.178,.355,.122,.079);
  }else if(body==='hunter'){
   for(const d of side)box3(legs[1],bone,grip,.04+d*.22,.256,.055,.48,.054).rotation.x=-.333*d;
   post(legs[1],iron,grip,.04,.16,.014,.89);
   for(let i=0;i<3;i++)box3(core,bone,-.192+i*.092,y+.39,-.287,.03,.46,.039).rotation.z=-.224;
  }else if(body!=='golem'){
   post(legs[1],dark,grip,.185,.297,.051,.852).rotation.x=.65;
   box3(legs[1],iron,grip,.555,.55,.36,.211,.202);
  }
 }else if(flight){
  blob(core,skin,0,y,0,.226,.232,.487);
  for(const [i,d] of side.entries()){
   const wing=legs[i],span=body==='drake'?1.14:.83;
   for(let f=0;f<4;f++){
    const feather=blob(wing,f%2===0?skin:fur,d*span*(.48-.035*f),.045*f,-.15*f,span*(.542-.035*f),.067,.157);
    feather.rotation.y=d*(-.056+f*.187);feather.rotation.z=d*.103;
   }
   if(body==='hawk')box3(wing,bone,d*.57,.025,.11,.471,.046,.105);
   else spike(wing,shine,d*span*.75,.079,.173,.243,-d*.72);
   horn(core,iron,d*.088,y-.16,-.19,.064,.373,Math.PI-.41);
  }
  horn(core,fur,0,y-.04,-.519,.176,body==='drake'?.82:.49,-Math.PI/2);
 }else if(crawler){
  const count=body==='beetle'?3:4;
  blob(core,body==='beetle'?iron:skin,0,y,-.054,.434,.278,.476);
  for(let q=0;q<count;q++)for(const [i,d] of side.entries()){
   const leg=legs[(q+i)%2],z=.294-.193*q;
   box3(leg,fur,d*.442,.012,z,.394,.087,.094).rotation.z=.354*d;
   box3(leg,dark,d*.615,-.113,z,.083,.416,.084).rotation.z=.31*d;
  }
  if(body==='crab'||body==='scorpion'){
   for(const [i,d] of side.entries()){
    blob(legs[i],skin,d*.48,.128,.437,.196,.144,.263);
    for(const e of side)horn(legs[i],bone,d*.48+.097*e,.131,.682,.082,.221,Math.PI/2).rotation.z=.39*e;
   }
  }
  if(body==='scorpion'){
   for(let f=0;f<5;f++)blob(core,skin,0,y+.152*f,-.411-.271*Math.sin(f*.8),.133);
   horn(core,shine,0,y+.545,-.177,.123,.36,2.09);
  }
  if(body==='beetle')box3(core,dark,0,y+.196,-.073,.044,.138,.749);
 }else if(slim){
  for(let i=0;i<7;i++)blob(core,i%2?skin:dark,.209*Math.sin(i*1.08),.116+i*.111,-.125-.205*Math.sin(i*.79),.205-.009*i,.153,.24);
  for(let i=0;i<5;i++)blob(legs[i%2],skin,.43*Math.sin(i*.712),-.48,-.06-.384*Math.cos(i*.712),.177);
 }else{
  const width=body==='bear'?.375:body==='toad'?.398:.304;
  blob(core,fur,0,y,0,width,body==='bear'?.369:.267,.535);
  if(body==='raptor')blob(core,skin,0,y+.108,.203,.21,.378,.26);
  for(const [i,d] of side.entries()){
   for(const [k,v] of side.entries()){
    const pair=legs[(i+k)%2],h=body==='raptor'&&v>0?.197:y;
    box3(pair,fur,d*width*.669,-h*.44,v*.245,.122,h,.142).rotation.x=d*.1;
    blob(pair,dark,d*width*.669,-h+.092,v*.245+.046,.11,.087,.159);
   }
  }
  if(body!=='toad'){
   const tail=body==='cat'||body==='raptor'?.793:.441;
   blob(core,skin,0,y+.101,-.414-tail*.33,.097,.113,tail*.52).rotation.x=.312;
  }else for(const d of side)blob(core,shine,d*.251,y+.138,.351,.142);
  if(body==='wolf'||body==='bear')for(let i=-1;i<=1;i++)horn(core,skin,i*.121,y+.239,.164,.126,.328,-.533);
 }
 // Individual crests identify regions even on species that share a skeleton.
 const skull=human?(big?.233:.193):flight?.194:slim?.229:.214;
 const armor=body==='knight'||body==='golem'||body==='brute';
 if(armor)box3(mask,iron,0,0,0,.404,.398,.355);
 else blob(mask,fur,hx,0,0,skull*1.17,skull,skull);
 if(!human){
  if(flight)horn(mask,bone,0,-.046,.219,.115,.285,1.763);
  else blob(mask,skin,0,-.078,.148,.168,.104,.172);
 }
 if(body==='mage'||body==='wraith')horn(mask,skin,0,.167,0,.268,.55,-.284);
 if(body==='knight')box3(mask,skin,0,.253,0,.103,.15,.384);
 for(const d of side){
  if(body==='stag'){
   post(mask,bone,d*.227,.297,-.029,.035,.536).rotation.z=-d*.387;
   for(let k=0;k<2;k++)spike(mask,bone,d*(.31+k*.066),.352+k*.114,0,.23,-d*.58).scale.x=.039;
  }else if(body==='ram'){
   for(let k=0;k<7;k++)blob(mask,bone,d*.24,.074+.154*Math.sin(k*.777),.159*Math.cos(k*.777),.074-.004*k);
  }else if(body==='boar'||body==='toad')horn(mask,bone,d*.154,-.03,.227,.047,.22,.201);
  else if(!human&&!crawler&&body!=='hawk')spike(mask,skin,d*.172,.176,0,.301,-.44*d);
  else if(big)spike(mask,bone,d*.194,.217,0,.252,-.52*d);
  blob(mask,dark,d*.102,.018,.164,.082,.069,.068);
  box3(mask,shine,d*.097,.032,.217,.109,.057,.047).rotation.z=.21*d;
 }
 if(large){
  post(mask,iron,0,.185,0,.273,.079);
  for(let k=0;k<7;k++)horn(mask,k===0?shine:iron,.202*Math.sin(k*.897),.294,.202*Math.cos(k*.897),.078,k===0?.367:.21);
 }else{
  const trim=b.mutation?0xffcf68:shine;
  for(let k=0;k<=b.region%3;k++)horn(core,trim,(k-b.region%3/2)*.133,y+.284,-.171,.073,.169+.058*(b.region%4),-.48);
  if(b.mutation&&typeof crest14==='function')crest14(b,core,mask,y,skin,shine);
 }
 if(b.boss>=0&&b.tier>=3&&typeof crest219==='function')crest219(b,mask,horn,spike);
 const torso=bake(core),head=bake(mask),left=bake(legs[0]),right=bake(legs[1]);
 root.add(torso,head,left,right);
 const mark=new T.Group();
 blob(mark,shine,0,0,0,.118);for(let i=0;i<4;i++)spike(mark,bone,0,0,0,.46,i*Math.PI/4);
 const fx=bake(mark,false);fx.visible=false;root.add(fx);
 root.userData.rig={torso,head,left,right,fx,hy,hz,pivot:human?y-.21:flight||slim?y:crawler?.319:y,flight,floating,slim,human};
 return root;
}
function bestiaryPose(obj,n,t,ring){
 const b=n.beast,u=obj.userData.rig,c=Math.sin(t*(n.walk?12:3.7)+b.homeX),f=u.flight;
 const tell=n.wind?1-n.wind/n.windTotal:0,hit=n.swing>0?Math.sin(n.swing*4*Math.PI):0;
 const stride=f?.412*Math.sin(t*9):(n.walk?.473:.036)*c;
 if(u.floating||f)obj.position.y+=.118+.105*Math.sin(t*3.55);
 if(b.jumping&&b.lunge>0)obj.position.y+=.868*Math.sin(Math.PI*b.lunge/.29);
 if(b.mutation===4&&!b.sense&&!n.wind)obj.position.y-=.244;
 const scale=1+.019*c+(b.phase-1)*.066;
 u.torso.scale.y=scale;
 u.head.position.set(u.slim?.164*c:0,u.hy*scale+tell*.102,u.hz+hit*.12);
 u.head.rotation.x=-tell*.376+hit*.472;
 u.head.rotation.y=!n.wind?.118*Math.sin(t*2.39):0;
 if(b.mutation&&typeof stand14==='function')stand14(u,n,tell);
 u.left.position.y=u.right.position.y=u.pivot;
 if(f){u.left.rotation.z=stride;u.right.rotation.z=-stride}
 else{
  u.left.rotation.x=stride;u.right.rotation.x=-stride-(u.human?.68*tell:0)+hit*.58;
  if(u.slim){u.left.position.x=.126*c;u.right.position.x=-.126*c}
 }
 if(n.wind&&ring)bestiaryWarning(n,ring);
 u.fx.visible=!!n.wind||n.swing>0;
 if(!u.fx.visible)return;
 u.fx.position.set(0,u.hy+.24,u.hz+.13);
 u.fx.scale.setScalar(.33+.85*tell+.33*hit);
 u.fx.rotation.set(t*2.8,0,t*4.1);
 if(n.swing>0&&['Z','A','V','I','N','L'].includes(b.code)){
  const p=1-n.swing*4,d=Math.hypot(b.aimX-n.x,b.aimZ-n.z);
  u.fx.position.y=u.hy*(1-p)+Math.sin(Math.PI*p)*.75;
  u.fx.position.z=d*p/obj.scale.z;u.fx.scale.setScalar(.79);
 }
}

