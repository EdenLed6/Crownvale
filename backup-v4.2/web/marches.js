'use strict';
// Each completed public work leaves a second, optional logistics problem on the regional map.
const marchSites=['ford','pine','ruin','road','hill','raider','village','keep'];
const marchSigns=['≈','♣','⌂','·','▲','⚔','⚑','♛'];
const marchGoals=['Link every village','Secure both forts','Bring every caravan home','Recover three lost relics'];
const marchNext=i=>[i-6,i+6,...(i%6?[i-1]:[]),...(i%6<5?[i+1]:[])].filter(n=>n>=0&&n<36);
function marchBoard(s,id){
 const r=id>>2,k=id%4,seed=3577+id*4241;
 let z=seed;const roll=n=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return Math.floor(z/4294967296*n)};
 const tiles=Array.from({length:36},()=>roll(6));
 const ends=[roll(6),6*(1+roll(3))+5,6*(1+roll(3))];
 const goals=k===1?ends.slice(0,2):ends;
 for(const i of goals)tiles[i]=6;tiles[32]=7;
 return {id,tiles,goals,owned:[32],scouts:2+Math.min(3,lvl(s,'cartographer')),seen:[],camp:[],turn:0,
  stores:23+Math.min(7,Math.floor(sum(s,'granary')/2)+Math.floor(s.domain.known.length/30)),
  men:(k===1?10:6)+Math.min(8,Math.floor((lvl(s,'barracks')+lvl(s,'range')+lvl(s,'fortress'))/3)),
  tide:roll(3),next:0};
}
const marchComplete=m=>m.goals.every(i=>m.owned.includes(i));
const marchKnown=(m,i)=>m.seen.includes(i)||m.goals.includes(i)||m.owned.includes(i)||marchNext(i).some(n=>m.owned.includes(n));
function marchPrice(m,i){
 const t=m.tiles[i],hazard=(m.tide+m.turn)%3,guard=marchNext(i).some(n=>m.camp.includes(n));
 const bread=[hazard===0?4:2,2,1,1,3,1,1,0][t];
 const danger=guard?0:t===5?3:t===6&&m.id%4===1?4:t===4&&hazard===1?1:0;
 return [bread,danger];
}
function marchDo(m,op,i){
 if(!m||!Number.isInteger(i)||i<0||i>=36||marchComplete(m)||m.owned.includes(i))return false;
 if(op==='scout'){
  if(!m.scouts||marchKnown(m,i))return false;
  m.scouts--;m.seen=[...new Set([...m.seen,i,...marchNext(i)])];return true;
 }
 if(!marchNext(i).some(n=>m.owned.includes(n)))return false;
 const [food,men]=marchPrice(m,i),camp=op==='camp',t=m.tiles[i];
 if(!['claim','camp'].includes(op)||m.stores<food+(camp?2:0)||m.men<men)return false;
 m.stores-=food+(camp?2:0);m.men-=men;
 if(camp)m.camp.push(i);
 if(t===1)m.stores+=3;
 if(t===2)m.men+=2;
 if(t===6&&m.id%4===2)m.stores+=3;
 m.owned.push(i);m.turn++;
 return true;
}
function marchValid(s){
 const m=s.march,h=s.honors||[],idx=i=>Number.isInteger(i)&&i>=0&&i<36;
 if(!Array.isArray(h)||new Set(h).size!==h.length||!h.every(i=>Number.isInteger(i)&&i>=0&&i<48&&s.saga.books[i>>2].city.includes(i%4)))return false;
 if(!m)return true;
 if(!Number.isInteger(m.id)||m.id<0||m.id>=48||h.includes(m.id)||!s.saga.books[m.id>>2].city.includes(m.id%4))return false;
 const seed=marchBoard(s,m.id);
 return ['goals','tiles','tide'].every(k=>JSON.stringify(m[k])===JSON.stringify(seed[k]))&&
 ['stores','men','turn','scouts'].every(k=>Number.isSafeInteger(m[k])&&m[k]>=0&&m[k]<200)&&
 ['owned','seen','camp'].every(k=>Array.isArray(m[k])&&m[k].length<=36&&m[k].every(idx))&&m.owned[0]===32&&m.owned.length===m.turn+1&&
 new Set(m.owned).size===m.owned.length&&m.owned.every((i,k)=>!k||marchNext(i).some(n=>m.owned.slice(0,k).includes(n)))&&
 new Set(m.camp).size===m.camp.length&&m.camp.every(i=>i!==32&&m.owned.includes(i))&&!marchComplete(m);
}
function marchOpen(s,id){
 if(s.journey||!Number.isInteger(id)||id<0||id>=48||s.honors?.includes(id)||!s.saga.books[id>>2].city.includes(id%4))return false;
 s.march=marchBoard(s,id);return true;
}
function marchReward(s){
 const m=s.march;if(!m||!marchComplete(m)||s.honors?.includes(m.id))return false;
 (s.honors??=[]).push(m.id);s.domain.bars+=3+(m.id>>2);s.steel+=5+(m.id>>2);
 recordDeed(s,sagaBooks[m.id>>2].projects[m.id%4]+' · road charter');delete s.march;return true;
}
function marchList(){
 const s=state;
 let rows='';
 s.saga.books.forEach((b,r)=>{
  if(!b.city.length)return;
  rows+='<h3>'+sagaBooks[r].name+'</h3>';
  for(const i of b.city){
   const id=r*4+i,owned=s.honors?.includes(id);
   rows+=row('march:'+id,owned?'crown':'map',sagaBooks[r].projects[i],owned?'Road charter secured':marchGoals[i],owned);
  }
 });
 marchPanel('Crown roads','map','<div class="rank">'+(s.honors?.length||0)+' / 48 charters</div><p>Complete public works in Sagas to open roads. Earn ingots, steel and +1 coin per saga win.</p>'+
 (s.march?cta('march:'+s.march.id,'Resume road'):'')+rows);
}
function marchScreen(i=-1){
 const m=state.march,near=i>=0&&marchNext(i).some(n=>m.owned.includes(n)),owned=m.owned.includes(i);
 const tiles=m.tiles.map((n,k)=>{
  const x=m.owned.includes(k),f=marchKnown(m,k),y=marchNext(k).some(j=>m.owned.includes(j));
  return btn('marchCell:'+k,!f?'?':m.camp.includes(k)?'♜':marchSigns[n],(x?'taken':y?'reach':f?'':'fog')+(k===i?' lit':''),!f?'Undiscovered tile':marchSites[n]+(x?' occupied':''));
 }).join('');
 let detail='<small>Tap beside your crown. Pine +3 food · Ruins +2 troops. Camps shield neighbors. Flags mark your goals.</small>';
 if(i>=0&&!owned){
  const [food,men]=marchPrice(m,i);
  detail=near?'<div class="rank">'+marchSites[m.tiles[i]]+' · '+food+' food · '+men+' troops</div><div class="split">'+cta('marchClaim:'+i,'Advance','primary',m.stores<food||m.men<men)+cta('marchCamp:'+i,'Camp · +2 food cost','',m.stores<food+2||m.men<men)+'</div>':!marchKnown(m,i)?cta('marchScout:'+i,'Scout · '+m.scouts+' left','',!m.scouts):'<small>Connect this tile to your crown first.</small>';
 }
 marchPanel(sagaBooks[m.id>>2].projects[m.id%4],'map','<div class="rank">'+marchGoals[m.id%4]+' · '+m.goals.filter(t=>m.owned.includes(t)).length+'/'+m.goals.length+'</div>'+
 '<div class="kit">'+icon('food')+m.stores+icon('shield')+m.men+icon('map')+m.scouts+' · '+['Flood','Ambush','Calm'][(m.turn+m.tide)%3]+'</div>'+
 '<div class="marchGrid">'+tiles+'</div>'+detail+'<div class="split">'+cta('marchReset','Restart','')+cta('marchList','Other roads','')+'</div>','marchList');
}
function marchAction(a){
 const s=state,[op,id]=a.split(':'),i=Number(id);
 if(s.journey||!op.startsWith('march'))return false;
 if(op==='marchList')marchList();
 else if(op==='march'&&s.march&&s.march.id!==i)marchPanel('Change road?','map','<p>Starting a different route abandons this trail.</p>'+cta('march:'+s.march.id,'Stay here')+cta('marchSwitch:'+i,'Switch road',''),'marchList');
 else if(op==='marchReset'&&s.march)marchPanel('Restart road?','map',cta('march:'+s.march.id,'Resume')+cta('marchSwitch:'+s.march.id,'Restart at camp','red'),'march:'+s.march.id);
 else if(op==='march'||op==='marchSwitch'){
  if(op==='march'&&s.march?.id===i||marchOpen(s,i)){save();marchScreen()}
 }else if(op==='marchCell')marchScreen(i);
 else if(marchDo(s.march,op.slice(5).toLowerCase(),i)){
  if(marchReward(s)){save();screen();marchList();toast('Charter earned · Ingots and steel secured')}
  else{save();marchScreen()}
 }
 return true;
}
