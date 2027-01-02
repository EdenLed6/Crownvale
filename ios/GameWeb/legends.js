'use strict';
// The inscription fixes the orientation. The player can deselect and replace any loose tablet.
const fixedTablets=[8,0,0,3,0,0,0,9,0];
const linesOfNine=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function solvedNine(v){
 return v.length===9&&new Set(v).size===9&&v.every((n,i)=>Number.isInteger(n)&&n>=1&&n<=9&&(!fixedTablets[i]||n===fixedTablets[i]))&&linesOfNine.every(line=>line.reduce((a,i)=>a+v[i],0)===15);
}
function setTablet(s,i,n){
 if(s.moon||!Number.isInteger(i)||fixedTablets[i]||i<0||i>=9||!Number.isInteger(n)||n<0||n>9||n&&s.tiles.includes(n))return false;
 s.tiles[i]=n;return true;
}
function winNine(s){
 if(s.moon||!solvedNine(s.tiles))return false;
 s.moon=true;s.xp+=85;give(s,cost(18,18,8,10));return true;
}
function sidePanel(){
 const s=state;
 panel('Tales of the Vale','quest','<h3>Side quests</h3>'+
 row('nine','heart','The ninth stone',s.moon?'Solved · Moonstone equipped':'Solve the mason’s square for a permanent +15 health.')+
 row('legend','wolf','Hunt the pale king',s.chapter<2?'Complete chapter 2 to unlock.':s.hunts?'Wins · '+s.hunts+' · Pale Fang +4 damage':'65 XP · +4 attack on first victory',s.chapter<2)+caseList(s)+(typeof valleyOffer280==='function'?valleyOffer280(s):''),false);
 guideTales();
}
let selected=-1;
function ninePanel(hint=false){return puzzleUI.nine(hint)}
function legendPanel(){
 const s=state;
 if(s.chapter<2)return;
 const wolf=monster(0,0,0,true,s.hunts+1);
 panel('The pale king','wolf',routeTag('zone:0')+
 '<div class="huntPreview">'+icon('wolf')+(s.hunts?'Rematch':'Boss')+icon('heart')+wolf.hp+' HP '+icon('sword')+wolf.damage+' attack</div>'+
 '<div class="note">Read the tracks. A brass key opens the den. Dodge when the Pale King lunges.</div>'+
 '<p>'+(s.hunts?'Pale Fang active · +4 damage':'First victory grants the Pale Fang, a permanent +4 damage.')+'</p>'+
 cta('startHunt','Prepare hunt · '+routeInfo('zone:0').seconds+'s')+cta('tales','Back',''),false);
}
function endLegend(s,n){
 if(!n.legend)return;
 s.hunts++;s.journey.trophy=true;
 loot(s,cost(10,13,5,Math.min(18,s.hunts*6)),65);
}
function findBadge(kind){
 if(kind==='armory')return '<div class="kit">'+icon('sword')+'Short sword · +3 attack this run</div>';
 if(kind==='archive')return '<div class="kit">'+icon('shield')+'Field manual · -2 enemy damage this run</div>';
 return '';
}
function validLocks(s){
 if(s.lockpicks!==undefined&&(!Number.isInteger(s.lockpicks)||s.lockpicks<0||s.lockpicks>999))return false;
 const j=s.journey;
 if(!j)return true;
 const valid=n=>{
  const p=n?.pins;
  return p===undefined||!!p&&n.t==='chest'&&!n.done&&Number.isInteger(p.angle)&&Math.abs(p.angle)<=80&&
   Number.isInteger(p.target)&&Math.abs(p.target)<=74&&Number.isInteger(p.wear)&&p.wear>=0&&p.wear<100&&typeof p.reinforced==='boolean';
 };
 const group=nodes=>Array.isArray(nodes)&&nodes.every(valid);
 return group(j.nodes)&&(!j.rooms||Object.values(j.rooms).every(r=>group(r?.nodes)));
}
function lockGrade(j){
 const base=j.saga?Math.floor(j.saga.region/3):j.id;
 const deep=j.rooms&&current(j).kind==='vault';
 return Math.min(4,base+Number(!!deep)+Number(!!(j.trial||j.oath||j.legend)));
}
function lockDial(){
 const ticks=Array.from({length:17},(_,i)=>'<path transform="rotate('+(10*i-80)+' 160 135)" d="M160 32v'+(i%2?7:12)+'"/>').join('');
 return `<svg viewBox="0 0 320 214" aria-hidden="true">
 <defs>
 <linearGradient id="pinBrass" x2=".25" y2="1"><stop stop-color="#ffe3a2"/><stop offset=".4" stop-color="#a76a38"/><stop offset=".58" stop-color="#e5a855"/><stop offset="1" stop-color="#724722"/></linearGradient>
 <radialGradient id="pinIron" cx=".25" cy=".25" r=".8"><stop stop-color="#708888"/><stop offset="1" stop-color="#162336"/></radialGradient>
 </defs>
 <path d="M10 158Q50 77 160 61Q270 77 310 158Q260 184 160 201Q60 184 10 158Z" fill="#101320" stroke="#91643b" stroke-width="2"/>
 <path d="M19 156L57 129L83 152L57 172ZM301 156L263 129L237 152L263 172Z" fill="url(#pinBrass)" stroke="#302125" stroke-width="4"/>
 <path d="M45 140A115 115 0 0 1 275 140" fill="none" stroke="#705139" stroke-width="2"/>
 <g stroke="#d9b77b" stroke-width="2">${ticks}</g>
 <circle cx="160" cy="135" r="75" fill="url(#pinBrass)" stroke="#1b1016" stroke-width="4"/>
 <circle cx="160" cy="135" r="65" fill="none" stroke="#774628" stroke-width="2"/>
 <circle cx="160" cy="135" r="53" fill="#141821" stroke="#fcda90" stroke-width="3"/>
 <g id="tumblerCore">
 <circle cx="160" cy="135" r="47" fill="url(#pinIron)" stroke="#8a9992" stroke-width="2"/>
 <path d="M160 90l9 13h-18Z" fill="#f9e2a2"/>
 <path d="M160 112a15 15 0 0 1 8 28l4 24h-24l4-24a15 15 0 0 1 8-28Z" fill="#0a111a" stroke="#c9a36e" stroke-width="2"/>
 <path d="M160 135v55" stroke="#111623" stroke-width="11" stroke-linecap="round"/>
 <path d="M160 135v55" stroke="#ba965b" stroke-width="7" stroke-linecap="round"/>
 </g>
 <path d="M160 78A57 57 0 0 1 217 135" id="pinTravel" pathLength="100" stroke-width="6" stroke-linecap="round" fill="none"/>
 <g id="tumblerPick">
 <path d="M160 135V44" stroke="#241b21" stroke-width="10"/>
 <path d="M160 135V44" stroke="#e2eeef" stroke-width="5"/>
 <rect x="150" y="6" width="20" height="53" rx="9" fill="url(#pinBrass)" stroke="#231217" stroke-width="3"/>
 <path d="M160 16l5 10-5 9-5-9Z" fill="#07565f" stroke="#ffffca"/>
 <path d="M152 46h16m-16 5h16" stroke="#7e4e2e" stroke-width="3"/>
 </g></svg>`;
}
const {lockPanel,startLock,resolveChest,claimTumbler,releaseLock}=(()=>{
 let active=null,payment=null;
 const name=['Apprentice','Journeyman','Adept','Expert','Master'];
 const live=a=>a&&a===active&&a.view.isConnected&&!modal.hidden&&state.journey===a.j&&
  a.j.hp>0&&!a.j.road&&a.j.nodes.includes(a.n)&&!a.n.done&&dist(a.j,a.n)<=2.15;
 const claimTumbler=(n,ticket)=>{
  if(!payment||payment!==ticket||active?.n!==n||!live(active))return false;
  payment=null;return true;
 };
 function settle(a,outcome){
  if(!live(a))return;
  const opened=outcome==='opened',broken=outcome==='broken';
  const prior=a.j.fieldFind,tonics=opened&&!a.n.pins.wear&&!a.n.pins.reinforced?2:0;
  const reward={gold:opened?a.gold:broken?1:3,tonics};
  payment=reward;
  const c=harvest(state,a.n,reward);
  payment=null;
  if(!c)return;
  delete a.n.pins;
  active=null;save();fieldHUD();soundCue('gear');
  panel(broken?'Pick broken':opened?'Lock opened':'Supplies recovered',broken?'brassKey':'chest',
   (!prior?findBadge(a.j.fieldFind):'')+(broken?'<p>The pick snaps.</p>':opened?'<p>The false bottom slides open.</p>':'')+
   prices(c)+(tonics?'<div class="kit">'+icon('potion')+'+'+tonics+' · Clean turn</div>':'')+cta('close','Take the loot'),false);
 }
 function resolveChest(risk){if(risk===false)settle(active,'safe')}
 function lockPanel(node){
  const j=state.journey;
  if(!j||j.road||j.hp<=0||j.expanse!=null)return;
  const n=node||j.nodes.find(n=>n.t==='chest'&&!n.done&&dist(n,j)<=2.15);
  if(!n||n.t!=='chest'||!j.nodes.includes(n)||n.done||dist(n,j)>2.15)return;
  const site=chestSite(j),tier=lockGrade(j),gold=7+tier*2;
  const reserve=goods.includes(n.reserve)?'<div class="kit">'+icon(n.reserve)+'+'+(2+j.id)+' secured</div>':'';
  const expert=typeof allyLock280==='function'?allyLock280(state):null;
  const title=site==='archive'?'Archivist’s chest':site==='armory'?'Weapon locker':'Supply chest';
  panel(title,'chest','<section class="lockOffer"><div class="lockGrade">'+icon('brassKey')+name[tier]+' <b>'+('◆'.repeat(tier+1))+'</b></div>'+
   (j.fieldFind?'':findBadge(site))+reserve+(expert?'<div class="kit">'+expert.name+' · +'+expert.margin+'° tolerance</div>':'')+
   cta('pickLock',(n.pins?'Resume':'Pick lock')+' · +'+icon('gold')+gold)+
   lockReward229(n)+cta('safeGold','Skip lock · +3 gold','')+'</section>',false);
  active={view:modal.querySelector('.lockOffer'),j,n,tier,gold,margin:expert?.margin||0};
 }
 function releaseLock(dismiss=false){if(active?.release)active.release();if(dismiss||active&&!active.view.isConnected)active=null}
 function startLock(){
  const a=active;if(!live(a)||!a.view.matches('.lockOffer'))return;
  const n=a.n,skill=typeof lockTraining==='function'?lockTraining(state):0;
  const p=n.pins??={angle:0,target:Math.floor(Math.random()*149)-74,wear:0,reinforced:false};
  panel(name[a.tier]+' lock','brassKey',`<section class="pickBench">
    <div class="lockDial" role="slider" aria-label="Pick angle" aria-valuemin="-80" aria-valuemax="80" tabindex="0">${lockDial()}</div>
    <div class="pinControls">
     <div class="pickReadout"><span id="pinTool"></span><span>${icon('gold')}${a.gold}</span></div>
     <div class="pinStrain" role="progressbar" aria-label="Pick wear" aria-valuemin="0" aria-valuemax="100"><div></div></div>
     <input type="range" id="pickAngle10" aria-label="Aim without covering the dial" min="-80" max="80" step="1">
     <div id="pinHint" role="status">Slide to aim · Release if bent</div>
     <div class="pickKeys"><button aria-label="Move pick left">‹</button><button id="turnLock" class="cta primary">Hold to turn</button><button aria-label="Move pick right">›</button></div>
     <div class="pickExtra151"><button type="button" class="cta" id="tryPick151">Practice</button>${cta('safeGold','Skip · +3 gold','')}</div>
    </div></section>`,false);
  const bench=a.view=modal.querySelector('.pickBench'),dial=bench.firstElementChild;
  const turn=$('turnLock'),core=$('tumblerCore'),pick=$('tumblerPick'),arc=$('pinTravel'),hint=$('pinHint');
  const gauge=bench.querySelector('.pinStrain div'),rail=$('pickAngle10');
  const demo=$('tryPick151'),shaft=pick.querySelectorAll('path[d="M160 135V44"]');
  let aim=null,held=null,frame=0,last=0,rotation=0,bent=false;
  demo.onclick=()=>{
   if(!live(a)||aim!=null)return;
   if(held==='demo'){release();return}
   if(held!=null)return;
   held='demo';rotation=.4;rail.disabled=true;turn.textContent='Release';
   hint.textContent='Practice · Tap Release';
   bench.classList.add('turning','binding');paint();
  };
  function paint(){
   dial.setAttribute('aria-valuenow',p.angle);
   rail.value=p.angle;
   pick.setAttribute('transform','rotate('+p.angle+' 160 135)');
   core.setAttribute('transform','rotate('+rotation*90+' 160 135)');
   arc.setAttribute('stroke-dasharray',(rotation*100)+' 100');
   const binding=bench.classList.contains('binding');
   const phase=binding?'release':held!=null?'hold':'aim';
   if(bench.dataset.touch239!==phase)bench.dataset.touch239=phase;
   if(binding!==bent){
    bent=binding;
    if(bent){
     if(typeof soundCue==='function')soundCue('tap');
     if(held==='demo'&&typeof pulse9==='function')pulse9(true);
    }
    for(const path of shaft)path.setAttribute('d',bent?'M160 135 Q192 92 160 44':'M160 135V44');
   }
   if(gauge.parentElement.getAttribute('aria-valuenow')!==String(p.wear))tool();
   gauge.style.width=p.wear+'%';gauge.classList.toggle('hot',p.wear>=65);
  }
  function tool(){
   gauge.parentElement.setAttribute('aria-valuenow',p.wear);
   $('pinTool').textContent=(p.reinforced?'Tempered':'Basic')+' · '+(state.lockpicks||0)+' spares · '+p.wear+'% wear';
  }
  function release(){
   aim=null;
   if(held==null)return;
   rail.disabled=false;
   if(held==='demo')hint.textContent='No wear · Slide to aim';
   else if(bent)hint.textContent=rotation>.67?'Close · Shift a little':'Set a different angle';
   else hint.textContent='Hold while turning';
   cancelAnimationFrame(frame);held=null;rotation=0;
   turn.textContent='Hold to turn';bench.classList.remove('turning','binding','aligned');
   paint();if(live(a))save();
  }
  a.release=release;
  function move(value){
   if(!live(a)||held!=null)return;
   p.angle=Math.max(-80,Math.min(80,Math.round(value)));
   hint.textContent='Hold to test';paint();
  }
  function point(e){
   const r=dial.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=r.top+r.height*135/214-e.clientY;
   if(Math.hypot(dx,dy)>12)move(Math.atan2(dx,Math.max(0,dy))*180/Math.PI);
  }
  dial.onpointerdown=e=>{
   if(e.button!==0||held!=null||aim!=null)return;
   dial.setPointerCapture(e.pointerId);aim=e.pointerId;point(e);
  };
  dial.onpointermove=e=>{if(e.pointerId===aim)point(e)};
  dial.onpointerup=dial.onpointercancel=dial.onlostpointercapture=e=>{if(e.pointerId===aim){aim=null;if(live(a))save()}};
  dial.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();move(p.angle+(e.key==='ArrowLeft'?-1:1));save();
  };
  rail.onpointerdown=e=>{
   if(aim!=null||held!=null||e.button!==0){e.preventDefault();return}
   aim=e.pointerId;rail.setPointerCapture(aim);
  };
  rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=e=>{
   if(e.pointerId===aim){aim=null;if(live(a))save()}
  };
  rail.oninput=()=>move(+rail.value);
  rail.onchange=()=>{if(live(a))save()};
  for(const dir of [-1,1])turn.parentElement.children[dir+1].onclick=()=>{move(p.angle+dir*4);if(live(a))save()};
  function hold(id){
   if(held==='demo'){release();return}
   if(!live(a)||held!=null||aim!=null)return;
   held=id;last=performance.now();rail.disabled=true;
   const gap=Math.abs(p.angle-p.target),margin=[20,15,11,7,4][a.tier]+skill*2+a.margin+(p.reinforced?3:0);
   const aligned=gap<=margin,limit=aligned?1:Math.max(.08,.91-(gap-margin)/84);
   bench.classList.add('turning');
   let bound=false;
   function step(now){
    if(held==null||!live(a)||document.hidden){release();return}
    const dt=Math.min(64,Math.max(0,now-last));last=now;
    rotation=Math.min(limit,rotation+dt/640);
    if(rotation>=limit){
     const firstBind=!bound;
     if(firstBind){
      bound=true;typeof pulse9==='function'?pulse9(true):window.CrownHaptics?.tick();
      bench.classList.add(aligned?'aligned':'binding');
      if(!aligned)turn.textContent='Release';
      hint.textContent=aligned?'Unlocked':limit>.67?'Close · Release':'Resists · Release';
     }
     if(aligned){held=null;settle(a,'opened');return}
     strain+=dt*(.068+a.tier*.014)*(1-.09*skill)*(p.reinforced?.68:1);
     if(firstBind)strain=Math.max(1,strain);
     const wear=Math.floor(strain);strain-=wear;p.wear+=wear;
     if(p.wear>=100){
      if(!p.reinforced&&state.lockpicks>0){
       state.lockpicks--;p.reinforced=true;p.wear=0;strain=0;release();
       hint.textContent='Snap · Tempered pick fitted';tool();typeof pulse9==='function'?pulse9(true):window.CrownHaptics?.tick();return;
      }
      held=null;typeof pulse9==='function'?pulse9(true):window.CrownHaptics?.tick();settle(a,'broken');return;
     }
    }
    paint();frame=requestAnimationFrame(step);
   }
   frame=requestAnimationFrame(step);
  }
  let strain=0;
  // Suppress the synthetic click on the receipt that replaces this button during a hold.
  turn.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  turn.onpointerdown=e=>{if(e.button===0&&(held==null||held==='demo')){turn.setPointerCapture(e.pointerId);hold(e.pointerId)}};
  turn.onpointerup=turn.onpointercancel=turn.onlostpointercapture=e=>{if(held===e.pointerId)release()};
  turn.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)hold('key')}};
  turn.onkeyup=e=>{if((e.key===' '||e.key==='Enter')&&held==='key')release()};
  turn.onblur=()=>{if(held==='key')release()};
  tool();paint();save();
 }
 return {lockPanel,startLock,resolveChest,claimTumbler,releaseLock};
})();
