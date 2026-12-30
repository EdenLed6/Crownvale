'use strict';
// Runs use live combat, collision and rewards. Only the current session owns a route.
const sourceIcons41={millstone:'millstone',silver:'silver',slag:'fire',elixir:'potion',fish:'fish',tablet:'codex'};
const sourceIcon41=(source,n)=>sourceIcons41[source.kind]||n.t;
function manualFoe41(j,n){
 return n.t==='boss'||n.heroBoss!=null||n.beast?.boss>=0||n.legend||n.role==='lord'||n.role==='river'||n.prey||
  (typeof bossKind41==='function'&&bossKind41(j,n));
}
function runStart41(j,prior){
 autoGather={j,room:j.room,nodes:j.nodes,run:true,bonus280:prior?.bonus280??(j.saga&&earlyReady280(j)),skip:prior?.skip||new Set(),hops:(prior?.hops||0)+1,...gatherGround(j)};
 gatherIndicator(true);
}
function toggleRun41(){
 if(state.journey?.deep6?.below)return toast('Cavern · Follow the lanterns');
 if(autoGather?.run)return stopGather();
 if(autoGather)return routeNote10('Stop Gather first');
 const j=state.journey;
 const prompt=modal.querySelector('.rivalReady41');
 if(prompt&&prompt.owner10!==j)closePanel();
 if(!j||!modal.hidden||j.road||j.hp<=0||stick||stickId!=null||buttonHeld||keys.size)return;
 stopGather();goal=null;runStart41(j);
}
function runItem41(j,n){
 if(n.done||n.plate)return false;
 if(gatherSupply(j,n))return true;
 return j.rooms&&(n.t==='track'||n.t==='rune'||n.t==='chest'&&!n.pins&&!state.path42?.locks);
}
function runExit41(a){
 const j=a.j,queue=[[j.room,null]],seen=new Set([j.room]);
 let finalDoor,challenge;
 for(let i=0;i<queue.length;i++){
  const [room,first]=queue[i],r=j.rooms[room];
  const visit=room===j.room?j:{...j,room,nodes:r.nodes};
  for(const [d,key] of Object.entries(r.exits)){
   if(seen.has(key)||!visiblePassage(visit,d)||barred(visit,d))continue;
   seen.add(key);
   const next=j.rooms[key],start=first||d;
   const boss=next.nodes.some(n=>!n.done&&enemy(n)&&manualFoe41({...j,room:key},n));
   if(!next.seen||next.nodes.some(n=>!a.skip.has(n)&&!n.done&&(runItem41(j,n)||enemy(n)))){
    if(key==='lair'){finalDoor=start;continue}
    if(boss){challenge=start;continue}
    return start;
   }
   if(next.seen)queue.push([key,start]);
  }
 }
 return challenge||finalDoor;
}
function canTakeDodge11(j){
 return j?.hp>0&&!j.road&&!(j.roll>0)&&j.nodes.some(n=>enemy(n)&&!n.done&&n.wind>0&&n.wind<=dodgeWindow&&!(j.immune>=n.wind)&&(!j.wild||inSight(j,n))&&threatened(j,n));
}
function offerDodge11(j){
 const resume=modal.querySelector('.split [data-do="close"]');
 if(!resume||!canTakeDodge11(j))return;
 resume.owner11=j;resume.dataset.do='takeDodge11';resume.textContent='Dodge now';
 resume.setAttribute('aria-label','Dodge the incoming hit and take control');
}
function handoff41(j,n){
 const spec=rivals41[bossKind41(j,n)];
 const label=escapeVale(spec?.name||n.heroName||'Guardian');
 const react=spec?'Tap '+spec.act+' when it lights up':'Dodge when the warning flashes';
 const task=n.role==='lord'&&j.expanse!=null?'Defeat for '+(j.run?'':regions23[j.expanse].gift+' · ')+
  (j.tier+(j.run?0:1))+' steel':j.room==='vault'?'Guarding the vault':missionTitle41(j);
 const kind=bossKind41(j,n),demo=duelArt10(kind);
 const preview=typeof counterChart14==='function'?counterChart14(n):'';
 const prize=demo?'<div class="prize11">'+icon(j.room==='vault'?'chest':'quest')+(j.room==='vault'?'Vault':'Hunt')+' · First win '+spec.bonus+'</div>':'';
 panel(label,'sword',prize+(demo||'<div class="rivalHint41">'+escapeVale(task)+'</div>')+preview+'<small>'+(preview?'No star? Dodge on flash':demo&&lessons11[kind]?'Or tap '+spec.act+' when lit':react)+'</small>'+
  '<div class="split">'+cta('leave','Retreat','')+cta('close','Fight','primary')+'</div>',false);
 modal.firstElementChild.classList.add('rivalReady41');
 modal.firstElementChild.owner10=j;
 const star=modal.querySelector('.counter14');
 if(star){
  star.tabIndex=0;star.setAttribute('role','button');star.setAttribute('aria-label','Practice the star counter');
  star.onclick=()=>{
   star.classList.add('rehearse15');star.querySelector('b').textContent='✓ Hold here · Strike on the flash';
   if(!state.motion6)star.querySelector('.move14')?.getAnimations().forEach(a=>{a.currentTime=0;a.play()});
  };
  star.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();star.click()}};
 }
 if(demo||preview)modal.firstElementChild.classList.add('lessonCard10');
 offerDodge11(j);
}
function runTick41(a,dt){
 const j=a.j;
 if(dangerPause42(j)){offerDodge11(j);return}
 if(j.rooms&&(a.escape||recoverGround42(a))){
  if(!walkGather41(a,dt)){a.escape=null;a.target=null}
  return;
 }
 if(j.saga&&!a.bonus280&&earlyReady280(j))return stopGather('Goal complete · Finish or explore');
 if(j.saga?.stageWon)return stopGather('Choose your next road');
 if(j.rooms&&current(j).circuit&&sagaCircuitProgress(current(j))<6)return stopGather('Your turn · Follow the stones');
 let foe=null;
 for(const n of j.nodes){
  if(n.done||!enemy(n)||n.legend&&!j.tracked||j.wild&&!inSight(j,n))continue;
  if(manualFoe41(j,n))return handoff41(j,n);
  if(!foe||dist(j,n)<dist(j,foe))foe=n;
 }
 a.engaged15=foe;
 if(foe){
  // A timed dodge is a player action. Auto Run attacks without granting immunity or counters.
  if(dist(j,foe)<=heroReach(state)&&clearRoom10(j,foe)){
   a.target=null;
   if(!j.cool&&!j.shot)interact(foe);
   return;
  }
  if(a.target!==foe||(a.chase-=dt)<=0){
   if(j.wild)Object.assign(a,gatherGround(j));
   a.chase=.48;
   if(!walkRoute41(a,[foe],heroReach(state)-.14,false)){
    // The edge of an enemy can be visible before the center of its tile is charted.
    // Move closer on revealed safe ground and replan when the next tile becomes visible.
    if(!a.field||!walkRoute41(a,[foe],dist(j,foe)-.55,false))return stopGather('No safe approach');
   }
  }
 }else{
  // Finish the approach already planned on known ground if a moving foe briefly slips behind cover.
  if(j.wild&&a.target&&!a.target.done&&enemy(a.target)&&a.path?.length&&walkGather41(a,dt))return;
  if(a.target&&(enemy(a.target)||a.target.done||a.target.scout&&dist(a.target,j)<.04))a.target=null;
  if(!a.target){
   if(j.wild)Object.assign(a,gatherGround(j));
   const items=j.nodes.filter(n=>!a.skip.has(n)&&runItem41(j,n));
   if(!routeSupplies42(a,items,1.65)){
    items.forEach(n=>a.skip.add(n));
    const door=j.rooms&&runExit41(a);
    if(!door&&j.saga&&!j.cleared)return stopGather('Your turn · '+sagaHint(j).text);
    if(!door&&j.wild&&state.path42?.scout&&typeof scoutRoute43==='function'){
     if(!scoutRoute43(a))return stopGather(exploration(j)===100?'Scouted · Your turn':'No safe trail');
    }else if(!door)return stopGather(a.skip.size?'No safe route':j.nodes.some(n=>!n.done&&n.t==='shrine')?'Your turn · Solve the shrine':j.wild?'Scout beyond the mist':'Route complete');
    else if(a.hops>Object.keys(j.rooms).length*4||!walkRoute41(a,[{...gateAt(door),door}],.85))return stopGather('Check the map');
   }
  }
  const n=a.target;
  if(n.door&&dist(j,n)<1.05){
   enterRoom(n.door);
   if(j.room!==a.room&&state.journey===j&&modal.hidden&&j.hp>0){
    const rival=j.nodes.find(n=>!n.done&&enemy(n)&&manualFoe41(j,n));
    if(rival)handoff41(j,rival);
    else runStart41(j,a);
   }
   else stopGather('Passage closed');
   return;
  }
  if(!n.door&&!n.scout&&dist(j,n)<=1.85&&(!j.wild||inSight(j,n))&&clearRoom10(j,n)){
   if(n.t==='chest'){
    const c=harvest(state,n);
    if(c){pop(n,'+'+c.gold+' gold'+siteBonusLabel(n));soundCue('gear');save()}
   }else interact(n);
   if(!n.done)a.skip.add(n);
   a.target=null;return;
  }
 }
 // A safe switchback across the whole frontier can take longer than 18 s.
 // Check progress at each bend, keeping a fixed timeout for moving enemies.
 const n=a.target,watch=n.door||(j.wild&&!enemy(n)&&a.path?.at(-1))||n;
 if(a.watching!==watch){a.watching=watch;a.elapsed=0;a.failures=0}
 a.elapsed+=dt;
 if(a.elapsed>18)return stopGather('Route blocked');
 if(!walkGather41(a,dt)){
  if(++a.failures>3)return stopGather('Path blocked');
  if(j.wild&&a.stuck>.22)return stopGather('Path blocked');
  a.target=null;
 }
}

function missionTitle41(j){
 if(j.rule280)return starRoute280(j)[0];
 if(j?.vale280)return valeStories280[j.vale280.id].title;
 if(j.step270)return stepTitle270(j);
 if(j.saga)return j.saga.goal;
 if(j.expanse!=null)return regions23[j.expanse].title;
 if(j.wild)return j.hunt?huntName(j):wildRegions[j.wild].name;
 if(!j.rooms)return zones[j.id][1];
 return j.legend?'Hunt the Pale King':['Defeat the Pack leader','Break the four seals','Light every brazier','Defeat Orrek'][j.id];
}
function sweep41(j){
 const rooms=j.rooms?Object.values(j.rooms):[{seen:true,nodes:j.nodes}];
 let total=0,remaining=0;
 for(const r of rooms){
  if(!r.seen)continue;
  for(const n of (j.rooms&&current(j)===r?j.nodes:r.nodes)){
   if(n.plate||!['wood','stone','food','chest'].includes(n.t)||j.expanse!=null&&!n.stash)continue;
   total++;if(!n.done)remaining++;
  }
 }
 const mapped=j.rooms?visited(j)===rooms.length:!j.wild||(j.expanse!=null?j.grid.every((v,i)=>!v||j.fog[i]):j.fog.every(row=>row.every(Boolean)));
 return {total,remaining,mapped,ready:!!(victoryKind(j)&&mapped&&!remaining)};
}
function lootMark41(j){
 const q=sweep41(j);
 return '<div class="kit">'+icon('chest')+(q.total-q.remaining)+'/'+q.total+' '+(q.mapped?'loot collected':'loot in explored areas')+'</div>';
}
function jobVictory41(title,reward){
 let el=document.getElementById('banner41');
 if(el&&!el.dataset.mission&&el.dataset.reward===reward&&el.dataset.title!==title){
  title=el.dataset.title+' + '+title;reward='Each · '+reward;
 }
 if(el)el.remove();
 el=document.createElement('div');el.id='banner41';el.setAttribute('role','status');
 el.dataset.title=title;el.dataset.reward=reward;
 el.textContent=title+'\n'+reward;
 el.onanimationend=()=>el.remove();document.body.append(el);
 if(!victoryKind(state.journey))soundCue('seal7');
}
const journeyStatus41=new WeakMap();
function expeditionHUD41(j){
 const won=!!victoryKind(j);
 let status=journeyStatus41.get(j);
 if(!status){status={won};journeyStatus41.set(j,status)}
 if(won&&!status.won){
  status.won=true;
  const slain=j.nodes.find(n=>n.done&&enemy(n)&&n.duel?.first);
  const prize=slain?bossReceipt41(j,slain):'';
  jobVictory41(j.stepWon270?'Level complete':j.trial?'Trial complete':j.trail161?.some(t=>t.match&&trailOutcome161(state,j,t).finished)?'Quest complete':'Expedition complete',missionTitle41(j)+' ✓'+prize);
  document.getElementById('banner41').dataset.mission='true';
 }
 const exit=hud.querySelector('.exitRun');
 if(!exit||exit===status.exit&&status.stamp===lastSave&&performance.now()<status.next&&status.complete===won)return;
 status.next=performance.now()+220;status.stamp=lastSave;status.exit=exit;status.complete=won;
 const q=status.sweep=won?sweep41(j):null,ready=!!q?.ready;
 const early=j.saga&&earlyOffer280(j);
 exit.classList.toggle('won15',won||!!early);
 const op=early?'sagaEarly280':'leave';
 if(exit.dataset.do!==op||exit.classList.contains('ready41')!==ready||exit.dataset.bank15!==String(won)){
  exit.dataset.do=op;
  exit.dataset.bank15=String(won);
  exit.classList.toggle('ready41',ready);
  exit.innerHTML=early||(ready?'Return<br>Home':won?'Victory<br>Return':'Return');
  exit.setAttribute('aria-label',early?'Finish & return':ready?'Return Home · Fully explored, all loot collected':won?'Return with victory':'Return to kingdom');
  hudBounds=null;
 }
}
function secured41(j){
 const q=journeyStatus41.get(j)?.sweep;
 return q?.ready?'All loot found ✓':q?.mapped&&q.remaining?'Secured · '+q.remaining+' loot left':'Secured';
}
