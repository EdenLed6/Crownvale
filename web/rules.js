'use strict';
const goods=['wood','stone','food','gold'];
const cost=(wood=0,stone=0,food=0,gold=0)=>({wood,stone,food,gold});
const structures={
 keep:['Highkeep','crown',cost(104,92,42,30),'Raises the building level limit and strengthens your armor.'],
 mill:['Sawmill','wood',cost(24,12),'Cut timber for the builders.'],
 quarry:['Quarry','stone',cost(26,8,8),'Supply stone for the castle walls.'],
 farm:['Windmill','food',cost(22,12,0,5),'Mill flour and bake bread for the road.'],
 house:['Cottage','helm',cost(18,12,5),'Each household pays tax and adds 4 maximum health per level.'],
 forge:['Smithy','fire',cost(36,32,0,12),'Craft weapons and armor. Upgrade for stronger gear.'],
 market:['Bazaar','gold',cost(30,22,15,8),'Trade goods for coins or buy supplies.'],
 tower:['Watchtower','bow',cost(28,42,10,15),'Scouts grant +2 strike damage per level across all hunts.'],
 barracks:['Barracks','sword',cost(48,39,24,18),'Drill troops. Each level adds 2 strike damage.'],
 abbey:['Abbey','gem',cost(45,63,30,25),'Each level improves healing tonics by 5 health.'],
 stable:['Stables','wolf',cost(36,28,32,14),'Each level adds 4% expedition travel speed.'],
 granary:['Granary','food',cost(32,22,10,8),'Each level adds 1 food to field harvests.'],
 guild:['Royal guild','axe',cost(63,56,30,30),'Each level adds 2 wood and stone on dungeon clears.'],
 garden:['Herb garden','potion',cost(21,15,8,4),'Each level cuts the food price of a tonic by 1.'],
};
const buildingOrder=['keep','mill','quarry','farm','house','forge','market','tower','garden','granary','stable','barracks','abbey','guild'];
const zones=[
 ['Briarwood','The king’s road lies empty. Read the paw prints and hunt the wolves that broke the caravan line.','wolf',0,'Briar wolf'],
 ['Amber Pass','The monks of the copper hills buried a bell beneath their stone choir. Set the four seals in order.','gem',2,'Ridge boar'],
 ['Frostmere','Beyond the snow line, the beacon has gone dark. Relight every brazier to find the last bell.','fire',5,'Rime wolf'],
 ['The Cinder Gate','The oathbreaker has forged a body of stone. Break its guard and take back the crown.','crown',8,'Ash hound']
];
const seals=['Moon','Oak','Sun','Stag'];
const clues=['The Stag stands immediately after the Moon.','The Oak stands before the Stag, but never first.','The Sun and Moon are never neighbors.'];
const answer=['Sun','Oak','Moon','Stag'];
const crafts={
 blade:['Steel sword','sword',cost(12,14,0,10),'Adds 6 damage per level.'],
 coat:['Mail coat','shield',cost(0,20,10,8),'Adds 18 health per level.'],
 potion:['Red tonic','potion',cost(0,0,8,2),'Restores 45 health during a hunt.']
};
const lvl=(s,t)=>Math.max(0,...s.town.filter(b=>b.t===t).map(b=>b.l));
const sum=(s,t)=>s.town.reduce((a,b)=>a+(b.t===t?b.l:0),0);
const story=[
 ['Timber for the Crown','Build a sawmill','The flood took the bridge and the royal family. Only you and a handful of settlers made it back. Start with timber. We can raise the valley again.','build',s=>lvl(s,'mill'),cost(7,6,4,3)],
 ['Tracks in the Pines','Defeat the Briarwood pack leader','A courier found a silver bell in the wreckage. Wolves drove her off the road. Track the pack and recover the first of three royal bells.','travel',s=>s.alpha||s.alpha==null&&s.wolves>=2,cost(7,8,3,4)],
 ['A Promise in Steel','Forge a sword and build a granary','The bell bears your father’s seal. Someone cut the dam ropes with a blade of black steel. Make a weapon before you follow the trail.','forge',s=>s.blade&&lvl(s,'granary'),cost(5,7,3,4)],
 ['The Stone Choir','Solve the seals at Amber Pass','The monks kept the second bell under four carved stones. Read their vows. Only the right procession opens the vault.','travel',s=>s.seals,cost(5,5,2,4)],
 ['The Broken Wall','Build a quarry and upgrade Highkeep','A scrap of scarlet cloth lay beneath the bell. The royal guard did this. Bring stone from the quarry and fortify our gates.','keep',s=>lvl(s,'quarry')&&lvl(s,'keep')>=2,cost(7,7,4,5)],
 ['Fire Under Ice','Light all the Frostmere braziers','The last bell hangs in the northern watch. Its firekeepers bound the flames together. A spark lights one bowl and changes its neighbors.','travel',s=>s.fire,cost(6,6,3,4)],
 ['The King’s Traitor','Raise a watchtower and stables','The bells ring out a warning. Your father’s sworn shield, Orrek, marches on the valley in a shell of living stone. Set a lookout.','build',s=>lvl(s,'tower')&&lvl(s,'stable'),cost(7,7,3,6)],
 ['Tempered Twice','Forge a level 2 sword','Orrek shattered the old guard’s spears. Upgrade the smithy to level 2 and fold the metal a second time.','forge',s=>s.blade>=2,cost(5,5,6,4)],
 ['The Last Oath','Defeat Orrek at the Cinder Gate','Orrek tore the dam to drown an invading host. He left the valley to die. Now he thinks the crown will silence the bells. Dodge the red circles and strike between blows.','travel',s=>s.boss,cost(15,15,6,6)],
 ['A Crown Reforged','Raise Highkeep to level 3','The bells are ours. Set the crown above the new hall. Let every traveler see that the valley lives.','keep',s=>lvl(s,'keep')>=3,cost(12,12,6,6)]
];
function fresh(){
 const s={v:1,alpha:false,victories:0,...cost(54,36,24,16),steel:0,districts:[],trim:[],town:[['keep',0,-1],['farm',-3.1,3.2],['house',3.95,1.65],['house',-4.75,-1.15],['market',2.15,5.7]].map(([t,x,z])=>({t,x,z,l:1,at:Date.now()})),xp:0,hunts:0,moon:false,tiles:[...fixedTablets],blade:0,coat:0,potion:3,chapter:0,wolves:0,kills:0,fire:false,seals:false,boss:false,visits:0,sound:true,quality:true,journey:null};
 return typeof develop==='function'?develop(s):s;
}
const level=s=>1+Math.floor(Math.sqrt(s.xp/45));
const health=s=>90+(typeof pathBoon8==='function'?pathBoon8(s,3):0)+(typeof relicBonus==='function'?4*relicBonus(s,'life'):0)+(s.policy===1?25:0)+(s.moon?15:0)+level(s)*5+s.coat*18+sum(s,'house')*4+lvl(s,'keep')*5+(typeof civicHealth==='function'?civicHealth(s):0)+(typeof heroHealth==='function'?heroHealth(s):0);
const power=s=>12+(typeof relicBonus==='function'?relicBonus(s,'strike'):0)+rankOf(s,'valor')*3+(s.hunts?4:0)+level(s)*2+s.blade*6+sum(s,'tower')*2+lvl(s,'barracks')*2+(typeof civicPower==='function'?civicPower(s):0)+(typeof heroPower==='function'?heroPower(s):0);
const permits={garden:1,granary:1,stable:2,barracks:2,abbey:2,guild:3};
const steelPrice=(t,l)=>t==='keep'?[0,8,13,19,30,39,51,66,84,106,132,164][l]||0:l?[0,1,3,5,8,12,17,23,30,38,47,58][l]||0:({stable:1,barracks:2,abbey:2,guild:3,tower:1})[t]||0;
function price(t,l){
 if(l===12)return {...cost(),steel:0};
 if(!Number.isInteger(l)||l<0||l>11||!Object.hasOwn(structures,t))throw RangeError('Invalid construction rank');
 const factor=t==='keep'?[1,1,1.55,2.35,3.65,4.6,5.7,7,8.6,10.5,12.8,15.5][l]:[1,2.25,3.75,5.25,7,8.5,10,12,14,16,18,21][l];
 return {...Object.fromEntries(goods.map(g=>[g,Math.ceil(structures[t][2][g]*(factor||1))+(g==='food'&&t!=='keep'?6*l:0)])),steel:steelPrice(t,l)};
}
function craftCost(s,t){
 const c=crafts[t][2];
 if(t==='potion')return {...c,food:Math.max(1,c.food-lvl(s,'garden'))};
 return {...Object.fromEntries(goods.map(g=>[g,c[g]*(s[t]+1)])),steel:s[t]};
}
const steelYield=j=>j.trial?6:j.legend?4:[1,2,3,4][j.id];
function awardSteel(s,j){
 if(!j?.rooms||!j.cleared||j.steelEarned||j!==s.journey)return false;
 const n=steelYield(j),bonus=2*lvl(s,'guild');
 restock(s,j);j.steelEarned=n;s.steel=(s.steel||0)+n;
 loot(s,cost(8+n*2+bonus,8+n*2+bonus,1+n,1+n+(s.policy===2?6:0)),0);
 if(typeof civicVictory==='function')civicVictory(s,j);
 if(j.saga&&typeof sagaClear==='function')sagaClear(s,j);
 if(typeof heroVictory==='function')heroVictory(s,j);
 return true;
}
const starTotal=s=>medals(s).reduce((a,b)=>a+b,0);
const landTotal=s=>['wood','coast','dunes'].filter(k=>s.explorations?.[k]>0).length;
function lockReason(s,t,l){
 const k=lvl(s,'keep');
 if(l>=12)return 'Mastered';
 if(l>=5&&t==='keep')return typeof highGate==='function'?highGate(s,l+1):'High council';
 if(t!=='keep')return Math.max(l+1,permits[t]||1)>k?'Highkeep '+Math.max(l+1,permits[t]||1):'';
 if(l===1&&s.chapter<4)return 'Finish chapter 4';
 if(l<3&&landTotal(s)<l+1)return 'Keepsakes '+landTotal(s)+'/'+(l+1);
 if(l===2&&!s.boss)return 'Defeat Orrek';
 if(l>=3&&s.chapter<10)return 'Finish chapter 10';
 if(l>=3&&distinctPlans(s)<(l===3?11:14))return 'Building types '+distinctPlans(s)+'/'+(l===3?11:14);
 if(l>=3&&(s.districts?.length||0)<(l===3?1:4))return 'Districts '+(s.districts?.length||0)+'/'+(l===3?1:4);
 const stars=l===3?3:10;
 return l>=3&&starTotal(s)<stars?'Trial stars '+starTotal(s)+'/'+stars:'';
}
const districts={
 east:['Orchard Rise',2,18,1,{...cost(35,20,16,8),steel:1}],
 north:['Pine Ridge',2,0,-16,{...cost(42,32,16,10),steel:2}],
 south:['Ferry Downs',3,0,17,{...cost(55,45,18,14),steel:3}],
 west:['Westmarch',3,-18,0,{...cost(68,48,24,18),steel:3}]
};
function annex(s,d){
 if(!Object.hasOwn(districts,d)||s.journey||s.districts?.includes(d)||lvl(s,'keep')<districts[d][1]||!pay(s,districts[d][4]))return false;
 (s.districts??=[]).push(d);return true;
}
function districtAt(x,z){
 if(x<-34||x>34||z<-32||z>33)return 'outside';
 if(x>22)return 'sunrise';if(x<-22)return 'cliff';if(z<-20)return 'heath';if(z>21)return 'wharf';
 if(x>14)return 'east';if(x<-14)return 'west';if(z<-12)return 'north';if(z>13)return 'south';return '';
}
const brushes=['road','lamp','flag','wall','hedge','gate','bridge'];
function markPlot(s,x,z,t){
 if(!Number.isInteger(x)||!Number.isInteger(z)||s.journey)return false;
 const marks=s.trim??=[],i=marks.findIndex(p=>p.x===x&&p.z===z);
 if(t==='erase'){if(i<0)return false;marks.splice(i,1);return true}
 const d=districtAt(x,z);
 if(typeof reserved16==='function'&&reserved16(s,x,z,1.5))return false;
 if(!brushes.includes(t)||d&&!s.districts?.includes(d)||(t==='bridge'?Math.abs(x-river(z))>2.3:Math.abs(x-river(z))<1.75)||s.town.some(b=>Math.abs(x-b.x)<(b.t==='keep'?2.25:1.5)&&Math.abs(z-b.z)<(b.t==='keep'?2:1.5))||i<0&&marks.length>=1200||marks[i]?.t===t)return false;
 if(i>=0)marks[i].t=t;else marks.push({x,z,t});
 return true;
}
const canPay=(s,c)=>!!c&&Object.entries(c).every(([g,v])=>[...goods,'steel'].includes(g)&&Number.isSafeInteger(v)&&v>=0)&&(s.steel||0)>=(c.steel||0)&&goods.every(g=>s[g]>=(c[g]||0));
function give(s,c){for(const g of goods)s[g]+=c[g]||0}
function pay(s,c){
 if(!canPay(s,c))return false;
 for(const g of goods)s[g]-=c[g]||0;
 if(c.steel)s.steel-=c.steel;
 return true;
}
function river(z){return -8.25+.34*z+1.05*Math.sin(z*.44-.4)}
const west=z=>river(z)-1.42, east=z=>river(z)+1.42;
function plot(s,x,z,skip=-1){
 const d=districtAt(x,z);
 if(!Number.isFinite(x+z)||d==='outside')return 'Outside the valley';
 if(d&&!s.districts?.includes(d))return 'Annex '+districts[d][0]+' first';
 for(let i=-1.6;i<=1.6;i+=.4)if(Math.abs(x-river(z+i))<3.15)return 'Too close to the river';
 if(typeof reserved16==='function'&&reserved16(s,x,z))return 'Construction site';
 if(s.town.some((b,i)=>i!==skip&&Math.abs(b.x-x)<(b.t==='keep'?4.45:3.37)&&Math.abs(b.z-z)<(b.t==='keep'?3.95:3.37)))return 'Too close to a building';
 return '';
}
function construct(s,t,x,z,index=-1){
 if(s.journey||!Object.hasOwn(structures,t)||t==='keep'||plot(s,x,z,index))return false;
 const clear=()=>{if(s.trim)s.trim=s.trim.filter(p=>Math.abs(x-p.x)>=1.5||Math.abs(z-p.z)>=1.5)};
 if(index>=0){
  if(s.town[index]?.t!==t||typeof jobsHere16==='function'&&jobsHere16(s,s.town[index]))return false;
  clear();Object.assign(s.town[index],{x,z});return true;
 }
 if(lockReason(s,t,0)||sumCount(s,t)>=(typeof planCap==='function'?planCap(t):permits[t]?1:3)||!pay(s,price(t,0)))return false;
 clear();return finishBuild16(s,t,x,z,Date.now());
}
function finishBuild16(s,t,x,z,at,turn){
 s.town.push({t,l:1,x,z,at,...(turn!==undefined?{turn}:{})});s.xp+=18;
 if(typeof construction8==='function')construction8(s,s.town.at(-1),false);
 return true;
}
const sumCount=(s,t)=>s.town.filter(b=>b.t===t).length;
function upgrade(s,i){
 const b=s.town[i];
 if(s.journey||!b||typeof jobsHere16==='function'&&jobsHere16(s,b)||lockReason(s,b.t,b.l)||!canPay(s,price(b.t,b.l)))return false;
 if(typeof refineNeeded==='function'&&!consumeWork(s,b))return false;
 pay(s,price(b.t,b.l));
 return finishUpgrade16(s,i,Date.now());
}
function finishUpgrade16(s,i,at){
 const b=s.town[i];
 // Settle completed batches at their original rate, preserving partial time.
 collect(s,i,at);
 if(s.targetPlan==='b:'+i)delete s.targetPlan;
 b.l++;s.xp+=30;
 if(typeof construction8==='function')construction8(s,b,true);
 return true;
}
function craft(s,t){
 if(s.journey||!Object.hasOwn(crafts,t)||(t==='potion'?!lvl(s,'alchemist'):s[t]>=lvl(s,'forge'))||!pay(s,craftCost(s,t)))return false;
 s[t]++;s.xp+=t==='potion'?0:18;return true;
}
const yields={mill:'wood',quarry:'stone',farm:'food',house:'gold',market:'gold'};
// Building objects carry their own staffing. A type lookup describes the first site.
function batch239(s,site){
 const t=typeof site==='string'?site:site.t;
 const i=t==='farm'?0:t==='mill'?1:t==='quarry'?2:-1;
 if(i<0||!s?.posts17?.[i])return 300000;
 const b=typeof site==='string'?s.town.find(o=>o.t===t):site;
 const n=b&&typeof postCount250==='function'?postCount250(s,b):s.posts17[i];
 return (5-Math.min(3,n))*60000;
}
function rate239(s,t){return batch239(s,t)/60000+' min'}
function retime239(s,i,delta,now){
 const type=posts17[i][0],old=batch239(s,type),next=old-delta*60000;
 for(const b of s.town){
  if(b.t!==type||b.at>=now)continue;
  const elapsed=now-b.at,done=Math.floor(elapsed/old);
  b.at=now-(done*next+Math.floor(elapsed%old*next/old));
 }
}
function ready(b,now=Date.now(),owner){
 const g=yields[b.t];if(!g)return 0;
 const s=owner||(typeof document!=='undefined'&&typeof state!=='undefined'&&state.town.includes(b)?state:null);
 const cap=s?.jobs16&&typeof cap16==='function'?cap16(s,b):3*b.l;
 return Math.min(cap,Math.floor(Math.max(0,now-b.at)/batch239(s,b))*b.l);
}
function collect(s,i,now=Date.now()){
 const b=s.town[i];if(s.journey||!b)return 0;
 const n=ready(b,now,s);if(!n)return 0;
 s[yields[b.t]]+=n;b.at=now-(now-b.at)%batch239(s,b);return n;
}
function claim(s){
 // Legacy field saves issued their chapter reward before returning to town.
 const q=story[s.chapter];if((s.journey&&s.v!==1)||!q||!q[4](s))return false;
 give(s,q[5]);s.chapter++;s.xp+=45;
 if(s.chapter===10&&typeof pendingRestoration==='function')give(s,pendingRestoration(s));
 return true;
}
function toggle(f,i){return f.map((v,j)=>Math.abs(i-j)<=1?!v:v)}
function validTrip(j){
 if(j===null)return true;
 return !!(j&&zones[j.id]&&Number.isFinite(j.x+j.z+j.hp)&&j.hp>0&&Array.isArray(j.nodes)&&j.nodes.length&&
  j.nodes.every(n=>n&&Number.isFinite(n.x+n.z)&&['chest','track','wood','food','stone','shrine','boar','wolf','boss','camp','trap','rune','wisp','treeheart','stag','beacon','lit','survivor','wreck','relic','obelisk','orrery','landing'].includes(n.t))&&
  j.loot&&goods.every(g=>Number.isSafeInteger(j.loot[g])&&j.loot[g]>=0)&&Array.isArray(j.order)&&j.order.every(n=>seals.includes(n))&&
  Array.isArray(j.lights)&&j.lights.length===5&&j.lights.every(n=>typeof n==='boolean'));
}
const bellRank=(s,type)=>Math.floor(((s.bells||0)+3-type)/4);
function validPacks(packs){
 if(packs===undefined)return true;
 if(!packs||typeof packs!=='object'||Array.isArray(packs)||typeof trailTable==='undefined')return false;
 return Object.entries(packs).every(([key,bag])=>Object.hasOwn(trailTable,key)&&bag&&
  Object.keys(bag).length===goods.length&&goods.every(k=>Number.isSafeInteger(bag[k])&&bag[k]>=0)&&goods.some(k=>bag[k]>0));
}
function checkSave(s){
 if(s&&typeof validAllies280==='function'&&!validAllies280(s))return false;
 if(s&&typeof validValeQuest280==='function'&&!validValeQuest280(s))return false;
 if(s&&typeof validRegional270==='function'&&!validRegional270(s))return false;
 if(s&&typeof validSteps270==='function'&&!validSteps270(s))return false;
 if(s&&typeof validSkills250==='function'&&!validSkills250(s))return false;
 if(s&&typeof validGuard240==='function'&&!validGuard240(s))return false;
 if(s&&typeof validChronicle190==='function'&&!validChronicle190(s))return false;
 if(s&&typeof validCitizens190==='function'&&!validCitizens190(s))return false;
 if(s&&typeof validVale190==='function'&&!validVale190(s))return false;
 if(s&&typeof validCity209==='function'&&!validCity209(s))return false;
 if(s&&typeof validVoyages209==='function'&&!validVoyages209(s))return false;
 if(s&&typeof validArms209==='function'&&!validArms209(s))return false;
 if(s&&typeof validCrown209==='function'&&!validCrown209(s))return false;
 if(s&&typeof validGuild219==='function'&&!validGuild219(s))return false;
 if(s&&typeof validPlaces219==='function'&&!validPlaces219(s))return false;
 if(s&&typeof validLegend219==='function'&&!validLegend219(s))return false;
 if(s&&typeof validCourt219==='function'&&!validCourt219(s))return false;
 if(s&&typeof validRecent189==='function'&&!validRecent189(s))return false;
 if(!s||s.jobs16!==undefined&&(typeof validJobs16!=='function'||!validJobs16(s)))return false;
 if(typeof validRealm16==='function'&&!validRealm16(s))return false;
 if(!s||s.jobs41!==undefined&&(typeof validJobs41!=='function'||!validJobs41(s)))return false;
 if(typeof validLands42==='function'&&!validLands42(s))return false;
 if(typeof validCombat42==='function'&&!validCombat42(s))return false;
 if(typeof validCity42==='function'&&!validCity42(s))return false;
 if(typeof validShelf5==='function'&&!validShelf5(s))return false;
 if(typeof validCompanions6==='function'&&!validCompanions6(s))return false;
 if(typeof validLiving6==='function'&&!validLiving6(s))return false;
 if(typeof validExpeditions6==='function'&&!validExpeditions6(s))return false;
 if(typeof validItinerary11==='function'&&!validItinerary11(s))return false;
 if(typeof validSiege14==='function'&&!validSiege14(s))return false;
 if(typeof validCouncil13==='function'&&!validCouncil13(s))return false;
 if(typeof validBonds13==='function'&&!validBonds13(s))return false;
 if(typeof validWorks13==='function'&&!validWorks13(s))return false;
 if(typeof validWatch13==='function'&&!validWatch13(s))return false;
 if(typeof validLamps11==='function'&&!validLamps11(s))return false;
 if(typeof validEconomy10==='function'&&!validEconomy10(s)||typeof validStory10==='function'&&!validStory10(s)||typeof validCrown10==='function'&&!validCrown10(s))return false;
 if(typeof validShell9==='function'&&!validShell9(s))return false;
 if(typeof validPaths8==='function'&&!validPaths8(s))return false;
 if(typeof validWards7==='function'&&!validWards7(s))return false;
 if(typeof validDominions7==='function'&&!validDominions7(s))return false;
 if(typeof validMysteries7==='function'&&!validMysteries7(s))return false;
 if(typeof validTactics7==='function'&&!validTactics7(s))return false;
 if(typeof validCraft6==='function'&&!validCraft6(s))return false;
 if(typeof validCampaign5==='function'&&!validCampaign5(s))return false;
 if(typeof validStories5==='function'&&!validStories5(s))return false;
 if(typeof validSeasons5==='function'&&!validSeasons5(s))return false;
 if(typeof validRealms5==='function'&&!validRealms5(s))return false;
 if(typeof validBattle5==='function'&&!validBattle5(s))return false;
 if(typeof validVault43==='function'&&!validVault43(s))return false;
 if(typeof validAccess43==='function'&&!validAccess43(s))return false;
 if(typeof validEcho43==='function'&&!validEcho43(s))return false;
 if(typeof validPath42==='function'&&!validPath42(s))return false;
 if(typeof validBoss41==='function'&&!validBoss41(s))return false;
 return (s?.v===1||s?.v===2&&typeof validDomain==='function'&&validDomain(s))&&
 (typeof validLocks!=='function'||validLocks(s))&&
 (s.trackedQuest===undefined||typeof guardKey161==='function'&&guardKey161(s.trackedQuest)||['main','moon','pale','bells','case0','case1','case2'].includes(s.trackedQuest)||s.jobs41&&typeof orderId41==='function'&&!!orderId41(s.trackedQuest))&&
 (s.inquiries===undefined||typeof validCases==='function'&&validCases(s.inquiries))&&
 Array.isArray(s.town)&&s.town.filter(b=>b?.t==='keep').length===1&&
 validPacks(s.lostPacks)&&Array.isArray(s.tiles)&&fixedTablets.every((n,i)=>!n||n===s.tiles[i])&&new Set(s.tiles.filter(Boolean)).size===s.tiles.filter(Boolean).length&&
 (s.bells===undefined||Number.isInteger(s.bells)&&s.bells>=0&&s.bells<=12&&Array.from({length:s.bells},(_,r)=>s.saga?.books?.[r]).every(b=>b?.story===8&&b.city?.length===4))&&
 (typeof validExpanseSave!=='function'||validExpanseSave(s))&&
 ((s.routes==null&&s.journey?.road==null)||typeof validRoad==='function'&&validRoad(s))&&
 (s.verdict==null||s.boss&&s.chapter>=9&&['watch','witness'].includes(s.verdict))&&
 (s.activeMs==null||Number.isSafeInteger(s.activeMs)&&s.activeMs>=0)&&
 (s.mix==null||typeof s.mix==='object'&&['Effects','Ambience','Music'].every(k=>Number.isInteger(s.mix[k])&&s.mix[k]>=0&&s.mix[k]<=100))&&Number.isSafeInteger(s.steel??0)&&(s.steel??0)>=0&&
 (s.writs==null||Array.isArray(s.writs)&&s.writs.length===4&&s.writs.every(x=>Number.isSafeInteger(x)&&x>=0))&&
 (s.depleted==null||typeof s.depleted==='object'&&!Array.isArray(s.depleted)&&Object.values(s.depleted).every(v=>Array.isArray(v)&&v.every(n=>typeof n==='string')))&&
 (s.charters==null||Array.isArray(s.charters)&&new Set(s.charters).size===s.charters.length&&s.charters.every(i=>Number.isInteger(i)&&charterRows[i]))&&
 (s.policy==null||Number.isInteger(s.policy)&&policies[s.policy]?.[3](s))&&
 (s.districts==null||Array.isArray(s.districts)&&new Set(s.districts).size===s.districts.length&&s.districts.every(d=>Object.hasOwn(districts,d)))&&
 (s.trim==null||Array.isArray(s.trim)&&s.trim.length<=1200&&s.trim.every(p=>p&&brushes.includes(p.t)&&Number.isInteger(p.x)&&Number.isInteger(p.z)&&districtAt(p.x,p.z)!=='outside'))&&Array.isArray(s.town)&&s.town[0]?.t==='keep'&&s.town.every(b=>Object.hasOwn(structures,b.t)&&Number.isInteger(b.l)&&b.l>=1&&b.l<=(s.v===2?12:5)&&[0,1,2,3].includes(b.turn??0)&&[0,1,2,3].includes(b.paint??0)&&Number.isFinite(b.at+b.x+b.z))&&[...goods,'xp','blade','coat','chapter','potion','visits','wolves','kills'].every(k=>Number.isSafeInteger(s[k])&&s[k]>=0)&&s.chapter<=story.length&&s.blade<=12&&s.coat<=12&&Number.isSafeInteger(s.hunts)&&s.hunts>=0&&Array.isArray(s.tiles)&&s.tiles.length===9&&s.tiles.every(n=>Number.isInteger(n)&&n>=0&&n<=9)&&(s.training==null||typeof s.training==='object'&&!Array.isArray(s.training)&&Object.entries(s.training).every(([k,n])=>Object.hasOwn(paths,k)&&[0,1,2].includes(n))&&Object.values(s.training).reduce((sum,n)=>sum+n,0)<=level(s)-1)&&(!s.medals||s.medals.length===4&&Array.isArray(s.medals)&&s.medals.every(n=>[0,1,2,3].includes(n)))&&validTrip(s.journey)&&(!s.journey||validRooms(s.journey)&&(!s.journey.wild||validWild(s.journey)));
}

const distinctPlans=s=>buildingOrder.filter(k=>lvl(s,k)).length;
const charterRows=[
 ['Three bells','Finish the royal story','quest','crown',10,s=>s.chapter],
 ['New ground','Annex a district','districts','map',1,s=>s.districts?.length||0],
 ['The healing court','Raise an abbey and a garden','build','potion',2,s=>+!!lvl(s,'abbey')+!!lvl(s,'garden')],
 ['A standing army','Build the barracks','plan:barracks','sword',1,s=>lvl(s,'barracks')],
 ['Guild charter','Found the royal guild','plan:guild','axe',1,s=>lvl(s,'guild')],
 ['Night watch','Place eight lamps','streets','fire',8,s=>s.trim?.filter(p=>p.t==='lamp').length||0],
 ['The mason','Solve the ninth stone','nine','gem',1,s=>+!!s.moon],
 ['Caravan road','Clear all rooms and both guards twice','travel','chest',2,s=>s.convoys||0],
 ['Pale fang','Defeat the pale king twice','legend','wolf',2,s=>s.hunts],
 ['The first peal','Win three trial stars','trials','crown',3,s=>starTotal(s)],
 ['Stone and iron','Raise Highkeep to a citadel','inspect:0','build',4,s=>lvl(s,'keep')],
 ['Four horizons','Annex four districts','districts','map',4,s=>s.districts?.length||0],
 ['The long avenue','Lay twenty road tiles','streets','stone',20,s=>s.trim?.filter(p=>p.t==='road').length||0],
 ['Ironclad','Forge level 3 mail','smith','shield',3,s=>s.coat],
 ['Royal steel','Forge a level 4 sword','smith','sword',4,s=>s.blade],
 ['Market town','Raise eight buildings to level 3','realm','gold',8,s=>s.town.filter(b=>b.l>=3).length],
 ['All trades','Build 14 types of structure','build','helm',14,distinctPlans],
 ['Sovereignty','Raise Highkeep to a capital','inspect:0','crown',5,s=>lvl(s,'keep')],
 ['Master artisans','Raise six buildings to level 5','realm','build',6,s=>s.town.filter(b=>b.l>=5).length],
 ['The last toll','Win all twelve trial stars','trials','crown',12,s=>starTotal(s)]
];
const charterDone=(s,k)=>charterRows[k][5](s)>=charterRows[k][4];
const charterCount=s=>charterRows.filter((_,k)=>charterDone(s,k)).length;
function sealCharter(s,k){
 if(s.journey||!Number.isInteger(k)||!charterRows[k]||s.charters?.includes(k)||!charterDone(s,k))return false;
 (s.charters??=[]).push(k);s.xp+=60;return true;
}
const policies=[
 ['Rangers','wolf','+5 against leaders',s=>s.charters?.length>=1],
 ['Wardens','shield','+25 maximum health',s=>s.charters?.length>=3],
 ['Merchants','gold','+6 gold per sanctum',s=>s.charters?.length>=6],
 ['Masons','stone','+2 steel per convoy',s=>s.charters?.length>=10]
];
function enact(s,i){
 if(!lvl(s,'council')||!Number.isInteger(i)||s.journey||!policies[i]?.[3](s))return false;
 s.policy=i;return true;
}

function storesKey(j){return j.saga?'saga'+j.saga.region:j.wild||'zone'+j.id}
function markSupplies(s,j,room,nodes){
 const missing=s.depleted?.[storesKey(j)]||[];
 nodes.forEach((n,i)=>{
  if(!['wood','food','stone','chest'].includes(n.t))return;
  n.stock=room+'-'+i;
  if(missing.includes(n.stock)){
   n.done=true;
   if(n.t==='chest')n.spentBefore=true;
  }
 });
}
function useSupplies(s,j,n){
 if(!n.stock||j.cleared)return;
 const stocks=s.depleted??={};
 const depleted=stocks[storesKey(j)]??=[];
 if(!depleted.includes(n.stock))depleted.push(n.stock);
}
function restock(s,j){if(s.depleted)delete s.depleted[storesKey(j)]}
