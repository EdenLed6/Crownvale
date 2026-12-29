'use strict';

// A pattern has three weapons and a full suit. Stable numeric ids are also the save format.
const heroSets=[
 ['Alder','Steadfast','+8 health','Tanner’s Edge|Kindling|Reed Pike|Rowan Buckler|Forester’s Hood|Moss Vest|Trail Shoes|Woodwright’s Gloves|Spring Band|Stag Tooth'],
 ['Shore','Current','+1 stamina per second','Gull Bow|Oyster Knives|Salt Staff|Limpet Shield|Reef Visor|Fishscale Coat|Tidewalkers|Net Grips|Anchor Ring|Shell Whistle'],
 ['Cairn','Leverage','+2 attack','Keystone|Quarry Spear|Hazel Arc|Gate Plank|Stonecap|Slate Mail|Pathfinders|Miner’s Wraps|Oath Ring|Cairn Token'],
 ['Lark','Watch','+0.15 m reach','Sun Pins|Song Rod|Dawn Saber|Nest Guard|Wingspan|Pinion Mantle|Wren Boots|Plume Mitts|Amber Loop|Feather Bell'],
 ['Hearth','Embers','+3 tonic healing','Ironwood Lance|Kiln Bow|Cinder Pair|Oven Door|Brass Mask|Riveted Apron|Coal Treads|Fire Grips|Smith’s Seal|Hot Ash'],
 ['Drownmere','Ebb','+4% counter power','Marsh Crook|Reed Blade|Fen Hatchet|Bog Shell|Willow Veil|Weeping Mail|Mudskippers|Silt Claws|Fog Band|Rain Eye'],
 ['Glacier','Permafrost','-2% incoming damage','Snow Fang|White Cleaver|Icicle|Mirror Shield|Frost Crown|Blue Carapace|Rime Treads|Hail Gauntlets|Seal of Winter|Frozen Tear'],
 ['Crag','Resolve','+6 max stamina','Goat Horn|Twin Scree|Eagle Standard|Cliff Face|Ridge Helm|Basalt Mantle|Peak Walkers|Talons|Summit Ring|Mountain Heart'],
 ['Vesper','Nightfall','+5% charged power','Dusk Splitter|East Star|Twilight Arc|Moon Disk|Gloom Circlet|Midnight Coat|Shadow Steps|Star Mitts|Comet Band|Evening Star'],
 ['Brine','Undertow','+6% power below half life','Cutwater Pair|Spindrift|Deep Current|Keelwall|Diver’s Crown|Coral Coat|Gale Striders|Storm Grips|Black Pearl|Sea Glass'],
 ['Thistle','Barbs','+4% power vs elites','Briar Sting|Thorn Arc|Adder Fangs|Hawthorn|Nettle Mask|Petal Weave|Fox Slippers|Root Knuckles|Vine Band|Living Seed'],
 ['Lantern','Radiance','+1 health per kill','Beacon Rod|Beacon Flame|Dawn Breaker|Sunwheel|Glow Cage|Glintscale|Beacon Boots|Spark Gloves|Guiding Ring|Last Wick'],
 ['Sovereign','Command','+4 attack','Kingsbane|Housebreaker|Gilt Spire|Royal Crest|War Crown|King’s Plate|Regal Greaves|Crown Fists|Dynasty Seal|Founder’s Key'],
 ['Ashfall','Phoenix','+14 health','Ember Rain|Black Talons|Phoenix Branch|Obsidian|Firebird|Lava Shell|Flame Wings|Coal Hands|Molten Gold|Eternal Coal'],
 ['Hollow','Echo','+1.5 stamina per second','Bell Ringer|Grave Nail|Echo Harp|Silent Vault|Pale Halo|Shroud|Ghost Walkers|Bone Hands|Hushed Oath|Last Chime']
];
const heroSlots=['Weapon','Shield','Helm','Mail','Boots','Gloves','Ring','Charm'];
const heroIcons=['sword','shield','helm','shield','map','axe','gold','gem'];
const heroRarities=['Common','Uncommon','Rare','Epic','Legendary'];
const heroWeapons=[
 ['Sword','sword',2.24,.48,1,'Balanced · Extra counter damage'],
 ['Axe','axe',2.33,.79,1.65,'Heavy · Bites through guarded foes'],
 ['Spear','sword',3.55,.62,1.04,'Reach · Extra damage at distance'],
 ['Bow','bow',6.5,.88,1.18,'Ranged · Stronger beyond 4 m'],
 ['Knives','axe',1.98,.29,.5,'Quick · Double damage every third hit'],
 ['Staff','fire',5.25,1.07,1.56,'Ranged · Slows the next enemy approach']
];
// Family and cut select a second property. Values scale by rarity, independent of sockets.
const heroTraits=[
 ['Stamina','+',4,1],['Stamina/s','+',.4,.1],['Damage taken','-',2,.5,'%'],
 ['Parry window','+',.05,.01,'s'],['Art cost','-',4,1,'%'],['Art cooldown','-',4,1,'%'],
 ['Charge','+',8,2,'%'],['HP on kill','+',1,1],['Stamina on kill','+',4,1],
 ['Reach','+',.12,.03,' m'],['Counter','+',8,2,'%'],['vs wounded','+',5,1,'%'],
 ['vs elites','+',6,2,'%'],['ATK below half HP','+',6,2,'%'],['Buff duration','+',.3,.05,'s']
];
const heroTraitText=p=>{
 const [name,sign,,,unit='']=heroTraits[p.trait];
 return sign+p.value+unit+' '+name;
};
const heroCatalog=heroSets.flatMap(([family,label,effect,list],set)=>list.split('|').map((name,i)=>{
 const slot=Math.max(0,i-2),tier=Math.floor(set/3),weapon=slot?null:([0,3,1,4,2,5][set%6]+i)%6;
 const scale=tier+1,attack=[3,0,0,0,0,1,1,0][slot]*scale,hp=[0,5,4,7,3,0,0,3][slot]*scale;
 // Shore staff extends buffs, its boots reward fighting at low health.
 const trait=set===1?[5,9,14,2,6,10,13,3,7,11][i]:(set*5+i*4+Math.floor(set/3)*2)%heroTraits.length;
 const [, ,base,growth]=heroTraits[trait],value=+(base+tier*growth).toFixed(2);
 return {id:set*10+i,set,trait,value,family,label,effect,name,slot,tier,weapon,attack,hp,icon:slot?heroIcons[slot]:heroWeapons[weapon][1]};
}));
const heroGems=['Ruby','Pearl','Jade'],heroGemEffects=['+2 attack','+8 health','+5 stamina'];
const heroEnchants=['Keen','Guarded','Quick'],heroEnchantEffects=['+1 attack','+5 health','+0.5 stamina / s'];
const heroLayout=()=>({wear:Array(8).fill(-1),bar:[0,1,-1,-1]});
function heroInit(s){
 s.hero??={kits:[heroLayout(),heroLayout(),heroLayout()],active:0,bag:[],marks:0,dust:0,wins:0,lands:0,skills:[],assist:false};
 return s.hero;
}
const heroKit=s=>s.hero?.kits[s.hero.active];
function heroWeapon(s){return heroCatalog[heroKit(s)?.wear[0]]?.weapon??0}
function heroGrade(s){return heroCatalog[heroKit(s)?.wear[0]]?.tier??0}
function heroReach(s){const stats=heroStats(s);return heroWeapons[heroWeapon(s)][2]+.15*stats.sets[3]+stats.traits[9]+.05*heroTraining(s,2,0)+(s.journey?.sightBuff>0?4:0)}

const heroDisciplines=[
 ['Duelist','sword',['+1 power','+4% counter force','+5% charge damage','+2% blade speed'], 'Feint|High cut|Fencer|Swift hand|Riposte|Precision|Deep cut|Momentum|Flicker|Cross step|Twin fang|Strong arm|Great cleave|Onslaught|Master at arms'],
 ['Sentinel','shield',['+6 health','-1% incoming','+0.04s parry','+4% ward strength'], 'Watchman|Chain links|Timing|Stonewall|Brace|Oak heart|Plate|Redirection|Rally|Pavise|Keep guard|Bastion|Deflect|Fortress|Vanguard'],
 ['Wayfarer','bow',['+0.05 m reach','+3% ranged power','+1 gather','+0.5 stamina / s'],'Aim|Bodkin|Picker|Trail wind|Hobble|Eyesight|Broadhead|Gatherer|Signal|Trot|Eagle eye|Piercer|Forager|Run wild|Vigil'],
 ['Mystic','gem',['+5 stamina','+4% staff force','+0.3s blessing duration','-2% skill cost'],'Attune|Arcana|Wisdom|Quiet|Flux|Clarity|Polarity|Flow|Ember|Spirit|Insight|Voltaic|Ley lines|Silence|Ascendant'],
 ['Apothecary','potion',['+4 tonic healing','+3 health','+1 life on kill','+2% force at low life'],'Distil|Herbal lore|Wellspring|Last breath|Salve|Purify|Bind wounds|Renewal|Balm|Desperate|Brew|Heal|Bloodroot|Survive|Lifebloom'],
 ['Reaver','axe',['+3% vs elites','+1 attack','+2% vs wounded','+2 stamina on kill'],'Hunt|Strength|Blood scent|Battle roar|Sunder|Tracker|Fight|Mercy|Wrath|Crow feast|Cull|Maim|Execute|War cry|Slayer']
];
const heroArts=[
 ['Parry','shield',12,1.65,'Block for 0.6s. An impact opens a counter.'],
 ['Charge','sword',28,5,'Your next strike within 4s deals double damage.'],
 ['Riposte','sword',22,6,'Break armor for 2s and reset Strike.'],
 ['Flicker','axe',34,10,'Triple Strike speed for 2s.'],
 ['Brace','shield',28,9,'Halve damage for 5s.'],
 ['Rally','heart',25,18,'Restore 18% health.'],
 ['Hobble','bow',16,6,'Slow nearby pursuers for 5s.'],
 ['Signal','map',25,11,'Gain 4 m of reach for 5s.'],
 ['Flux','gem',14,16,'Refill 45 stamina.'],
 ['Ember','fire',38,11,'Increase damage by 50% for 4s.'],
 ['Salve','potion',24,15,'Restore 10% health.'],
 ['Balm','food',32,18,'Restore 12% health and gain 3s of protection.'],
 ['Sunder','axe',30,7,'Empower the next blow and break armor for 2s.'],
 ['Wrath','wolf',44,14,'Triple Strike speed and power up for 3s.']
];
const heroTrees=heroDisciplines.map(([name,icon,perks,names],tree)=>{
 let passive=0;
 return names.split('|').map((label,i)=>{
  const id=tree*15+i,art=i===4||i===8?tree*2+(i===4?2:3):-1;
  const effect=art<0?(passive++)%4:-1;
  // Two branches grow from the root. Both paths open at the next choice.
  const req=i===0?[]:i===1||i===2?[id-i]:i===14?[id-1,id-2]:[id-2];
  return {id,tree,label,art,effect,req,detail:art<0?perks[effect]:heroArts[art][4]};
 });
});
const heroNodes=heroTrees.flat();
const heroLinks=[
 ['Mirror steel','Riposte also raises a ward for 2s.'],
 ['Moon snare','Hobble consumes half stamina.'],
 ['Blood pact','Sunder restores 10% health outside no-heal oaths.']
];
const heroLinked=(s,pair)=>s.hero.skills.includes(pair*30+4)&&s.hero.skills.includes(pair*30+19);
const heroKnows=(h,id)=>id===0||id===1||h.skills.some(k=>heroNodes[k]?.art===id&&id>=2);
function heroTraining(s,tree,effect){
 let t=0;
 if(s.hero)for(const id of s.hero.skills)if(heroNodes[id].tree===tree&&heroNodes[id].effect===effect)t++;
 return t;
}
const heroSkillTotal=h=>Math.min(54,(h.marks>0?1:0)+Math.floor(h.wins/3));
const heroSkillFree=h=>heroSkillTotal(h)-h.skills.length;
const heroInRange=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
function heroValid(s){
 const h=s.hero;if(!h)return s.v===1&&h===undefined;
 const array=(a,n)=>Array.isArray(a)&&a.length===n;
 if(!heroInRange(h.marks,0,6)||!heroInRange(h.dust,0,1e7)||!heroInRange(h.wins,0,1e7)||!heroInRange(h.lands,0,12)||typeof h.assist!=='boolean'||!heroInRange(h.active,0,2)||!array(h.kits,3))return false;
 if(!Array.isArray(h.skills)||h.skills.length>54||heroSkillFree(h)<0||new Set(h.skills).size!==h.skills.length||!h.skills.every(i=>heroInRange(i,0,89)&&heroNodes[i].req.every(k=>h.skills.includes(k))))return false;
 if(!Array.isArray(h.bag)||h.bag.length>150||!h.bag.every(v=>v&&heroInRange(v.id,0,149)&&heroInRange(v.gem,-1,2)&&heroInRange(v.enchant,-1,2))||new Set(h.bag.map(v=>v.id)).size!==h.bag.length)return false;
 if(!h.kits.every(k=>k&&array(k.wear,8)&&k.wear.every((id,slt)=>id===-1||heroInRange(id,0,149)&&heroCatalog[id].slot===slt&&h.bag.some(v=>v.id===id))&&array(k.bar,4)&&k.bar.every(v=>v===-1||heroInRange(v,0,13)&&heroKnows(h,v))&&new Set(k.bar.filter(v=>v>=0)).size===k.bar.filter(v=>v>=0).length))return false;
 if(typeof validWing209==='function'&&!validWing209(s.journey))return false;
 if(typeof validArms189==='function'&&!validArms189(s))return false;
 const j=s.journey;
 if(j?.shot>0){
  const m=j.mark;
  if(j.shot>.22||!m||!heroInRange(m.damage,1,1e6)||!Number.isFinite(m.x+m.z)||!heroInRange(m.index,0,100)||typeof m.slow!=='boolean')return false;
 }
 if(j?.saga){
  if(!heroInRange(j.saga.region,0,11)||!j.rooms)return false;
  for(const room of Object.values(j.rooms)){
   if(!Array.isArray(room?.nodes)||!room.nodes.every(n=>n&&(!enemy(n)||heroInRange(n.heroType,0,35)&&
    heroInRange(n.max,1,1e6)&&heroInRange(n.hp,0,n.max)&&heroInRange(n.damage,1,1e5)&&
    (n.heroBoss===undefined||heroInRange(n.heroBoss,0,11))&&(n.heroElite===undefined||heroInRange(n.heroElite,0,17)))))return false;
  }
 }
 return !j||(['stamina','guard','ward','might','haste','blaze','sightBuff','shot'].every(k=>j[k]===undefined||Number.isFinite(j[k])&&j[k]>=0&&j[k]<=300)&&(j.heroCD===undefined||array(j.heroCD,14)&&j.heroCD.every(v=>Number.isFinite(v)&&v>=0&&v<=18)));
}
function heroStats(s){
 const h=s.hero,k=heroKit(s),sets=Array(15).fill(0),traits=Array(heroTraits.length).fill(0);
 let power=0,hp=0,stamina=100,regen=9+bellRank(s,1);
 for(const b of s.saga?.books||[])if(b.watch){
  if(b.watch&1)hp+=4;
  if(b.watch&2)power++;
  if(b.watch&4)stamina+=2;
  if(b.watch&8)regen+=.25;
 }
 if(k)for(const id of k.wear){
  if(id<0)continue;
  const item=heroCatalog[id],v=h.bag.find(v=>v.id===id);
  traits[item.trait]+=item.value;sets[item.set]++;power+=item.attack;hp+=item.hp;
  if(v.gem===0)power+=2;if(v.gem===1)hp+=8;if(v.gem===2)stamina+=5;
  if(v.enchant===0)power++;if(v.enchant===1)hp+=5;if(v.enchant===2)regen+=.5;
 }
 // Consecutive pairs grant the family bonus, capping at four stacks.
 for(let i=0;i<sets.length;i++)sets[i]=Math.floor(sets[i]/2);
 hp+=sets[0]*8+sets[13]*14+6*heroTraining(s,1,0)+3*heroTraining(s,4,1);
 power+=sets[2]*2+sets[12]*4+heroTraining(s,0,0)+heroTraining(s,5,1);
 stamina+=sets[7]*6+5*heroTraining(s,3,0);regen+=sets[1]+sets[14]*1.5+.5*heroTraining(s,2,3);
 if(typeof applyRelics42==='function'){
  const pair=applyRelics42(s,traits);
  if(pair===0)hp+=16;
  if(pair===1)power+=4;
 }
 if(k&&s.master7&&typeof masteryStats7==='function')masteryStats7(s,k,traits);
 if(s.shell9&&typeof styleStats9==='function')styleStats9(s,traits);
 if(s.craft6&&typeof applyDies6==='function')applyDies6(s,traits);
 return {power,hp,stamina:stamina+traits[0],regen:regen+traits[1],sets,traits};
}
const heroPower=s=>heroStats(s).power,heroHealth=s=>heroStats(s).hp;

const heroLocks=[1,3,5,8,11];
function heroRequirement(h,p){
 if(h.lands>=heroLocks[p.tier])return '';
 if(p.tier===0)return h.marks?'':'Win a dungeon';
 return 'Win in region '+heroLocks[p.tier];
}
function heroVictory(s,j){
 if(!j||j!==s.journey||!j.cleared||j.heroClaimed)return false;
 const h=heroInit(s),region=j.saga?.region??j.commission?.region??-1;
 j.heroClaimed=true;
 if(region<0&&h.marks>=6)return false;
 h.marks=Math.min(6,h.marks+1);
 let award=1;
 if(region>=0){
  h.wins++;h.lands=Math.max(h.lands,region+1);
  award+=Math.floor(region/3)+(j.saga?.kind==='trial'?2:0);
 }
 h.dust+=award;
 // Rescue the first pattern early. Then each region awards patterns in a deterministic shuffle.
 const tier=Math.max(0,heroLocks.filter(l=>h.lands>=l).length-1);
 const loot=h.marks===1||(region>=0&&h.wins%3===1);
 let id=0;
 if(loot&&region>=0){
  const owned=new Set(h.bag.map(v=>v.id));
  const start=Math.floor((h.wins-1)/3)+1;
  for(let i=0;i<30;i++){
   id=tier*30+((start+i)*17+11*region)%30;
   if(!owned.has(id))break;
  }
 }
 const found=loot&&!h.bag.some(v=>v.id===id);
 if(found)h.bag.push({id,gem:-1,enchant:-1});
 else if(loot){h.dust++;award++}
 j.heroReward=(found?heroCatalog[id].name+' · ':'')+'+'+award+' embers';
 return true;
}
const heroRecipe=item=>({...cost(6+item.tier*4,4+item.tier*5,0,5+item.tier*4),steel:1+item.tier*2});
const heroEmbers=item=>2+item.tier*3;
function heroChange(s,op,id,k){
 if(s.journey||!s.hero||!Number.isInteger(id))return false;
 if(['learn','reset','bind'].includes(op)&&!lvl(s,'barracks')||op==='break'&&!lvl(s,'forge'))return false;
 const h=s.hero,kit=heroKit(s),pattern=heroCatalog[id],item=h.bag.find(v=>v.id===id);
 if(op==='kit'){
  if(!heroInRange(id,0,2)||h.active===id)return false;
  h.active=id;
 }else if(op==='aid'){
  h.assist=!h.assist;
 }else if(op==='learn'){
  const skill=heroNodes[id];
  if(!skill||h.skills.includes(id)||heroSkillFree(h)<=0||!skill.req.every(k=>h.skills.includes(k)))return false;
  h.skills.push(id);
  if(skill.art>=0&&kit.bar.includes(-1))kit.bar[kit.bar.indexOf(-1)]=skill.art;
 }else if(op==='reset'){
  if(!h.skills.length||!pay(s,cost(0,0,0,5)))return false;
  h.skills=[];for(const k of h.kits)k.bar=[0,1,-1,-1];
 }else if(op==='bind'){
  if(!heroInRange(id,0,3)||!heroInRange(k,-1,13)||k>=0&&!heroKnows(h,k))return false;
  if(k>=0&&kit.bar.includes(k))kit.bar[kit.bar.indexOf(k)]=kit.bar[id];
  kit.bar[id]=k;
 }else if(op==='make'){
  if(!pattern||item||lvl(s,'forge')<1||heroRequirement(h,pattern)||h.dust<heroEmbers(pattern)||!pay(s,heroRecipe(pattern)))return false;
  h.dust-=heroEmbers(pattern);
  h.bag.push({id,gem:-1,enchant:-1});
 }else if(!item||!pattern)return false;
 else if(op==='equip')kit.wear[pattern.slot]=kit.wear[pattern.slot]===id?-1:id;
 else if(op==='break'){
  if(h.kits.some(k=>k.wear.includes(id))||s.master7&&masterIndex7(s,id)!==undefined)return false;
  h.bag.splice(h.bag.indexOf(item),1);h.dust+=1+pattern.tier;
 }else if(op==='gem'||op==='enchant'){
  const price=op==='gem'?2:3;
  if(!heroInRange(k,0,2)||k===item[op]||h.dust<price||lvl(s,'forge')<(op==='gem'?1:2))return false;
  h.dust-=price;item[op]=k;
 }else return false;
 return true;
}

const heroBestiary=[
 'Hollow hound|Briar tusk|Yew hunter|Oak sentinel|Wisp caller|Vine thief',
 'Wreck wolf|Breaker|Harpooner|Hull guard|Tide singer|Foam runner',
 'Dune cat|Glassback|Sand hawk|Brass keeper|Mirage|Viper',
 'Snow stalker|Iron boar|Rime archer|Glacier knight|Hoarfrost|White fang',
 'Cinder wolf|Kiln horn|Slinger|Furnace warden|Ash mage|Coal rat',
 'Bog hound|Reed giant|Mire arrow|Root guard|Swamp witch|Marsh kite'
].flatMap(row=>row.split('|'));
const heroLords=['The Ash Hart','Admiral Brine','The Noon Eater','The Winter Bride','The Iron Widow','The Reed King','The Hollow Giant','The Last Engineer','The Thousand Wings','The Pearl Corsair','The Red Marshal','The Crownless Regent'];
const heroTitles=['Ravenous','Thunder','Farshot','Adamant','Starved','Restless','Crimson','Blackhorn','Huntsman','Undying','Sapphire','Windwalker','Savage','Cragsplitter','Deadeye','Wardbearer','Blighted','Fleet'];
function heroEnemy(s,n,region,isBoss=false){
 if(!enemy(n)||!heroInRange(region,0,11)||n.heroType!==undefined)return false;
 const order=Math.abs(Math.round((n.x||0)*7+(n.z||0)*3))+(s.visits||0);
 const type=isBoss?region%6:order%6,tribe=region%6;
 n.heroType=tribe*6+type;
 n.heroName=heroBestiary[n.heroType];
 if(isBoss){
  n.heroBoss=region;n.elite=true;n.heroName=heroLords[region];n.t='boss';
 }else if(n.elite){
  n.heroElite=(Math.floor(order/6)%3)*6+type;n.heroName=heroTitles[n.heroElite]+' '+n.heroName;
 }
 const force=region===0?21+Math.min(22,Math.floor((s.hero?.wins||0)/2)):63+region*22;
 const healthFactor=[.88,1.22,.94,1.18,.91,.82][type]*(1+.04*tribe);
 n.hp=n.max=Math.round(force*healthFactor*(isBoss?146:n.elite?52:17));
 n.damage=Math.round((region?27+region*18:18)*[.92,1.14,.94,1,1.08,.88][type]*(isBoss?2:n.elite?1.5:1));
 n.range=[2.1,2.85,5.7,2.45,4.75,2.15][type]+(isBoss?.5:0);
 n.rest=.42+(order%4)*.13;
 return true;
}
function heroWind(n){
 const style=n.heroType%6;
 n.omen=false;n.tactic='';
 if(n.heroBoss!==undefined){
  const phase=n.hp<=n.max*.3?3:n.enraged?2:1;
  const omen=['Thorn cage','Maelstrom','Sunburst','Shatter','Molten wave','Drowning mist','Rockfall','Silence','Bloom','Squall','Siege','Eclipse'][n.heroBoss];
  if((n.cycle%(phase===3?2:3))===0&&!n.follow){
   n.omen=true;n.moveName=omen;n.wind=n.windTotal=1.72;
   n.range+=1.25+phase*.38;n.force=Math.ceil(n.force*1.28);
   n.chain=phase===3;
  }else if(phase===3)n.force=Math.ceil(n.force*1.2);
 }
 // Families respond to distance, counters and health in different ways.
 if(!n.omen&&!n.follow){
  const family=Math.floor(n.heroType/6);
  if(family===1&&n.cycle%2===0)n.range+=.85;
  if(family===2&&n.hp<n.max*.4)n.force=Math.ceil(n.force*1.2);
  if(family===3&&n.cycle%3===0)n.chain=true;
  if(family===4&&n.cycle%3===0){n.moveName='Belch';n.wind=n.windTotal=1.54;n.force=Math.ceil(n.force*1.33)}
 }
 if(!n.omen&&n.moveName!=='Belch'){
  n.moveName=n.follow?'Reversal':['Lunge','Crush','Volley','Shield bash','Hex','Shiv'][style];
  if(!n.follow)n.wind=n.windTotal=[.94,1.32,1.18,1.13,1.4,.87][style]+(n.enraged?-.04:.08);
  if(style===5&&!n.follow)n.chain=true;
 }
 if(n.heroElite!==undefined&&!n.follow){
  switch(Math.floor(n.heroElite/6)){
   case 0:n.force=Math.round(n.force*1.15);break;
   case 1:n.range+=.9;break;
   case 2:n.chain=true;break;
  }
 }
 // The second attack announces a commitment. Effects resolve at impact only.
 if(!n.follow&&!n.omen&&n.cycle%2===0){
  n.tactic=['pounce','slam','split','brace','siphon','vault'][style];
  n.moveName=['Pounce','Slam','Split shot','Brace','Siphon','Vault'][style];
  if(style===0){n.range+=1.25;n.windTotal=n.wind=1.22}
  if(style===1){n.range+=.55;n.windTotal=n.wind=1.48;n.force=Math.round(n.force*1.15)}
  if(style===2)n.chain=true;
  if(style===3){n.windTotal=n.wind=1.28;n.chain=false}
  if(style===4)n.windTotal=n.wind=1.5;
  if(style===5){n.range+=.6;n.windTotal=n.wind=1.06}
 }
}
function heroRecover(j,n,d,blocked,protectedAtImpact=j.immune>0){
 if(blocked){
  n.open=Math.max(n.open||0,1.48);n.shell=0;
  return;
 }
 if(!n.tactic)return;
 // Lunges close space. A missed heavy blow leaves an opening, even without stamina.
 if(n.tactic==='pounce'&&d>1.5)moveTo(n,j.x-n.x,j.z-n.z,Math.min(d-1.5,1.55));
 if(n.tactic==='slam'&&(d>=n.range||protectedAtImpact))n.open=1.82;
 if(n.tactic==='vault'&&d<=n.range)moveTo(n,j.z-n.z,n.x-j.x,1.1);
}
function heroPursue(j,n,d,dt){
 const style=n.heroType%6;
 const ranged=style===2||style===4;
 if(!n.alert&&d>Math.max(n.range-.27,ranged?6.9:5.9))return;
 n.alert=true;
 const sprint=n.heroType<6&&d>3.8;
 const pace=[3.2,1.85,2.24,2.31,2.12,3.48][style]*(n.slow>0?.4:sprint?1.35:1);
 const dx=j.x-n.x,dz=j.z-n.z;
 const side=(n.cycle||0)%2?-1:1;
 const partner=j.nodes.find(m=>m!==n&&enemy(m)&&!m.done&&m.heroType!==undefined);
 if(d>n.range-.19){
  const flank=style===5?.64*side:style===0?-.3*side:partner&&dist(n,partner)<1.3?(n.x<=partner.x?-.62:.62):0;
  moveTo(n,dx-dz*flank,dz+dx*flank,dt*pace);
 }else if(n.rest&&ranged&&d<3.1)moveTo(n,-dx+dz*.5*side,-dz-dx*.5*side,dt*pace);
 else if(n.rest&&style===5&&d>0)moveTo(n,-dz*side,dx*side,dt*pace*.73);
 else if(n.rest&&style===3&&partner&&dist(j,partner)>d+.3){
  // Wardens step between the hero and a ranged ally.
  const reach=d/Math.max(.1,dist(j,partner));
  moveTo(n,dx+(partner.x-j.x)*reach,dz+(partner.z-j.z)*reach,dt*pace);
 }
 else if(!n.rest){
  // A second warning must leave enough time to recover a perfect dodge.
  if(j.nodes.some(m=>m!==n&&enemy(m)&&!m.done&&m.wind>0&&(m.chain||m.wind>.12)&&m.heroType!==undefined))return;
  windUp(j,n);
 }
}
function heroImpact(s,n){
 const j=s.journey;
 if(n.tactic==='siphon')j.stamina=Math.max(0,(j.stamina??heroStats(s).stamina)-30);
 if(n.tactic==='brace')n.shell=2;
 if(n.omen){
  const drain=amount=>j.stamina=Math.max(0,(j.stamina??heroStats(s).stamina)-amount);
  const push=meters=>moveTo(j,4*(j.x-n.x),4*(j.z-n.z),meters);
  switch(n.heroBoss){
   case 0:j.roll=Math.max(j.roll,.87);break;
   case 1:push(2.75);break;
   case 2:drain(40);break;
   case 3:j.cool=Math.max(j.cool,1.2);break;
   case 4:n.shell=4;break;
   case 5:n.hp=Math.min(n.max,n.hp+Math.ceil(.025*n.max));break;
   case 6:push(4);j.roll=Math.max(j.roll,.6);break;
   case 7:if(j.heroCD)j.heroCD=j.heroCD.map(t=>Math.min(18,t+2));break;
   case 8:j.ward=0;j.immune=0;break;
   case 9:push(1.75);drain(20);break;
   case 10:j.cool=1.1;j.counter=0;break;
   case 11:j.might=j.haste=j.blaze=0;drain(25);break;
  }
 }else if(n.heroType>=30&&n.cycle%2===0){
  n.hp=Math.min(n.max,n.hp+Math.ceil(.016*n.max));
 }
}
function heroDamage(s,n,base){
 const j=s.journey,w=heroWeapon(s),stat=heroStats(s),sets=stat.sets;
 const counter=j.counter>0,traits=stat.traits;
 let force=base*heroWeapons[w][4];
 if(counter)force*=1+traits[10]/100+(w===0?.18:0)+.04*(sets[5]+heroTraining(s,0,1));
 if(w===2&&dist(n,j)>2.2||w===3&&dist(n,j)>4)force*=1.5;
 if(w===3||w===5)force*=1+.03*heroTraining(s,2,1);
 if(w===4)force*=((j.hits||0)+1)%3===0?2:1;
 if(w===5)force*=1+.04*heroTraining(s,3,1);
 if(n.open>0)force*=1.35;
 else if(n.heroType%6===3&&!counter&&w!==1)force*=n.tactic==='brace'&&n.wind>0?.31:.56;
 else if(n.heroType!==undefined&&w!==1&&!counter&&j.nodes.some(m=>m!==n&&!m.done&&m.heroType%6===3&&m.tactic==='brace'&&m.wind>0&&dist(n,m)<2.75))force*=.62;
 if(n.shell>0){
  const sunder=typeof awakened13==='function'&&awakened13(s)===121;
  if(sunder)n.open=Math.max(2,n.open||0);
  if(counter||sunder)n.shell=0;
  else force*=.5;
 }
 if(j.hp<health(s)/2)force*=1+traits[13]/100+.06*sets[9]+.02*heroTraining(s,4,3);
 if(n.elite)force*=1+traits[12]/100+.04*sets[10]+.03*heroTraining(s,5,0);
 if(n.hp<=n.max/2)force*=1+traits[11]/100+.02*heroTraining(s,5,2);
 if(j.blaze>0)force*=1.5;
 if(j.might>0){force*=2+traits[6]/100+.05*(sets[8]+heroTraining(s,0,2));j.might=0}
 j.hits=(j.hits||0)+1;
 if(typeof rankLegend219==='function'&&s.legend219){
  if(n.hp>n.max*.8)force*=1+.09*rankLegend219(s,3);
  if(n.elite)force*=1+.04*rankLegend219(s,5);
  if(counter)force*=1+.13*rankLegend219(s,7);
 }
 if(typeof regaliaStrike13==='function')force=regaliaStrike13(s,n,force,stat);
 if(typeof travelling270==='function')force+=travelling270(s);
 return Math.max(1,Math.round(force));
}
const healingArt=id=>id===5||id===10||id===11;
const heroCanHeal=s=>!(s.journey.oath&&s.journey.id===3)&&s.journey.hp<health(s);
function heroCast(s,index){
 const j=s.journey;
 if(!j||j.hp<=0||j.road||j.wild&&j.expanse==null||!heroInRange(index,0,3))return false;
 const id=heroKit(s)?.bar[index];if(!(id>=0)||!heroKnows(s.hero,id)||j.heroCD?.[id]>0)return false;
 const stats=heroStats(s),price=heroCost(s,id,stats),mana=j.stamina??stats.stamina;
 if(mana<price)return false;
 const time=.3*heroTraining(s,3,2)+stats.traits[14];
 const healing=healingArt(id);
 if(healing&&!heroCanHeal(s))return false;
 j.stamina=mana-price;
 j.heroCD??=Array(14).fill(0);j.heroCD[id]=heroArts[id][3]*(1-stats.traits[5]/100);
 if(healing)j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)*(id===5?.18:id===10?.1:.12)));
 switch(id){
  case 0:j.guard=.6+stats.traits[3]+.04*heroTraining(s,1,2);break;
  case 1:j.might=4+time;break;
  case 2:j.counter=2+time;j.cool=0;if(heroLinked(s,0))j.ward=Math.max(j.ward||0,2);break;
  case 3:j.haste=2+time;break;
  case 4:j.ward=5+time;break;
  case 6:for(const n of j.nodes)if(enemy(n))n.slow=5+time;break;
  case 7:j.sightBuff=5+time;break;
  case 8:j.stamina=Math.min(stats.stamina,j.stamina+45);break;
  case 9:j.blaze=4+time;break;
  case 11:j.ward=3+time;break;
  case 12:
   j.might=4+time;j.counter=2+time;
   if(heroLinked(s,2)&&!(j.oath&&j.id===3))j.hp=Math.min(health(s),j.hp+Math.ceil(health(s)*.1));
   break;
  case 13:j.blaze=j.haste=3+time;break;
 }
 return true;
}
function heroCost(s,id,stats=heroStats(s)){return Math.ceil(heroArts[id][2]*(1-.02*heroTraining(s,3,3)-stats.traits[4]/100)*(id===6&&heroLinked(s,1)?.5:1))}
function heroAdvance(s,dt){
 const j=s.journey;
 if(j.wing209&&(j.wing209-=dt)<=0)delete j.wing209;
 if(j.stamina!=null){
  const stats=heroStats(s);
  j.stamina=Math.min(stats.stamina,j.stamina+stats.regen*dt);
 }
 for(const prop of ['guard','ward','might','haste','blaze','sightBuff','tempo42'])if(j[prop]>0)j[prop]=Math.max(0,j[prop]-dt);
 if(j.heroCD)for(let i=0;i<14;i++)j.heroCD[i]=Math.max(0,j.heroCD[i]-dt);
 if(j.shot>0){
  j.shot=Math.max(0,j.shot-dt);
  if(!j.shot){
   const n=j.nodes[j.mark.index];
   if(j.room===j.mark.room&&n&&enemy(n)&&!n.done&&(!n.beast||inSight(j,n))){
    if(j.mark.slow)n.slow=2.5;
    if(j.mark.charge189!==undefined&&typeof usePath189==='function'&&(!j.wild||inSight(j,n)))usePath189(s,n,j.mark.charge189);
    delete j.mark.charge189;
    const dmg=j.mark.reply190&&typeof counterPulse190==='function'?counterPulse190(s,n,j.mark.damage):j.mark.damage;
    delete j.mark.reply190;
    const dealt=hitEnemy(s,n,dmg);
    if(typeof pop==='function'){
     pop(n,'-'+dealt);
     if(n.done){save();if(n.role!=='lord'||!j.cleared)toast(typeof bossName41==='function'&&bossName41(j,n)?bossName41(j,n)+' defeated'+bossReceipt41(j,n):n.heroName||'Enemy defeated')}
    }
   }
   delete j.mark;
  }
 }
}
function heroMitigate(s,loss){
 const j=s.journey;
 const {traits,sets}=heroStats(s),passive=traits[2]/100+.02*sets[6]+.01*heroTraining(s,1,1);
 if(typeof rankLegend219==='function')loss*=1-.03*rankLegend219(s,0);
 const guard=j.ward>0?.5+.04*heroTraining(s,1,3):0;
 return Math.max(1,Math.round(loss*(1-passive-guard)*(s.hero?.assist?.72:1)));
}
function heroOnKill(s){
 const medicRank=typeof rankLegend219==='function'?rankLegend219(s,4):0,lockRank=typeof rankLegend219==='function'?rankLegend219(s,6):0;
 const j=s.journey,stat=heroStats(s);
 if(!(j.oath&&j.id===3))j.hp=Math.min(health(s),j.hp+2*medicRank+stat.traits[7]+stat.sets[11]+heroTraining(s,4,2));
 if(j.stamina!=null)j.stamina=Math.min(stat.stamina,j.stamina+3*lockRank+stat.traits[8]+2*heroTraining(s,5,3));
}


// Mobile armory. Every displayed price and delta comes from the transaction model.
const heroSigils=[
 'M13 8L24 3L20 17L13 24L15 27L12 30L9 26L5 30L3 28L7 24L3 21L5 18L9 20Z',
 'M4 5L16 2L28 5V16Q26 26 16 30Q6 26 4 16ZM14 5V17L16 24L18 17V5Z',
 'M3 18V14A13 12 0 0 1 29 14V18L25 16V28L19 30V17L26 12L6 12L13 17V30L7 28V16Z',
 'M9 3L14 9H18L23 3L31 10L27 15L24 12L22 22L25 27L16 30L7 27L10 22L8 12L5 15L1 10Z',
 'M13 3H27L24 21L27 24V29H21L20 27L15 29H3Q0 22 8 21L15 16Z',
 'M8 28L8 21L3 13L6 11L10 16L9 5L13 4L14 12L15 2H19V12L21 4L25 5L23 14L26 9L29 11L24 21L25 28Z',
 'M9 7L13 2H19L23 7L16 15ZM9 10A11 11 0 1 0 23 10L20 13A7 7 0 1 1 12 13Z',
 'M2 2L16 12L30 2L20 15L24 20L16 31L8 20L12 15ZM16 16L13 20L16 25L19 20Z',
 'M17 2L30 9L27 19L22 12L8 30L4 27L18 10L7 12Z',
 'M27 1L25 13L21 12L6 30L3 28L18 10L15 8Z',
 'M2 2Q29 1 30 30L26 28Q24 7 4 6ZM10 23L23 10L19 9L28 4L26 14L24 12L12 25L10 30L8 26L3 24Z',
 'M3 2L11 8L16 15L22 7L29 2L26 12L20 19L26 24L22 29L16 23L10 29L6 24L12 19L6 12Z',
 'M18 4Q21 0 26 3Q32 6 28 12L23 17L19 14L7 31L3 28L16 11L14 7ZM22 6L19 9L23 12L26 8Z'
];
const heroColors=['#dac69e','#87d3a8','#8fcdf6','#d1a2fa','#ffd05d'];
function heroToken(p,slot){
 if(p&&typeof token12==='function')return token12(p);
 const mark=p&&p.slot===0&&p.weapon?p.weapon+7:slot;
 const hue=p?heroColors[p.tier]:'#ac9280';
 const sigil='<path d="'+heroSigils[mark]+'" fill-rule="evenodd"';
 const stone=p?.set!=null&&typeof gearDyes!=='undefined'?'<circle cx="30" cy="31" r="5.6" stroke="'+hue+'" fill="'+gearHex(gearDyes[p.set][0])+'"/>':'';
 const trim=p?'<circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-dasharray="3 7" opacity=".46"/><path d="M18 3L20 1L22 3L20 5ZM18 37L20 35L22 37L20 39L18 37Z" fill="#ffca76"/>':'';
 return '<i class="hrSeal" style="--hue:'+hue+'"><svg viewBox="0 0 40 40" aria-hidden="true">'+trim+'<g transform="translate(5 5) scale(.92)">'+sigil+' fill="#392236" transform="translate(-1,2)"/>'+sigil+' fill="currentColor" stroke="'+(p?'#ffeabe':'#211423')+'" stroke-width=".7"/></g>'+stone+'</svg></i>';
}
const hrTab=(action,title,on=false,disabled=false,aria='')=>btn('hr:'+action,title,'hrTab'+(on?' hrOn':''),aria,disabled);
const hrTabs=body=>'<div class="hrTabs">'+body+'</div>';
const hrLine=(pic,value,label)=>'<span aria-label="'+label+' '+value+'">'+icon(pic)+value+'</span>';
const hrRoman=['I','II','III','IV','V'];
function heroStrip(){
 const s=state;
 return '<div class="hrStrip">'+hrLine('sword',power(s),'Power')+hrLine('heart',health(s),'Life')+hrLine('fire',s.hero.dust+' embers','Embers')+'</div>';
}
// The return path lives only for the current panel session. It never overwrites a kit.
function hrFresh(){return {view:'home',slot:-1,tier:-1,owned:-1,query:'',scroll:0,item:-1,tree:0,focus:-1,art:0}}
let hrPage=hrFresh();
function heroBack(){
 if(modal.hidden||!modal.querySelector('.hrBook')||state.journey)return false;
 switch(hrPage.view){
  case 'salvage':heroInspect(hrPage.item);break;
  case 'retrain':heroTalents(hrPage.tree,hrPage.focus);break;
  case 'item':
   if(hrPage.origin==='home')heroPanel();
   else heroBrowse(hrPage.slot,hrPage.tier,hrPage.owned,true);
   break;
  case 'home':case 'tree':case 'bar':return false;
  case 'browse':if(hrPage.site==='forge')smithy();else heroPanel();break;
  default:heroPanel();
 }
 return true;
}
function hrReadyItem(s){
 const kit=heroKit(s);
 return s.hero.bag.find(v=>kit.wear[heroCatalog[v.id].slot]===-1);
}
function heroBook(title,pic,tab,body,view=tab){
 hrPage.view=view;
 const {site}=hrPage,back=btn('hr:back','‹','dvBack hrBack','Back');
 const book='<section class="hrBook">'+body+'</section>';
 if(site==='barracks'||site==='forge'){
  stationView(site,'service',(site==='forge'?forgeTabs(true):trainingTabs(tab))+book);
  if(['browse','item','salvage','retrain'].includes(view)){
   modal.querySelector('.headrow .dvBack')?.remove();
   modal.querySelector('.headrow').insertAdjacentHTML('afterbegin',back);
  }
 }
 else{
  panel(view==='home'?'Hero':title,'helm',book,false);
  if(view!=='home')modal.querySelector('.headrow').insertAdjacentHTML('afterbegin',back);
 }
}
function heroPanel(){
 const h=heroInit(state),kit=heroKit(state),stats=heroStats(state);
 const showKits=h.active||h.bag.length||h.skills.length||h.wins||state.chapter||state.calling5||state.armory42;
 const kitTabs=showKits?kitBar15(state):'';
 const worn=kit.wear.map((id,i)=>{
  const p=heroCatalog[id]||gearBase(state,i),count=h.bag.filter(v=>heroCatalog[v.id].slot===i).length;
  const starter=!p&&[0,2].includes(i),label=p?p.name:starter?(i?'Cosmetic helm':'Starter blade'):count?'Equip':'Empty';
  return btn('hr:slot:'+i,heroToken(p,i)+'<span>'+(starter?(i?'Helm · style':'Starter'):heroSlots[i])+'</span><b>'+(p?.level?p.level:p?hrRoman[p.tier]:count?'+':'')+'</b>',
    'hrSlot'+(starter?' starter15':'')+(count&&!p?' hrNew':p?' hrFitted':''),heroSlots[i]+' · '+label);
 }).join('');
 const ready=hrReadyItem(state),weapon=heroWeapons[heroWeapon(state)];
 let cue;
 if(ready){
  const p=heroCatalog[ready.id];
  cue=btn('hr:quick:'+p.id,heroToken(p,p.slot)+'<span>Compare '+p.name+'</span><b>›</b>','hrHint');
 }else if(!h.bag.length){
  cue='<div class="hrHint">'+icon('chest')+'First gear · Win a dungeon</div>';
 }else{
  cue=btn('hr:slot:0:-1:-1',icon(weapon[1])+'<span>'+(heroCatalog[kit.wear[0]]?.name||weapon[0])+' · '+heroReach(state).toFixed(1)+' m'+(typeof armHint189==='function'?armHint189(state,heroCatalog[kit.wear[0]]):'')+'</span><b>›</b>','hrHint');
 }
 if(typeof regaliaBadge13==='function')cue+=regaliaBadge13(state,heroCatalog[kit.wear[0]]);
 const active=stats.sets.map((n,i)=>n?'<div class="hrWorn">'+heroSets[i][0]+' ×'+n+' · '+heroSets[i][2]+' / pair</div>':'').join('');
 const supplies='<details class="fold"><summary>Supplies · '+state.potion+' tonics</summary>'+inventory()+keepsakes()+(state.moon?'<p>Moonstone · +15 HP</p>':'')+(state.hunts?'<p>Pale Fang · +4 attack</p>':'')+'</details>';
 heroBook('Bag','bag','home',heroStrip()+kitTabs+heroRole229()+gearWardrobe(worn,h,kit)+(typeof companionDoor270==='function'?companionDoor270(state):'')+cue+supplies+(typeof stylePanel9==='function'&&(h.bag.length||state.shell9?.stars.some(Boolean))?stylePanel9(state):'')+(typeof relicDoor42==='function'?relicDoor42(state)+showArt42(state):'')+(h.bag.length?cta('hr:catalog',icon('bag')+'All gear · '+h.bag.length,''):'')+active);
 mountGear();
 if(typeof vocationEntry5==='function')vocationEntry5();
}
const hrShortStat=p=>(p.attack?'+'+p.attack+' ATK':'+'+p.hp+' HP')+' · '+heroTraitText(p);
function heroBrowse(slot=-1,tier=-1,owned=-1,restore=false){
 const h=state.hero,kit=heroKit(state),forge=hrPage.site==='forge';
 if(!forge)owned=1;
 if(!restore){
  if(hrPage.view!=='browse'||slot!==hrPage.slot)hrPage.query='';
  hrPage.scroll=0;
 }
 Object.assign(hrPage,{slot,tier,owned,origin:'browse'});
 const picker=!forge?'':hrTabs([['All',-1],['Owned',1],['Unowned',0]].map(([k,v])=>hrTab('slot:'+slot+':'+tier+':'+v,k,v===owned)).join(''));
 const options=hrTabs(['All',...hrRoman].map((t,i)=>hrTab('slot:'+slot+':'+(i-1)+':'+owned,t,tier===i-1,false,i?heroRarities[i-1]:'All rarities')).join(''));
 let body='<label class="hrFind"><span class="lens15" aria-hidden="true"></span>'+'<input id="hrFilter" type="search" placeholder="Name, set, slot" aria-label="Find gear" autocomplete="off"></label>'+picker+
  (forge?equipmentFilter15(slot,tier,owned):'')+'<div class="hrRarity">'+options+'</div>';
 const all=heroCatalog.filter(p=>(slot<0||slot===p.slot)&&(tier<0||tier===p.tier)&&(owned<0||h.bag.some(v=>v.id===p.id)===!!owned));
 if(!forge&&!all.length&&tier===-1){
  const name=heroSlots[slot]||'Gear';
  heroBook(name,'helm','home','<div class="hrHint">'+icon(heroIcons[slot]||'bag')+name+(gearBase(state,slot)?' · '+gearBase(state,slot).name:slot===0?' · Starter blade':slot===2?' · Cosmetic helm':' · Empty')+'</div><small>Expedition loot or Craft · '+(slot<0?'Gear':slot===0?'Arms':slot<6?'Armor':'Trinkets')+'</small>','browse');
  return;
 }
 const priority=p=>(kit.wear.includes(p.id)?2:h.bag.some(v=>v.id===p.id)?1:0)+(state.shell9?.favorites.includes('g'+p.id)?4:0);
 const list=all.sort((a,b)=>priority(b)-priority(a));
 body+='<div id="hrList">';
 for(const p of list){
  const active=kit.wear.includes(p.id),found=h.bag.some(v=>v.id===p.id);
  const status=(state.shell9?.favorites.includes('g'+p.id)?'♥ ':'')+(state.master7&&masterIndex7(state,p.id)!==undefined?'♛ ':'')+(active?'✓ Worn':found?'Owned':heroRequirement(h,p)?(p.tier?'Zone '+heroLocks[p.tier]:'1 win'):icon('fire')+heroEmbers(p));
  body+=btn('hr:item:'+p.id,heroToken(p,p.slot)+'<span><b>'+p.name+'</b><small>'+p.family+' · '+hrShortStat(p)+'</small></span><em>'+status+'</em>',
    'hrPattern'+(active?' hrOn':'')+(hrPage.item===p.id?' hrRecent':''),p.name+' · '+heroSlots[p.slot]+' · '+(p.slot?'':(typeof style189==='function'&&style189(p)===6?'Crossbow':heroWeapons[p.weapon][0])+' · ')+p.family+' · '+heroRarities[p.tier]);
 }
 body+='</div><small id="hrNoItems" '+(list.length?'hidden':'')+'>No matching gear.</small>';
 heroBook(slot<0?'All gear':slot===0?'Weapons':heroSlots[slot],slot<0?'chest':heroIcons[slot],'home',body,'browse');
 const search=$('hrFilter'),rows=[...$('hrList').children];
 const filter=()=>{
  hrPage.query=search.value;
  const q=search.value.trim().toLowerCase();
  for(const b of rows)b.hidden=!(b.getAttribute('aria-label')+' '+b.textContent).toLowerCase().includes(q);
  $('hrNoItems').hidden=rows.some(b=>!b.hidden);
 };
 search.value=hrPage.query;filter();
 search.addEventListener('input',filter);
 if(restore)modal.querySelector('.card').scrollTop=hrPage.scroll;
}
function heroCompare(p,active,owned){
 const s=state,h=s.hero,slot=p.slot;
 const next={...s,hero:{...h,kits:h.kits.map(k=>({wear:k.wear.slice(),bar:k.bar})),bag:owned?h.bag:h.bag.concat({id:p.id,gem:-1,enchant:-1})}};
 heroKit(next).wear[slot]=active?-1:p.id;
 const current=heroCatalog[heroKit(s).wear[slot]];
 const lines=[
  ['sword','Power',power(s),power(next)],
  ['heart','Life',health(s),health(next)],
  ['energy','Stamina',heroStats(s).stamina,heroStats(next).stamina]
 ];
 if(!slot||heroReach(s)!==heroReach(next))lines.push(['bow','Reach',+heroReach(s).toFixed(2),+heroReach(next).toFixed(2)]);
 const metric=([pic,label,a,b])=>'<span aria-label="'+label+' '+a+' to '+b+'">'+(pic==='energy'?energy15:icon(pic))+'<small>'+label+'</small><b>'+a+' › <em class="'+(b>a?'hrGain':a>b?'hrLoss':'')+'">'+b+'</em></b></span>';
 const before=current?current.name+' · '+heroTraitText(current):gearBase(s,slot)?.name||(slot?'Empty':'Starter blade');
 return '<div class="hrCompared">'+before+' › '+(active?'Remove':p.name)+'</div><div class="hrCompare">'+lines.map(metric).join('')+'</div>';
}
function heroInspect(id){
 const s=state,h=s.hero,p=heroCatalog[id],kit=heroKit(s);
 if(!p)return;
 if(hrPage.view==='browse')hrPage.scroll=modal.querySelector('.card').scrollTop;
 hrPage.item=id;
 const v=h.bag.find(v=>v.id===id),active=kit.wear.includes(id),slot=p.slot,forge=hrPage.site==='forge';
 if(!forge&&!v)return;
 let body=bench12(p,true)+'<div class="hrFocus item189" style="--hue:'+heroColors[p.tier]+'"><span><strong>'+p.name+'</strong><small>'+
  heroRarities[p.tier]+' · '+(slot?heroSlots[slot]:(typeof style189==='function'&&style189(p)===6?'Crossbow':heroWeapons[p.weapon][0]))+'</small><small>'+hrShortStat(p)+'</small>'+
  (v?.gem>=0?'<small>'+heroGems[v.gem]+' · '+heroGemEffects[v.gem]+'</small>':'')+
  (v?.enchant>=0?'<small>'+heroEnchants[v.enchant]+' · '+heroEnchantEffects[v.enchant]+'</small>':'')+'</span></div>'+
  (s.master7&&typeof masterEffect7==='function'&&masterEffect7(s,p)?'<div class="wardLine7">♛ '+masterEffect7(s,p)+'</div>':'')+(active?'<div class="hrCompared">Worn · Kit '+(h.active+1)+' · '+p.name+'</div><div class="hrCompare">'+[['sword','Power',power(s)],['heart','Life',health(s)],['energy','Stamina',heroStats(s).stamina]].map(([i,l,n])=>'<span>'+(i==='energy'?energy15:icon(i))+'<small>'+l+'</small><b>'+n+'</b></span>').join('')+'</div>':(forge&&v?'<div class="hrCompared">In bag · If worn</div>':'')+heroCompare(p,false,!!v))+(typeof favor9==='function'?'<div class="itemStar9">'+favor9({id:'g'+id,name:p.name})+'<b>Favorite</b> · Show first</div>':'');
 if(typeof birdPanel209==='function')body+=birdPanel209(s,p);
 if(typeof explain189==='function')body+=explain189(p,s,!forge&&!!v);
 if(typeof regaliaBadge13==='function')body+=regaliaBadge13(s,p);
 if(v&&!forge){
  body+=active?'<div class="equipped15" role="status">✓ Worn · Kit '+(h.active+1)+'</div>':cta('hr:equip:'+id,icon('shield')+'Equip · Kit '+(h.active+1),'primary');
 }else if(!v){
  const need=heroRequirement(h,p),price=heroRecipe(p);
  body+='<div class="hrRecipe">'+prices(price,true)+'<span class="'+(h.dust<heroEmbers(p)?'lack':'')+'">'+icon('fire')+h.dust+'/'+heroEmbers(p)+'</span></div>'+
    (need?'<div class="blocker">'+need+'</div>':
     h.dust<heroEmbers(p)?'<div class="blocker">Need '+(heroEmbers(p)-h.dust)+' embers</div>':
     !canPay(state,price)?'<div class="blocker">Materials needed</div>':
     cta('hr:make:'+id,icon('fire')+'Forge '+p.name));
 }
 const w=heroWeapons[p.weapon];
 body+='<div class="hrTrait">'+(slot?'':w[5]+' · ×'+w[4]+' / '+w[3]+'s<br>')+p.family+' pair · '+p.effect+'</div>';
 if(v&&active&&!forge)body+=cta('hr:remove:'+id,'Remove from kit '+(h.active+1),'');
 if(v&&forge){
  body+='<div class="hrEmbers">'+icon('fire')+h.dust+' embers</div>';
  for(const [key,title,choices,effects,cost,l] of [['gem','Socket',heroGems,heroGemEffects,2,1],['enchant','Enchant',heroEnchants,heroEnchantEffects,3,2]]){
   const forge=lvl(state,'forge');
   body+='<div class="hrMod"><b>'+title+'</b>'+icon('fire')+cost+'</div>'+
    (forge<l?'<div class="blocker">Smithy '+l+'</div>':
     hrTabs(choices.map((name,i)=>hrTab(key+':'+id+':'+i,'<span>'+(v[key]===i?'✓ ':'')+name+'<small>'+effects[i]+'</small></span>',i===v[key],false)).join('')));
  }
  body+='<div class="modPreview15" aria-live="polite">Select to preview</div>';
  const used=h.kits.findIndex(k=>k.wear.includes(id));
  body+=s.master7&&masterIndex7(s,id)!==undefined?'<div class="hrDelta">'+icon('shield')+'Masterwork protected</div>':used<0?cta('hr:confirm:'+id,'Salvage · +'+(1+p.tier)+(p.tier?' embers':' ember'),'red'):'<small>Protected by kit '+(used+1)+'</small>';
 }
 heroBook(heroSlots[slot],p.icon,'home',body,'item');
 if(v&&forge)bindSmith15(s,p,v);
 mountBench12(p,modal.querySelector('.hrBook'));
}
function heroTalents(tree=0,selected=-1){
 if(!heroTrees[tree])return;
 const h=state.hero,t=heroDisciplines[tree],nodes=heroTrees[tree];
 const canLearn=n=>!h.skills.includes(n.id)&&n.req.every(id=>h.skills.includes(id));
 const focus=nodes.find(n=>n.id===selected)||nodes.find(canLearn)||nodes[14];
 hrPage.tree=tree;hrPage.focus=focus.id;
 const pair=Math.floor(tree/2),[bonus,detail]=heroLinks[pair];
 const head=heroDisciplines.map(([name,pic],i)=>hrTab('tree:'+i,icon(pic),tree===i,false,name)).join('');
 const path=pathTo15(focus);
 const cards=nodes.map((n,i)=>{
  const unlocked=h.skills.includes(n.id);
  return btn('hr:tree:'+tree+':'+n.id,'<span>'+n.label+'<small>'+(n.art<0?n.detail:'⚡ Art')+'</small></span><b>'+(unlocked?'✓':canLearn(n)?'+':glyph('lock'))+'</b>',
   'hrNode'+(path.has(n.id)?' linked15':'')+(unlocked?' hrKnown':'')+(focus===n?' hrOn':'')+(i===0||i===14?' hrRoot':''));
 }).join('');
 const status=h.skills.includes(focus.id)?'✓ Learned':!canLearn(focus)?'Needs '+focus.req.filter(i=>!h.skills.includes(i)).map(i=>heroNodes[i].label).join(' + '):
  heroSkillFree(h)?'+ Learn · 1 point':heroSkillTotal(h)===54?'Point cap':h.marks===0?'Win to earn a point':(3-h.wins%3)+' saga wins → 1 point';
 const available=canLearn(focus)&&heroSkillFree(h)>0;
 heroBook(t[0],t[1],'tree','<div class="hrTrees">'+head+'</div><strong class="school15">'+icon(t[1])+t[0]+'</strong>'+ 
  '<div class="hrLine"><b>'+victory15+heroSkillFree(h)+' victory points</b>'+meter(h.skills.length,54)+'<b>'+h.skills.length+'/54</b></div>'+
  '<small>'+(heroSkillTotal(h)===54?'Cap reached':!h.marks?'First mark → 1 point':(3-h.wins%3)+(h.wins%3===2?' more saga win':' more saga wins')+' → 1 point')+'</small><div class="hrWorn"><b>'+focus.label+artStatus15(h,focus)+'</b><small>'+focus.detail+'</small></div>'+
  (available?cta('hr:learn:'+focus.id,status):'<div class="hrDelta">'+status+'</div>')+
  '<div class="hrTree">'+cards+'</div>'+
  '<div class="hrWorn">'+bonus+(heroLinked(state,pair)?' · Active':'')+'<small>'+detail+'</small>'+
   '<small>'+heroNodes[pair*30+4].label+' + '+heroNodes[pair*30+19].label+'</small></div>'+
  cta('hr:tree:'+(tree^1)+':'+((tree^1)*15+4),icon(heroDisciplines[tree^1][1])+'Pair · '+heroDisciplines[tree^1][0],'')+
  (h.skills.length?cta('hr:forget:0','Retrain · 5 coins',''):''));
}
function heroArtsPanel(index=0,changed=[]){
 if(!heroInRange(index,0,3))return;
 hrPage.art=index;
 const h=state.hero,kit=heroKit(state),stats=heroStats(state);
 let learned='',locked='';
 heroArts.forEach(([name,pic,cost,cool,desc],id)=>{
  const tree=Math.floor((id-2)/2);
  if(heroKnows(h,id))learned+=btn('hr:bind:'+index+':'+id,icon(pic)+'<span><b>'+name+(kit.bar.includes(id)?kit.bar[index]===id?' · ✓':' · Swap '+(index+1)+' ↔ '+(kit.bar.indexOf(id)+1):'')+'</b><small>'+desc+'</small></span><em>'+energy15+heroCost(state,id)+'<br>'+cooldown15+cool+'s</em>','hrPattern'+(id===kit.bar[index]?' hrOn':''));
  else locked+=btn('hr:tree:'+tree+':'+heroNodes.find(n=>n.art===id).id,icon(pic)+'<span>'+name+'<small>'+heroDisciplines[tree][0]+'</small></span>','hrLibrary');
 });
 heroBook('Combat arts','sword','bar','<div class="hrStrip">Kit '+(h.active+1)+' · '+energy15+stats.stamina+' Stamina · +'+stats.regen+'/s</div>'+
  '<div class="hrBar">'+kit.bar.map((id,i)=>hrTab('bar:'+i,'<span class="artIndex15'+(id<0?' vacant15':'')+(changed.includes(i)?' changed15':'')+'">'+(i+1)+(id<0?'':icon(heroArts[id][1])+'<small>'+heroArts[id][0]+'</small>')+'</span>',i===index)).join('')+'</div>'+
  '<div class="hrDelta">Choose an art for slot '+(index+1)+'</div>'+learned+
  (kit.bar[index]>=0?cta('hr:bind:'+index+':-1','Unequip slot '+(index+1)+' · '+heroArts[kit.bar[index]][0],''):'')+
  (locked?'<h3>Unlock</h3><div class="hrTools">'+locked+'</div>':''));
}
function heroAction(a){
 if(a!=='hero'&&!a?.startsWith('hr:'))return false;
 let [,op,v,z,q]=a.split(':');
 const id=Number(v??0),k=Number(z??-1),s=state;
 if(typeof planAction5==='function'&&planAction5(s,op,v))return true;
 if(op==='cast'){
  if(!heroCast(s,id))toast('Art unavailable');
  else{heroVitals(s);save()}
  return true;
 }
 if(s.journey)return true;
 if(op==='tune189'){
  if(!hrPage.site&&hrPage.view==='item'&&hrPage.item===id&&typeof tune189==='function'&&modal.querySelector('.tune189 [data-do="hr:tune189:'+id+':'+k+'"]')&&tune189(s,id,k)){
   const card=modal.querySelector('.card'),scroll=card.scrollTop;save();heroInspect(id);modal.querySelector('.card').scrollTop=scroll;soundCue('gear');
  }
  return true;
 }
 const previous=s.hero?.active,priorSlot=op==='bind'&&k>=0?heroKit(s)?.bar.indexOf(k):-1;
 if(op==='undoKit'){
  if(hrPage.previousKit!==id)return true;
  op='kit';
 }
 if(op==='remove'){
  if(!heroKit(s)?.wear.includes(id)||hrPage.item!==id)return true;
  op='equip';
 }else if(op==='equip'&&heroKit(s)?.wear.includes(id))return true;
 if(op==='apply'){
  const preview=modal.querySelector('.modPreview15');
  if(!['gem','enchant'].includes(q)||hrPage.item!==id||preview?.dataset.kind!==q||+preview.dataset.option!==k)return true;
  op=q;
 }
 const service=['learn','forget','reset','bind','tree','bar'].includes(op)?'barracks':['make','gem','enchant','confirm','break'].includes(op)?'forge':null;
 if(service&&(hrPage.site!==service||activeService()!==service))return true;
 if(!op){hrPage=hrFresh();heroPanel()}
 else if(op==='relics'&&!hrPage.site)relicPanel42();
 else if(op==='relic'&&v!==undefined&&!hrPage.site&&hrPage.view==='relics'&&pinRelic42(s,id)){
  save();screen();rebuild();redrawScene();relicPanel42();
 }
 else if(op==='home'&&!hrPage.site)heroPanel();
 else if(op==='back')heroBack();
 else if(op==='catalog')heroBrowse(-1,-1,-1);
 else if(op==='slot')heroBrowse(id,k,Number(q??-1));
 else if(op==='tree')heroTalents(v===undefined?hrPage.tree:id,v===undefined?hrPage.focus:k);
 else if(op==='bar')heroArtsPanel(v===undefined?hrPage.art:id);
 else if(op==='item')heroInspect(id);
 else if(op==='quick'){hrPage.origin='home';heroInspect(id)}
 else if(op==='forget')heroBook('Retrain','gold','tree',barPreview15(s)+cta('hr:reset:0','Retrain · 5 coins','red',s.gold<5)+cta('hr:tree','Cancel',''),'retrain');
 else if(op==='confirm'&&heroCatalog[id]&&(!s.master7||masterIndex7(s,id)===undefined))heroBook('Salvage','fire','home','<p>Destroy '+heroCatalog[id].name+' and its enhancements?</p>'+(s.hero.bag.find(v=>v.id===id)?.vow189?.length?'<p>Weapon victories will be lost.</p>':'')+cta('hr:break:'+id,'Salvage · +'+(1+heroCatalog[id].tier)+' embers','red')+cta('hr:item:'+id,'Cancel',''),'salvage');
 else if(heroChange(s,op,id,k)){
  if(op==='make'&&typeof finishProject10==='function')finishProject10(s,'g'+id,1);
  const scroll=modal.querySelector('.card')?.scrollTop||0;
  save();screen();
  if(op==='aid')settings();
  else if(op==='learn')heroTalents(heroNodes[id].tree,id);
  else if(op==='reset')heroTalents(hrPage.tree);
  else if(op==='bind')heroArtsPanel(id,[id,priorSlot]);
  else if(op==='kit'){hrPage.previousKit=a.startsWith('hr:undoKit:')?null:previous;heroPanel()}
  else if(['equip','gem','enchant','make'].includes(op)){
   heroInspect(id);
   if(op==='gem'||op==='enchant')modal.querySelector('.card').scrollTop=scroll;
  }
  else if(op==='break'&&hrPage.origin==='browse')heroBrowse(hrPage.slot,hrPage.tier,hrPage.owned,true);
  else heroPanel();
 }else toast('Check requirements');
 return true;
}
function heroHUD(s){
 const kit=heroKit(s),j=s.journey;
 if(!kit||!j||j.road||j.expanse==null&&(j.wild||!j.saga&&!kit.wear.some(n=>n>=0)&&!s.hero.skills.length))return '';
 const skills=kit.bar.map((id,index)=>{
  if(id<0)return '';
  const [name,pic]=heroArts[id];
  return btn('hr:cast:'+index,icon(pic)+'<small>'+name+'</small><b></b>','hrArt',name+' · '+heroCost(s,id)+' stamina');
 }).join('');
 if(!skills)return '';
 return '<div class="hrBattle">'+energy15+'<div class="hrMeter"><div id="hrEnergy"></div></div><div>'+skills+'</div></div>';
}
function heroVitals(s){
 if(typeof omenHUD219==='function')omenHUD219(s);
 const danger=typeof incoming151==='function'?incoming151(s):null;
 const target=s.journey&&nextTarget(s.journey,true);
 if(typeof planVitals5==='function')planVitals5(s,danger,target);
 if(typeof strikeCue42==='function')strikeCue42(s);
 const bar=$('hrEnergy');if(!bar)return;
 const j=s.journey,k=heroKit(s),stat=heroStats(s),mana=j.stamina??stat.stamina;
 const weak=!!(target?.open>0);
 document.querySelector('.strike')?.classList.toggle('hrWindow',weak);
 const value=Math.floor(mana*100/stat.stamina)+'%';
 if(bar.style.width!==value)bar.style.width=value;
 for(const b of bar.parentElement.nextElementSibling.children){
  const id=k.bar[Number(b.dataset.do.split(':')[2])];
  const left=Math.ceil(j.heroCD?.[id]||0);
  b.disabled=!!left||mana<heroCost(s,id,stat)||healingArt(id)&&!heroCanHeal(s);
  const parry=id===0&&danger&&danger.wind<=.6+stat.traits[3]+.04*heroTraining(s,1,2);
  const charge=id===1&&!danger&&!(j.might>0)&&target&&(weak||j.counter>0)&&dist(j,target)<=heroReach(s)&&(!j.rooms||clearRoom10(j,target));
  b.classList.toggle('answer151',!b.disabled&&!!(parry||charge));
  if(left){
   const span=heroArts[id][3]*(1-stat.traits[5]/100);
   const arc=Math.min(360,Math.ceil(360*j.heroCD[id]/span))+'deg';
   if(b.style.getPropertyValue('--cool151')!==arc)b.style.setProperty('--cool151',arc);
  }
  const text=left?String(left):'';
  if(b.lastElementChild.textContent!==text)b.lastElementChild.textContent=text;
 }
}

