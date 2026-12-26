'use strict';
// Each act follows the previous account of another witness. Same-act choices never invalidate an open board.
const riverCast7=[
 ['Kit','Shelter the lost','heart','#f0aa54','wood'],
 ['Ona','Free the waterways','map','#65ccb7','food'],
 ['Tern','Break the old guard','shield','#c8a8f8','stone']
];
const riverActs7=['The stolen river','A debt in ink','Under the ice','Festival of masks','The drowned city','Black rain','The other bank','The river court'];
// Title, two possible leads, champion or rival response, destination and local outcome.
const riverCases7=[
 ['The empty well','Kit hears a child calling beneath the dry well. The pipe points uphill.','Mara’s notes mark an orphanage under the well. A pipe leads into the cellar.','Open the refuge','Save the mill',0,'a free hostel','a guild mill'],
 ['The beached bride','At low tide Ona finds a wedding barge in a cornfield. Its passengers are still aboard.','Ona finds the clerk’s daughter on a grounded bridal boat. Armed men watch the road.','Hide the couple','Call the guard',5,'a haven for runaways','a harbor patrol'],
 ['The last surveyor','A dying surveyor leaves Tern a brass lens pointed at a mountain.','The royal courier brings Tern a cracked lens. A blue light flickers in the pass.','Expose the signal','Sell the lens',3,'a public signal post','a lens workshop'],

 ['Three names, one coat','The couple sends Kit three servants in identical coats. One is the fugitive tax collector.','A prisoner list names three witnesses. One wore the stolen coat of a murdered tax collector.','Protect the witness','Name the outlaw',1,'a witness house','a bounty office'],
 ['Silver toll','The posted signal stops fourteen grain boats. Ona finds a chain stretched across the channel.','The buyer of the lens demands payment in grain. A single chain holds back the fleet.','Cut the toll chain','Buy the crossing',6,'a free landing','a customs house'],
 ['The bread tax','A hostel child draws the numbers burnt into a royal grain measure. Tern checks the pattern.','The millers find the king’s tax stamp under a new coat of paint. Tern takes a rubbing.','Return the grain','Equip the convoy',7,'a public granary','an armed supply route'],

 ['Whispers in the snow','The freed ships bring Kit a frostbitten courier. She hid a message under the ice.','A toll clerk asks Kit to find a brass box lost in an avalanche.','Read it aloud','Lock it away',2,'a village school','a secret archive'],
 ['The blue lantern','A hungry widow follows the grain trail to an ice chapel. Ona must relight its blue lamp.','A convoy leaves three cold lamps on the shore. The priest tells Ona which light to follow.','Guide the pilgrims','Signal the fleet',8,'a pilgrim landing','a navy dock'],
 ['Night of the fox','The protected witness shelters a defector. Tern must slip past the hunting party.','The accused taxman sends a last warning. Tern follows the patrol through the pass.','Give safe passage','Shadow the scouts',10,'a safe mountain pass','an observation post'],

 ['A borrowed face','The pilgrims bring Kit a child wearing an ivory mask. He points to a cage on wheels.','Kit finds a prisoner cart in the fleet’s procession. All the guests wear her face.','Free the dancers','Follow the cart',9,'a playhouse','a watch station'],
 ['The false bride','The defector says the bride is an engineer. Three guests give Ona conflicting names.','Three scouts swear they saw the bride build a dam. Ona questions them separately.','Give her a boat','Bring her to court',13,'a boat school','a courthouse'],
 ['The silent drums','A rhyme from the school names a drummer who can open a hidden lift. Tern copies his steps.','A secret archivist gives Tern the drill for crossing the masked guard’s floor.','Invite the drummers','Disarm the dancers',11,'a music hall','a drill hall'],

 ['The school of fish','A boat carries Kit to an old school beneath the reservoir. Fish swim along its painted lanes.','A court drawing shows a schoolyard underwater. Kit searches its shifting avenues.','Resettle the families','Salvage the stones',14,'a floating village','a quarry'],
 ['The vaulted tide','The drums echo from a buried chamber. Ona can restore a stream through its floor.','A guard gives Ona a key to the old canal. A thousand closed sluices strain below.','Fill the old canal','Divert to the farms',12,'a restored canal','a terrace farm'],
 ['The throne room','The dancers lead Tern to the first ruler’s chair. Three seals name its next occupant.','Wheel marks end at a throne buried in mud. The old royal seal lies broken beside it.','Seat the exiles','Crown a marshal',15,'an exile assembly','a marshal’s court'],

 ['The silt fever','Canal workers fall ill. Kit must isolate the tainted cistern before the kitchens open.','Black rain floods the terraces. Kit traces the poison to a single cistern.','Close the kitchens','Feed the miners',16,'a healing garden','a miners’ kitchen'],
 ['A ghost at the helm','Exiles name a dead captain who still commands the quarry boats. Ona looks for his cabin.','The marshal sends a ghost ship loaded with black stone. A bell still sounds below decks.','Confront the captain','Save the cargo',4,'an elected harbor','a salt exchange'],
 ['The black banner','The floating village flies a black flag. Tern moves medicine past the siege line.','Quarry workers have shut the roads. Tern guides a medicine cart through the blockade.','Honor the strike','Break the barricade',17,'a workers’ hall','an army hospital'],

 ['The hidden aqueduct','The captain exposes a second river. Kit finds a survey chart hidden inside his compass.','A salt crate contains the architect’s map. The missing river runs straight through a mountain.','Publish the route','Fortify the spring',18,'an open aqueduct','a spring fortress'],
 ['A shore without boats','A workers’ delegation offers Ona three rival claims to the dry lakebed.','The army hospital has no water. Three boat captains dispute who closed the sluices.','Let the towns decide','Give pilots the keys',19,'a town council','a pilots’ guild'],
 ['The moon quarry','The healers need moonstone to clean the wells. Tern searches the dark quarry.','Miners swear their drills have pierced the other river. Tern finds the flooded shaft.','Close the shaft','Open the vein',7,'a protected spring','a moonstone mine'],

 ['A cup for every child','The town council names Kit keeper of the cups. A missing cup marks a missing street.','The pilots give Kit the last key. Water rises in the old orphanage.','Give each street a well','Build one royal fountain',0,'an independent well','a royal fountain'],
 ['The last crossing','A sealed spring will flood two villages unless Ona turns the rescue craft.','New tunnels threaten the orphan fleet. Ona leads the last ship through the rocks.','Share the boats','Appoint the admiral',14,'a public ferry','a naval academy'],
 ['The architect’s oath','The published route proves the first queen stole the river to save her city. Tern restores her inscription.','A soldier at the spring hands Tern the queen’s confession. Someone has cut out the last line.','Burn the water laws','Preserve the charter',19,'a free river','a royal charter']
];
const riverTrials7=[0,1,2,3,4,5,6,2,1,7,3,8,9,0,10,11,6,7,5,3,4,8,9,10];
function riverBlank7(){
 return {answers:Array(24).fill(0),returns:Array(24).fill(0),leaders:Array(24).fill(0),court:Array(8).fill(0),open:-1,moves:[],origins:[0,0,0]};
}
function riverAct7(a){
 const next=a.answers.indexOf(0);
 return next<0?8:Math.floor(next/3);
}
function riverFork7(a,id){
 return id<3?a.origins[id]:a.answers[id-(id%3===2?5:2)]-1;
}
function riverPlace7(a,id){
 const base=riverCases7[id][5];
 return riverFork7(a,id)?Math.floor(base/4)*4+(base+1)%4:base;
}
function riverStanding7(a,i){
 return Math.max(0,Math.min(5,a.answers.reduce((v,x,id)=>{
  if(!x)return v;
  if(id%3===i)return v+(x===1?1:-1);
  if(id%3===(i+2)%3&&x===2)return v+1;
  return v;
 },2)+a.court.reduce((m,n,q)=>m+(!n?0:riverCouncils7[q][n-1]===i?1:riverCouncils7[q][2-n]===i?-1:0),0)+Number(a.returns.some((x,id)=>x===3&&id%3===i))));
}
function validMysteries7(s){
 const a=s?.mysteries7;
 if(a===undefined)return true;
 const row=(r,n,m)=>Array.isArray(r)&&r.length===n&&r.every(k=>Number.isInteger(k)&&k>=0&&k<=m);
 if(!a||s.chapter<2||!row(a.answers,24,2)||!row(a.returns,24,3)||!row(a.origins,3,1)||!row(a.court,8,2)||!row(a.leaders,24,3)||
   !Number.isInteger(a.open)||a.open< -1||a.open>=24||!Array.isArray(a.moves)||a.moves.length>64)return false;
 const act=riverAct7(a),age=era5(s);
 if(a.court.some((v,k)=>v&&k>=act))return false;
 for(let i=0;i<24;i++){
  if(!!a.leaders[i]!==!!(a.returns[i]>1)||a.leaders[i]&&![i%3+1,(i+1)%3+1].includes(a.leaders[i]))return false;
  if(!!a.answers[i]!==!!a.returns[i])return false;
  if((a.answers[i]||a.open===i)&&Math.floor(i/3)>Math.min(age,act))return false;
  if(a.returns[i]===3&&!(s.outlands?.[riverPlace7(a,i)]>0))return false;
 }
 return a.open<0?!a.moves.length:!a.answers[a.open]&&!!riverReplay7(a);
}
function riverVotes7(s){
 const a=s?.mysteries7,res=[0,0,0,0];
 a?.answers.forEach((vote,i)=>{if(vote)res[vote===1?[0,3,2][i%3]:1]+=i>=21?3:1});
 a?.court.forEach((vote,q)=>{if(vote)res[[0,3,2][riverCouncils7[q][vote-1]]]+=2});
 return res;
}
function riverBuff7(s,type){
 const a=s?.mysteries7;
 if(!a)return 0;
 if(type===1)return Number(a.answers.filter(x=>x===2).length>=6);
 const i=[0,-1,2,1][type];
 return Number(a.returns.filter((v,id)=>id%3===i&&v>1).length>=3&&riverStanding7(a,i)>=3);
}
function riverMark7(s,i){
 const a=s?.mysteries7;
 if(!a)return '';
 const ids=a.returns.map((v,k)=>v&&v<3&&riverPlace7(a,k)===i?k:-1).filter(k=>k>=0);
 if(!ids.length)return '';
 return '<div class="riverPin7">'+icon('quest')+[...new Set(ids.map(id=>riverCast7[id%3][0]))].join(' · ')+' · Win to join · +1 insight each</div>';
}
const completedRiverTrips7=new WeakSet();
function riverHome7(s,j,fell){
 const a=s?.mysteries7;
 if(!a||!j||s.journey!==j||completedRiverTrips7.has(j)||!j.cleared||fell||!(j.hp>0))return [];
 completedRiverTrips7.add(j);
 const result=[];
 for(let i=0;i<3;i++){
  const who=riverCast7[i][0];
  const meet=a.returns.findIndex((v,id)=>id%3===i&&v&&v<3&&riverPlace7(a,id)===j.expanse&&!j.under43);
  const next=a.returns.findIndex((v,id)=>id%3===i&&v===1);
  const id=meet>=0?meet:next;
  if(id<0)continue;
  const remote=a.returns[id]===1;
  if(meet>=0){
   a.returns[id]=3;s.domain.ink++;
   const p=s.companions6?.folk[i];if(p?.vow)tiltHouse6(p,1);
  }else a.returns[id]=2;
  const leader=!remote?a.leaders[id]-1:meet<0&&riverStanding7(a,i)<2?(i+1)%3:i;
  a.leaders[id]=leader+1;
  const side=a.answers[id],site=riverCases7[id][5+side],name=regions23[riverPlace7(a,id)].name;
  let effect=meet>=0?' · +1 insight':'';
  if(remote){
   const stores=s.living6?.stores;
   if(stores&&stores[leader]<6){stores[leader]++;effect+=' · +1 '+trades6[leader][4]}
   else{const key=riverCast7[leader][4];s[key]+=4;effect+=' · +4 '+key}
   const peer=s.realms5?.peers[i];
   if(peer&&side===1&&peer.stock<9){peer.stock++;effect+=' · +1 stock'}
   const unrest=s.living6?.pressure;
   if(unrest&&side===2)for(const k of [2*i,2*i+1])if(unrest[k])unrest[k]--;
  }
  const text=(leader===i?who:riverCast7[leader][0]+' for '+who)+' · '+name+' · '+(remote?site:'Reunion')+effect;
  result.push(text);recordDeed(s,text);
 }
 return result;
}
function riverMove7(s,op,id,n){
 if(s.journey||s.chapter<2||!Number.isInteger(id)||id<0||id>=24)return false;
 const a=s.mysteries7||riverBlank7();
 if(op==='begin'){
  if(a.open!==-1||a.answers[id]||Math.floor(id/3)!==riverAct7(a)||Math.floor(id/3)>era5(s))return false;
  if(!s.mysteries7)a.origins=a.origins.map((_,i)=>Number(s.inquiries?.[i]?.choice===2));
  s.mysteries7=a;a.open=id;return true;
 }
 if(a.open!==id||a.answers[id])return false;
 if(op==='leave'){a.open=-1;a.moves=[];return true}
 if(op==='reset'||op==='undo'){
  if(!a.moves.length)return false;
  if(op==='reset')a.moves=[];else a.moves.pop();
  return true;
 }
 const play=riverReplay7(a);
 if(!play)return false;
 const {r,v,done}=play;
 if(op==='play'){
  if(done||a.moves.length>=64||!Number.isInteger(n)||n<0||n>=r.n||r.step(v,n)===undefined)return false;
  a.moves.push(n);return true;
 }
 if(op!=='settle'||!done||![1,2].includes(n))return false;
 a.open=-1;a.moves=[];a.answers[id]=n;a.returns[id]=1;
 const i=id%3,p=s.companions6?.folk[i],rival=s.companions6?.folk[(i+1)%3];
 if(p?.vow)tiltHouse6(p,n===1?1:-1);
 if(n===2&&rival?.vow)tiltHouse6(rival,1);
 s.xp+=45+Math.floor(id/3)*10;
 recordDeed(s,riverCast7[i][0]+' · '+riverCases7[id][2+n]);
 return true;
}
function riverReplay7(a){
 if(a.open<0)return null;
 const r=riverRule7(a.open,riverFork7(a,a.open));let v=r.start;
 for(const n of a.moves){
  if(r.done(v)||!Number.isInteger(n)||n<0||n>=r.n)return null;
  v=r.step(v,n);if(v===undefined)return null;
 }
 return {r,v,done:r.done(v)};
}


// Each trial is deterministic. Only validated input history is saved. Orientation changes with prior testimony.
const squares7=Array.from({length:16},(_,i)=>i),steps7=[-4,1,4,-1];
const inGrid7=(a,b)=>b>=0&&b<16&&Math.abs(a%4-b%4)<=1;
const touchGrid7=(a,b)=>inGrid7(a,b)&&steps7.includes(b-a);
const turnCell7=(n,r)=>r?turnCell7(n%4*4+3-Math.floor(n/4),r-1):n;
const direction7=(a,b)=>steps7.indexOf(b-a);
const rotatePipe7=(m,n=1)=>(m<<n|m>>(4-n))&15;
const distRiver7=(a,b)=>Math.abs(a%4-b%4)+Math.abs(Math.floor(a/4)-Math.floor(b/4));
const riverCount7=v=>v.toString(2).split('1').length-1;
const directions7=['↑','→','↓','←'];
function riverRule7(id,fork){
 const kind=riverTrials7[id],run=riverTrials7.slice(0,id).filter(k=>k===kind).length;
 const orientation=(run*2+fork)%4,orient=n=>turnCell7(n,orientation);
 const grid=(v,fn)=>squares7.map(n=>fn(n,v));
 const card=(tag,content='',text='')=>({tag,content,text});
 const base={kind,n:16};
 if(kind===0){
  const ways=[[4,5,9,10,6,7],[8,9,5,6,10,11],[8,9,13,14,10,6,7],[4,5,1,2,6,10,11]];
  const road=ways[orientation],start=road[0],goal=road.at(-1);
  const pieces=road.map((k,i)=>(i?1<<direction7(k,road[i-1]):8)|(i+1<road.length?1<<direction7(k,road[i+1]):2));
  const initial=pieces.map((m,i)=>rotatePipe7(m,1+(i+fork)%3));
  const wet=v=>{
   let n=0;
   while(n<road.length&&v[n]===pieces[n])n++;
   return n;
  };
  return {...base,start:initial,hint:'Turn the pipes · join the blue intake to the gold outlet',
   step:(v,k)=>{const n=road.indexOf(k);if(n<0)return;return v.map((x,t)=>t===n?rotatePipe7(x):x)},
   done:v=>wet(v)===road.length,
   tiles:v=>grid(v,k=>{const n=road.indexOf(k);if(n<0)return card('stone');
    const state=k===goal?'gold':k===start||n<wet(v)?'blue':'dark';
    return card(state,'pipe'+v[n],(k===start?'Intake ':k===goal?'Outlet ':'Pipe ')+directions7.filter((_,d)=>v[n]&(1<<d)).join(' '));
   })};
 }
 if(kind===1){
  const walls=(run?[2,3,4,10]:[3,4,7,9]).map(orient),target=orient(15);
  const path=(run?[8,9,5,9]:[1,5,6,5]).map(orient),start=orient(0);
  const patrol=t=>path[t%4];
  return {...base,start:[start,fork?1:0],hint:'Reach ⚑ unseen · avoid red and amber · tap your pawn to wait',
   step:([pos,t],k)=>{
    if(k!==pos&&!touchGrid7(pos,k)||walls.includes(k)||k===patrol(t)||k===patrol(t+1))return;
    return [k,(t+1)%4];
   },done:([pos])=>pos===target,
   tiles:([pos,t])=>grid(pos,k=>walls.includes(k)?card('stone'):k===pos?card('blue','pawn',k===patrol(t+1)?'Move now':'Scout · wait'):
    k===target?card('gold','flag'):k===patrol(t)?card('red','eye'):k===patrol(t+1)?card('amber','!','Next patrol'):
    touchGrid7(pos,k)?card('green','·','Step'):card('dark'))};
 }
 if(kind===2){
  const mirrors=[9,5,7,15,2,12].map(orient),lenses=[6,11].map(orient);
  const trace=bits=>{
   let at=orient(8),d=(orientation+1)%4,seen=0;
   const beam=[];
   for(let n=0;n<64;n++){
    if(lenses.includes(at))seen|=1<<lenses.indexOf(at);
    beam.push(at);
    const i=mirrors.indexOf(at);
    if(i>=0)d=d^((bits&(1<<i))?3:1);
    const next=at+steps7[d];
    if(!inGrid7(at,next))return {beam,won:seen===3&&at===orient(15)&&d===(1+orientation)%4};
    at=next;
   }
   return {beam,won:false};
  };
  return {...base,start:orientation%2?60:19,hint:'Turn mirrors · light both stars and exit at the gold edge',
   step:(v,k)=>mirrors.includes(k)?v^(1<<mirrors.indexOf(k)):undefined,done:v=>trace(v).won,
   tiles:v=>{
    const {beam}=trace(v);
    return grid(v,k=>{const i=mirrors.indexOf(k),hit=beam.includes(k);
     if(k===orient(8))return card('blue',directions7[(orientation+1)%4],'Beam start');
     if(i>=0)return card(k===orient(15)?'gold':hit?'green':'violet',v&(1<<i)?'╲':'╱',k===orient(15)?'Final mirror':'Mirror');
     return card(hit?'beam':'dark',lenses.includes(k)?'star':hit?'•':'',lenses.includes(k)?'Lens':hit?'Light':'');
    });
   }};
 }
 if(kind===3){
  const names=[['Hale','Linn','Bess'],['Iva','Joss','Nia'],['Pell','Lin','Dag']][run];
  const accused=(run+fork)%3,other=(accused+1)%3,third=(accused+2)%3;
  const claims=[];
  claims[accused]='It was '+names[other]+'.';
  claims[other]='It was '+names[accused]+'.';
  claims[third]='It was not '+names[other]+'.';
  if(fork){
   claims[other]='It was not '+names[third]+'.';
   claims[third]='It was '+names[accused]+'.';
  }
  return {...base,n:3,start:0,hint:'Only the culprit lies · hear all three, then name the liar',
   step:(v,n)=>v<7?v|(1<<n):n===accused?8:9,done:v=>v===8,
   read:v=>v===9?'Two statements must agree':v>=7?'Tap the liar':riverCount7(v)+' / 3 witnesses',
   tiles:v=>names.map((name,n)=>card(v>=7?'violet':'green',name+(v>=7||v&(1<<n)?' · “'+claims[n]+'”':'')))};
 }
 if(kind===4){
  const paths=run?[[2,0],[10,2],[8,10],[13,5],[7,5],[15,7]]:[[7,5],[13,5],[4,6],[15,7],[1,9]];
  let mask=1<<paths[0][1];
  for(const [from,to] of paths){
   const mid=(from+to)/2;
   if(mask&(1<<to)&&!(mask&(1<<from))&&!(mask&(1<<mid)))mask=mask^(1<<to)|(1<<from)|(1<<mid);
  }
  const initial=squares7.reduce((a,k)=>a+(mask&(1<<k)?1<<orient(k):0),0);
  return {...base,start:[initial,-1],hint:'Jump over a link into a hole · leave one link',
   step:([v,at],k)=>{
    if(v&(1<<k))return [v,k===at?-1:k];
    if(at<0||!(Math.abs(k-at)===8||Math.abs(k-at)===2&&Math.floor(k/4)===Math.floor(at/4)))return;
    const mid=(k+at)/2;
    if(v&(1<<mid))return [v^(1<<at)^(1<<mid)^(1<<k),-1];
   },done:([v])=>riverCount7(v)===1,
   tiles:([v,at])=>grid(v,k=>v&(1<<k)?card(k===at?'gold':'blue','ring','Link'):card('dark','·','Hole'))};
 }
 if(kind===5){
  const stamp=(run?[0,2,3,6,8,9,10,13,14]:[1,2,5,8,9,10,12,15]).map(orient);
  const runs=(v,q)=>{
   const bits=[0,1,2,3].map(n=>v&(1<<(q<4?q*4+n:n*4+q-4))?'1':'0').join('');
   return bits.split(/0+/).filter(Boolean).map(w=>w.length).join(' ')||'0';
  };
  const goal=stamp.reduce((a,x)=>a|1<<x,0),clues=Array.from({length:8},(_,n)=>runs(goal,n));
  return {...base,start:0,hint:'Ink each row and column · numbers are groups separated by gaps',
   step:(v,k)=>v^(1<<k),done:v=>clues.every((c,n)=>runs(v,n)===c),clues:v=>clues.map((text,n)=>({text,match:runs(v,n)===text})),
   tiles:v=>grid(v,k=>v&(1<<k)?card('blue','■','Inked'):card('dark','·','Paper'))};
 }
 if(kind===6){
  const targets=(run?[5,14]:[6,12]).map(orient),sensors=(run?[0,7,8,11]:[0,2,7,15]).map(orient);
  const dist=(t,k)=>Math.min(...t.map(x=>distRiver7(x,k)));
  const answers=sensors.map(k=>dist(targets,k)),marked=v=>squares7.filter(k=>v&(1<<k));
  return {...base,start:0,hint:'Mark both caches · each compass shows steps to the nearer cache',
   step:(v,k)=>sensors.includes(k)||!(v&(1<<k))&&riverCount7(v)>=2?undefined:v^(1<<k),
   done:v=>riverCount7(v)===2&&sensors.every((k,n)=>dist(marked(v),k)===answers[n]),
   tiles:v=>grid(v,k=>sensors.includes(k)?card(dist(marked(v),k)===answers[sensors.indexOf(k)]?'green':'amber',String(answers[sensors.indexOf(k)]),'Compass '+answers[sensors.indexOf(k)]):v&(1<<k)?card('gold','box','Cache'):card('dark','·','Mark'))};
 }
 if(kind===7){
  const walls=(run?[1,8,15]:[3,8,13]).map(orient),goal=orient(run?14:7);
  return {...base,start:[orient(0),orient(5)],hint:'Move beside the cart to push it onto the gold pad',
   step:([me,box],k)=>{
    if(!touchGrid7(me,k)||walls.includes(k))return;
    if(k!==box)return [k,box];
    const n=box+box-me;
    if(inGrid7(box,n)&&!walls.includes(n))return [box,n];
   },done:([,box])=>goal===box,
   tiles:([me,box])=>grid(me,k=>walls.includes(k)?card('stone'):k===me?card('blue','pawn'):k===box?card('amber','box','Push cart'):
    k===goal?card('gold','flag'):touchGrid7(me,k)?card('green','·','Step'):card('dark'))};
 }
 if(kind===8){
  const holes=(run?[3,4,5]:[0,5,6]).map(orient),begin=orient(run?0:4);
  return {...base,start:[begin,1<<begin],hint:'Visit every tile once · no diagonal steps',
   step:([at,v],k)=>touchGrid7(at,k)&&!holes.includes(k)&&!(v&(1<<k))?[k,v|(1<<k)]:undefined,
   done:([,v])=>riverCount7(v)===16-holes.length,
   read:([,v])=>riverCount7(v)+' / '+(16-holes.length),
   tiles:([at,v])=>grid(v,k=>holes.includes(k)?card('stone'):k===at?card('blue','pawn'):v&(1<<k)?card('green','✓','Visited'):card(touchGrid7(at,k)?'amber':'dark','·','Step'))};
 }
 if(kind===9){
  const fish=(run?[7,8]:[3,12]).map(orient),edges=(run?[1,4,9,10,14]:[1,5,7,10,13]).map(orient);
  const currents=(run?[1,2,0,1,0]:[2,1,2,3,3]).map(d=>(d+orientation)%4);
  return {...base,start:[orient(0),0],hint:'Pick up both flags · currents push one extra step · dock at the anchor',
   step:([pos,v],k)=>{
    if(!touchGrid7(pos,k))return;
    const i=edges.indexOf(k),at=i<0?k:k+steps7[currents[i]];
    if(inGrid7(k,at)&&at!==pos)return [at,v|(fish.includes(at)?1<<fish.indexOf(at):0)];
   },done:([p,v])=>p===orient(15)&&v===3,
   tiles:([pos,v])=>grid(v,k=>k===pos?card('blue','boat'):k===orient(15)?card('gold','anchor'):fish.includes(k)?card('green',v&(1<<fish.indexOf(k))?'✓':'flag'):
    edges.includes(k)?card('violet',directions7[currents[edges.indexOf(k)]],'Current '+directions7[currents[edges.indexOf(k)]]):card(touchGrid7(pos,k)?'blue':'dark','≈','Water'))};
 }
 if(kind===10){
  const sequence=[[7,4,3,0,1,4,7,6],[5,4,7,6,3,4,1,2,5],[7,6,3,4,5,2,1,4],[5,2,1,4,7,6,3,4,5,8]][orientation];
  const step=(v,k)=>{
   const hole=v.indexOf('0');
   if(Math.abs(hole-k)!==3&&!(Math.abs(hole-k)===1&&Math.floor(hole/3)===Math.floor(k/3)))return;
   const a=v.split('');a[hole]=a[k];a[k]='0';return a.join('');
  };
  const goal='123456780';
  return {...base,n:9,start:sequence.reduce(step,goal),hint:'Slide the seal fragments into order · 1 to 8, empty last',
   step,done:v=>v===goal,tiles:v=>v.split('').map((x,k)=>card(x==='0'?'dark':x===goal[k]?'green':'violet',x==='0'?'':x,x==='0'?'Gap':'Fragment '+x))};
 }
 const doses=fork?[4,-2,-5,1,3,-4,5,-2]:[3,-5,4,-1,-4,2,5,-4];
 const heat=v=>doses.reduce((a,d,k)=>a+(v&(1<<k)?d:0),3);
 return {...base,n:8,start:0,hint:'Use all reagents · keep heat from 1 to 6',
  step:(v,k)=>!(v&(1<<k))&&heat(v)+doses[k]>=1&&heat(v)+doses[k]<=6?v|(1<<k):undefined,
  done:v=>v===255,read:v=>'Heat '+heat(v)+' / 6',
  tiles:v=>doses.map((x,k)=>card(v&(1<<k)?'dark':x>0?'red':'blue',v&(1<<k)?'✓':x>0?'+'+x:String(x)))};
}


const riverCouncils7=[
 [0,1,'The dry docks','Kit needs beams for the orphanage. Ona has promised them to the ferrymen.','Roof the dormitory','Build lifeboats'],
 [2,0,'The hungry guard','Tern needs recruits to search the caves. Kit refuses to conscript bakers.','Pay volunteers','Keep ovens open'],
 [1,2,'A mutiny at dawn','Ona will sail under a white flag. Tern wants the fleet to sail in secret.','Offer a truce','Sail before dawn'],
 [0,2,'The masked orphan','Kit knows the child behind the mask. Tern thinks she is the missing heir.','Protect her name','Summon the herald'],
 [1,0,'The last arch','Ona would flood one district for a shorter passage. Kit can still hear bells there.','Flood the cut','Restore the street'],
 [2,1,'Fever ships','Tern wants to close the port. Ona has agreed to bring in fever patients.','Quarantine at sea','Open the lazaret'],
 [0,1,'The false map','Kit traced a path through the chalk. Ona fears it will bring back the tax fleet.','Mark the paths','Conceal the mouth'],
 [2,0,'The forgotten queen','Tern wants the queen’s name struck off the rolls. Kit seeks to try her in public.','End the dynasty','Hold a trial']
];
const riverTravel7=[
 ['Follows the baker’s trail','Finds a cellar by its echo','Offers shelter to a stranger','Brings the missing census home','Repairs a broken stair','Carries medicine past the cordon','Gives away the first map','Breaks bread at the spring'],
 ['Sails by moonlight','Swaps a sail for a lock key','Buys a berth with an old song','Hides beneath the pageant float','Raises the drowned barge','Takes the night watch alone','Escapes the toll fleet','Ferries the last family'],
 ['Cuts through a blockade','Intercepts a sealed order','Crosses the ice in disguise','Recruits a masked scout','Bribes a palace guard','Smuggles a doctor through camp','Frees an engineer','Brings the royal seal home']
];
function riverCouncil7(s,q,vote){
 const a=s.mysteries7;
 if(!a||s.journey||a.open!==-1||!Number.isInteger(q)||q<0||q>=riverAct7(a)||a.court[q]||![1,2].includes(vote))return false;
 const entry=riverCouncils7[q],winner=entry[vote-1],other=entry[2-vote];
 a.court[q]=vote;
 for(const k of [winner,other]){
  const p=s.companions6?.folk[k];if(p?.vow)tiltHouse6(p,k===winner?1:-1);
 }
 recordDeed(s,entry[2]+' · '+entry[vote+3]);
 return true;
}
function riverImage7(act,i){
 const art=[
  '<path d="M4 82V56L54 24L108 52V87M112 84V33H139V84M218 80V22H242V82"/><path d="M3 54L53 15L109 54Z"/>',
  '<path d="M0 79V33H22V67H37V34H50V66H115V54L164 23L219 54V72H285V108H221V74Q144 40 98 83V91H8Z"/>',
  '<path d="M0 73L52 21L61 40L85 22L121 68L178 34L214 58L265 13L299 88V70Z"/><path fill="#d3e1eb" d="M26 47L52 21L61 40L85 22L99 40L83 32L62 55L51 36ZM249 33L265 13L277 38L266 28Z"/>',
  '<path d="M21 23Q108 76 258 20" stroke-width="2" stroke="#ffd994" fill="none"/>'+Array.from({length:10},(_,j)=>'<path fill="'+['#b94451','#497b77','#c99541'][j%3]+'" d="M'+(42+j*21)+' '+(30+17*Math.sin(j*.34))+'h14l-7 16Z"/>').join(''),
  '<path d="M32 84V36H53V25H85V48H104V78M137 75V44L189 12L230 44V80H217V44H200V80H180V44H163V78Z"/>',
  '<path d="M0 69H92V43H108V66H114V31H127V78H197V52H223V30H263V83H0Z"/>'+Array.from({length:30},(_,k)=>'<path stroke="#bdbcb2" opacity=".5" d="M'+(k*59%280)+' '+(k*41%75)+'l-4 9"/>').join(''),
  '<path d="M54 92V37L89 14L128 37V82H105V54Q87 41 77 54V87ZM197 77V12H227V89Z"/><path d="M120 55Q159 84 200 51" fill="none" stroke="#202433" stroke-width="7"/>',
  '<path d="M0 76H65V20H83V58H120V24L167 2L212 24V66H243V36H260V80H0Z"/><path fill="#edb667" d="M138 64V36Q152 18 163 34V64ZM179 64V36Q190 18 200 34V64Z"/>'
 ][act];
 const bg=['#427783','#a95a33','#708ba2','#8a4369','#3a7781','#554957','#657f60','#93573c'][act];
 const persona=i>=0?i:act%3;
 const figure='<g transform="translate(66 81)"><path fill="#161927" d="M-28 12L-14-23L13-23L32 14Z"/><path fill="'+riverCast7[persona][3]+'" d="M-23 9L-13-19L0-25L18-16L12 9Z"/><circle cy="-36" r="12" fill="#f5be89"/>'+
  ['<path fill="#452432" d="M-16-25Q-23-57 6-51Q22-45 14-25L4-43L-4-39L-13-36Z"/>','<path fill="#212338" d="M-15-27V-46Q-12-55 5-50L19-40H-3L-8-33Z"/><path fill="#65ccb7" d="M-13-43L9-47L24-42L8-41L-15-36Z"/>','<path fill="#9da2bc" d="M-16-36V-45L0-57L14-46V-38Z"/><path d="M-19-35L17-39" stroke="#68343c" stroke-width="4"/>'][persona]+
  '<path stroke="#442029" stroke-width="2.5" d="M-4-34H-1M6-34H9"/></g>';
 return '<svg class="scene7" viewBox="0 0 280 96" aria-hidden="true"><rect width="280" height="96" fill="'+bg+'"/><circle fill="#ffd689" cx="214" cy="31" r="20"/><g fill="#252338">'+art+'</g>'+
 '<path d="M0 79Q87 65 151 77T280 67V97H0Z" fill="#234154"/><g class="ripple7" stroke="#c9d2bd" opacity=".55"><path d="M0 85H61M94 82H133M161 90H183M213 85H265M148 86H170M63 92H88"/></g>'+
 '<g class="skiff7" fill="#211c28"><path d="M131 70L175 67L168 78H141Z"/><path d="M155 68V42L137 66Z" fill="#fece7b"/><path d="M157 43L168 62H157Z" fill="#ab4042"/></g>'+
 '<path fill="#171927" d="M0 75L79 86L139 96H0ZM276 73L280 56V96H221Z"/>'+figure+'</svg>';
}
function riverGlyph7(text){
 const pipe=text.startsWith('pipe');
 if(pipe){
  const mask=Number(text.slice(4));
  return '<svg viewBox="0 0 42 42" aria-hidden="true"><path stroke="currentColor" stroke-width="7" d="'+['M21 21V0','M21 21H42','M21 21V42','M21 21H0'].map((x,k)=>mask&(1<<k)?x:'').join('')+'"/><circle cx="21" cy="21" r="7" fill="currentColor"/></svg>';
 }
 if(text==='eye')return '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M2 20Q20-2 38 20Q20 42 2 20"/><circle cx="20" cy="20" r="6" fill="#6e2634"/></svg>';
 if(!['star','pawn','boat','flag','anchor','box','ring'].includes(text))return text;
 return heraldry6({pawn:'person',star:'beacon',box:'house',ring:'beacon'}[text]||text);
}
function riverControl7(op,id,n,body,attrs=''){
 return '<button type="button" data-river="'+op+':'+id+':'+n+'" '+attrs+'>'+body+'</button>';
}
function riverBoard7(a,r,v){
 const id=a.open,tiles=r.tiles(v),count=r.n,c=r.clues?.(v);
 const label=(k)=>'<span class="pitch7 '+(c[k].match?'met7':'')+'">'+c[k].text+'</span>';
 let out='<p>'+r.hint+'</p>'+(r.read?'<output aria-live="polite">'+r.read(v)+'</output>':'')+'<div class="board7 rule7-'+r.kind+'">';
 if(c)out+='<span></span>'+[4,5,6,7].map(label).join('');
 for(const [k,t] of tiles.entries()){
  if(c&&k%4===0)out+=label(k/4);
  const valid=a.moves.length<64&&r.step(v,k)!==undefined;
  const location=count===16?'Row '+(1+Math.floor(k/4))+', column '+(1+k%4)+' · ':'';
  out+=riverControl7('play',id,k,riverGlyph7(t.content),'class="ri7-'+t.tag+'" aria-label="'+location+(t.text||t.content||t.tag)+'"'+(valid?'':' disabled'));
 }
 return out+'</div><div class="row7">'+['Undo','Reset','Set aside'].map((name,n)=>riverControl7(['undo','reset','leave'][n],id,0,name,n<2&&!a.moves.length?'disabled':'')).join('')+'</div>';
}
function riverOutcome7(s,a,id,n){
 const row=riverCases7[id],i=id%3,actor=riverCast7[i][0],rival=riverCast7[(i+1)%3][0];
 const change=n===1?actor+' +1':actor+' −1 · '+rival+' +1';
 const title=row[2+n],effect=row[5+n];
 const votes=s.saga.ending<0?' · '+sagaFactions[n===1?[0,3,2][i]:1]+' +'+(id>=21?3:1):'';
 return riverControl7('settle',id,n,title+'<small>'+effect+' · '+change+votes+'</small>','class="decree7"');
}
function riverCurrent7(s,a){
 const id=a.open,act=Math.floor(id/3),i=id%3,[name]=riverCast7[i],row=riverCases7[id],play=riverReplay7(a);
 const {r,v,done}=play;
 return '<header>'+name+' · '+row[0]+'</header>'+riverImage7(act,i)+'<p>'+row[1+riverFork7(a,id)]+'</p>'+
  (done?'<p class="won7">Choose · +'+(45+10*act)+' XP · '+regions23[riverPlace7(a,id)].name+'</p>'+riverOutcome7(s,a,id,1)+riverOutcome7(s,a,id,2):riverBoard7(a,r,v));
}
function riverRoads7(a){
 const open=[],past=[];
 for(let id=0;id<24;id++){
  const k=a.returns[id];if(!k)continue;
  const owner=id%3,who=riverCast7[owner][0],place=regions23[riverPlace7(a,id)].name;
  const lead=k===1?'On the road':k===2?'Travelled alone':'Joined';
  const story=k===1?riverCases7[id][2+a.answers[id]]:riverTravel7[a.leaders[id]-1][Math.floor(id/3)];
  const actor=k===1||a.leaders[id]===owner+1?who:riverCast7[a.leaders[id]-1][0]+' for '+who;
  const entry='<p><b>'+place+' · '+actor+'</b><small>'+lead+' · '+story+'</small></p>';
  (k===3?past:open).push(entry);
 }
 if(!(past.length+open.length))return '';
 return '<details class="brief7"><summary>Roads · '+past.length+' joined</summary><p>Win anywhere to send each traveler ahead. Meet on the surface for +1 insight, even later.</p>'+open.join('')+past.join('')+'</details>';
}
function riverDispute7(a){
 const q=a.court.findIndex((v,k)=>!v&&k<riverAct7(a));
 if(q<0)return '';
 const d=riverCouncils7[q],choices=[0,1].map(k=>riverControl7('council',q,k+1,d[k+4]+'<small>'+riverCast7[d[k]][0]+' +1 · '+riverCast7[d[1-k]][0]+' −1</small>')).join('');
 return '<details class="brief7 conflict7"><summary>'+icon('shield')+'Dispute · '+d[2]+'</summary><p>'+d[3]+'</p>'+choices+'</details>';
}
function riverEnding7(a){
 const won=[0,1,2].map(i=>riverStanding7(a,i)>=3);
 return '<header>The new watershed</header><p>'+[
  won[0]?'Kit gives each street a keeper of its own.':'Kit hands his key to the last miller.',
  won[1]?'Ona steers the first toll-free boat upstream.':'Ona leaves her oars at the guild.',
  won[2]?'Tern opens the royal records to all.':'Tern sends the royal papers into exile.'
 ].join(' ')+'</p>';
}
function riverList7(s,a){
 const act=riverAct7(a),unlocked=era5(s)>=act;
 const faces=riverCast7.map(([name,goal,pic,color],i)=>'<span style="color:'+color+'">'+name+' '+riverStanding7(a,i)+'/5</span>').join('');
 let body=act===8?riverEnding7(a):'<header>'+(act+1)+' · '+riverActs7[act]+'</header>'+riverImage7(act,-1);
 body+='<div class="faces7">'+faces+'</div>';
 if(!a.answers.some(Boolean))body+='<p>Who stole the river? Trace three leads in any order.</p>';
 if(act<8&&!unlocked)body+='<p>'+epochs5[act][0]+' · '+epochs5[act][1]+'</p>';
 else if(act<8)body+=riverCast7.map(([name,goal,pic],i)=>{
  const id=3*act+i,pick=a.answers[id],r=riverCases7[id];
  return riverControl7('begin',id,0,icon(pic)+'<span>'+r[0]+'<small>'+name+' · '+(pick?r[pick+2]:goal)+'</small></span><b>'+(pick?'✓':'›')+'</b>','class="case7"'+(pick?' disabled':''));
 }).join('');
 const known=a.answers.filter(Boolean).length;
 const choices=a.answers.map((v,id)=>v?'<p>'+riverCases7[id][0]+'<small>'+riverCases7[id][v+2]+' · '+riverCases7[id][v+5]+'</small></p>':'').join('');
 const politics=a.court.map((v,q)=>v?'<p>'+riverCouncils7[q][2]+'<small>'+riverCouncils7[q][v+3]+'</small></p>':'').join('');
 const holdings=riverCast7.map(([name,goal],i)=>{
  const n=a.returns.filter((v,id)=>id%3===i&&v>1).length;
  return '<p>'+name+' · '+goal+'<small>'+(n>=3&&riverStanding7(a,i)>=3?'✓ ':'')+n+' roads · '+['+4 timber','+4 coins','−2 trap damage'][i]+'</small></p>';
 }).join('');
 return body+riverDispute7(a)+riverRoads7(a)+
  (known?'<details class="brief7"><summary>Legacy · '+known+'/24</summary><p>Saga support · 3 roads and 3 trust per ally</p>'+holdings+
   '<p>'+Math.min(6,a.answers.filter(v=>v===2).length)+'/6 guard votes · −1 enemy damage</p>'+choices+politics+'</details>':'');
}
function riverJournal7(s){
 if(s.chapter<2||s.journey)return '';
 const a=s.mysteries7||riverBlank7();
 return '<details class="river7" '+(a.open>=0?'open':'')+'></details>';
}
function bindRiver7(){
 const root=modal.querySelector('.river7');
 if(!root)return;
 function draw(){
  const a=state.mysteries7||riverBlank7();
  root.innerHTML='<summary>'+icon('map')+'<span>The stolen river<small>Investigations · '+a.answers.filter(Boolean).length+'/24</small></span></summary>'+
   (root.open?'<section>'+(a.open>=0?riverCurrent7(state,a):riverList7(state,a))+'</section>':'');
 }
 draw();
 root.addEventListener('toggle',draw);
 root.addEventListener('click',e=>{
  const key=e.target.closest('[data-river]');
  if(!key||key.disabled||!key.isConnected||!root.open)return;
  const [op,id,n]=key.dataset.river.split(':'),pos=key.getBoundingClientRect().top;
  const ok=op==='council'?riverCouncil7(state,+id,+n):riverMove7(state,op,+id,+n);
  if(!ok)return;
  save();screen();draw();
  const same=root.querySelector('[data-river="'+key.dataset.river+'"]');
  if(same&&op==='play'){
   modal.firstElementChild.scrollTop+=same.getBoundingClientRect().top-pos;
   if(!same.disabled)same.focus({preventScroll:true});
  }else if(root.querySelector('.won7'))root.querySelector('.won7').scrollIntoView({block:'center'});
  else root.scrollIntoView({block:'nearest'});
  soundCue(op==='settle'||op==='council'?'victory':'gear');
  if(op==='settle')toast(riverCast7[id%3][0]+' · +'+(45+Math.floor(id/3)*10)+' XP');
 });
}

