'use strict';
const expansions={
 council:['Council hall','crown',2,'Command','gold',2],treasury:['Treasury','gold',3,'Interest','gold',3],embassy:['Embassy','quest',4,'Tribute','ink',1],court:['Courthouse','shield',4,'Levies','gold',4],archive:['Archive','gem',2,'Records','ink',1],
 manor:['Manor','helm',3,'Retainers','hands',3],tavern:['Tavern','food',1,'Rations','food',2],infirmary:['Infirmary','heart',2,'Triage','health',4],academy:['Academy','quest',1,'Lessons','ink',1],baths:['Bathhouse','potion',3,'Vigor','health',5],
 mine:['Iron mine','stone',2,'Ore carts','stone',4],armory:['Armory','shield',3,'Reinforced mail','health',6],carpenter:['Carpenter','wood',1,'Cut boards','wood',3],tannery:['Tannery','helm',2,'Leather','health',3],alchemist:['Alchemist','potion',3,'Transmutation','alloy',1],
 range:['Archery range','bow',3,'Cover fire','power',1],siege:['Siege workshop','fire',5,'Ballista','power',2],fortress:['Fortress','crown',6,'Garrison','health',9],
 harbor:['Harbor','map',4,'Fisher fleet','food',5],caravan:['Caravan station','chest',3,'Tolls','gold',3],cartographer:['Cartographer','map',2,'Surveying','ink',1],lodge:['Hunters’ lodge','wolf',1,'Tracking','food',3]
};
const bonusName={ink:'insight',hands:'workers',food:'food',health:'health',power:'attack',alloy:'ore',wood:'wood',gold:'coins',stone:'stone'};
function beds161(t,l){return t==='house'?l+1:t==='manor'?l*2+3:0}
function expansionText(t,l){
 if(t==='manor')return 'Housing · +'+beds161(t,l)+' beds';
 const [,,,name,k,q]=expansions[t];
 return name+' · +'+l*q+' '+bonusName[k]+(['health','power','hands'].includes(k)?'':' per saga win');
}
for(const [k,[name,pic,p]] of Object.entries(expansions)){
 structures[k]=[name,pic,cost(18+p*11,12+p*10,p*6,p*5),expansionText(k,1)];
 buildingOrder.push(k);permits[k]=p;
}
permits.alchemist=1;
const planCap=t=>['house','farm','mill','quarry','market','forge','tower','carpenter','manor','mine','lodge','tavern','range','tannery','baths','infirmary','garden','granary','caravan'].includes(t)?6:1;
const agesOfVale=['Hamlet','Borough','Stronghold','Citadel','Capital','Free city','Principality','Duchy','High court','Kingdom','Dominion','Empire'];
Object.assign(districts,{
 sunrise:['Sunrise downs',4,28,1,{...cost(132,84,59,41),steel:9}],
 heath:['King’s heath',5,0,-26,{...cost(165,135,65,58),steel:12}],
 wharf:['Long wharf',6,2,27,{...cost(220,176,100,73),steel:15}],
 cliff:['Ivory cliffs',7,-28,0,{...cost(283,224,122,90),steel:20}]
});
const colleges=[
 ['Husbandry','food','farm','Seed bank|Bee yards|Rotations|Furrows|Grafting|Aqueducts|Floodgates|Water wheels|Root stores|Winter wheat|Raised beds|Falconry|Orchards|Sheepfolds|Deep wells|Cider presses|Canal locks|Terraces|Glasshouses|Evergreen'],
 ['Masonry','stone','quarry','Mortar|Earthworks|Arches|Water saws|Lime kilns|Sluices|Scaffolds|Capstones|Windlass|Vaulting|Pulleys|Slate tiles|Foundries|Buttresses|Counterweights|Dry docks|Crucibles|Cantilevers|Tempering|Sky bridges'],
 ['Trade','gold','market','Measures|Stalls|Ledgers|Waybills|Minting|Caravans|Weights|Credit|Trade winds|Sea charts|Insurance|Convoys|Tithes|Warehouses|Treaties|Exchanges|Grand fairs|Counting houses|Free ports|Merchant league'],
 ['Warcraft','sword','forge','Shield wall|Footwork|Drill|Volley|Field tents|Pikes|Lancers|Bastions|Saddle bows|War drums|Formation|Siegecraft|Vanguard|Warhorses|Shield knots|Crossbows|Ramparts|Sappers|Iron guard|Royal command'],
 ['Pathfinding','map','mill','Trail signs|Axes|Waystones|Locksmithing|Rope work|Timber rafts|Star paths|Beacon code|Fine wards|Tide tables|River barges|Compasses|Navigation|Master locks|Pack trains|Climbing|Outposts|Expeditions|Path wardens|Far horizons'],
 ['Mysticism','gem','academy','Runes|Wards|Sigils|Candle rites|Sun glass|Moon wells|Dreams|Veil stones|Spirit songs|Relics|Ancient script|Whispering|Blood oaths|Heart stones|Seers|Star metal|Soul binding|Storm glass|Echoes|Ascension']
];
const pickStudies=[83,88,93];
const lockTraining=s=>Number(s.houses174?.[1]===3)+pickStudies.filter(id=>s.domain?.known.includes(id)).length+Number(typeof artReady179==='function'&&artReady179(s,'archive'));
const studies=colleges.flatMap(([school,pic,site,list],branch)=>list.split('|').map((name,n)=>({
 id:branch*20+n,name,branch,site,n,pic,rank:Math.max(1,Math.ceil((n+1)/2)),ink:1+2*n+Math.floor(n*n/4),
 gold:3+4*n+(n%5===1?1:n%5===2?-1:0)*4*(1+Math.floor(n/5)),
 kind:['food','stone','gold',n%2?'power':'health','wood',n%2?'ink':'health'][branch]
})));
// Every fifth discovery grants a recipe. Either fork reaches the same junction.
function studyParents(t){
 if(!t.n)return [];
 if(t.n%5===3)return [t.id-2,t.id-1];
 return [t.id-(t.n%5===2?2:1)];
}
const studyLinked=(d,t)=>!t.n||studyParents(t).some(id=>d.known.includes(id));
const studyValue=t=>t.kind==='health'?6:t.kind==='gold'?2:1;
function develop(s){
 // Snapshot the old free residents once. Future upgrades open beds only.
 if(s.settlers161===undefined)s.settlers161=founders161(s);
 if(s.v===1){
  s.v=2;s.domain={ink:0,ore:0,bars:0,known:[],secrets:[],log:[],workers:[0,0,0],solves:0};
 }
 if(typeof migratePosts250==='function')migratePosts250(s);
 if(typeof heroInit==='function'&&!s.hero)heroInit(s);
 if(typeof councilInit13==='function')councilInit13(s);
 if(typeof bondsInit13==='function')bondsInit13(s);
 if(typeof sagaInit==='function'&&!s.saga)sagaInit(s);
 return s;
}
function validTarget(s){
 if(s.targetPlan==null)return true;
 if(typeof s.targetPlan!=='string'||!/^([br]):(0|[1-9][0-9]{0,2})$/.test(s.targetPlan))return false;
 const [kind,i]=s.targetPlan.split(':');
 return kind==='b'?s.town?.[i]?.l<12:!!studies[i]&&!s.domain.known.includes(+i);
}
function validDomain(s){
 const d=s.domain,nonnegative=n=>Number.isSafeInteger(n)&&n>=0;
 return !!d&&(typeof validCargo174!=='function'||validCargo174(s.cargo174)&&validHouses174(s.houses174))&&[d.ink,d.ore,d.bars,d.solves].every(nonnegative)&&Array.isArray(d.known)&&new Set(d.known).size===d.known.length&&
 validTarget(s)&&d.known.every(i=>nonnegative(i)&&i<studies.length&&studyLinked(d,studies[i]))&&
 Array.isArray(d.secrets)&&d.secrets.every(n=>nonnegative(n)&&n<12)&&new Set(d.secrets).size===d.secrets.length&&
 Array.isArray(d.log)&&d.log.length<=40&&d.log.every(v=>typeof v==='string'&&v.length<=160)&&
 Array.isArray(d.workers)&&d.workers.length===3&&d.workers.every(n=>nonnegative(n)&&n<=30)&&Array.isArray(s.town)&&s.town.length<=150&&s.town.every(b=>b&&(!b.school||b.l>=4&&['trade','guard'].includes(b.school)))&&validRoster161(s)&&
 (!s.vault||typeof vaultValid==='function'&&vaultValid(s.vault))&&(typeof heroValid!=='function'||heroValid(s))&&(typeof sagaValid!=='function'||sagaValid(s))&&(typeof marchValid!=='function'||marchValid(s));
}
function recordDeed(s,txt){
 s.domain.log.unshift(txt.slice(0,160));s.domain.log.length=Math.min(40,s.domain.log.length);
}
const keepCaps161=[2,6,9,12,16,20,25,30,35,42,50,60,70];
function founders161(s){return Math.max(2,sum(s,'house')*2+3*sum(s,'manor')+lvl(s,'keep'))}
function roster161(s){return (s.settlers161??founders161(s))+(s.jobs16?.hired||0)}
function workerLimit161(s){return keepCaps161[lvl(s,'keep')]}
function housing161(s){return s.town.reduce((n,b)=>n+beds161(b.t,b.l),2)}
function capacity161(s){return Math.min(workerLimit161(s),housing161(s))}
function workforce(s){return Math.min(roster161(s),capacity161(s))}
function crew161(s){return s.jobs16?.queue.reduce((n,j)=>n+j.hands,0)||0}
const posts17=[['farm','food','Bakers',0],['mill','wood','Sawyers',80],['quarry','stone','Masons',20]];
function capPost250(b){return Math.min(3,Math.ceil(b.l/2))}
function postSlots17(s,i){
 return s.town.reduce((n,b)=>n+(b?.t===posts17[i][0]?capPost250(b):0),0);
}
function postCount250(s,b){
 if(s.local250)return b.employees240?.length||0;
 const i=posts17.findIndex(p=>p[0]===b.t);
 if(!s.posts17?.[i])return 0;
 if(typeof roster239==='function')return roster239(s).filter((k,id)=>k==='p'+i&&place240(s,k,id)===b).length;
 return s.town.find(o=>o.t===b.t)===b?s.posts17[i]:0;
}
function postYield17(s,i){
 const n=s.posts17?.[i]||0;
 return n+(n&&i===1&&s.houses174?.[1]===4?2:0)+(n&&s.domain.known.includes(posts17[i][3])?1:0);
}
function postWorker17(s,i,delta,now=Date.now(),site,id){
 if(s.journey||s.front16||!Number.isInteger(i)||!posts17[i]||![1,-1].includes(delta))return false;
 const n=s.posts17?.[i]||0;
 if(delta>0?(!freeHands(s)||n>=postSlots17(s,i)):!n)return false;
 if(typeof staffSite250==='function')return staffSite250(s,i,delta,now,site,id);
 if(typeof retime239==='function')retime239(s,i,delta,now);
 s.posts17??=[0,0,0];s.posts17[i]+=delta;
 if(timed16(s))staffJobs16(s);
 if(typeof remember239==='function')remember239(s);
 return true;
}
function staffTotal17(s){return s.posts17?.reduce((a,b)=>a+b,0)||0}
function validPosts17(s){
 const p=s.posts17;
 return p===undefined||Array.isArray(p)&&p.length===3&&posts17.every((_,i)=>i in p)&&p.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=postSlots17(s,i)&&(s.local250||v<=3))
  &&(!staffTotal17(s)||commitments161(s)<=workforce(s));
}
function commitments161(s){return crew161(s)+staffTotal17(s)+s.domain.workers.reduce((a,b)=>a+b,0)}
function validRoster161(s){
 if(!validPosts17(s)||s.local250!==undefined&&s.local250!==true)return false;
 const names=s.hands239;
 if(names!==undefined&&(!Array.isArray(names)||names.length>110||!names.every(v=>v===null||typeof v==='string'&&/^(?:[pc][012]|j[1-9]\d{0,15})$/.test(v))))return false;
 const assigned=new Set(),counts=[0,0,0];
 for(const site of s.town)if(site?.employees240!==undefined){
  const ids=site.employees240;
  if(!Array.isArray(ids)||ids.length>110||!(site.t==='council'||posts17.some(row=>row[0]===site.t)))return false;
  if(s.local250&&site.t!=='council'){
   if(ids.length>capPost250(site))return false;
   counts[posts17.findIndex(row=>row[0]===site.t)]+=ids.length;
  }
  for(const id of ids){
   if(!Number.isInteger(id)||id<0||id>=110||assigned.has(id))return false;
   const key=names?.[id];
   if(!key||(site.t==='council'?key[0]!=='c':key!=='p'+posts17.findIndex(row=>row[0]===site.t)))return false;
   assigned.add(id);
  }
 }
 if(s.local250&&counts.some((n,i)=>n!==(s.posts17?.[i]||0)||n!==(names?.filter(k=>k==='p'+i).length||0)))return false;
 const base=s.settlers161??founders161(s);
 return Number.isSafeInteger(base)&&base>=2&&base<=149*36+12&&s.settlers161!==null&&
  commitments161(s)<=roster161(s);
}
function freeHands(s){return Math.max(0,workforce(s)-commitments161(s))}
// Existing projects finish at their saved speed. Surplus service assignments
// stay recorded but confer no bonus until the keep and housing can support them.
function service161(s,i){
 const w=s.domain?.workers;
 if(!w?.[i])return 0;
 let n=workforce(s)-crew161(s)-staffTotal17(s);
 for(let k=0;k<i;k++)n-=w[k];
 return Math.max(0,Math.min(w[i],n));
}
function removalBlocked161(s,b){
 const k=posts17.findIndex(p=>p[0]===b.t);
 if(k>=0&&postCount250(s,b))return true;
 if(k>=0&&s.posts17?.[k]>postSlots17({town:s.town.filter(a=>a!==b)},k))return true;
 const loss=beds161(b.t,b.l);
 return loss>0&&housing161(s)-loss<Math.min(workforce(s),commitments161(s));
}
function assignHands(s,i,sign){
 const w=s.domain.workers;
 if(s.journey||!lvl(s,'council')||![0,1,2].includes(i)||![1,-1].includes(sign)||sign<0&&!w[i]||sign>0&&(freeHands(s)<=0||w[i]>=30))return false;
 w[i]+=sign;
 if(typeof remember239==='function')remember239(s);
 return true;
}
function passJudgment(s,verdict){
 if(s.journey||s.chapter<9||!s.boss||s.verdict||!['watch','witness'].includes(verdict))return false;
 s.verdict=verdict;
 recordDeed(s,verdict==='watch'?'Orrek joined the river watch':'Orrek testified before the families');
 return true;
}
const roleValue=(school,l)=>Math.floor(l/4)*(school==='trade'?2:school==='guard'?4:0);
function effect(s,kind){
 if(!s.domain)return 0;
 let n=s.verdict==='watch'&&kind==='health'?18:s.verdict==='witness'&&kind==='ink'?2:0;
 for(const b of s.town){
  const t=expansions[b.t];if(t&&t[4]===kind)n+=kind==='hands'?beds161(b.t,b.l):b.l*t[5];
  if(kind==='gold'&&b.school==='trade'||kind==='health'&&b.school==='guard')n+=roleValue(b.school,b.l);
 }
 for(const i of s.domain.known){const q=studies[i];if(q.kind===kind)n+=studyValue(q)}
 return n;
}
const civicHealth=s=>(s.houses174?.[0]===3?12:0)+effect(s,'health')+3*service161(s,2)+2*Math.max(0,lvl(s,'garden')-7);
const civicPower=s=>effect(s,'power')+(s.houses174?.[2]===3?4:0);
const scholarYield=(s,t)=>s.domain&&['wood','stone','food'].includes(t)?Math.min(8,Math.floor(effect(s,t)/3)+(s.domain.known.some(i=>studies[i].kind===t)?1:0)):0;
function studyBlock(s,t){
 if(!t)return 'Missing record';
 if(s.domain.known.includes(t.id))return 'Discovered';
 if(s.jobs16?.queue.some(j=>j.kind==='study'&&j.study===t.id))return 'Research in progress';
 if(!lvl(s,'academy'))return 'Academy required';
 if(!studyLinked(s.domain,t))return studyParents(t).map(i=>studies[i].name).join(' or ')+' first';
 if(lvl(s,'keep')<t.rank)return 'Highkeep '+t.rank;
 if(t.n&&lvl(s,t.site)<Math.ceil(t.rank/2))return structures[t.site][0]+' '+Math.ceil(t.rank/2);
 if(s.domain.ink<t.ink)return 'Win expeditions for '+(t.ink-s.domain.ink)+' insight';
 if(s.gold<t.gold)return 'Need '+(t.gold-s.gold)+' coins';
 return '';
}
function research(s,id){
 const t=studies[id];
 if(s.journey||!Number.isInteger(id)||studyBlock(s,t)||!pay(s,{gold:t.gold}))return false;
 s.domain.ink-=t.ink;return finishStudy16(s,id);
}
function finishStudy16(s,id){
 const t=studies[id];s.domain.known.push(id);
 if(s.targetPlan==='r:'+id)delete s.targetPlan;
 recordDeed(s,'Discovered '+t.name);return true;
}
function highGate(s,l){
 const region=typeof sagaRegion==='function'?sagaRegion(s):0,need=10+l*2;
 if(region+1<l)return 'Reach saga '+l;
 if(distinctPlans(s)<need)return 'Building types '+distinctPlans(s)+'/'+need;
 const marks=(l-5)*10;
 if(s.domain.known.length<marks)return 'Research '+s.domain.known.length+'/'+marks;
 if(s.districts.length<Math.min(8,l-2))return 'Districts '+s.districts.length+'/'+Math.min(8,l-2);
 return '';
}
function roadNetwork(s){
 const marks=new Map(s.trim.map(p=>[p.x*100+p.z,p.t])),ways=new Map(),linked=new Set();
 for(const p of s.trim)if(['road','gate','bridge'].includes(p.t)){
  const vertical=p.t==='gate'&&typeof verticalGate==='function'&&verticalGate(p.x,p.z,marks);
  ways.set(p.x+','+p.z,{...p,vertical});
 }
 const near=(b,k)=>{const [x,z]=k.split(',').map(Number);return Math.max(Math.abs(x-b.x),Math.abs(z-b.z))<=(b.t==='keep'?3.4:2.6)};
 const q=[...ways.keys()].filter(k=>near(s.town[0],k));
 while(q.length){
  const k=q.pop();if(linked.has(k))continue;linked.add(k);
  const [x,z]=k.split(',').map(Number);
  for(const n of [(x+1)+','+z,(x-1)+','+z,x+','+(z-1),x+','+(z+1)])if(ways.has(n)&&!linked.has(n)&&(typeof roadLinked!=='function'||roadLinked(ways.get(k),ways.get(n))))q.push(n);
 }
 return s.town.slice(1).filter(b=>[...linked].some(k=>near(b,k))).length;
}
function civicVictory(s,j){
 const d=s.domain,r=(j.saga?.region??j.commission?.region??-1)+1;
 const ink=1+(r?3+r+effect(s,'ink')+service161(s,1):0),ore=r?4+r*2+sum(s,'mine')+effect(s,'alloy'):j.trial||j.oath?3:0;
 d.ink+=ink;d.ore+=ore;j.insight=ink+(j.commission?j.insight:0);j.ore=ore+(j.commission?j.ore:0);
 if(r){
  const roads=roadNetwork(s),extra=service161(s,0),adj=s.town.filter(b=>b.t==='farm'&&s.town.some(a=>a.t==='granary'&&Math.hypot(a.x-b.x,a.z-b.z)<7)).length;
  loot(s,cost(effect(s,'wood')+extra,effect(s,'stone')+extra,effect(s,'food')+adj*6+Math.floor(cityPulse(s).morale/10),effect(s,'gold')+roads*2+(s.honors?.length||0)),0);
 }
 recordDeed(s,(r?'Saga '+r:'Sanctum')+' · +'+ink+' insight'+(ore?' · +'+ore+' ore':''));
}
function refineNeeded(b){return b.l<5||b.l>=12?0:(b.l-4)*(b.t==='keep'?3:1)}
function refine(s,n){
 if(s.journey||!Number.isSafeInteger(n)||n<1||!lvl(s,'forge')||s.domain.ore<n*3||!pay(s,{wood:5*n,stone:4*n}))return false;
 s.domain.ore-=3*n;s.domain.bars+=n;return true;
}
function consumeWork(s,b){
 const n=refineNeeded(b);
 if(s.domain.bars<n)return false;
 s.domain.bars-=n;recordDeed(s,structures[b.t][0]+' raised to '+(b.l+1));return true;
}

function cityPulse(s){
 const homes=workforce(s),meals=8+sum(s,'farm')*4+sum(s,'granary')*3+sum(s,'tavern')*2;
 const protectedSites=s.town.filter(b=>s.town.some(t=>['tower','fortress'].includes(t.t)&&Math.hypot(t.x-b.x,t.z-b.z)<7)).length;
 const care=4+sum(s,'infirmary')*4+sum(s,'baths')*3+sum(s,'abbey')*2;
 const morale=Math.min(100,Math.floor((Math.min(1,meals/homes)+Math.min(1,care/homes)+Math.min(1,(protectedSites+2)/s.town.length))*100/3));
 return {homes,meals,protectedSites,care,morale};
}
