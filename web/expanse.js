'use strict';
// Ground, water, foliage, landmark, traversal rule, objective and the city's returning craft.
const regions23=[
 ['Alderfall','Stagwood','wood','pine','grove','tracks','Hunt the antler thief',0x88ab55,0x357878,0x275c36,0xdca33a],
 ['Witchlight','Ghost resin','gem','haunt','spiral','fires','Kindle the lost lanterns',0x516355,0x202542,0x344060,0x75ffdc],
 ['High Rime','Frost iron','steel','ice','ridge','shelter','Find shelter on the ascent',0xe0eeec,0x6097c7,0xa3bad3,0x41ccee],
 ['Kilnheart','Fire glass','fire','lava','caldera','vents','Quench the vents',0x5a4350,0xe6461a,0x392836,0xffb030],
 ['Red Salt','Sun amber','gold','sand','dunes','stars','Read the desert stars',0xebb45d,0xba6940,0x93613a,0xffdb70],
 ['Mirewatch','Bog pearl','potion','reed','marsh','cleanse','Purify the springs',0x739455,0x425f4b,0x31543b,0xbadc46],
 ['Gullscar','Coral ivory','food','reef','coast','rescue','Guide the marooned pilot',0xdbc585,0x239ca4,0x4d8561,0xff7058],
 ['Deepmark','Vein silver','steel','mine','shafts','ore','Break the ore seams',0x997352,0x3b2933,0x5e4c45,0xffbd4d],
 ['Prism Deep','Star quartz','gem','prism','petals','mirror','Aim the sun prisms',0x7776a4,0x372553,0x5d4ca7,0x70f3ef],
 ['Old Vey','Glazed tile','stone','ruin','blocks','rescue','Recover the royal mason',0xb8986e,0x5b5651,0x897567,0x68bbc3],
 ['Rook Camp','Black leather','shield','camp','fork','hunt','Break the patrol',0xacc165,0x477863,0x6e492c,0xe05d36],
 ['Quiet Halls','Bone marble','helm','tomb','crypt','seals','Restore the burial rite',0x746b82,0x242136,0x413c59,0xb99fe6],
 ['Lion Rampart','Gate brass','crown','fort','bastion','siege','Breach the watch posts',0x97a277,0x54728a,0x76767a,0xd13d30],
 ['Golden Run','Wind fleece','wolf','grass','steppe','tracks','Follow the running herd',0xcebb57,0x669061,0x9c833d,0xfff1a2],
 ['Stillwater','Blue alabaster','map','temple','river','sluice','Open the spillways',0x90b49e,0x397aac,0x587879,0x72f3ff],
 ['Skyreach','Cloud silk','heart','cloud','isles','stars','Chart the sky beacons',0x9dcc88,0x8dc7ed,0xf0fcff,0xffc468],
 ['Briar Rose','Queen seed','potion','rose','maze','cleanse','Cut the choking roots',0x71a474,0x375941,0x336346,0xff779c],
 ['Broken Host','Banner silk','sword','war','trench','siege','Take the enemy standards',0x938054,0x47382b,0x5d5642,0xf63232],
 ['Colossus','Titan oak','wood','giant','crater','hunt','Silence the giants',0x799059,0x385651,0x525d39,0xcad65c],
 ['Hollow Crown','Night gold','crown','curse','fracture','seals','Banish the old court',0x674761,0x271937,0x393046,0xf09ee1]
].map(([name,gift,pic,art,shape,job,title,ground,water,leaf,accent],i)=>({name,gift,pic,art,shape,job,title,ground,water,leaf,accent,risk:1+Math.floor(i/4)}));
function roll23(seed){let a=seed>>>0;return ()=>{a=(Math.imul(1664525,a)+1013904223)>>>0;return a/4294967296}}
const fieldScale=2.45,fieldHalf=14,fieldSide=29,fieldId=(x,z)=>(z+fieldHalf)*fieldSide+x+fieldHalf;
function fieldCell(x,z){
 const a=Math.round(x/fieldScale),b=Math.round(z/fieldScale);
 return Math.max(Math.abs(a),Math.abs(b))>fieldHalf?-1:fieldId(a,b);
}
const fieldPoint=id=>({x:((id%fieldSide)-fieldHalf)*fieldScale,z:(Math.floor(id/fieldSide)-fieldHalf)*fieldScale});
const adj23=k=>[k-29,k+29,...(k%29?[k-1]:[]),...(k%29<28?[k+1]:[])].filter(q=>q>=0&&q<841);
function fieldFlood(grid,start){
 const dist=new Int16Array(841).fill(-1),list=[start];dist[start]=0;
 for(let i=0;i<list.length;i++)for(const n of adj23(list[i]))if(grid[n]&&dist[n]===-1){dist[n]=dist[list[i]]+1;list.push(n)}
 return {list,dist};
}
function shapeField(i,seed,under=false,patrol=seed,province=null){
 let rng=roll23(seed);
 const grid=new Array(841).fill(0),phase=6.28*rng(),mirror=rng()<.5?-1:1;
 for(let z=-14;z<=14;z++)for(let u=-14;u<=14;u++){
  const x=u*mirror,d=Math.hypot(x,z),a=Math.atan2(z,x),X=Math.abs(x),Z=Math.abs(z),w=Math.sin(z*.45+phase)*4,v=Math.cos(x*.46+phase)*4,b=rng();
  const floor=[
   d<14&&b>.22,
   Math.sin(d*1.2-a*2+phase)>.04||X<2||Z<2,
   Math.abs(x-w)<3+b*2||Math.abs(z-v)<2||Math.abs(x+w)<1.7,
   d>6+b*2&&d<14||X<2||Z<2,
   Math.abs(z-v)%6<4||X<2||X===8,
   b>.42||Math.abs(x-w)<2||Math.abs(z-v)<2,
   x<w+4&&x>w-5||x< -6&&Math.abs(z-v)<3,
   (X%6<=1||Z%5<=1||X<2&&Z<5)&&b>.05,
   d<9+4*Math.sin(5*a+phase)&&b>.14,
   X%5<2||Z%6<2||b>.89,
   Math.abs(X-(z+14)*.4)<3||Math.abs(x-w)<2.4||Z===7,
   Math.max(X,Z)%4<=1||X===0||Z===0||b>.87,
   X<13&&Z<13&&(Math.max(X,Z)%5<3||X<2||Z===8),
   d<14.8&&b>.12,
   Math.abs(x-w)>2&&b>.16||Z%6===0,
   Math.hypot((X+4)%9-4,(Z+4)%9-4)<3.8||X%9===0||Z%9===0,
   (X%4<2||Z%4===0&&b>.2)||Z<2,
   Math.abs(z-v)%5<2.6||X%7<2,
   d<14&&d>4+b*2||Math.abs(z-x)<2||Math.abs(z+x)<2,
   Math.abs(Math.sin(a*4+phase))*d<4.5||d<6||Z===7||X===7
  ][i];
  grid[fieldId(u,z)]=floor?1:0;
 }
 // Connect outlying islands by narrow causeways, retaining loops and dead ends.
 const start=fieldId(0,12);grid[start]=1;
 let cursor=start;
 for(let leg=0;leg<7;leg++){
  const end=leg===6?fieldId(0,-12):fieldId(Math.floor(rng()*23)-11,Math.floor(rng()*23)-11);
  while(cursor!==end){
   const dx=end%29-cursor%29,dz=Math.floor(end/29)-Math.floor(cursor/29);
   cursor+=dx&&(!dz||rng()<.5)?Math.sign(dx):29*Math.sign(dz);
   if(!grid[cursor])grid[cursor]=2;
  }
 }
 if(under)underground43(i,grid,rng);
 else if(province&&typeof terrainShift189==='function')terrainShift189(province,grid);
 if(typeof carveLand42==='function')carveLand42(i,seed,grid);
 const {list,dist}=fieldFlood(grid,start);
 for(let k=0;k<841;k++)if(dist[k]<0)grid[k]=0;
 // Keep enemies, hazards and objectives out of the narrow crossing throats.
 const reserved=typeof routeLand42==='function'?routeLand42(i,seed).gates.flatMap(g=>[g.cell-29,g.cell,g.cell+29]):[];
 // Revisit settled terrain with different foes, clues and caches.
 if(patrol!==seed)rng=roll23(patrol);
 const chosen=[start,...reserved];
 function spot(lo,hi,spacing=4){
  const segment=list.slice(Math.floor(list.length*lo),Math.ceil(list.length*hi));
  const choices=segment.filter(k=>chosen.every(q=>Math.hypot(k%29-q%29,Math.floor(k/29)-Math.floor(q/29))>=spacing));
  if(!choices.length&&spacing>1)return spot(Math.max(0,lo-.06),Math.min(1,hi+.06),spacing-1);
  const out=choices[Math.floor(rng()*choices.length)];chosen.push(out);return out;
 }
 return {grid,start,list,spot,rng};
}
function startExpanse(s,i,tier,under=false){
 if(under&&(!halls43[i]||under!==true))return false;
 if(!regions23[i]||!Number.isInteger(i)||!Number.isInteger(tier)||tier<1||tier>5||s.journey)return false;
 const meta=regions23[i],run=s.outlands?.[i]||0,patrol=Math.floor(Math.random()*4294967295);
 const seed=under?patrol:s.seasons5?.[i]?.seed??patrol;
 const {grid,start,list,spot,rng}=shapeField(i,seed,under,patrol,s.reaches189?.[i]);
 const j={id:i%4,expanse:i,wild:'expanse',tier,seed,run,grid,...fieldPoint(start),face:Math.PI,hp:health(s),clock:0,agility:rankOf(s,'grace'),loot:cost(),xp:0,kills:0,startLevel:level(s),nodes:[],fog:Array(841).fill(0),order:[],lights:[false,false,false,false,false],found:0,need:3,escort:false,hazards:[]};
 if(under)j.under43=true;
 const mark=(t,k,extra)=>j.nodes.push({t,...fieldPoint(k),...extra});
 const variants=Array.from({length:50},(_,v)=>v);
 const migration=!under&&typeof season5==='function'?(i+season5(s))%5:-1;
 // Three patrol slots cycle through the roster on successful revisits, even
 // at risk 1. Coprime strides visit every form without changing the map RNG.
 const stride=[7,13,23,27,37,43][i%6];
 const wave=run?[0,1,2].map(d=>(13*i+(3*((run-1)%50)+d)*stride)%50):[];
 const crests=new Set(wave.map(v=>Math.floor(v/5)));
 let migrants=0;
 function spawn(k,boss=-1,role=''){
  const regional=boss<0&&migration>=0&&migrants++<2;
  let herd=regional?variants.filter(v=>v%5===migration):variants;
  if(run){
   if(!regional&&boss<0&&wave.length)herd=wave;
   else{
    herd=herd.filter(v=>!wave.includes(v));
    const distinct=herd.filter(v=>!crests.has(Math.floor(v/5)));
    if(distinct.length)herd=distinct;
   }
  }
  const {x,z}=fieldPoint(k),v=herd[Math.floor(rng()*herd.length)];
  variants.splice(variants.indexOf(v),1);
  if(herd===wave)wave.splice(wave.indexOf(v),1);
  if(boss<0)crests.add(Math.floor(v/5));
  const n=bestiaryFoe(i,v,tier,x,z,boss);n.role=role;n.homeCell=k;j.nodes.push(n);
 }
 const route=['tracks','shelter','stars','seals'].includes(meta.job);
 for(let p=0;p<3;p++){
  const k=spot(.10+.18*p,.32+.2*p);
  if(meta.job==='hunt')spawn(k,-1,'guard');
  else mark(({tracks:'track',fires:'beacon',shelter:'beacon',vents:'obelisk',stars:'obelisk',cleanse:'treeheart',rescue:['beacon','wreck','landing'][p],ore:'relic',mirror:'obelisk',seals:'relic',siege:'beacon',sluice:'obelisk'})[meta.job],k,{site:p,turn:0,angle:1+Math.floor(rng()*3)});
 }
 if(meta.job==='rescue')mark('survivor',fieldCell(j.nodes[1].x,j.nodes[1].z),{pilot:true});
 spawn(spot(.92,1),run%2,'lord');
 for(let n=0;n<4+tier+Math.floor(i/6);n++)spawn(spot(.14,1,3));
 const missing=s.depleted?.[storesKey(fieldStore(j))]||[];
 for(let n=0;n<6;n++){
  const spentBefore=missing.includes('cache-'+n);
  mark(['wood','stone','food'][(i+n)%3],spot(.04,.98,2),{stash:true,homeCell:n,done:spentBefore,spentBefore});
 }
 for(let n=0;n<5+tier;n++)j.hazards.push(spot(.08,.98,2));
 if(typeof installLand42==='function')installLand42(j,list);
 if(j.land42&&typeof installFront43==='function')installFront43(j,list);
 if(!under&&j.land42&&typeof initSeason5==='function')initSeason5(s,j,list);
 if(j.land42&&typeof installDeep6==='function')installDeep6(s,j,list);
 if(typeof muster7==='function')muster7(j);
 if(typeof installStory10==='function')installStory10(s,j);
 if(typeof embarkWorks13==='function'&&!under)embarkWorks13(s,j);
 if(!under&&typeof pledgeReady189==='function')pledgeReady189(s,j);
 if(!under&&s.chronicle190){
  const owner=s.chronicle190.lands[i];
  if(owner===3)spawn(spot(.42,.82,2));
  if(owner===1)j.common190=true;
  if(typeof installMarch190==='function')installMarch190(s,j);
 }
 j.ordered=route||meta.job==='rescue';s.journey=j;s.visits++;surveyField(j);return true;
}
// A cache keeps its regional stock slot even when a retreat rolls new terrain.
const fieldStore=j=>({wild:'land:'+j.expanse,cleared:j.cleared});
// A region's relic activates once. Later victories still grant materials.
const relicKinds=['wood','life','stone','strike','gold','life','food','stone','vision','stone','strike','life','strike','food','vision','vision','food','strike','wood','gold'];
function relicBonus(s,kind){
 return s.outlands?.reduce((count,n,i)=>count+Number(n>0&&relicKinds[i]===kind),0)||0;
}
const relicEffect=i=>({life:'+4 HP',strike:'+1 attack',gold:'+2 gold / boss',wood:'+1 wood / cache',stone:'+1 stone / cache',food:'+1 food / cache',vision:'+0.5 sight'})[relicKinds[i]];
function validExpanseSave(s){
 if(typeof validRealm189==='function'&&!validRealm189(s))return false;
 if(typeof validRoad179==='function'&&!validRoad179(s))return false;
 if(s.outlands!=null&&(!Array.isArray(s.outlands)||s.outlands.length!==20||!s.outlands.every(n=>Number.isSafeInteger(n)&&n>=0)))return false;
 if(s.explorations!=null&&(typeof s.explorations!=='object'||Array.isArray(s.explorations)||!Object.entries(s.explorations).every(([k,n])=>allWildKeys.includes(k)&&Number.isSafeInteger(n)&&n>=0)))return false;
 const j=s.journey;
 if(!j||j.expanse==null)return j?.wild!=='expanse';
 return j.wild==='expanse'&&Number.isInteger(j.expanse)&&!!regions23[j.expanse]&&Number.isInteger(j.tier)&&j.tier>=1&&j.tier<=5&&Number.isInteger(j.seed)&&
  Number.isSafeInteger(j.run)&&j.run>=0&&Number.isFinite(j.clock)&&j.clock>=0&&Number.isInteger(j.found)&&j.found>=0&&j.found<=3&&
  Array.isArray(j.grid)&&j.grid.length===841&&j.grid.every(n=>[0,1,2].includes(n))&&j.grid[fieldCell(j.x,j.z)]>0&&
  fieldFlood(j.grid,fieldCell(j.x,j.z)).list.length===j.grid.filter(Boolean).length&&
  Array.isArray(j.fog)&&j.fog.length===841&&j.fog.every(n=>n===1||n===0)&&Array.isArray(j.hazards)&&j.hazards.every(k=>Number.isInteger(k)&&j.grid[k])&&
  Array.isArray(j.nodes)&&j.nodes.length<=45&&j.nodes.every(n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.z)&&j.grid[fieldCell(n.x,n.z)])&&
  (regions23[j.expanse].job==='hunt'?j.nodes.filter(n=>n.role==='guard'&&enemy(n)).length===3:[0,1,2].every(k=>j.nodes.filter(n=>n.site===k&&!enemy(n)&&!n.stash).length===1))&&
  validFieldProgress(j)&&(typeof validFront43!=='function'||validFront43(j))&&
  (!j.ordered||j.nodes.every(n=>n.site==null||!!n.done===(n.site<j.found)))&&
  (regions23[j.expanse].job==='rescue'?j.nodes.filter(n=>n.pilot&&n.t==='survivor').length===1&&j.escort===(j.found===2):!j.escort)&&
  j.nodes.every(n=>!n.stash||['wood','stone','food'].includes(n.t)&&Number.isInteger(n.homeCell)&&n.homeCell>=0&&n.homeCell<6&&
   (n.spentBefore===undefined||n.spentBefore===false||n.spentBefore===true&&n.done))&&
  j.nodes.filter(n=>n.role==='lord'&&enemy(n)&&n.beast?.boss>=0).length===1&&j.nodes.every(n=>enemy(n)?bestiaryValid(n)&&n.beast.region===j.expanse&&n.beast.tier===j.tier:true);
}
function validFieldProgress(j){
 const job=regions23[j.expanse].job;
 if(j.ordered!==['tracks','shelter','stars','seals','rescue'].includes(job))return false;
 if(j.cleared&&(!j.nodes.some(n=>n.role==='lord'&&n.done)||j.found!==3))return false;
 if(job==='hunt'){
  const killed=j.nodes.filter(n=>n.role==='guard'&&n.done).length;
  // Version 2.4 could save the killing blow one tick before updating the count.
  return j.found===killed||j.found===killed-1;
 }
 if(job==='mirror'&&!j.nodes.filter(n=>n.site!=null).every(n=>Number.isInteger(n.turn)&&[1,2,3].includes(n.angle)&&n.turn>=0&&n.turn<=n.angle&&!!n.done===(n.angle===n.turn)))return false;
 return j.nodes.filter(n=>n.site!=null&&n.done).length===j.found;
}
function expanseMove(n,dx,dz,step){
 const l=Math.hypot(dx,dz);if(l<.001)return;
 const j=state.journey,scale=Math.min(1,step*(n===j&&j.land42?.boon===0?1.15:1)/l),count=Math.max(1,Math.ceil(l*scale/.28));
 n.face=Math.atan2(dx,dz);n.walk=false;
 const ground=j.deep6?.below?caves6(j).grid:j.grid;
 const open=(x,z)=>ground[fieldCell(x,z)]>0;
 // Probe only ahead so heroes saved against an old tile edge can still back out.
 const inset=n===j?.38:0,frontX=Math.sign(dx)*inset,frontZ=Math.sign(dz)*inset;
 const inward=(from,to)=>Math.abs(to-Math.round(from/fieldScale)*fieldScale)<Math.abs(from-Math.round(from/fieldScale)*fieldScale);
 for(let i=0;i<count;i++){
  const x=n.x+dx*scale/count,z=n.z+dz*scale/count;
  if(dx&&(inward(n.x,x)||open(x+frontX,n.z-inset)&&open(x+frontX,n.z+inset))){n.x=x;n.walk=true}
  if(dz&&(inward(n.z,z)||open(n.x-inset,z+frontZ)&&open(n.x+inset,z+frontZ))){n.z=z;n.walk=true}
 }
}
// A tapped destination follows reachable ground. Direct stick movement stays analog.
function followField(j,t,step){
 const end=fieldCell(t.x,t.z),start=fieldCell(j.x,j.z);
 const ground=j.deep6?.below?caves6(j).grid:j.grid;
 if(!ground[end]||t.done){goal=null;return}
 // Keep a detour until we cross into its cell. Switching back on a sliver
 // of sight can oscillate forever against a corner narrower than our feet.
 const reroute=goal.end!==end||goal.start!==start;
 if((reroute||start===end)&&bestiarySight(j,t)){
  expanseMove(j,t.x-j.x,t.z-j.z,step);
  if(j.walk)return;
  if(start===end){goal=null;return}
 }
 if(reroute){
  const f=fieldFlood(ground,end);
  const next=adj23(start).find(k=>f.dist[k]===f.dist[start]-1);
  if(next==null){goal=null;return}
  goal.start=start;goal.end=end;goal.waypoint=fieldPoint(next);
 }
 const w=goal.waypoint;expanseMove(j,w.x-j.x,w.z-j.z,step);
}
function surveyField(j){
 if(j.deep6?.below)return surveyDeep6(j);
 const r=sight(j),span=Math.ceil(r/fieldScale);
 for(let z=Math.round(j.z/fieldScale)-span;z<=Math.round(j.z/fieldScale)+span;z++)for(let x=Math.round(j.x/fieldScale)-span;x<=Math.round(j.x/fieldScale)+span;x++){
  const k=fieldId(x,z);
  if(Math.max(Math.abs(x),Math.abs(z))<=14&&!j.fog[k]&&Math.hypot(x*fieldScale-j.x,z*fieldScale-j.z)<=r&&
   (!j.grid[k]||bestiarySight(j,fieldPoint(k))))j.fog[k]=1;
 }
 for(const n of j.nodes)if(inSight(j,n))n.seen=true;
}


function activeField(j,n){
 if(j.deep6?.below)return false;
 if(n.done)return false;
 if(n.role==='lord')return j.found>=3;
 if(n.pilot)return j.escort;
 if(n.site!=null&&j.ordered)return n.site===j.found;
 return true;
}
function fieldVision(j){
 if(j.deep6?.below)return 8.5;
 const p=regions23[j.expanse].art;
 if(j.watch13?.rule===0)return 7+3*Math.sin(j.clock*.6);
 return (j.common190?1.5:0)+(j.sight189||0)+(j.found>0&&typeof guildGift13==='function'&&guildGift13(state,3)?2:0)+(typeof bondPower13==='function'&&state?.journey===j?bondPower13(state,2):0)+(j.deep6?.delivered>=0&&j.deep6.cargo===2?2:0)+(j.season5?seasonSight5(j.season5):0)+(j.front43?.spent&&j.front43.mode===3?3:0)+(j.land42?.boon===1?2:0)+.75*bellRank(state,0)+.5*relicBonus(state,'vision')+(({haunt:5.7+j.found*1.3,ice:6.5+Math.sin(j.clock*.32)*1.6,sand:7+2.4*Math.sin(j.clock*.38),mine:6,tomb:5.8,grass:11,giant:10,curse:6+j.found,cloud:10})[p]||8.4);
}
function fieldGoal(j){
 if(j.cleared)return j.commission?'Contract secured':j.run?'Region secured':'Relic secured';
 if(j.found===3)return j.nodes.find(n=>n.role==='lord').heroName;
 return regions23[j.expanse].title+' · '+j.found+'/3';
}
function fieldHead(j){
 if(j.deep6?.below)return btn('status',icon('map')+'<div><strong>Cargo · <b id="load6">'+(3-j.deep6.damage)+'</b>/3</strong><span id="taskLine"></span></div>','area roomName fieldTag','Cave map')+btn('status','<canvas id="radar" width="180" height="180"></canvas>','radar','Cave map');
 return btn('status',icon(regions23[j.expanse].pic)+'<div><strong>'+(j.under43?halls43[j.expanse][0]:regions23[j.expanse].name)+' · '+j.tier+'</strong><span id="taskLine"></span></div>','area roomName fieldTag','Field map')+
 btn('status','<canvas id="radar" width="180" height="180"></canvas>','radar','Explored ground');
}
function fieldControls(j,n,act){
 if(j.deep6?.below)return underControls6(j,act);
 const door=!n&&j.deep6?deepDoor6(j):-1;
 const crossing=j.land42&&j.land42.boon<0&&terrain42(j).gates.find(g=>dist(j,g.point)<5.7);
 const side=j.front43&&!n?frontPrompt43(j):null;
 const seasonal=j.season5&&!n&&seasonHint5(j);
 const local=!n&&!j.mission8?.fuse&&typeof storyAction10==='function'?storyAction10(j):null;
 const message=(j.deep6?.storm?.time?storms6[j.deep6.storm.kind]:null)||combatCue(j)||(j.march190&&marchHint190(j))||(j.road179&&roadHint179(j))||(typeof witnessHint189==='function'&&witnessHint189(state,j))||(j.relief189&&reliefHint189(j))||(j.pact172&&pactHint172(j,state))||(j.watch13&&watchHint13(j))||(j.survey13&&workHint13(state,j))||local?.hint||(typeof caseAim11==='function'&&caseAim11(j))||(door>=0?settlements6[j.expanse][door]:null)||(side?.label&&side.hint)||seasonal?.hint||side?.hint||(j.cleared?secured41(j):crossing?'Cross · '+landBoons42[crossing.boon][1]:fieldGoal(j));
 if($('taskLine').textContent!==message)$('taskLine').textContent=message;
 const job=regions23[j.expanse].job;
 const verb=n?.site!=null?({tracks:'Trace',fires:'Light',shelter:'Warm',vents:'Seal',stars:'Read',cleanse:'Cleanse',rescue:['Light','Rescue','Dock'][n.site],ore:'Mine',mirror:'Turn',seals:'Unseal',siege:'Take',sluice:'Drain'})[job]:n?'Gather':'Search';
 const label=enemy(n||{})?'Strike':!n&&j.land42&&nearSecret42(j)?'Unearth':side?.label||seasonal?.label||(door>=0?'Visit':verb);
 const handled9=typeof fieldHUD9==='function'&&fieldHUD9(j,n,act);
 if(!handled9&&local){
  if(act.dataset.mode!==local.label){
   act.dataset.mode=local.label;act.innerHTML=icon(local.pic)+local.label;act.setAttribute('aria-label',local.label);
  }
 }else if(!handled9&&act.dataset.mode!==label){
  const pic=label==='Strike'?'sword':label==='Unearth'?'chest':n?.stash?'axe':n?'build':'search';
  act.dataset.mode=label;act.innerHTML=(side?.label===label?frontIcon43(j.front43.mode):seasonal?.label===label?icon(visits5[j.season5.kind][3]):icon(pic))+label;
  act.setAttribute('aria-label',label);
 }
 const t=Math.floor(6*j.clock);
 if($('radar').dataset.stamp!==String(t)){$('radar').dataset.stamp=t;fieldRadar($('radar'),j,true)}
 captureVitals(j);
}
function fieldRadar(el,j,local=false){paintChart(el,j,local);if(j.road179)chartRoad179(el,j,local);if(j.march190)marchChart190(el,j,local);if(j.relief189)reliefChart189(el,j,local);if(typeof digChart190==='function')digChart190(el,j,local)}
function fieldMap(j){
 if(j.deep6?.below)return deepMap6(j);
 const a=regions23[j.expanse];
 panel(j.under43?halls43[j.expanse][0]:a.name,'map','<div class="tierLine">'+(typeof following11==='function'&&following11(j)?tales11[j.expanse][0]:fieldGoal(j))+'<b>'+exploration(j)+'%</b></div>'+(typeof taleField189==='function'?taleField189(state,j):'')+(j.march190?marchCard190(j):'')+(j.road179?roadCard179(j):'')+(j.relief189?reliefCard189(state,j):'')+adventureChart(j)+(typeof legendPreview219==='function'?legendPreview219(state,j):'')+(typeof digCard190==='function'?digCard190(state,j):'')+(j.pact172?pactCard172(state,j):'')+(typeof surveyCard13==='function'?surveyCard13(state,j):'')+(typeof lampCard11==='function'?lampCard11(state,j):'')+(typeof storyMap10==='function'?storyMap10(j):'')+(j.land42?'<details class="fieldOptions15"><summary>Local trails · Crossings & rewards</summary>'+atlasCrossings42(j)+'</details>':'')+'<div class="kit">'+icon(a.pic)+a.gift+' · '+relicEffect(j.expanse)+icon('sword')+j.kills+'</div>'+lootMark41(j)+prices(j.loot)+cta('close','Resume'),false);
 bindAdventureChart(j);
 if(j.road179)chartRoad179(modal.querySelector('.chartView canvas'),j,false);
 if(j.march190)marchChart190(modal.querySelector('.chartView canvas'),j,false);
 if(j.relief189)reliefChart189(modal.querySelector('.chartView canvas'),j);
 if(typeof digChart190==='function')digChart190(modal.querySelector('.chartView canvas'),j,false);
}
function useField(j,n){
 if(!n){
  if(typeof useStory10==='function'&&useStory10(j))return;
  if(j.land42&&unearth42(j))return;
  if(j.cleared)return action('leave');
  const goals=j.nodes.filter(q=>activeField(j,q)&&(q.site!=null||q.role));
  const start=fieldCell(j.x,j.z),{dist}=fieldFlood(j.grid,start);
  let k=goals.map(q=>fieldCell(q.x,q.z)).sort((x,y)=>dist[x]-dist[y])[0];
  if(k==null)return;
  const range=dist[k];
  while(dist[k]>2)k=adj23(k).find(t=>dist[t]===dist[k]-1);
  const p=fieldPoint(k);
  j.echo={x:p.x,z:p.z,until:j.clock+3};
  return toast((range>12?'Far':range>5?'Near':'Close')+' · '+heading(j,p));
 }
 if(j!==state.journey||j.road||!j.nodes.includes(n)||j.hp<=0||dist(j,n)>2.15||!inSight(j,n))return;
 if(n.stash){
  const amount=2+relicBonus(state,n.t)+j.tier+(j.seed+n.homeCell)%3+(j.front43?.spent&&j.front43.mode===2?2:0);
  if(typeof guildGift13==='function'&&guildGift13(state,0)&&!j.nodes.some(q=>q.stash&&q.done&&!q.spentBefore))j.hp=Math.min(health(state),j.hp+12);
  useSupplies(state,fieldStore(j),{stock:'cache-'+n.homeCell});
  loot(state,{[n.t]:amount},3);n.done=true;pop(n,'+'+amount);
  if(typeof lampCheck11==='function')lampCheck11(state,j);
 }else if(n.site!=null&&activeField(j,n)){
  const meta=regions23[j.expanse];
  if(meta.job==='mirror'){
   n.turn++;if(n.turn<n.angle){toast('Align '+['↑','→','↓','←'][n.angle]+' · '+['↑','→','↓','←'][n.turn]);soundCue('gear');save();return}
  }
  if(meta.job==='rescue'&&n.site===1)j.escort=true;
  if(meta.job==='rescue'&&n.site===2){
   const p=j.nodes.find(o=>o.pilot);
   if(dist(j,p)>3.3||!bestiarySight(j,p))return toast('Wait for your companion');
   j.escort=false;
  }
  n.done=true;j.found++;j.hp=Math.min(health(state),j.hp+10+4*j.tier);
  if(['cleanse','sluice','vents'].includes(meta.job))j.hazards.splice(0,Math.ceil(j.hazards.length/(4-j.found)));
  if(meta.job==='siege')for(const q of j.nodes)if(enemy(q)&&!q.done&&dist(n,q)<10)q.beast.alarm=6;
  if(typeof lampCheck11==='function')lampCheck11(state,j);
  toast(fieldGoal(j));soundCue('gear');
 }
 save();makePins();fieldHUD();
}
function updateField(j,dt){
 j.clock+=dt;
 if(j.deep6?.below)return stepDeep6(j,dt);
 if(j.march190)tickMarch190(j,dt);
 if(j.road179)tickRoad179(j,dt);
 if(j.relief189)tickRelief189(j,dt);
 if(j.aid189&&j.hit>0&&j.hp>0){j.hp=Math.min(health(state),j.hp+j.aid189);delete j.aid189}
 if(j.watch13)tickWatch13(j);
 if(j.pact172)tickPact172(state,j,dt);
 if(j.survey13)tickWorks13(state,j,dt);
 if(j.well10&&typeof tickStory10==='function')tickStory10(state);
 if(j.deep6?.storm?.time)tickStorm6(state,j,dt);
 if(j.land42)chooseCrossing42(j);
 if(j.expanse===14&&j.found===2&&typeof lampCheck11==='function'&&!j.lit11&&Math.floor((j.clock-dt)*3)!==Math.floor(j.clock*3))lampCheck11(state,j);
 if(j.front43)frontTick43(j);
 if(j.escort){
  const p=j.nodes.find(n=>n.pilot);
  p.walk=false;
  if(dist(p,j)>1.6||!bestiarySight(j,p)){
   const here=fieldCell(p.x,p.z),end=fieldCell(j.x,j.z);
   if(here!==end){
    if(p.dest!==end||p.from!==here){
     const f=fieldFlood(j.grid,end);
     p.next=adj23(here).find(k=>f.dist[k]===f.dist[here]-1);p.dest=end;p.from=here;
    }
    if(p.next!=null){const v=fieldPoint(p.next);expanseMove(p,v.x-p.x,v.z-p.z,dt*3.9)}
   }else expanseMove(p,j.x-p.x,j.z-p.z,dt*4);
  }
 }
 if(!j.cleared)resolveField(state);
 const hazard=!j.cleared&&j.hazards.includes(fieldCell(j.x,j.z));
 if(hazard&&!(j.immune>0)&&!(j.recoverAt>j.clock)){
  const shield=(!j.under43&&state.landmarks179?.[j.expanse]||0)+(!j.under43&&state.chronicle190?.lands[j.expanse]===2?2:0);
  const loss=Math.min(j.hp,Math.max(1,(1+j.tier)*(j.land42?.boon===2?1:2)-shield));j.hp-=loss;if(!j.hp)j.lastBlow={name:'Hazardous terrain',icon:'map',damage:loss};j.recoverAt=j.clock+1.25;pop(j,'-'+loss);soundCue('hurt');
 }
 surveyField(j);
}
function resolveField(s){
 const j=s.journey,meta=regions23[j.expanse];
 if(j.cleared)return;
 if(meta.job==='hunt')j.found=j.nodes.filter(n=>n.role==='guard'&&n.done).length;
 if(j.found===3&&j.nodes.find(n=>n.role==='lord')?.done&&j.hp>0){
  j.cleared=true;if(j.march190?.job===7)j.march190.done=true;restock(s,fieldStore(j));
  const wins=s.outlands??=Array(20).fill(0);wins[j.expanse]++;
  const bonus=2+j.tier+(j.expanse%3);
  const award=cost(0,0,0,bonus+2*relicBonus(s,'gold')+Math.floor(j.seed%7));
  award[goods[j.expanse%4]]+=bonus*2;
  if(!j.under43&&s.reaches189?.[j.expanse]?.links[2]===3)award.gold+=2;
  loot(s,award,25*j.tier);
  j.steelEarned=j.tier+(j.run===0?1:0);s.steel+=j.steelEarned;
  j.ore=j.tier;j.insight=j.run?1:3;s.domain.ore+=j.ore;s.domain.ink+=j.insight;
  if(typeof lampCheck11==='function')lampCheck11(s,j);
  if(j.commission)completeCommission(s,j);
  if(j.under43)vaultPay43(s,j);
  if(j.season5)bankSeason5(s,j);
  if(j.deep6)supplyLine6(s,j);
  const medal=typeof awardSchool7==='function'?awardSchool7(s,j):'';
  if(j.front43?.done)payFront43(s,j);
  recordDeed(s,meta.name+' · '+meta.gift);save();fanfare();
  toast((medal?medal+' · ':'')+(j.run?meta.name:meta.gift+' '+relicEffect(j.expanse))+' · +'+j.steelEarned+' steel');
 }
}


function fieldLandmark(g,r,x,z,s,rand){
 const {art,leaf,accent}=r;
 const rock=(dx,y,dz,w,h,c=leaf)=>blob(g,c,x+dx*s,y*s,z+dz*s,w*s,h*s,w*.82*s);
 const block=(dx,y,dz,w,h,d,c=leaf)=>box3(g,c,x+dx*s,y*s,z+dz*s,w*s,h*s,d*s);
 const shaft=(dx,y,dz,r,h,c=leaf)=>post(g,c,x+dx*s,y*s,z+dz*s,r*s,h*s);
 const peak=(dx,y,dz,r,h,c=leaf)=>cone(g,c,x+dx*s,y*s,z+dz*s,r*s,h*s);
 const h=.65+rand()*.55;
 switch(art){
 case 'pine':case 'giant':case 'haunt':
  shaft(0,.6,0,.14,1.45,0x623d30);
  if(art==='pine'){peak(0,1.1,0,.86,1.75);peak(0,1.83,0,.58,1.45,0x4b9147)}
  else for(let d=-1;d<=1;d++){block(.27*d,1.26,0,.17,1,.2,0x624532).rotation.z=-d*.65;rock(.5*d,1.86-.4*Math.abs(d),0,.68,h);if(art==='haunt')rock(.47*d,1,.31,.072,.1,accent)}
  break;
 case 'sand':case 'ice':case 'lava':case 'prism':
  for(let d=-1;d<=1;d++){
   const height=(d?1.25:2.2)*h;
   if(art==='prism')piece3(g,floretGeo,d?leaf:accent,x+d*.45*s,height*s*.46,z,.47*s,height*s*.59,.43*s).rotation.z=-d*.35;
   else if(art==='sand')rock(.44*d,height*.18,0,.55,height*.36,d?leaf:0xc88142);
   else{peak(.47*d,height/2,0,.7,height);peak(.47*d,height*.87,0,.25,height*.32,art==='ice'?0xf4ffff:accent)}
  }break;
 case 'cloud':case 'reef':case 'rose':case 'grass':case 'reed':
  rock(0,.16,0,.72,.31);
  for(let k=0;k<5;k++){
   const a=rand()*6.28,xx=.48*Math.cos(a),zz=.48*Math.sin(a);
   if(art==='cloud'){rock(xx,.44,zz,.52,.42,0xf4fbff);continue}
   peak(xx,.53,zz,.12,h,leaf).rotation.z=xx;
   rock(xx,.91*h,zz,.15,.16,accent);
  }break;
 case 'camp':case 'war':
  peak(0,.5,0,1,1.25,art==='war'?leaf:accent);block(0,.37,.6,.4,.64,.12,0x402429);
  shaft(.62,.94,0,.05,2,0x543629);block(.9,1.7,0,.6,.36,.06,accent);break;
 case 'mine':
  for(const d of [-1,1])block(d*.53,.64,0,.19,1.56,.24,0x573925);
  block(0,1.47,0,1.72,.26,.27,0x764e35);rock(0,.31,0,.81,.68);rock(.48,1.17,.22,.12,.21,accent);break;
 case 'tomb':case 'temple':case 'curse':
  block(0,.16,0,1.2,.3,1.2);shaft(0,.95,0,.36,1.6);block(0,1.84,0,.94,.23,.94);
  if(art==='tomb')block(0,1.2,0,1.55,.19,.32,accent);
  else peak(0,2.22,0,.44,.76,accent);
  break;
 default:
  block(0,.75,0,1.55,1.55,1.3);
  for(const d of [-1,0,1])block(d*.58,1.63,0,.34,.34,1.35);
  block(0,.9,.672,.16,.42,.06,0x2a2734);
  if(art==='ruin')block(0,1.68,0,1.94,.29,1.6,accent).rotation.z=.31;
 }
}
function expanseTerrain(j){
 if(j.deep6?.below)return caveScene6(j);
 const r=regions23[j.expanse],rand=roll23(j.seed),size=fieldScale;
 const u=veilMat.uniforms;u.base.value.set(r.water).multiplyScalar(.38);u.light.value.set(r.ground).multiplyScalar(.34);sun.color.set(0xfff3d8);root3.add(veil);
 const markers=[],landscape=j.land42?makeLandscape42(j,r,rand):null;
 let chunks=[];
 if(!landscape){
 const tiles=new T.Group(),cells=new Map();
 box3(tiles,r.water,0,-.53,0,100,.36,100);
 for(let k=0;k<841;k++){
  const {x,z}=fieldPoint(k),walk=j.grid[k],near=adj23(k).some(i=>j.grid[i]),h=rand();
  if(!walk&&!near)continue;
  const cell=Math.floor((x+36)/12)+Math.floor((z+36)/12)*7;
  if(!cells.has(cell))cells.set(cell,new T.Group());
  const g=cells.get(cell);
  if(!walk){
   if(['lava','reef','cloud','temple','reed'].includes(r.art)&&h<.66){
    box3(g,r.accent,x,-.335,z,.85,.023,.081);continue;
   }
   if(['pine','giant','haunt','grass','rose'].includes(r.art)){
    blob(g,r.leaf,x,-.34,z,1.37,.48,1.37);
    // Keep crowns behind the walkable edge and below the camera's view of the hero.
    fieldLandmark(g,r,x-.4,z+.29,.39+rand()*.19,rand);
    fieldLandmark(g,r,x+.3,z-.43,.54+rand()*.16,rand);
   }else fieldLandmark(g,r,x,z,.65+h*.24,rand);
   continue;
  }
  if(walk===2){
   for(let q=-2;q<=2;q++)box3(g,q%2?0x996235:0xc28a4f,x+q*.49,-.09,z,.46,.21,2.48);
  }else{
   const tone=new T.Color(r.ground).multiplyScalar(.96+Math.floor(h*4)*.025).getHex();
   box3(g,tone,x,-.31,z,size+.01,.62,size+.01);
   if(h>.31){
     const px=x+rand()*1.75-.875,pz=z+rand()*1.75-.875;
     const bush=['pine','grass','reed','haunt','rose','giant','camp'].includes(r.art);
     for(let q=-1;q<=1;q++){
      const tuft=cone(g,q===0&&h>.83?r.accent:r.leaf,px+q*.12,.071,pz+q*.049,.066+rand()*.051,bush?.2+rand()*.24:.115);
      tuft.rotation.z=-q*.48;
     }
    }
    if(h<.48){
     const tint=new T.Color(tone).multiplyScalar(.84).getHex();
     post(g,tint,x+rand()-.5,.003,z+rand()-.5,.18+rand()*.44,.01);
    }
   if(h<.22)fieldLandmark(g,r,x-.85,z-.88,.18+rand()*.18,rand);
  }
 }
 root3.add(bake(tiles,false));
 chunks=Array.from(cells.values(),g=>{const m=bake(g,false);root3.add(m);m.geometry.computeBoundingSphere();return m});
 }
 for(const k of j.hazards){
  const a=new T.Group(),{x,z}=fieldPoint(k);
  for(let q=0;q<9;q++)cone(a,q%2?0xff4925:r.accent,x+.71*Math.cos(q*.698),.1,z+.71*Math.sin(q*.698),.11,.32);
  const obj=bake(a,false);markers.push({obj,k,y:j.land42?landRise42(j,{x,z}):0});root3.add(obj);
 }
 const signs=[];
 for(const n of j.nodes)if(n.site!=null){
  const sigil=new T.Group();
  if(r.job==='mirror'){
   box3(sigil,0xffde91,0,0,-.53,.13,.08,1.1);
   cone(sigil,0xffe8ba,0,0,-1.02,.22,.56).rotation.x=-Math.PI/2;
  }else{
   for(let l=0;l<4;l++)piece3(sigil,floretGeo,l%2?r.accent:0xffe7a5,Math.sin(1.57*l)*.35,0,Math.cos(1.57*l)*.35,.072,.14,.072);
  }
  const obj=bake(sigil,false);root3.add(obj);
  const fire=n.t==='beacon'&&r.job!=='siege'?wildProp({t:'lit'}):null;
  if(fire){
   fire.name='kindled';fire.visible=false;fire.position.set(n.x,j.land42?landRise42(j,n):0,n.z);
   fire.scale.setScalar(.82);root3.add(fire);
  }
  signs.push({n,obj,fire});
 }
 const marchVisual=!j.under43&&typeof marchScene190==='function'&&marchScene190(state,j);
 const digVisual=typeof digVisual190==='function'&&digVisual190(state,j);
 const reliefVisual=!j.under43&&typeof reliefScene189==='function'&&reliefScene189(state,j);
 const roadVisual=!j.under43&&typeof terrain179==='function'&&terrain179(state,j);
 const trail=new T.Group();for(let d=-1;d<=1;d++)cone(trail,0xffdd73,d*.24,.27,0,.115,.49).rotation.z=d*.54;
 const guide=bake(trail,false);root3.add(guide);
 return t=>{
  if(landscape)landscape(t);
  if(roadVisual)roadVisual(t);
  if(marchVisual)marchVisual(t);
  if(reliefVisual)reliefVisual(t);
  if(digVisual)digVisual(t);
  for(const c of chunks){const b=c.geometry.boundingSphere;c.visible=Math.hypot(b.center.x-j.x,b.center.z-j.z)<b.radius+12}
  for(const {obj,k,y} of markers){obj.visible=!j.cleared&&j.hazards.includes(k);obj.position.y=y+.08*Math.sin(t*5)}
  for(const {obj,n,fire} of signs){
   obj.visible=dist(n,j)<sight(j)&&(n.done||activeField(j,n))&&bestiarySight(j,n);
   if(fire)fire.visible=obj.visible&&!!n.done;
   if(!obj.visible)continue;
   obj.position.set(n.x,(j.land42?landRise42(j,n):0)+(fire?.visible?2.95:n.done?.42:2.5)+.14*Math.sin(t*3+n.site),n.z);
   obj.rotation.y=r.job==='mirror'?-n.turn*Math.PI/2:t*(n.done?.62:1.7);
   obj.scale.setScalar(n.done?.65:1);
  }
  guide.visible=!!j.echo&&j.echo.until>j.clock;
  if(guide.visible)guide.position.set(j.echo.x,(j.land42?landRise42(j,j.echo):0)+.3+Math.sin(t*6)*.18,j.echo.z);
  veilTick(j,t);
 };
}

