'use strict';
const wildRegions={
 wood:{name:'Gloamwood',story:'Where the lanterns sleep',pic:'gem',gift:'Heartwood',motto:'Gather three lost lights. Follow the white stag.',intro:'A woodcutter heard his daughter singing in three places at once. The old trees have caught her voice. Call the blue lights, then follow the white stag to the tree that holds them.',goods:'wood',reward:cost(31,7,5,6)},
 coast:{name:'Windward Reach',story:'The last crossing',pic:'fire',gift:'Tideglass',motto:'Light the signal fires. Bring a castaway home.',intro:'The last ferry broke on the shoal. A fisher is still waiting on the wreck. Light the three signal fires, then lead the fisher back to the southern landing. A sea squall rolls in and out. Firelight cuts through it.',goods:'food',reward:cost(9,11,22,7)},
 dunes:{name:'Saffron Wastes',story:'The stolen noon',pic:'crown',gift:'Sunstone',motto:'Unearth the lost sky chart. Restore the orrery.',intro:'The sun has stopped over a buried city. Three shards of an old star chart survive in the sand. Collect them, examine the colored pillars and set the rings of the bronze sky machine.',goods:'stone',reward:cost(8,30,5,8)}
};
const wildProps={
 wisp:['Lost light','Call','fire',1.5],treeheart:['Heart tree','Unbind','wood',3.2],stag:['White stag','Follow','helm',2.1],
 beacon:['Signal fire','Light','fire',2.5],lit:['Safe fire','Rest','fire',2.6],wreck:['Shipwreck','Rescue','heart',2.5],
 survivor:['Fisher','Guide','heart',1.45],relic:['Chart shard','Dig','quest',1.08],
 obelisk:['Pillar','Read','quest',2.7],orrery:['Orrery','Align','crown',2.55],landing:['Landing','Return','map',1.12]
};
const wildKeys=Object.keys(wildRegions);

// New journeys use their own progress, so returning explorers still earn the three founding keepsakes.
const frontierBooks={
 frost:['Frostmere','The lantern chain','fire','Rime lens','Keep the pass lit through a blizzard.',
  'A convoy is lost in the whiteout. Each fire restores 12 health and pushes the blizzard back.',
  'Your three lanterns lead the mule train out of the ice.',cost(20,26,12,10),
  [['beacon',-5,8,'Light the pass'],['beacon',-12,-3,'Light the switchback'],['beacon',1,-12,'Light the icefield'],['landing',13,-4,'Signal the convoy']]],
 ember:['Emberfall','Breath of the forge','stone','Glass lens','Carry two cooling stones to a fiery seam.',
  'The smiths have abandoned their foundry. Dig out cooling stones before the vents fill with ash.',
  'The seam crusts over. A ribbon of black glass forms in the steam.',cost(12,38,10,12),
  [['relic',9,6,'Dig a cooling stone'],['relic',-12,2,'Recover the second'],['obelisk',-5,-11,'Cool the seam'],['wolf',7,-8,'Kill the cinder wolf'],['orrery',12,-13,'Seal the vent']]],
 marsh:['The Sunken March','A bell below water','heart','Reed lens','Guide the ferryman through shifting fog.',
  'A drowned chapel still rings at sunset. Call the ferryman with a marsh light. Stay close once he joins you to hold back the mist.',
  'The ferryman docks at the chapel steps. He has carried its bell home.',cost(19,9,31,11),
  [['wisp',-7,8,'Call the marsh light'],['wreck',-14,-7,'Rescue the ferryman'],['beacon',4,-11,'Light his route'],['landing',13,5,'Guide him home']]],
 peaks:['Whispering Peaks','The north wind','map','Cloud lens','Read the wind markers on the high ridges.',
  'Read the three vanes above the climbing paths. The higher you climb, the farther you see.',
  'The wind turns. The pass opens to your scouts.',cost(26,27,5,14),
  [['obelisk',-12,6,'Read the low vane'],['obelisk',8,0,'Read the saddle'],['obelisk',-6,-8,'Read the ridge'],['landing',12,-14,'Mark the summit']]],
 hollow:['The Hollow Kingdom','The sleeping wheel','gem','Echo lens','Wake the machinery in the caves.',
  'The underground wheel has lost its sparks. Carry each spark to its matching socket. Every lit socket opens the darkness.',
  'The wheel starts again and water rises in the wells above.',cost(12,34,9,17),
  [['wisp',7,8,'Catch a spark'],['beacon',13,-4,'Charge the east socket'],['wisp',-6,-12,'Catch a spark'],['beacon',-13,-3,'Charge the west socket'],['orrery',0,1,'Turn the wheel']]],
 thorn:['Thornwild','Hunt of the briar twins','wolf','Briar lens','Follow a ghost trail to two predators.',
  'Two beasts share one trail. Call the guiding lights and strike before the canopy darkens.',
  'The orchard keepers gather beneath the old tree for the first time in years.',cost(31,12,23,10),
  [['wisp',3,7,'Find the first trail'],['wolf',-9,3,'Hunt the briar wolf'],['wisp',-12,-9,'Find the second trail'],['boar',6,-12,'Hunt the tusker'],['treeheart',13,2,'Free the orchard']]],
 isles:['The Shattered Isles','Salt and silver','wood','Tidal lens','Recover cargo before crossing at low tide.',
  'Find the manifests lost at two wrecks. Paddle the shallows or walk the planks. At the landing, watch the tide marker and cross when the water falls.',
  'The merchants reclaim their silver and give your fleet a safe chart.',cost(30,14,17,20),
  [['wreck',-11,4,'Search the keels'],['relic',-6,-9,'Dig up the first log'],['wreck',12,-10,'Search the flagship'],['relic',10,2,'Dig up the second log'],['landing',2,14,'Cross at low tide']]],
 ash:['Ashen Dominion','A quiet rebellion','sword','Ember lens','Break the blockade at two guard posts.',
  'The army marches under cover of smoke. Remove the sentries and light both warning fires to expose their camps.',
  'The town sees your signal in time. The gates hold until dawn.',cost(19,31,8,24),
  [['boar',-8,5,'Break the outpost'],['beacon',-12,-2,'Light the west pyre'],['wolf',3,-8,'Clear the ridge'],['beacon',13,-10,'Light the east pyre'],['landing',11,7,'Rally the guard']]],
 veil:['The Veiled Crown','The name in the mirror','crown','Royal lens','Recover a lost name from a moving veil.',
  'Three mirrored stones hide a promise. Read them in the order the light reveals, defeat their keeper and return the crown.',
  'Seven generations have spoken that promise. Today the valley hears it again.',cost(27,27,19,25),
  [['obelisk',8,9,'Read the first name'],['wisp',-5,2,'Call the witness'],['obelisk',-13,-11,'Read the second name'],['boar',2,-7,'Hunt the keeper'],['obelisk',13,-5,'Read the last name'],['orrery',1,-14,'Return the name']]]
};
const frontierKeys=Object.keys(frontierBooks),allWildKeys=wildKeys.concat(frontierKeys);
for(const [i,key] of frontierKeys.entries()){
 const [name,story,pic,gift,motto,intro,ending,reward,route]=frontierBooks[key];
 wildRegions[key]={name,story,pic,gift,motto,intro,ending,reward,route,region:i+3};
}
const frontierCount=s=>frontierKeys.filter(k=>s.explorations?.[k]>0).length;
const activeFrontierStep=j=>j.nodes.find(n=>n.stage!=null&&!n.done&&n.t!=='lit');
function frontierNodes(key,run,nodes){
 const meta=wildRegions[key],mirror=run%2?-1:1;
 meta.route.forEach(([t,x,z],stage)=>{
  const mob=t==='wolf'||t==='boar',n=mob?monster(t==='boar'?1:2,x*mirror,z,false):{x:x*mirror,z,t};
  n.stage=stage;
  if(mob){
   n.damage+=meta.region*2;
   n.hp=n.max+=meta.region*16;
  }
  if(t==='obelisk')n.hue=skyHue[(stage+run)%4];
  if(key==='marsh'&&t==='wreck')nodes.push({t:'survivor',x:x*mirror,z:z+1});
  if(stage===meta.route.length-1)n.final=true;
  nodes.push(n);
 });
}
function validFrontier(j){
 const spec=wildRegions[j.wild]?.route;
 if(!spec||!Number.isInteger(j.scouts)||j.scouts<0||j.scouts>9||!Number.isSafeInteger(j.run)||j.run<0)return false;
 if(!Number.isFinite(j.x+j.z)||Math.abs(j.x)>16||Math.abs(j.z)>16)return false;
 const chain=j.nodes.filter(n=>n.stage!=null);
 if(chain.length!==spec.length||!chain.at(-1).final)return false;
 let pending=false,lit=0;
 for(const [i,n] of chain.entries()){
  const [t,x,z]=spec[i];
  if(n.stage!==i||n.t!==t&&!(t==='beacon'&&n.t==='lit')||!!n.final!==(i===chain.length-1))return false;
  if(!enemy(n)&&(n.x!==x*(j.run%2?-1:1)||n.z!==z))return false;
  if(n.t==='lit')lit++;
  if(n.done||n.t==='lit'){
   if(pending&&!enemy(n))return false;
  }else pending=true;
 }
 if(j.wild==='marsh'&&(!findNode(j,'survivor')||!!j.rescued!==!!findNode(j,'wreck').done))return false;
 return j.found===lit&&!!j.cleared===!pending;
}
function frontierSight(j){
 const add=j.scouts*.2,wind=Math.sin(j.clock*.53);
 switch(j.wild){
  case 'frost':return add+5.36+j.found*.72-1.17*wind;
  case 'ember':return add+5.2+allNodes(j,'relic').filter(n=>n.done).length*.64-.7*wind;
  case 'marsh':return add+(j.rescued&&dist(findNode(j,'survivor'),j)<3.5?8.3:5.4-.89*wind);
  case 'peaks':return add+6.8-j.z*.119;
  case 'hollow':return add+4.62+1.65*j.found;
  case 'thorn':return add+5.88+.96*Math.cos(j.x*.57+j.z*.16);
  case 'isles':return add+6.68-1.74*wind;
  case 'ash':return add+5.36+j.found*1.2-.62*wind;
  case 'veil':return add+6.37+1.48*Math.cos(.35*j.clock+j.x*.22);
 }
}
function frontierTask(j){
 const n=activeFrontierStep(j),spec=wildRegions[j.wild].route;
 if(!n)return {text:'Journey complete'};
 if(n.t==='landing'&&j.wild==='isles'&&Math.sin(j.clock*.53)>0)return {text:'High tide · Watch water',n};
 return {text:(n.stage+1)+'/'+spec.length+' · '+spec[n.stage][3],n};
}
function takeFrontier(s,n){
 const j=s.journey;
 if(n!==activeFrontierStep(j)||enemy(n))return '';
 if(n.t==='landing'&&j.wild==='isles'&&Math.sin(j.clock*.53)>0)return 'Water rising · Try at low tide';
 if(n.t==='landing'&&j.wild==='marsh'&&dist(findNode(j,'survivor'),n)>3.5)return 'Wait for the ferryman';
 if(n.t==='beacon'){n.t='lit';j.found++;if(j.wild==='frost')j.hp=Math.min(health(s),j.hp+12)}
 else n.done=true;
 if(n.t==='wreck'&&j.wild==='marsh')j.rescued=true;
 if(n.final){finishWild(s);return ''}
 return frontierTask(j).text;
}
const colorsOfSky=['Jade','Amber','Violet','Coral'];
const skyHue=[0x57f1b9,0xffba26,0xbc8bff,0xff654d];
const sigils=['Wave','Sun','Owl','Fox'];
const findNode=(j,t)=>j.nodes.find(n=>n.t===t);
const allNodes=(j,t)=>j.nodes.filter(n=>n.t===t);
// Revisit routes repeat by clear count. Leaving an attempt cannot reroll the bounty.
const quarryNames={
 wood:['Briar fang','Ashback','Pine ghost'],
 coast:['Reef tusk','Salt runner','Grey breaker'],
 dunes:['Dust mane','Amber horn','Sun stalker']
};
const fieldWeather={
 wood:['Nightfall','Fireflies','Deep mist'],
 coast:['High tide','Crosswind','Sea fog'],
 dunes:['Sandstorm','Heat haze','Twilight']
};
const trailPrey=j=>j.nodes.find(n=>n.quarry);
const huntActive=j=>!!j.hunt&&!trailPrey(j)?.done;
const huntName=j=>quarryNames[j.wild][j.hunt.kind];
const wildBound=(n,min,max)=>Math.max(min,Math.min(max,n));
function returnRoute(j){
 const offset=j.run*1.732+j.id*.87;
 const locs=[];
 // The coastline and camp stay fixed. Move leads, patrols and weather fronts.
 for(const [i,n] of j.nodes.entries()){
  if(['wisp','beacon','relic','obelisk','treeheart'].includes(n.t)||enemy(n)){
   const x=n.x,z=n.z;
   for(let step=0;step<6;step++){
    const a=offset+.61*i+step*1.05;
    const shift=n.t==='treeheart'?1.4:2.75;
    n.x=Math.round(wildBound(x+shift*Math.cos(a),-14,14)*10)/10;
    n.z=Math.round(wildBound(z+shift*Math.sin(a),-14,14)*10)/10;
    if(dist(j,n)>2.3&&j.nodes.every(v=>v===n||dist(v,n)>2.25))break;
    n.x=x;n.z=z;
   }
  }
  locs.push(n);
 }
 j.weather=(j.run-1)%3;
 if(!j.hunt)return;
 for(let trail=0;trail<4;trail++){
  // Follow a zigzag from the home shore into the den. Each clue sits clear of props.
  const sign=(j.run+j.id+trail)%2?1:-1;
  let pick=null,best=-1;
  for(let a=0;a<30;a++){
   const d=offset+2.4*a+trail;
   const p={x:Math.round(sign*(8+Math.cos(d)*5)*10)/10,z:Math.round((9-6*trail+Math.sin(d)*2.65)*10)/10};
   const gap=Math.min(dist(j,p),...locs.map(n=>dist(n,p)));
   if(gap>best){pick=p;best=gap}
  }
  if(trail===3){j.hunt.den=pick;break}
  const signpost={...pick,t:'relic',trail,openAir:true};
  locs.push(signpost);j.nodes.push(signpost);
 }
}
function flushQuarry(s){
 const j=s.journey,h=j?.hunt;
 if(!h||j.cleared||j.hp<=0||h.signs===0||trailPrey(j))return false;
 h.rushed=h.signs<3;
 const den=h.den,n=monster(j.id,den.x,den.z,true,false);
 n.openAir=true;n.quarry=true;
 if(typeof heroEnemy==='function')heroEnemy(s,n,j.id,false);
 n.heroType=j.id*6+[0,1,5][h.kind];n.heroName=huntName(j);
 n.heroElite=h.kind*6+n.heroType%6;
 n.t=n.heroType%6===1?'boar':'wolf';
 n.hp=n.max=Math.round((495+152*j.id+Math.min(j.run,10)*53)*(h.rushed?1.65:1));
 n.damage=29+4*j.id+Math.min(j.run,10)+(h.rushed?15:0);
 n.range=[2.4,2.95,2.3][h.kind];n.rest=.8;
 j.nodes.push(n);return true;
}
function validHunt(j){
 const h=j.hunt;
 if(!h)return !j.nodes.some(n=>n.quarry||n.trail!=null);
 if(!wildKeys.includes(j.wild)||!Number.isSafeInteger(j.run)||j.run<1||h.kind!==(j.run-1)%3||
  !Number.isInteger(h.signs)||h.signs<0||h.signs>3||!h.den||!Number.isFinite(h.den.x+h.den.z)||
  Math.abs(h.den.x)>14||Math.abs(h.den.z)>14||typeof h.rushed!=='boolean')return false;
 const tracks=j.nodes.filter(n=>n.trail!=null),foes=j.nodes.filter(n=>n.quarry);
 if(tracks.length!==3||!tracks.every((n,i)=>n.t==='relic'&&n.trail===i&&!!n.done===(i<h.signs)))return false;
 if(h.rushed&&(h.signs===0||h.signs===3)||foes.length!==Number(h.rushed||h.signs===3))return false;
 const n=foes[0];
 if(n&&(!enemy(n)||n.heroName!==huntName(j)||!Number.isFinite(n.hp)||n.hp<0||n.hp>n.max||!!n.done!==(n.hp===0)))return false;
 return !j.cleared||!!n?.done&&j.steelEarned===(h.rushed?5:3);
}
const sight=j=>baseSight250(j)+(j.skill250==='known'||j.skill250==='earned'?1.5:0)
 +(typeof travelling270==='function'&&typeof state!=='undefined'&&state.journey===j ? .75*travelling270(state):0);
const baseSight250=j=>{
 if(j.expanse!=null)return fieldVision(j);
 if(frontierKeys.includes(j.wild))return frontierSight(j);
 if(j.hunt&&trailPrey(j)&&huntActive(j))return 7.5;
 const shift=j.weather===undefined?0:Math.sin(.53*j.clock+j.weather*1.8);
 if(j.wild==='wood')return 6.1+.5*j.found+(j.found===3?0:shift*1.18);
 if(j.wild==='coast'){
  const safe=j.nodes.some(n=>n.t==='lit'&&dist(n,j)<=4.4);
  return safe?8.6:6.9-1.9*Math.sin(j.clock*.34)-shift*.75;
 }
 return 7+shift*1.48;
};
function wildActive(j,n){
 if(j.expanse!=null)return activeField(j,n);
 if(n.done)return false;
 if(n.trail!=null)return !!j.hunt&&!trailPrey(j)&&j.hunt.signs===n.trail;
 if(huntActive(j)&&wildProps[n.t])return false;
 if(n.stage!=null)return n.t==='lit'||enemy(n)||n===activeFrontierStep(j);
 if(n.t==='stag')return j.found===3&&!j.cleared;
 if(n.t==='treeheart')return !!j.led;
 if(n.t==='survivor')return !!j.rescued&&!j.cleared;
 return true;
}
function inSight(j,n){
 return n===j||wildActive(j,n)&&dist(j,n)<=sight(j)&&(j.expanse==null||bestiarySight(j,n));
}
function startWild(s,key,hunt=false){
 const frontier=frontierKeys.includes(key);
 if(s.journey||!allWildKeys.includes(key)||frontier&&s.chapter<2)return false;
 const id=frontier?1+wildRegions[key].region%2:wildKeys.indexOf(key);
 const run=s.explorations?.[key]||0,sign=run%2?-1:1;
 if(hunt&&(frontier||!run))return false;
 const nodes=[],add=(t,x,z,extra={})=>nodes.push({t,x,z,...extra});
 if(frontier)frontierNodes(key,run,nodes);
 else if(key==='wood'){
  add('wisp',-3*sign,9);add('wisp',10*sign,3);add('wisp',-10*sign,-3);
  add('stag',0,-5.7,{face:Math.PI});add('treeheart',9*sign,-13);
 }else if(key==='coast'){
  add('beacon',3*sign,9);add('beacon',-11*sign,2);add('beacon',-2,-10);
  add('wreck',13.7,-5.8);add('survivor',12.8,-5);add('landing',0,14.7);
 }else{
  add('relic',-3*sign,9);add('relic',10*sign,1);add('relic',-8*sign,-10);
  [[-10,4],[7,9],[12,-9],[-3,-2]].forEach(([x,z],i)=>add('obelisk',x*sign,z,{index:i,hue:skyHue[(i+run)%4]}));
  add('orrery',1,-13);
 }
 for(const [t,x,z] of [['stone',-8,11],['wood',4,5],['food',-6,1],['wood',-14,-7],['stone',4,-7],['food',12,12],['food',-12,-12],['stone',13,-13]]){
  if(nodes.every(n=>Math.hypot(n.x-x,n.z-z)>2.35))add(t,x,z);
 }
 if(!hunt&&(!frontier||!nodes.some(enemy))){
  const foe=monster(id,4.5,-2.4,false);foe.t=['wolf','boar','wolf'][id];nodes.push(foe);
 }
 for(const n of nodes)n.openAir=true;
 const pattern=[[2,0,3,1],[3,1,0,2],[0,3,1,2],[1,2,3,0]][run%4];
 const j={id,wild:key,x:0,z:12,face:Math.PI,clock:0,hp:health(s),agility:rankOf(s,'grace'),loot:cost(),xp:0,kills:0,nodes,
  startLevel:level(s),fog:Array(33).fill(0).map(()=>Array(33).fill(0)),order:[],lights:Array(5).fill(false),found:0,pattern,reading:[],code:[],run};
 if(frontier)j.scouts=frontierCount(s);
 else if(run>0){
  if(hunt)j.hunt={kind:(run-1)%3,signs:0,rushed:false};
  returnRoute(j);
 }
 markSupplies(s,j,'land',nodes);
 if(typeof openSkill250==='function')openSkill250(s,j);
 s.journey=j;s.visits++;survey(j);return true;
}
function validWild(j){
 if(j.expanse!=null)return typeof validExpanseSave==='function'&&validExpanseSave({journey:j});
 if(!j.wild)return true;
 if(!Array.isArray(j.nodes)||!Number.isSafeInteger(j.run)||j.run<0||!Number.isFinite(j.x+j.z)||Math.max(Math.abs(j.x),Math.abs(j.z))>16)return false;
 if(j.rescued&&j.wild!=='coast'&&j.wild!=='marsh')return false;
 return allWildKeys.includes(j.wild)&&Number.isInteger(j.found)&&j.found>=0&&j.found<=3&&Number.isFinite(j.clock)&&j.clock>=0&&
 (j.weather===undefined||[0,1,2].includes(j.weather))&&validHunt(j)&&
 Array.isArray(j.fog)&&j.fog.length===33&&j.fog.every(row=>Array.isArray(row)&&row.length===33&&row.every(v=>v===0||v===1))&&
 [j.pattern,j.reading,j.code].every(a=>Array.isArray(a)&&a.every(v=>Number.isInteger(v)&&v>=0&&v<=3))&&
 j.pattern.length===4&&new Set(j.pattern).size===4&&(frontierKeys.includes(j.wild)?validFrontier(j):validFounding(j));
}
function validFounding(j){
 const singleton=t=>allNodes(j,t).length===1;
 const collected=t=>{
  const nodes=allNodes(j,t).filter(n=>n.trail==null);
  return nodes.length===3&&nodes.filter(n=>n.done).length===j.found;
 };
 if(j.wild==='wood')return singleton('stag')&&singleton('treeheart')&&collected('wisp')&&(!j.led||j.found===3);
 if(j.wild==='coast')return singleton('survivor')&&singleton('wreck')&&singleton('landing')&&
  allNodes(j,'lit').length===j.found&&allNodes(j,'beacon').length===3-j.found&&(!j.rescued||j.found===3);
 const pillars=allNodes(j,'obelisk');
 return singleton('orrery')&&collected('relic')&&pillars.length===4&&pillars.every((n,i)=>n.index===i&&skyHue.includes(n.hue))&&
  new Set(pillars.map(n=>n.hue)).size===4&&[j.reading,j.code].every(a=>new Set(a).size===a.length);
}
function survey(j){
 const r=sight(j);
 if(j.scanned&&Math.abs(j.scanned.x-j.x)<.12&&Math.abs(j.scanned.z-j.z)<.12&&Math.abs(j.scanned.r-r)<.09)return;
 j.scanned={x:j.x,z:j.z,r};
 for(let z=Math.max(-16,Math.ceil(j.z-r));z<=Math.min(16,j.z+r);z++){
  const dx=Math.sqrt(Math.max(0,r*r-(j.z-z)**2));
  for(let x=Math.max(-16,Math.ceil(j.x-dx));x<=Math.min(16,j.x+dx);x++)j.fog[z+16][x+16]=1;
 }
 for(const n of j.nodes)if(inSight(j,n)&&!enemy(n))n.seen=true;
}
function updateWild(j,dt){
 if(j.expanse!=null)return updateField(j,dt);
 j.clock+=dt;
 if(j.hunt){
  const n=trailPrey(j);
  if(n&&!n.done&&!n.alert&&!n.wind){
   const a=.72*j.clock+j.hunt.kind;
   const den=j.hunt.den;
   moveTo(n,den.x+2.2*Math.sin(a)-n.x,den.z+1.65*Math.cos(2*a)-n.z,1.7*dt);
  }
 }
 for(const n of [j,...j.nodes.filter(enemy)]){
  n.x=wildBound(n.x,-16,16);n.z=wildBound(n.z,-16,16);
 }
 if(j.wild==='wood'&&j.found===3&&!j.cleared){
  const deer=findNode(j,'stag'),tree=findNode(j,'treeheart');
  deer.walk=false;
  if(!j.led&&dist(deer,j)<3.5)j.led=true;
  if(j.led&&dist(deer,j)<4.25&&dist(deer,tree)>1.3)moveTo(deer,tree.x-deer.x,tree.z-deer.z,dt*2.85);
 }
 if(j.rescued&&!j.cleared){
  const fisher=findNode(j,'survivor');fisher.walk=false;
  if(j.skill250==='open'&&j.wild==='coast'&&j.nodes.some(n=>n.t==='lit'&&dist(fisher,n)<=2.8&&dist(j,n)<=3.5)){
   j.skill250='warmed';
   if(typeof toast==='function')toast('Fisher warmed · Reach the landing');
  }
  if(dist(j,fisher)>1.15)moveTo(fisher,j.x-fisher.x,j.z-fisher.z,dt*3.8);
 }
 survey(j);
}
function wildObjective(j){
 const pending=t=>allNodes(j,t).filter(n=>!n.done&&n.trail==null).sort((a,b)=>dist(j,a)-dist(j,b))[0];
 const objective=(text,n)=>({text,n});
 if(j.cleared)return objective('Journey complete · Return home');
 if(huntActive(j)){
  const prey=trailPrey(j);
  return prey?objective(huntName(j),prey):objective('Tracks '+j.hunt.signs+'/3',j.nodes.find(n=>n.trail===j.hunt.signs));
 }
 if(frontierKeys.includes(j.wild))return frontierTask(j);
 switch(j.wild){
  case 'wood':
   if(j.found<3)return objective('Lost lights '+j.found+'/3',pending('wisp'));
   if(!j.led)return objective('Find the white stag',findNode(j,'stag'));
   if(dist(findNode(j,'stag'),j)>4.15)return objective('Return to the stag',findNode(j,'stag'));
   return objective('Follow the stag',findNode(j,'treeheart'));
  case 'coast':
   if(j.found<3)return objective('Signal fires '+j.found+'/3',pending('beacon'));
   if(!j.rescued)return objective('Find the shipwreck',findNode(j,'wreck'));
   return objective('Lead the fisher home',findNode(j,'landing'));
  case 'dunes':
   if(j.found<3)return objective('Chart shards '+j.found+'/3',pending('relic'));
   if(j.reading.length<4){
    const unread=allNodes(j,'obelisk').filter(n=>!j.reading.includes(n.index)).sort((a,b)=>dist(j,a)-dist(j,b))[0];
    return objective('Read the pillars '+j.reading.length+'/4',unread);
   }
   return objective('Align the orrery',findNode(j,'orrery'));
 }
}
function finishWild(s){
 const j=s.journey;if(j.cleared)return false;
 if(j.hunt){
  if(huntActive(j)||j.found!==3||j.hp<=0)return false;
  if(j.wild==='wood'&&(!j.led||dist(j,findNode(j,'treeheart'))>2.15||dist(findNode(j,'stag'),findNode(j,'treeheart'))>3.5))return false;
  if(j.wild==='coast'&&(!j.rescued||dist(j,findNode(j,'landing'))>2.15||dist(findNode(j,'survivor'),findNode(j,'landing'))>3.5))return false;
  if(j.wild==='dunes'&&!skyAligned(j))return false;
  j.steelEarned=j.hunt.rushed?5:3;
  s.steel=(s.steel||0)+j.steelEarned;
  if(s.domain&&typeof recordDeed==='function')recordDeed(s,huntName(j)+' · +'+j.steelEarned+' starsteel');
 }
 if(typeof earnSkill250==='function')earnSkill250(s,j);
 const meta=wildRegions[j.wild];j.cleared=true;restock(s,j);
 s.explorations??={};s.explorations[j.wild]=j.run+1;
 if(meta.route&&!j.run&&s.domain){
  s.domain.ink+=2;
  recordDeed(s,meta.name+' · '+meta.gift+' · +2 insight');
 }
 loot(s,meta.reward,j.run?40:95);return true;
}
function wildUse(s,n){
 const j=s.journey;
 if(!j?.wild||j.road||j.hp<=0||j.expanse!=null||!n||!j.nodes.includes(n)||!inSight(j,n)||dist(n,j)>2.15||j.cleared)return '';
 if(n.trail!=null){
  n.done=true;j.hunt.signs++;
  if(j.hunt.signs===3){flushQuarry(s);return huntName(j)}
  return j.hunt.signs+'/3 · Map to ambush';
 }
 if(n.stage!=null&&n.t!=='lit')return takeFrontier(s,n);
 switch(n.t){
  case 'wisp':case 'relic':case 'beacon':
   if(n.t==='beacon')n.t='lit';else n.done=true;
   j.found++;loot(s,cost(0,0,1,0),6);
   return n.t==='lit'?'Beacon alight · Fog lifts here':n.t==='wisp'?'A lost voice answers':'A chart shard fits into place';
  case 'lit':
   if(n.rested)return 'You already rested at this fire';
   if(j.hp>=health(s))return 'You are already at full health';
   const gain=Math.min(25,health(s)-j.hp);n.rested=true;j.hp+=gain;return 'Rested by the fire · +'+gain+' health';
  case 'treeheart':
   if(dist(findNode(j,'stag'),n)>3.5)return 'Lead the stag closer to the heart tree';
   if(j.led&&j.found===3)finishWild(s);
   return '';
  case 'wreck':
   if(j.found<3)return 'Light all three beacons to reach the fisher';
   if(j.rescued)return 'The landing is on the southern shore';
   j.rescued=true;return 'The fisher follows you. Lead them south.';
  case 'landing':
   if(!j.rescued)return 'The fisher is still missing';
   if(dist(findNode(j,'survivor'),n)>3.5)return 'Wait for the fisher to catch up';
   finishWild(s);return '';
  case 'obelisk':
   if(!j.reading.includes(n.index)){j.reading.push(n.index);if(j.skill250==='open'&&!j.found&&j.reading.length===4)j.skill250='read';loot(s,cost(0,3),7)}
   return sigils[n.index]+' bears the '+colorsOfSky[skyHue.indexOf(n.hue)]+' stone';
  case 'orrery':
   return j.found<3?'Recover all three chart shards':j.reading.length<4?'Read the markings on every pillar':'align';
  default:return '';
 }
}
function skyAligned(j){
 if(j?.wild!=='dunes'||j.found!==3||j.reading.length!==4||dist(j,findNode(j,'orrery'))>2.15||j.cleared)return false;
 const answer=j.pattern.map(i=>skyHue.indexOf(allNodes(j,'obelisk').find(n=>n.index===i).hue));
 return j.code.join()===answer.join();
}
function alignSky(s){
 return skyAligned(s.journey)&&finishWild(s);
}
function skyClues(j){
 const a=j.pattern.map(i=>sigils[i]);
 return [a[2]+' comes immediately after '+a[1]+'.',a[3]+' is last.',a[0]+' comes before '+a[2]+'.'];
}
function wildCanTap(j,n){
 if(j.expanse!=null)return !n.pilot&&inSight(j,n);
 if(!inSight(j,n)||n.t==='survivor'||n.t==='stag')return false;
 if(j.cleared&&wildProps[n.t])return false;
 if(n.t==='lit')return !n.rested&&j.hp<health(state);
 if(n.stage!=null)return true;
 if(n.t==='landing'&&!j.rescued||n.t==='wreck'&&j.rescued)return false;
 return true;
}
function wildRelevant(j,n){
 if(j.expanse!=null)return !n.pilot;
 if(n.stage!=null)return n.t!=='lit';
 if(n.t==='obelisk'&&j.reading.includes(n.index))return false;
 if(n.t==='lit')return false;
 if(n.t==='wreck'&&j.found<3||n.t==='orrery'&&(j.reading.length<4||j.found<3))return false;
 return true;
}
