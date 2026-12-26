'use strict';
// Fifteen linked ports on a shared inland sea. Three royal seats and Highkeep cannot be annexed.
const shore7=[
 ['Hawkrest',0,0],['Tallow Bay',1,1],['Waitshead',2,2],['Burnt Key',2,3],['Salt Pillar',1,4],
 ['Fenneck',0,5],['Saffron',1,6],['Highkeep',2,12],['The Span',2,7],['Oarhaven',1,14],
 ['Dusk Court',2,9],['Old Quay',0,11],['Rookery',1,10],['Star Cove',0,8],['Ram Horn',0,13]
];
const seats7=[0,9,10,7],sails7=['Kestrel','Myr','Vespin','Crownvale'];
const borders7=[[0,1],[1,2],[2,3],[3,4],[0,5],[2,7],[4,9],[5,6],[6,7],[7,8],[8,9],[5,10],[7,12],[9,14],[10,11],[11,12],[12,13],[13,14],[1,6],[3,8],[6,11],[8,13]];
const coast7=shore7.map((_,k)=>borders7.filter(edge=>edge.includes(k)).map(edge=>edge[0]===k?edge[1]:edge[0]));
const homeRule7=[0,0,0,1,1,0,0,3,1,1,2,2,2,2,1];
const allies7=[[0,1],[1,2],[2,0]];
const cargoGoods7=['wood','food','stone'];
const windNames7=['Clear','Black ice','Fire ships','Flood'];
const act7=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const list7=(arr,len,max,min=0)=>Array.isArray(arr)&&arr.length===len&&arr.every(k=>act7(k,max,min));
const treatyPair7=(a,b)=>3-a-b;
const wardBonus7=s=>Number(typeof wardTrade7==='function'&&!!wardTrade7(s));
const humanSeat7=(s,i,type)=>typeof magistrate6==='function'&&magistrate6(s,i,type);
const sealCount7=(w,type)=>w.legacy.filter(k=>k===type).length;
const seaName7=k=>shore7[k][0];
// A square of four harbors can support either a tidal cut or a fortified causeway.
// Only a completed storm rewrites the chart. Weather and coups never invalidate a route.
const banks8=[0,1,2,3,5,6,7,8];
const basin8=['Foxwood','Gull Marsh','Ember Lake','Salt Flats','Ferry Fen','Larch Bend','Pilgrim Sound','Swan Neck'];
const cell8=w=>((w.round-w.tide8.start)*3+w.chosen)%8;
const cut8=(i,kind)=>kind===1?[banks8[i],banks8[i]+6]:[banks8[i]+1,banks8[i]+5];
const straits8=w=>w.tide8?w.tide8.lanes.flatMap((kind,i)=>kind?[cut8(i,kind)]:[]):[];
const wreck8=(w,k)=>!!(w.tide8?.ashes&(1<<k));
const escortCost8=(w,k)=>wreck8(w,k)?6:w.tide8?.survey===255?1:2;
const surveyCount8=w=>banks8.filter((_,i)=>w.tide8.survey&(1<<i)).length;
function frontier8(w,k){
 return w.tide8?.lanes.findIndex((v,i)=>v&&!(w.tide8.survey&(1<<i))&&cut8(i,v).includes(k))??-1;
}
function neighbors8(w,k){
 if(!w.tide8)return coast7[k];
 const list=coast7[k].slice();
 w.tide8.lanes.forEach((kind,i)=>{
  if(!kind)return;
  const [a,b]=cut8(i,kind);
  if(k===a)list.push(b);
  if(k===b)list.push(a);
 });
 return list;
}
function channel8(w,k,kind){
 return w.tide8?.lanes.some((v,i)=>v===kind&&cut8(i,v).includes(k));
}
function validCoast8(w){
 const d=w.tide8;
 if(d===undefined)return true;
 if(!d||w.legacy.length!==6||!act7(d.start,w.round)||!list7(d.lanes,8,2)||!act7(d.chart,159)||
  !act7(d.ashes,32767)||seats7.some(k=>wreck8(w,k))||
  !act7(d.survey,255)||d.lanes.some((v,i)=>!v&&(d.survey&(1<<i))))return false;
 for(let n=0;n<8;n++)if(!!d.lanes[(n*3+w.chosen)%8] !== (n<w.round-d.start))return false;
 if(d.sponsor===null)return true;
 if(!Array.isArray(d.sponsor)||d.sponsor.length!==6)return false;
 const [term,i,heir,plan,loss,fallen]=d.sponsor;
 return act7(term,Math.floor((w.round-d.start)/2))&&act7(i,2)&&act7(heir,3)&&act7(plan,2,1)&&act7(loss,w.turn)&&act7(fallen,1);
}
const term8=w=>Math.floor((w.round-w.tide8.start)/2);
function patron8(w){
 const t=w.tide8?.sponsor;
 return t&&!t[5]&&t[0]===term8(w)?t:null;
}
function crown8(s,w,op,i,k){
 const d=w.tide8,guild=op==='guild7';
 if(!d||d.sponsor?.[0]===term8(w)||seats7[i]!==k||!pay(s,{gold:8}))return;
 const c=s.realms5,house=s.living6.court[i],p=c.peers[i];
 house.heir=(house.heir+(guild?1:2))%4;
 house.focus=guild?1:0;house.life=6;
 d.sponsor=[term8(w),i,house.heir,guild?1:2,house.loss,0];
 p.trust=Math.max(2,p.trust);p.pact=true;
 if(guild)p.stock=9;
 else p.power=9;
 recordSea7(w,6,i,3,k);
 return {lane:3,note:houses6[i][house.heir]+' · '+sails7[i]+' allied'};
}
function succession8(s,w){
 const t=patron8(w);
 if(!t)return;
 const [,i,heir,,loss]=t,r=s.living6.court[i];
 if(r.heir===heir&&r.life&&loss===r.loss&&s.realms5.peers[i].pact)return;
 t[5]=1;
 recordSea7(w,7,i,3,seats7[i]);
}
function charterSea7(c){
 return {origin:c.turn,turn:c.turn,hold:homeRule7.slice(),power:homeRule7.map((_,k)=>seats7.includes(k)?5:2),
  bins:[7,4,3,4,7,3,3,4,7,3,3,3],diplomacy:[0,0,0],armistice:[0,0,0],ruin:Array(15).fill(0),
  escort:Array(15).fill(0),cache:Array(15).fill(0),wind:0,stop:-1,contract:6,income:0,
  history:[],legacy:[],move:-1,path:[],siege:0,round:0,sigils:0,chosen:0};
}
function finalVote7(w){
 const vote=sealCount7(w,1);
 return vote>=4?1:vote<=2?2:3;
}
function validDominions7(s){
 const w=s?.dominions7,c=s?.realms5;
 if(w===undefined)return true;
 if(!w||!c||!s.living6||w.turn!==c.turn||!act7(w.turn,Number.MAX_SAFE_INTEGER)||!act7(w.origin,w.turn,s.living6.origin)||
  !list7(w.hold,15,3)||!list7(w.power,15,5,1)||seats7.some((k,i)=>w.hold[k]!==i||w.power[k]!==5)||
  !list7(w.bins,12,9)||!list7(w.diplomacy,3,3,-3)||!list7(w.armistice,3,5)||!list7(w.ruin,15,3)||seats7.some(k=>w.ruin[k]!==0)||
  !list7(w.escort,15,4)||!list7(w.cache,15,3)||!act7(w.wind,3)||!act7(w.stop,14,-1)||seats7.includes(w.stop)||(w.wind===0)!==(w.stop===-1)||
  !act7(w.contract,14)||w.contract===7||!act7(w.income,4)||!Array.isArray(w.history)||w.history.length>5||
  w.history.some(v=>!list7(v,4,14)||v[0]>(w.tide8?8:5)||v[1]>3||v[2]>3)||
  !Array.isArray(w.legacy)||w.legacy.length>6||!list7(w.legacy,w.legacy.length,2,1)||
  !act7(w.move,w.turn,-1)||!Array.isArray(w.path)||w.path.length>6||!list7(w.path,w.path.length,14)||
  !act7(w.siege,4)||!act7(w.round,w.turn-w.origin+1)||!act7(w.sigils,6)||!act7(w.chosen,3))return false;
 if(w.renewed!==undefined&&(!act7(w.renewed,32767)||w.legacy.length<6||seats7.some(k=>w.renewed&(1<<k))))return false;
 if((w.move<0)!==(!w.path.length&&!w.legacy.length&&!w.round)||w.move>=0&&w.move<w.origin)return false;
 if(w.legacy.length<6&&(w.legacy.length>Math.max(0,realmEra5(s)-1)||w.round||w.chosen))return false;
 // A frontier win pays before the first law. Reject unearned or overfilled purses.
 if(w.sigils||w.tide8?.survey){
  if(!Array.isArray(s.outlands)||s.outlands.length!==20)return false;
  const trips=s.outlands.reduce((n,k)=>n+(Number.isSafeInteger(k)&&k>0?k:0),0);
  if(w.sigils>trips*(w.legacy[4]===1?3:2)||w.tide8?.survey&&surveyCount8(w)>trips)return false;
 }
 if(w.legacy.length===6&&(realmEra5(s)<7||w.chosen!==finalVote7(w)))return false;
 if(!validCoast8(w)||w.path.length&&!readyTale7(s,w))return false;
 const count=w.legacy.reduce((n,_,i)=>n+seaTales7[i].count+1,0)+w.round*5+w.path.length;
 if(count>w.turn-w.origin+1||count>0&&count>w.move-w.origin+1||w.path.length>taleAt7(w).count)return false;
 const copy={...w,path:[]};
 for(const k of w.path){
  if(!candidates7(copy).includes(k))return false;
  copy.path.push(k);
 }
 return true;
}
function recordSea7(w,kind,from,to,k){
 w.history.unshift([kind,from,to,k]);
 if(w.history.length>5)w.history.pop();
}
function transferPort8(w,k,owner){
 w.hold[k]=owner;
 if(w.renewed!==undefined)w.renewed&=~(1<<k);
}
function wordSea7([v,i,j,k]){
 const text=[sails7[i]+' seized '+seaName7(k),sails7[i]+' cut ties with '+sails7[j],
  sails7[i]+' and '+sails7[j]+' made peace',seaName7(k)+' rebelled',sails7[i]+' supplied '+sails7[j],seaName7(k)+' elected '+sails7[j]+' to replace '+sails7[i]];
 if(v===8)return seaName7(k)+' rejoined '+sails7[j];
 return v===6?sails7[i]+' crowned an ally':v===7?sails7[i]+' lost the sea mandate':text[v];
}
function hazard7(w,k){
 return !w.escort[k]&&(w.ruin[k]>0||w.stop===k||wreck8(w,k));
}
function hostility7(c,w,a,b){
 if(a===b)return 3;
 if(a===3||b===3){
  const p=c.peers[a===3?b:a];
  return p.pact?3:Math.min(2,p.trust);
 }
 return w.diplomacy[treatyPair7(a,b)];
}
function road7(c,w,source,dest,market=false){
 const start=seats7[source],queue=[start],prev=new Map([[start,-1]]);
 for(const k of queue){
  if(k===dest)break;
  for(const q of neighbors8(w,k)){
   if(prev.has(q)||hazard7(w,q))continue;
   const p=hostility7(c,w,source,w.hold[q]);
   if(q!==dest&&w.hold[q]!==source&&p<(market?0:2)&&!w.escort[q])continue;
   if(market&&q===dest&&p<0&&!w.escort[q])continue;
   prev.set(q,k);queue.push(q);
  }
 }
 const route=[];
 if(prev.has(dest))for(let k=dest;k!==-1;k=prev.get(k))route.unshift(k);
 return route;
}
function transit7(s,w,k=w.contract){
 const c=s.realms5,path=road7(c,w,3,k,true),owner=w.hold[k],kind=shore7[k][1];
 const goods=w.bins[3*owner+kind],bonus=wardBonus7(s);
 const patron=patron8(w),customs=patron?.[3]===1&&patron[1]===owner;
 const income=path.length?Math.min(4,1+Number(goods>=5)+Number(path.length>=4)+bonus+Number(w.legacy[2]===1)+Number(!!channel8(w,k,1))+Number(customs)):0;
 return {path,income,goods,owner,kind,bonus};
}
function tradeShift7(s,i){
 const w=s.dominions7;
 if(!w)return 0;
 const v=w.bins[3*i+i];
 return Number(v<3)*2-Number(v>=7)-Number(w.legacy[0]===1&&w.hold[w.contract]===i&&w.income>0);
}
function resupply7(s,w){
 const c=s.realms5;
 for(let n=0;n<12;n++){
  const owner=Math.floor(n/3),demand=n%3;
  const shortage=Number(w.wind===1&&demand===1)+Number(w.wind===3&&demand===0);
  w.bins[n]=Math.max(0,w.bins[n]-1-shortage);
  if(demand===owner)w.bins[n]=Math.min(9,w.bins[n]+1);
 }
 for(let k=0;k<15;k++){
  const own=w.hold[k],kit=3*own+shore7[k][1],linked=road7(c,w,own,k).length;
  if(linked){
   w.bins[kit]=Math.min(9,w.bins[kit]+1);
   if(!seats7.includes(k)&&w.power[k]<4&&w.bins[kit]>=4){w.power[k]++;w.bins[kit]--}
  }else if(!w.escort[k]&&(w.turn+k)%2===0){
   if(w.power[k]>1)w.power[k]--;
   else if(own!==homeRule7[k]){
    transferPort8(w,k,homeRule7[k]);w.power[k]=2;recordSea7(w,3,own,w.hold[k],k);
   }
  }
 }
 if(w.legacy[1]===1&&w.bins[10]>=2){
  w.bins[10]--;s.living6.stores[1]=Math.min(6,s.living6.stores[1]+1);
 }
 const sale=transit7(s,w);
 w.income=sale.income;
 if(sale.income){
  s.gold+=sale.income;
  const bin=9+sale.kind;
  w.bins[bin]=Math.min(9,w.bins[bin]+1);
 }
 for(let i=0;i<3;i++){
  const p=c.peers[i],stock=w.bins[3*i+i];
  p.stock=realmBound5(p.stock+Number(stock>=7)-Number(stock<3),0,9);
 }
}
function rivals7(c,w,living){
 for(let id=0;id<3;id++){
  const [a,b]=allies7.find(pair=>!pair.includes(id));
  if(w.armistice[id]){w.armistice[id]--;continue}
  const old=w.diplomacy[id];
  const shared=w.hold.some((v,k)=>v===a&&neighbors8(w,k).some(q=>w.hold[q]===b));
  const exhausted=c.peers[a].power+c.peers[b].power<6;
  const peace=bloc6(living,a,b)||exhausted||!shared||old===-3&&(w.turn+id)%5===0;
  const d=w.diplomacy[id]=realmBound5(old+(peace?2:-1),-3,3);
  if(old>=0&&d<0)recordSea7(w,1,a,b,seats7[a]);
  if(old<0&&d>=0)recordSea7(w,2,a,b,seats7[b]);
  if(d>=2){
   for(let k=0;k<3;k++){
    const f=3*a+k,t=3*b+k,n=w.bins[f]-w.bins[t];
    if(Math.abs(n)<3)continue;
    w.bins[f]-=Math.sign(n);w.bins[t]+=Math.sign(n);
   }
  }
 }
}
function invasion7(s,w,from){
 const c=s.realms5,p=c.peers[from],house=s.living6.court[from];
 if(!house.life||p.power<=1)return;
 const mask=new Set();
 for(let k=0;k<15;k++){
  if(w.hold[k]!==from||!road7(c,w,from,k).length)continue;
  for(const n of neighbors8(w,k)){
   const to=w.hold[n],d=hostility7(c,w,from,to);
   if(seats7.includes(n)||to===from||d>=0||w.escort[n])continue;
   mask.add(n);
  }
 }
 if(!mask.size)return;
 const priority=k=>{
  const hungry=w.bins[3*from+shore7[k][1]]<=2;
  return 2*Number(hungry)+Number(homeRule7[k]===from)*2+Number(k===w.contract)-w.power[k];
 };
 const k=[...mask].sort((a,b)=>priority(b)-priority(a)||(a+w.turn)%15-(b+w.turn)%15)[0];
 const to=w.hold[k],food=from*3+1;
 const force=2+Number(p.power>=5)+Number(house.focus===0)+Number(w.bins[food]>0);
 const patron=patron8(w);
 const walls=w.power[k]+Number(!!road7(c,w,to,k).length)+Number(to===3&&w.legacy[1]===2)+
  Number(!!channel8(w,k,2))+Number(patron?.[3]===2&&(to===3||to===patron[1]));
 if(w.bins[food])w.bins[food]--;
 if(force>=walls){
  // A fresh occupation cannot be undone by a second fleet in this same turn.
  if(w.tide8)w.escort[k]=1;
  transferPort8(w,k,from);w.power[k]=2;w.ruin[k]=1;recordSea7(w,0,from,to,k);
 }else{w.power[k]=Math.max(1,w.power[k]-1);p.power--}
}
// The restored assembly shortens the election cycle from nine turns to six.
// A trade route, field escort or naval guard protects the sitting charter.
const stretched8=w=>!!w.tide8&&w.hold.filter(v=>v===3).length>=8;
function portBallot7(w,turn){
 if(w.legacy.length<6)return null;
 const pool=shore7.map((_,k)=>k).filter(k=>!seats7.includes(k));
 const period=w.tide8?6:9,term=Math.ceil((turn-w.origin)/period);
 const k=pool[term*7%pool.length],old=w.hold[k],kind=shore7[k][1];
 const voters=[0,1,2].filter(n=>n!==old);
 function votes(n){
  const near=neighbors8(w,k).filter(p=>w.hold[p]===n).length;
  const monopoly=w.hold.filter(a=>a===n).length;
  return 2*near+w.bins[3*n+kind]+Number(homeRule7[k]===n)*2-monopoly+2*Number(patron8(w)?.[1]===n);
 }
 voters.sort((a,b)=>votes(b)-votes(a)||(term+a)%3-(term+b)%3);
 const candidate=voters[0],sitting=votes(old)+w.power[k]-(w.ruin[k]?3:0);
 const due=w.origin+term*period-w.turn;
 const termLimit=(old!==3||stretched8(w))&&!!(w.renewed&(1<<k));
 const safe=w.contract===k||w.escort[k]>=Math.max(1,due)||!termLimit&&sitting>votes(candidate);
 return {k,old,candidate,safe,due,termLimit};
}
function electionNote7(w){
 const b=portBallot7(w,w.turn+1);
 if(!b)return '';
 const limit=b.termLimit&&b.old===3?'8+ ports · term limit. ':'';
 return '<div class="notice7">'+seaName7(b.k)+' · vote in '+b.due+' · '+(b.safe?'Charter safe':sails7[b.candidate]+' leads')+'<small>'+limit+'Trade or escort to keep '+sails7[b.old]+'</small></div>';
}
function stepDominions7(s){
 const w=s.dominions7,c=s.realms5;
 if(!w||!c||w.turn>=c.turn)return;
 w.turn=c.turn;
 for(let i=0;i<15;i++){
  if(w.ruin[i])w.ruin[i]--;
 }
 const weather=(w.turn+w.round+realmSeason5(s))%5;
 w.wind=weather<2?0:weather-1;
 const candidates=shore7.map((_,i)=>i).filter(i=>!seats7.includes(i));
 w.stop=w.wind?candidates[(w.turn*7+w.legacy.length)%candidates.length]:-1;
 succession8(s,w);
 const vote=portBallot7(w,w.turn);
 if(vote&&!vote.due){
  const bit=1<<vote.k;
  w.renewed=vote.safe?(w.renewed|bit):(w.renewed&~bit);
 }
 if(vote&&!vote.due&&!vote.safe){
  const {k,old,candidate}=vote;
  transferPort8(w,k,candidate);w.power[k]=2;w.ruin[k]=0;
  if(w.tide8)w.escort[k]=2;
  recordSea7(w,5,old,candidate,k);
 }
 rivals7(c,w,s.living6);resupply7(s,w);
 for(let i=0;i<3;i++)invasion7(s,w,(i+w.turn)%3);
 // A newly assigned escort must cover the next three or four payouts in full.
 for(let i=0;i<15;i++)if(w.escort[i])w.escort[i]--;
 if(w.path.length&&w.path.length<taleAt7(w).count&&w.move+1<w.turn&&w.siege<4){
  w.siege++;
  const focus=candidates[(w.turn+w.siege)%candidates.length];
  if(!w.escort[focus])w.ruin[focus]=2;
 }
}

const seaTales7=[
 {name:'The fever road',count:5,problem:'Carry medicine from Hawkrest to Oarhaven.',hint:'Each leg moves east or south.',
  peace:['Free clinics','Active partner · price −1'],war:['Seal the road','Cordon · raids cost 1 less'],
  lines:['The children receive a toll-free passage to the healers.','A military cordon seals the causeway. The last ferry becomes a watch post.']},
 {name:'The ring of fire',count:3,problem:'Three walls can hold. One road must stay open.',hint:'Guard three gates beside Highkeep.',
  peace:['Shelter the exiles','Food convoys · +1 loaves'],war:['Build redoubts','Outposts · +1 defense'],
  lines:['Families return through the last open gate. Bakers claim the barracks.','A new line of signal towers rises behind the burned villages.']},
 {name:'Hungry waters',count:3,problem:'A famine fleet needs timber, grain and stone.',hint:'Visit a different supply each turn.',
  peace:['Common granaries','Caravan · +1 gold'],war:['Letters of marque','Captured ports · +5 gold'],
  lines:['A common granary opens on the salt water. No ship leaves empty.','The fleet feeds on captured stores. Every prize carries the crown seal.']},
 {name:'A broken truce',count:3,problem:'The three rivals refuse a joint audience.',hint:'Visit each foreign seat once.',
  peace:['Write a covenant','Mediation · +1 turn'],war:['Send an ultimatum','Strikes · +1 force'],
  lines:['The envoys agree to meet at sea, where no court has precedence.','The courts send a tribute of iron in place of a signature.']},
 {name:'The violet bells',count:4,problem:'A cursed tide jumps over the nearest towers.',hint:'Start at Saffron. Move in L jumps without repeats.',
  peace:['Silence the bells','Field escorts · +1 seal'],war:['Call the host','Fortify · +1 turn'],
  lines:['When the sound dies, the drowned can finally leave their posts.','The bells bind the restless dead to the coast watch.']},
 {name:'Three empty chairs',count:5,problem:'Carry the electors from Dusk Court to Oarhaven.',hint:'Each leg moves east or north.',
  peace:['Free assembly','Home port · +1 market good'],war:['Crown a marshal','Garrison · +1 shield'],
  lines:['The old hall gives every port a seat.','A single marshal takes the oaths of all fifteen ports.']}
];
const laterSea7=[
 {name:'Storm convoy',problem:'Carry rain barrels around the coast.',hint:'Sail through four different ports.'},
 {name:'Broken lighthouses',problem:'Relight the watch across the strait.',hint:'A knight jump skips the fog. Avoid repeats.'},
 {name:'The salt blockade',problem:'Seal the four smuggling piers.',hint:'Secure the four corners in any order.'},
 {name:'The debt fleet',problem:'Visit the grain islands before the tax ships.',hint:'Visit four separate grain towns.'},
 {name:'Four foundries',problem:'Move the bronze molds over the ridge.',hint:'Call at each stone market except Highkeep.'},
 {name:'Bell watch',problem:'Reach all four garrisons before dawn.',hint:'Circle the capital at its four neighboring ports.'},
 {name:'Evacuation',problem:'Carry families through the flooded western bank.',hint:'Visit two timber and two grain towns in alternating order.'},
 {name:'The empty mast',problem:'Trace the vanished flagship across the chart.',hint:'One port per column. Switch rows each time.'}
];
const voyages8=[
 ['The surveyor’s daughter','She left her brass lens in the floodplain.','Visit all four banks in the marked basin.'],
 ['The hollow keel','A spy hides among the ferrymen.','Follow a linked route. Change cargo at every port.'],
 ['Glass eels','Keep the brood clear of the fisher nets.','Alternate outer banks and the middle row.'],
 ['The empty granary','Replace the duke’s false weights.','Carry timber, grain and stone, then timber again.'],
 ['The queen in hiding','The queen needs four changes of horse.','Cross at least two columns at every stop.'],
 ['Relay of ashes','Relight the pyres above the sunken city.','Move diagonally to a neighboring bank.'],
 ['The blind pilots','An old chart shows only the line of the cliffs.','Stay on the outer rim. Follow the shore links.'],
 ['A debt of names','Free four crewmen from rival courts.','Alternate capitals and villages. Start at a capital.'],
 ['Needle and thread','Sew the torn treaty in the great halls.','Switch between horizontal and vertical lines. Start across.'],
 ['Orphans of the flood','Carry the twins and their guardians home.','Pair equal cargo, then pair a different cargo.'],
 ['The stolen noon','A mirrored fleet casts a second shadow.','Sail one link, jump like a knight, sail one link.'],
 ['Whalesong','A calf calls to its mother across the bar.','Visit a new row three times. Finish on the first row.']
];
// Each stride is coprime to 20, so all voyages are drawn once per atlas.
const strides8=[7,1,3,9,11,13,17,19];
function deck8(w){
 if(!w.tide8)return w.round%8;
 const {start,chart}=w.tide8;
 return (chart%20+strides8[Math.floor(chart/20)]*((w.round-start)%20))%20;
}
function redraw8(w){
 const d=w.tide8;
 if((w.round-d.start)%20!==19)return;
 const previous=deck8(w);
 const seed=w.hold.concat(d.lanes,d.ashes,w.contract,w.round).reduce((x,n)=>(31*x+n)%65521,d.chart);
 let chart=seed%160;
 while(chart%20===previous||chart===d.chart)chart=(chart+1)%160;
 d.chart=chart;
}
function pilot8(w,rule){
 const row=k=>Math.floor(k/5),col=k=>k%5,cargo=k=>shore7[k][1];
 const square=banks8[cell8(w)],basin=[square,square+1,square+5,square+6];
 const all=shore7.map((_,i)=>i),routes=all.map(k=>neighbors8(w,k));
 function legal(path,q){
  if(path.includes(q))return false;
  const k=path.at(-1),n=path.length;
  switch(rule){
   case 0:return basin.includes(q);
   case 1:return !n||routes[k].includes(q)&&cargo(k)!==cargo(q);
   case 2:return !n||(row(q)===1)!==(row(k)===1);
   case 3:return cargo(q)===n%3;
   case 4:return !n||Math.abs(col(k)-col(q))>=2;
   case 5:return !n||Math.abs(col(k)-col(q))===1&&Math.abs(row(k)-row(q))===1;
   case 6:return (row(q)!==1||col(q)===0||col(q)===4)&&(!n||routes[k].includes(q));
   case 7:return seats7.includes(q)===(n%2===0);
   case 8:return !n||(n===2?col(k)===col(q):row(k)===row(q));
   case 9:return !n||(cargo(k)===cargo(q))===(n!==2);
   case 10:return !n||(n===2?Math.abs(col(k)-col(q))*Math.abs(row(k)-row(q))===2:routes[k].includes(q));
   case 11:return n===3?row(path[0])===row(q):!path.some(p=>row(p)===row(q));
  }
 }
 function finish(path){
  return path.length===4||all.some(q=>legal(path,q)&&finish(path.concat(q)));
 }
 return all.filter(q=>legal(w.path,q)&&finish(w.path.concat(q)));
}
function work8(w,peace){
 const i=cell8(w),flip=Math.floor((w.round-w.tide8.start)/8)%2;
 const kind=peace!==!!flip?1:2;
 return {i,kind,title:kind===1?'Canal · +1 trade':'Fort · +1 defense',ports:cut8(i,kind).map(seaName7).join(' ↔ ')};
}
function taleAt7(w){
 if(w.tide8){
  const id=deck8(w),[name,problem,hint]=voyages8[id-8]||[];
  const t=laterSea7[id]||{name,problem,hint};
  const line=peace=>{
   const {title,ports}=work8(w,peace);
   return [peace?'Repair roads':'Guard our ports',title+' · '+ports];
  };
  return {...t,count:4,peace:line(true),war:line(false)};
 }
 return seaTales7[w.legacy.length]||{...laterSea7[w.round%laterSea7.length],count:4,
  peace:['Open ports','Repair all roads'],war:['Call the fleet','Escort our shores']};
}
function candidates7(w){
 const id=w.legacy.length,n=w.path.length,list=shore7.map((_,k)=>k).filter(k=>!w.path.includes(k));
 if(n>=taleAt7(w).count)return [];
 const start=id===0?0:id===4?6:id===5?10:(w.round*7+1)%15;
 const k=w.path.at(-1)??start;
 const jumps=(last,options)=>options.filter(q=>Math.abs(last%5-q%5)*Math.abs(Math.floor(last/5)-Math.floor(q/5))===2);
 if(id===6){
  const arc=deck8(w);
  if(arc>=8)return pilot8(w,arc-8);
  if(arc===4)return list.filter(q=>q!==7&&shore7[q][1]===2);
  if(arc===5)return list.filter(q=>coast7[7].includes(q));
  if(arc===6)return list.filter(q=>shore7[q][1]===n%2);
  if(arc===7)return list.filter(q=>!w.path.some(p=>p%5===q%5)&&(!n||Math.floor(q/5)!==Math.floor(k/5)));
  if(arc===2)return [0,4,10,14].filter(q=>!w.path.includes(q));
  if(arc===3)return list.filter(q=>shore7[q][1]===1);
 }
 if(id===0||id===5)return coast7[k].filter(q=>q===k+1||q===k+(id===0?5:-5));
 if(id===1)return list.filter(q=>coast7[7].includes(q));
 if(id===2)return list.filter(q=>!w.path.some(j=>shore7[j][1]===shore7[q][1]));
 if(id===3)return list.filter(q=>q!==7&&seats7.includes(q));
 if(id===4||deck8(w)===1||deck8(w)===0){
  const step=id===4||deck8(w)===1?jumps:(p,qs)=>qs.filter(q=>neighbors8(w,p).includes(q));
  const options=list.filter(q=>q!==start);
  // Exclude an early dead end on the small 3 by 5 board.
  function viable(last,rest,left){
   return !left||step(last,rest).some(q=>viable(q,rest.filter(j=>j!==q),left-1));
  }
  return step(k,options).filter(q=>viable(q,options.filter(j=>q!==j),3-n));
 }
 return [];
}
function readyTale7(s,w){
 return realmEra5(s)>=Math.min(7,w.legacy.length+2);
}
function reliefPrice7(s,w,k){
 const owner=w.hold[k],angry=owner!==3&&s.realms5.peers[owner].trust<0;
 return Math.max(1,2+w.legacy.length+Number(angry)*2+Number(hazard7(w,k))*2+w.siege-Number(humanSeat7(s,owner,1))*2-w.cache[k]);
}
function taleOrder7(s,w,op,k){
 if(!readyTale7(s,w)||w.turn===w.move)return;
 const t=taleAt7(w),ready=w.path.length===t.count;
 if(ready){
  if(!['mercy7','iron7'].includes(op)||k!==w.path.at(-1))return;
  const peace=op==='mercy7',side=peace?1:2;
  if(w.legacy.length<6){
   w.legacy.push(side);
   if(w.legacy.length===6)w.chosen=finalVote7(w);
  }else{
   if(w.tide8){
    const {i,kind}=work8(w,peace);
    w.tide8.lanes[i]=kind;
    redraw8(w);
   }
   w.round++;
   if(peace)w.ruin.fill(0);
   else w.hold.forEach((v,n)=>{if(v===3)w.escort[n]=4});
  }
  if(w.legacy.length===6&&!w.tide8)w.tide8={start:w.round,chart:8,lanes:Array(8).fill(0),ashes:0,sponsor:null,survey:0};
  s.xp+=45+w.legacy.length*10;
  w.path=[];w.move=w.turn;w.siege=0;
  return {lane:peace?3:1,note:t[peace?'peace':'war'].join(' · ')};
 }
 if(!candidates7(w).includes(k))return;
 const swift=op==='sail7',owner=w.hold[k],kind=shore7[k][1],cost=reliefPrice7(s,w,k);
 if(!swift&&op!=='march7')return;
 if(swift){
  if(w.sigils)w.sigils--;
  else if(!pay(s,{[cargoGoods7[kind]]:cost}))return;
  if(w.tide8)w.tide8.ashes&=~(1<<k);
  w.escort[k]=3;w.ruin[k]=0;w.siege=Math.max(0,w.siege-1);
  if(owner!==3)s.realms5.peers[owner].trust=Math.min(4,s.realms5.peers[owner].trust+1);
 }else{
  // A depleted realm can progress by marching, at the cost of unrest and road access.
  if(!seats7.includes(k)){
   w.ruin[k]=3;w.escort[k]=0;
   if(w.tide8)w.tide8.ashes|=1<<k;
  }
  w.siege=Math.min(4,w.siege+1);
  if(owner!==3){
   const p=s.realms5.peers[owner];
   if(!p.pact)p.trust=Math.max(-3,p.trust-1);
  }
 }
 w.path.push(k);w.move=w.turn;
 return {lane:swift?3:1,note:seaName7(k)+' · '+w.path.length+'/'+t.count};
}
function tideCost7(s,w,k){
 const owner=w.hold[k],p=s.realms5.peers[owner],stock=w.bins[owner*3+shore7[k][1]];
 const cost=Math.max(2,7+w.power[k]+Number(stock<3)*3-Number(!!p?.pact)*3-wardBonus7(s)-Number(humanSeat7(s,owner,1))*2);
 const near=neighbors8(w,k).some(q=>w.hold[q]===3&&road7(s.realms5,w,3,q).length);
 const strength=2+Number(near)+Number(humanSeat7(s,owner,2))*2+Number(w.legacy[3]===2)+Number(w.cache[k]>0)+Number(w.bins[10]>2);
 const fee=4-Number(w.legacy[0]===2);
 const attack=near&&!p?.pact&&owner!==3&&!seats7.includes(k);
 const accord=owner!==3&&(p?.trust>=2||w.cache[k]>0)&&!seats7.includes(k);
 return {cost,near,strength,fee,attack,accord};
}
function maritime7(s,c,op,i,k){
 const w=s.dominions7;
 if(op==='chart7'){
  if(w||s.chapter<2||!s.living6||k!==0)return;
  s.dominions7=charterSea7(c);
  return {lane:3,note:'The inland sea · charted'};
 }
 if(!w||w.turn!==c.turn||!act7(k,14))return;
 const owner=w.hold[k],p=c.peers[owner];
 if(op==='guild7'||op==='warden7')return crown8(s,w,op,i,k);
 if(op==='free7'){
  if(owner!==3||!stretched8(w)||seats7.includes(k))return;
  const homeland=homeRule7[k],peer=c.peers[homeland];
  transferPort8(w,k,homeland);w.power[k]=3;w.escort[k]=4;w.ruin[k]=0;
  peer.trust=Math.max(2,peer.trust);peer.pact=true;
  recordSea7(w,8,3,homeland,k);
  return {lane:3,note:seaName7(k)+' returned · '+sails7[homeland]+' allied'};
 }
 if(op==='route7'){
  if(k===7||k===w.contract)return;
  w.contract=k;w.income=0;
  return {lane:3,note:'Contract · '+seaName7(k)};
 }
 if(op==='guard7'){
  if(!wreck8(w,k)&&w.escort[k]>=3||!pay(s,{wood:escortCost8(w,k)}))return;
  if(w.tide8)w.tide8.ashes&=~(1<<k);
  w.escort[k]=w.legacy[4]===2?4:3;w.ruin[k]=0;
  if(owner===3)w.power[k]=Math.min(5,w.power[k]+2);
  return {lane:1,note:'Escort · '+seaName7(k)};
 }
 if(op==='peace7'){
  if(k>2||i===k||w.armistice[treatyPair7(i,k)]||!pay(s,{gold:5}))return;
  const seat=treatyPair7(i,k);
  w.diplomacy[seat]=3;w.armistice[seat]=4+Number(w.legacy[3]===1);
  recordSea7(w,2,i,k,seats7[k]);
  return {lane:3,note:sails7[i]+' and '+sails7[k]+' · Peace'};
 }
 if(op==='incite7'){
  if(k>2||i===k||w.armistice[treatyPair7(i,k)]||w.diplomacy[treatyPair7(i,k)]<0||!c.peers[i].intel)return;
  c.peers[i].intel=0;w.diplomacy[treatyPair7(i,k)]=-3;
  recordSea7(w,1,i,k,seats7[k]);return {lane:2,note:'False flag · War'};
 }
 if(op==='annex7'||op==='raid7'){
  const {cost,strength,fee,attack,accord}=tideCost7(s,w,k),war=op==='raid7';
  if(war){
   if(!attack||!pay(s,{food:fee}))return;
   p.trust=-3;
   if(strength<w.power[k]){
    w.power[k]--;return {lane:1,note:seaName7(k)+' · Defenders −1'};
   }
   if(w.legacy[2]===2)s.gold+=5;
  }else if(!accord||!pay(s,{gold:cost}))return;
  transferPort8(w,k,3);w.power[k]=(war?2:1)+Number(w.legacy[5]===2);w.escort[k]=2;w.ruin[k]=0;
  recordSea7(w,0,3,owner,k);
  if(typeof affectGovernor6==='function')affectGovernor6(s,owner,war?2:1);
  return {lane:war?1:3,note:seaName7(k)+' · '+(war?'Claimed':'Protectorate')};
 }
 return taleOrder7(s,w,op,k);
}
function shoreIndex7(i){
 return i<15?shore7.findIndex(p=>p[2]===i):[8,6,11,5,14][i-15];
}
function dominionReturn7(s,j,fell){
 const w=s.dominions7;
 if(!w||s.journey!==j||fell||!j||j.sealed7||!j.cleared||j.hp<=0||!act7(j.expanse,19))return '';
 j.sealed7=true;
 const k=shoreIndex7(j.expanse),owner=w.hold[k];
 const gain=1+Number(!!j.front43?.paid||!!j.season5?.paid)+Number(w.legacy[4]===1);
 if(w.tide8)w.tide8.ashes&=~(1<<k);
 w.sigils=Math.min(6,w.sigils+gain);w.escort[k]=4;w.ruin[k]=0;
 w.cache[k]=Math.min(3,w.cache[k]+1);
 if(owner!==3)s.realms5.peers[owner].trust=Math.min(4,s.realms5.peers[owner].trust+1);
 const i=frontier8(w,k);
 let discovery='';
 if(i>=0){
  w.tide8.survey|=1<<i;s.xp+=45;
  discovery='<p>'+basin8[i]+' · +45 XP · '+(w.tide8.survey===255?'Harbor pilot · escort for 1 wood':surveyCount8(w)+'/8 surveys')+'</p>';
 }
 return '<p>'+seaName7(k)+' · Convoy safe · '+w.sigils+'/6 seals</p>'+discovery;
}
function dominionPreview7(s,i){
 const w=s.dominions7;
 if(!w||!act7(i,19))return '';
 const k=shoreIndex7(i),q=frontier8(w,k);
 const extra=q>=0?' · Survey '+basin8[q]+' +45 XP':wreck8(w,k)?' · Rebuild':'';
 return '<small class="trade7">'+seaName7(k)+' · '+sails7[w.hold[k]]+' · Escort 4 turns'+extra+'</small>';
}
function dominionEnding7(s){
 const w=s.dominions7;
 if(!w?.chosen)return '';
 return '<p>'+['','The free harbors elect a keeper at every tide.','The marshal’s fleet holds every strait to the crown.','Neither throne nor merchant owns the sea. Two seals close every charter.'][w.chosen]+'</p>';
}

function flag7(i){return ['#f2a16e','#84dfce','#ccb0ff','#ffe184'][i]}
const portShift7=[[0,0],[-6,6],[0,-4],[5,5],[1,-1],[3,3],[0,1],[-3,3],[1,-3],[-5,5],[1,0],[3,-4],[-4,4],[0,-4],[-3,0]];
function routeInk7(w,route){
 const position=k=>[25+50*(k%5)+portShift7[k][0],24+48*Math.floor(k/5)+portShift7[k][1]];
 const segment=(a,b,cls)=>'<path d="M'+position(a).join(' ')+'L'+position(b).join(' ')+'" class="'+cls+'"/>';
 const edges=borders7.map(([a,b])=>segment(a,b,hazard7(w,a)||hazard7(w,b)?'danger7':'normal7')).join('');
 const lanes=route.slice(1).map((q,i)=>segment(route[i],q,'safe7')).join('');
 const compass='<g transform="translate(100,48)" stroke="#cec496" stroke-width=".85"><circle r="10.5" fill="#204053"/><path d="M-12 0H12M0-13V13M-6-6L6 6M-6 6L6-6"/><path d="M0-11L3 0L0 11L-3 0Z" fill="#dba950"/><path d="M0-10V2L-3 0Z" fill="#fff1b4"/></g>';
 const hills=[[12,46],[48,13],[116,17],[229,106],[97,120],[199,130],[214,60]].map(([x,y])=>
  '<g transform="translate('+x+','+y+')"><path d="M-11 7L-3 -8L1 1L6-4L12 7Z" fill="#172f38"/><path d="M-7 0L-3-8L1 0L-3-2Z" fill="#cedecf"/><path fill="#749081" d="M-3-2L-1 6L-10 6Z"/></g>').join('');
 const scope=w.path.slice(1).map((q,i)=>segment(w.path[i],q,'raid7')).join('');
 const cuts=w.tide8?.lanes.map((kind,i)=>{
  if(!kind)return '';
  const [a,b]=cut8(i,kind);
  return segment(a,b,'cut8 '+(kind===1?'canal8':'fort8'));
 }).join('')||'';
 const plans=w.tide8&&w.path.length===4?[1,2].map(v=>segment(...cut8(cell8(w),v),'plan8 '+(v===1?'canal8':'fort8'))).join(''):'';
 return '<svg viewBox="0 0 250 144" preserveAspectRatio="none" aria-hidden="true">'+
  '<path d="M0 0H177Q146 28 168 27T99 52Q40 30 37 80T0 97ZM250 26Q210 40 204 65T145 96Q101 124 0 96V144H250Z" fill="#284b45" stroke="#b79461"/>'+
  '<path d="M0 6H146L114 19L71 16L28 68L0 58ZM246 62L204 78L176 92L203 119L139 119L114 144H250Z" fill="#355948"/>'+
  '<path d="M51 71l5-4 5 4 5-4 5 4M95 91l5-4 5 4 5-4 5 4M190 40l5-4 5 4 5-4 5 4" stroke="#5e9ca6" fill="none"/>'+
  hills+compass+edges+cuts+lanes+scope+plans+'</svg>';
}
function seaChart7(s,c,w,k){
 const t=taleAt7(w),next=readyTale7(s,w)?candidates7(w):[],trade=transit7(s,w);
 return '<div class="seaChart7">'+routeInk7(w,trade.path)+shore7.map(([name,good],q)=>{
  const i=w.hold[q],block=hazard7(w,q),mark=next.includes(q)?'◆':block?'×':w.path.includes(q)?'✓':q===w.contract?'¤':'';
  const label=name+' · '+sails7[i]+' · '+cargoGoods7[good]+(wreck8(w,q)?' · In ruins':block?' · Blocked':'')+(next.includes(q)?' · '+t.name:'');
  const symbol='<span style="--hue:'+flag7(i)+';--dx:'+portShift7[q][0]+'px;--dy:'+portShift7[q][1]+'px">'+icon(wreck8(w,q)?'fire':seats7.includes(q)?'crown':cargoGoods7[good])+'<strong>'+sails7[i][0]+'</strong></span>';
  return realmButton5(c,'find7',0,q,symbol+(mark?'<b>'+mark+'</b>':''),'tile7'+(q===k?' focus7':'')+(next.includes(q)?' hint7':'')+(block?' closed7':''),label);
 }).join('')+'</div>';
}
function seaConflict7(s,c,w,k){
 const id=w.legacy.length,t=taleAt7(w);
 if(!readyTale7(s,w)){
  const step=epochs5[id+2];
  return '<div class="notice7">'+t.name+' · '+step[1]+'</div>';
 }
 const count=w.path.length,ready=count===t.count,dest=w.path.at(-1);
 const btn=(op,land,caption,lock=false)=>realmButton5(c,op,0,land,caption,'hot5','',lock||!c.orders);
 const waiting=w.move===w.turn;
 const suffix=ready?'Vote':count+'/'+t.count;
 let h='<article class="storm7"><b>'+t.name+' · '+suffix+'</b><small>'+seaName7(dest??7)+' → '+seaName7(k)+' · Danger '+w.siege+'</small>';
 if(id===6&&!w.tide8)h+='<small>Finish this storm to unlock surveys and succession</small>';
 if(ready)h+='<small>'+(id<6?'Choose a lasting decree':w.tide8?basin8[cell8(w)]+' · '+(w.tide8.lanes[cell8(w)]?'Replace or keep the crossing':'Build a crossing'):'Resolve this storm')+'</small>';
 else{
  const from=(id===4||id===6&&deck8(w)<2)?' · From '+seaName7(dest??(id===4?6:(w.round*7+1)%15)):'';
  h+='<small>'+t.problem+'</small><p>◆ '+t.hint+from+'</p>';
 }
 if(waiting)return h+'<small>Next move · win or resolve a case</small></article>';
 if(ready){
  const decree=peace=>{
   const [title,effect]=peace?t.peace:t.war;
   const cls=w.tide8?(work8(w,peace).kind===1?'canal8':'fort8'):'';
   return btn(peace?'mercy7':'iron7',dest,title+'<small class="'+cls+'">'+effect+'</small>');
  };
  return h+'<div class="pair5">'+decree(true)+decree(false)+'</div></article>';
 }
 if(!candidates7(w).includes(k))return h+'<small>Choose a ◆ port on the map</small></article>';
 const cost=w.sigils?'1 seal':goods42(cargoGoods7[shore7[k][1]],reliefPrice7(s,w,k));
 return h+'<div class="pair5">'+btn('sail7',k,'Aid · 1 order + '+cost+'<small>Escort · danger −1</small>',!w.sigils&&s[cargoGoods7[shore7[k][1]]]<reliefPrice7(s,w,k))+
  btn('march7',k,'Force march · 1 order<small>'+(w.tide8&&!seats7.includes(k)?'Burn port':'Road risk')+' · danger +1</small>')+'</div><small>Danger '+w.siege+'/4 · delays risk roads</small></article>';
}
function treatyPanel8(s,c,w,k){
 if(!w.tide8)return '';
 const d=w.tide8,t=d.sponsor,i=seats7.indexOf(k);
 if(t?.[0]===term8(w))return '<div class="notice7">'+icon('crown')+houses6[t[1]][t[2]]+' · '+sails7[t[1]]+'<small>'+
  (t[5]?'Mandate lost':(t[3]===1?'+1 trade with ally':'+1 defense for both')+' · ally +2 votes')+' · '+((w.round-d.start)%2?'1 storm':'2 storms')+' left</small></div>';
 if(i<0||i===3)return '<div class="notice7">'+icon('crown')+' Choose a foreign capital to back an heir</div>';
 const lord=s.living6.court[i];
 const offer=(op,offset,benefit)=>realmButton5(c,op,i,k,houses6[i][(lord.heir+offset)%4]+'<small>'+benefit+'</small>','','',!c.orders||s.gold<8);
 return '<article class="elect8"><b>'+icon('crown')+sails7[i]+' · Succession · '+goods42('gold',8)+'</b><small>Ally · +2 votes for '+((w.round-d.start)%2?'1 storm':'2 storms')+' or until deposed</small><div class="pair5">'+
  offer('guild7',1,'+1 trade with ally')+offer('warden7',2,'+1 defense for both')+'</div></article>';
}
function portPanel7(s,c,w,k){
 const [name,kind,field]=shore7[k],owner=w.hold[k],current=w.contract===k,t=transit7(s,w,k);
 const status=w.escort[k]?'Guard '+w.escort[k]:hazard7(w,k)?'Closed':t.path.length?'Open':'Cut off';
 const command=(op,title,lock)=>realmButton5(c,op,0,k,title,'','',lock||!c.orders);
 const {cost,attack,accord,fee,strength}=tideCost7(s,w,k);
 const protection=seats7.includes(k)?'Capital':icon('shield')+w.power[k];
 let h='<div class="report5 shore7"><b style="color:'+flag7(owner)+'">'+name+' · '+sails7[owner]+'</b><span>'+protection+' · '+status+'</span></div>';
 h+=seaConflict7(s,c,w,k);
 h+=treatyPanel8(s,c,w,k);
 const fire=wreck8(w,k),timber=escortCost8(w,k),q=frontier8(w,k);
 if(q>=0)h+='<small>'+icon('map')+' Survey '+basin8[q]+' · win in '+regions23[field].name+' · +45 XP</small>';
 if(fire)h+='<small>'+icon('fire')+' In ruins · rebuild, send aid or win in the field</small>';
 if(channel8(w,k,1))h+='<small class="canal8">Canal · +1 trade (max 4)</small>';
 if(channel8(w,k,2))h+='<small class="fort8">Causeway · +1 defense against fleets</small>';
 h+='<div class="pair5">'+command('route7',(current?'✓ ':'' )+'Trade · +'+t.income+icon('gold')+'<small>'+goods42(cargoGoods7[kind],t.goods)+' stock'+(t.bonus?' · Market ward':'')+'</small>',current||k===7)+
  command('guard7',(fire?'Rebuild':'Escort')+' · '+goods42('wood',timber)+'<small>Open for '+(w.legacy[4]===2?4:3)+' turns</small>',s.wood<timber||!fire&&w.escort[k]>=3);
 if(owner!==3&&!seats7.includes(k))h+=command('annex7','Charter · '+goods42('gold',cost)+'<small>'+(accord?'Join peacefully':'Trust 2 or field win')+'</small>',!accord||s.gold<cost)+
  command('raid7','Siege · '+goods42('food',fee)+'<small>'+(attack?strength+' vs '+w.power[k]+' · War':c.peers[owner].pact?'Treaty':'No nearby base')+'</small>',!attack||s.food<fee);
 if(owner===3&&stretched8(w)&&k!==7)h+=command('free7','Cede port<small>Ally with '+sails7[homeRule7[k]]+' · Escort 4</small>');
 return h+'</div><small>Frontiers · '+regions23[field].name+' → 4 turns of escort + seal</small>';
}
function embassies7(s,c,w){
 const section=allies7.map(([a,b])=>{
  const pair=treatyPair7(a,b),status=w.armistice[pair]?'Protected · '+w.armistice[pair]+' turns':w.diplomacy[pair]>=2?'League':w.diplomacy[pair]<0?'War':'Truce';
  const i=c.peers[a].intel?a:b,k=i===a?b:a;
  return '<article><div class="report5"><b>'+sails7[a]+' · '+sails7[b]+'</b><span>'+status+'</span></div><div class="pair5">'+
   realmButton5(c,'peace7',a,b,'Mediate · '+goods42('gold',5)+'<small>Shield '+(4+Number(w.legacy[3]===1))+' turns</small>','hot5','',!c.orders||!!w.armistice[pair]||s.gold<5)+
   realmButton5(c,'incite7',i,k,'False flag<small>'+(c.peers[i].intel?'Spend intel · War':'Spy on '+sails7[i]+' or '+sails7[k])+'</small>','','',!c.orders||!!w.armistice[pair]||!c.peers[i].intel||w.diplomacy[pair]<0)+'</div></article>';
 }).join('');
 const goods=sails7.map((name,i)=>'<div class="report5"><b style="color:'+flag7(i)+'">'+name+'</b><span>'+
  cargoGoods7.map((k,n)=>goods42(k,w.bins[3*i+n])).join(' ')+'</span></div>').join('');
 return section+goods+'<small>Price falls at 7 stock, rises below 3. Kestrel · timber. Myr · food. Vespin · stone.</small>';
}
function seaCouncil7(s,c,i,mode,pick){
 const w=s.dominions7;
 if(!w)return '<article class="seaStart7"><b>Fifteen ports</b><p>Three rival fleets. Link Highkeep to the sea.</p>'+
   realmButton5(c,'chart7',0,0,icon('map')+'Sign charter · 1 order','hot5','',!c.orders)+'<small>Trade, escort and siege · only active play advances time</small></article>';
 const nav='<div class="courts5">'+['Ports','Pacts','Legacy'].map((name,n)=>realmButton5(c,['coast7','policy7','scroll7'][n],0,0,name,mode===n+4?'active5':'')).join('')+'</div>';
 const k=act7(pick,14)?pick:candidates7(w)[0]??w.path.at(-1)??w.contract;
 const report=w.history.map(e=>'<small>'+wordSea7(e)+'</small>').join('');
 let body='';
 if(mode===4){
  const market=transit7(s,w);
  body='<div class="report5"><b>'+icon('gold')+seaName7(w.contract)+' +'+market.income+'</b><span>'+windNames7[w.wind]+' · '+w.sigils+' seals</span></div>'+
   seaChart7(s,c,w,k)+electionNote7(w)+portPanel7(s,c,w,k);
 }else if(mode===5)body=embassies7(s,c,w);
 else{
  body='<article><b>Sea chronicles · '+w.legacy.length+'/6</b>'+dominionEnding7(s)+'<small>Storm seasons · '+w.round+'</small></article>';
  if(w.tide8)body+='<article>'+icon('map')+' Surveys '+surveyCount8(w)+'/8 · Harbor pilot<small>Win at either frontier per crossing. All eight unlock escorts for 1 wood.</small></article>'+
   w.tide8.lanes.map((kind,i)=>kind?'<div class="report5"><b class="'+(kind===1?'canal8':'fort8')+'">'+(w.tide8.survey&(1<<i)?'✓ ':'')+basin8[i]+'</b><small>'+cut8(i,kind).map(seaName7).join(' ↔ ')+'</small></div>':'').join('');
  body+=seaTales7.map((t,n)=>{
   const decision=w.legacy[n];
   if(!decision)return '<div class="report5"><span>'+icon('map')+t.name+'</span><small>'+(n>w.legacy.length?'Finish '+seaTales7[n-1].name:!readyTale7(s,w)?epochs5[n+2][1]:w.path.length+'/'+t.count+' ports · then vote')+'</small></div>';
   const [title,benefit]=decision===1?t.peace:t.war;
   return '<article><b>'+title+'</b><p>'+t.lines[decision-1]+'</p><small>'+benefit+'</small></article>';
  }).join('');
 }
 return '<section class="sea7">'+nav+body+(report?'<div class="tidings6">'+report+'</div>':'')+'</section>';
}
