'use strict';
const $=id=>document.getElementById(id),hud=$('hud'),pins=$('pins'),modal=$('modal'),canvas=renderer.domElement;
const key='crownvale-v1';
let storageOK=true,readFailed=false;
function restore(){
 try{return readKingdom(localStorage,key)}
 catch(err){readFailed=true;storageOK=false;console.error(err);return fresh()}
}
let state=restore(),placement=null,goal=null,stick=null,toastTimer,lastSave=0,buttonHeld=false;
function save(){
 if(typeof updateJobs41==='function')updateJobs41(state);
 if(typeof resolveCrew43==='function')resolveCrew43(state);
 if(typeof resolveRealms5==='function')resolveRealms5(state);
 if(typeof resolveCompanions6==='function')resolveCompanions6(state);
 if(typeof resolveLiving6==='function')resolveLiving6(state);
 if(readFailed)return;
 try{
  storeKingdom(localStorage,key,state);storageOK=true;lastSave=performance.now();
 }catch(err){console.error(err);storageOK=false;toast('Storage unavailable. Progress is temporary.')}
}
function toast(msg){
 $('toast').textContent=msg;$('toast').className='on';clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('toast').className='',2500);
}
const icon=n=>'<i>'+art(n)+'</i>';
const iconLine=path=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
const gear=iconLine('<path d="m13 3 6 0 1 4 3 2 4-1 3 6-3 2v2l3 3-4 5-4-1-3 2-1 3h-5l-1-4-3-2-4 1-3-5 3-3v-3l-3-3 4-5 4 2 2-1Z"/><circle cx="16" cy="16" r="5"/>');
const centerIcon=iconLine('<path class="home151" d="M7 16v10h7v-6h4v6h7V16M4 16 16 6l12 10M3 9V4h5m16 0h5v5M3 23v6h5m16 0h5v-6" stroke-linejoin="round" stroke-linecap="round"/>');
const meter=(v,max,id='')=>'<div class="meter"><div id="'+id+'" style="width:'+clamp(100*v/max,0,100)+'%"></div></div>';
const btn=(a,label,cls='',aria='',disabled=false)=>'<button type="button" data-do="'+a+'" class="'+cls+'" '+(aria?'aria-label="'+aria+'"':'')+(disabled?' disabled':'')+'>'+label+'</button>';
const cta=(a,label,cls='primary',off=false)=>btn(a,label,'cta '+cls,'',off);
const row=(a,pic,title,info,off=false)=>btn(a,icon(pic)+'<span><strong>'+title+'</strong><small>'+info+'</small></span><b>'+(off?'':'›')+'</b>','row','',off);
const prices=(c,check=false)=>'<div class="prices">'+[...goods,'steel'].filter(k=>c[k]).map(k=>'<span class="'+(check&&(state[k]||0)<c[k]?'lack':'')+'">'+icon(k)+c[k]+(k==='steel'?' starsteel':'')+'</span>').join('')+'</div>';
function short(n){
 if(n<10000)return n;
 if(n<1e6)return Math.floor(n/1000)+'k';
 const unit=n<1e9?1e6:1e9,scale=n<10*unit?10:1;
 return Math.floor(n*scale/unit)/scale+(unit===1e6?'M':'B');
}
const inventory=()=>prices(state);
const chapter=()=>story[state.chapter],complete=()=>chapter()?.[4](state);
const xpNeed=l=>45*(l-1)**2;
let worldReturn=null;
function rememberWorld(){
 // Android normally paints the chart over the last 3D frame. Replace that frame before hiding the chart.
 if(modal.querySelector('.paperMode7 .cvTerrain'))drawAtlas(last*.001,true);
 const {mode,scale,offset,selection,tier,under43,filter175,focus175}=atlas23;
 // Keep earlier menus in the bounded stack. Map layers and pin sheets share one entry.
 const entry={a:'travel',page:'travel',top:0};
 while(['travel','outdoors','expeditions'].includes(paneHistory.at(-1)?.page))paneHistory.pop();
 paneHistory.push(entry);
 if(paneHistory.length>10)paneHistory.shift();
 worldReturn={mode,scale,offset:[...offset],selection,tier,under43,filter175,focus175,entry};
}
function returnToWorld(){
 if(!worldReturn||state.journey)return false;
 const {entry,...view}=worldReturn;
 worldReturn=null;
 const index=paneHistory.indexOf(entry);
 if(index>=0)paneHistory.length=index+1;
 else paneHistory.splice(0,paneHistory.length,entry);
 worldAtlas(view.mode,view.filter175,view.focus175);
 Object.assign(atlas23,view);
 if(view.selection)atlasPreview(view.selection);
 drawAtlas(last*.001);
 return true;
}
function dismissPanel(){
 if(frontActive16())return frontAction16('resume');
 if(!returnToWorld())closePanel();
}
new MutationObserver(()=>soundtrack.districtMix219()).observe(modal,{childList:true,subtree:true});
function panel(title,pic,body,showTrail=true){
 loadedVale=null;
 finishCross42();
 dismissEnding();document.querySelector('#banner41[data-mission]')?.remove();
 if(state.journey&&!state.journey.rooms||title==='Settings'||body.includes('class="hrBook"'))showTrail=false;
 if(state.journey?.expanse!=null&&body.includes('class="tierLine')&&typeof echoTrip43==='function')body=echoTrip43(state,state.journey)+body;
 if(pic==='map'&&state.journey&&!state.journey.road&&body.includes('data-do="close"')&&typeof bondsField13==='function')body=bondsField13(state,state.journey)+body;
 cancelControls();$('toast').className='';
 if(modal.querySelector('.cvChart')&&!state.journey)rememberWorld();
 modal.hidden=false;
 modal.innerHTML='<section role="dialog" aria-modal="true" aria-label="'+title+'" class="card"><header><div class="headrow">'+icon(pic)+'<h2>'+title+'</h2>'+btn('close','×','round','Close')+'</div>'+(showTrail&&!worldReturn&&title!=='Privacy'&&title!=='Licenses'?trailBar():'')+'</header>'+body+'</section>';
 if(worldReturn){
  modal.firstElementChild.classList.add('mapWindow');
  installPaneBack();
 }
 const nub=document.querySelector('.stick div');if(nub)nub.style.transform='';
}
function closePanel(){
 loadedVale=null;
 if(typeof rememberCatalog10==='function')rememberCatalog10();
 worldReturn=null;dismissEnding();paneHistory.length=0;
 releaseLock(true);modal.hidden=true;modal.innerHTML='';
}
function screen(){
 dirty240=true;
 if(sites16)for(const site of sites16.values())site.dirty240=true;
 if(frontActive16())return drawFront16();
 applyAccess43();
 soundtrack.sceneMix();
 const j=state.journey;
 if(!j&&townEditor){drawWorkshop();lead17();focusPlans240();makePins();if(placement)ghost();return}
 if(j?.road)return roadView();
 if(j?.vale280)return valeHUD280(j);
 if(j){departure10(state,j);startTrail161(state,j)}
 const controls=btn('settings',gear,'round settings','Settings');
 if(j){
  hud.innerHTML=btn('vitals15',icon('heart')+'<span><b id="health"></b>'+meter(j.hp,health(state),'life')+'</span>','hp smallframe')+
   btn('leave','Return','cta exitRun','Return to kingdom')+
   btn('autoRun41','<b>▶</b><span>Auto Run</span>','autoRun41 smallframe','Auto Run · Fight, gather and travel')+
   btn('autoGather',icon('axe')+'<span>Gather</span>','autoGather smallframe','Auto gather resources')+
   (!j.wild?adventureMini():'')+
   (j.wild?wildHead(j):btn('status',j.rooms?icon('map')+'<div><strong>'+zones[j.id][0]+' · '+visited(j)+'/'+Object.keys(j.rooms).length+'</strong><span></span></div><b>›</b>':'','area '+(j.rooms?'roomName':''),'Expedition map and objective'))+
   '<div class="stick" aria-label="Move"><div></div></div><div class="actions">'+
   btn('evade',icon('shield')+'<span id="roll">Dodge</span>','action mini dodge')+
   btn('drink',icon('potion')+'<span id="dose">'+state.potion+'</span>','action mini tonic')+
   btn('act','','action strike','Interact or attack')+'</div>'+heroHUD(state)+(typeof planButton5==='function'?planButton5(state):'');
 }else{
  const l=level(state);
  const res=stockBar();
  if(brush){hud.innerHTML=streetHUD()}
  else if(placement){
   hud.innerHTML=res+'<section class="frame place">'+(placement.index>=0?'Move ':'Place ')+structures[placement.t][0]+(nextStep(state).op==='plan:'+placement.t?' · Quest':'')+'<small id="valid"></small><div class="split">'+cta('cancel','Cancel','')+cta('rotatePlan','Rotate','')+cta('put',placement.index>=0?'Move':'Build')+'</div></section>';
  }else{
   const nav=(a,pic,label,cls='')=>btn(a,(a==='build'&&!sawmill15(state)?'<i class="mill15">'+modelTile('mill')+'</i>':icon(pic))+label+(a==='realm'?newBorder15(state):'')+((a==='quest'&&complete()||a==='bag'&&hrReadyItem(state))?'<b class="dot">!</b>':''),cls);
   hud.innerHTML='<div class="headStock">'+btn('bag',(typeof gearPortrait==='function'?gearPortrait(state):'<i class="knight"></i>')+'<span><small>Lv '+l+'</small>'+meter(state.xp-xpNeed(l),xpNeed(l+1)-xpNeed(l))+'</span>','frame profile','Hero and equipment')+res+'</div>'+controls+
    questRibbon(state)+
    '<div class="tools">'+btn('cityMap',roof15,'round','City map')+btn('home',centerIcon,'round','Center on Highkeep')+btn('all',icon('chest'),'round','Collect all')+'</div>'+
    '<div class="cityServices">'+btn('catalog',icon('anvil')+'Craft','frame')+jobsButton16(state).replace('jobsToggle16','jobsToggle16'+(giftStatus16(state).available?' gift16':''))+btn('learn',icon('codex')+'Research','frame')+'</div>'+
    '<nav class="nav">'+nav('build','build','Build')+nav('quest','quest','Journal')+nav('travel','map','World','hero')+nav('bag','helm','Hero')+nav('realm','crown','Kingdom')+'</nav>';
   hud.querySelector('.nav').classList.add('dock189');
   if(typeof townSkin190==='function')townSkin190();
   lead17();cityBar229();town239();focusTown240();
  }
 }
 if(j&&!j.road){
  const task=hud.querySelector('.area');
  if(task){task.dataset.do='objective151';task.setAttribute('aria-label','Current objective')}
 }
 watchControls();makePins();if(!j&&typeof cityCollect15==='function')cityCollect15();if(placement)ghost();if(j){gatherIndicator(!!autoGather);fieldHUD();if(typeof renderStep270==='function')renderStep270(j)}
}
let pinList=[],hudBounds;
const hudSize=new ResizeObserver(()=>{hudBounds=null});
function watchControls(){
 hudSize.disconnect();hudBounds=null;
 if(state.journey?.rooms)for(const el of hud.querySelectorAll('button,.stick'))hudSize.observe(el);
}
function roomObstacles(){
 if(!hudBounds)hudBounds=[...hud.querySelectorAll('button,.stick')].map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
 // Reserve the arrival point of each doorway, even when the player is elsewhere.
 // A marker must not slide away from an approaching finger as the hero walks.
 const blocked=hudBounds.slice();
 for(const d of Object.keys(current(state.journey).exits)){
  const [dx,dz]=cardinal[d],[x,y]=screenAt(dx*3.45,1.58,dz*3.45);
  blocked.push({arrival:true,left:x-12,right:x+12,top:y-10.5,bottom:y+12});
 }
 return blocked;
}
// Place markers as near as possible to their projected positions without covering controls.
function roomPin(blocked,x,y,door,plate){
 const w=door||plate?24:20,h=door?23:plate?24:20,dy=door||plate?0:18;
 const left=door?Math.max(0,x-w+1):w+4,right=door?Math.min(innerWidth,x+w-1):innerWidth-left;
 const top=door?Math.max(0,y-h+1):h+4,bottom=door?Math.min(innerHeight,y+h-1):innerHeight-top;
 x=clamp(x,left,right);y=clamp(y-dy,top,bottom);
 let best=Infinity,bx=x,by=y;
 function fit(a,b){
  const d=(a-x)**2+(b-y)**2;
  if(d>=best||a<left||b<top||a>right||b>bottom)return;
  for(const r of blocked){

   const overlay=door&&r instanceof DOMRect;
   if(overlay?a>r.left-3&&a<r.right+3&&b>r.top-3&&b<r.bottom+3:a+w>r.left&&a-w<r.right&&b+h>r.top&&b-h<r.bottom)return;
  }
  bx=a;by=b;best=d;
 }
 fit(x,y);
 if(best){
  for(const r of blocked){
   if(door&&r instanceof DOMRect){fit(r.left-3,y);fit(r.right+3,y);fit(x,r.top-3);fit(x,r.bottom+3)}
   else{fit(r.left-w,y);fit(r.right+w,y);fit(x,r.top-h);fit(x,r.bottom+h)}
  }
  if(best>2500)for(let a=left;a<=right;a+=14)for(let b=top;b<=bottom;b+=14)fit(a,b);
 }
 blocked.push({left:bx-w,right:bx+w,top:by-h,bottom:by+h});
 return [bx,by+dy];
}
// Keep a stable tap target across clock ticks, including while a finger is down.
function stockChanged260(){
 if(state.journey||townEditor||placement||brush||styling>=0)return false;
 let k=0;
 for(const b of state.town){
  if(!ready(b))continue;
  const p=pinList[k++];
  if(p?.n!==b||!p.el.dataset.do.startsWith('get:'))return true;
 }
 return !!pinList[k]?.el.dataset.do?.startsWith('get:');
}
function staffPins260(){
 let count=0;
 for(const [i,n] of state.town.entries()){
  if(!posts17.some(([type])=>type===n.t)||pinList.some(p=>p.n===n))continue;
  const task=siteAction260(state,n,null);
  if(task?.icon!=='helm')continue;
  const el=document.createElement('button');
  el.type='button';el.className='siteAction260';el.dataset.do='inspect:'+i;
  el.setAttribute('aria-label','Assign a worker at '+structures[n.t][0]);
  el.innerHTML=crewIcon229()+'<b>Assign</b>';
  pins.append(el);pinList.push({el,n,y:3.05,staff260:true});
  if(++count===2)break;
 }
}
function staffHidden260(el,x,y){
 if(x<49||x>innerWidth-49||y<182||y>innerHeight-190||x>innerWidth-100&&y<300||zoom<.85)return true;
 for(const p of pinList){
  if(p.el===el)break;
  if(p.el.hidden||p.el.classList.contains('stacked15'))continue;
  if(Math.abs(p.el._px42-x)<(p.banner?125:90)&&Math.abs(p.el._py42-y)<56)return true;
 }
 return false;
}
function makePins(){
 pins.innerHTML='';pinList=[];
 if(frontActive16())return;
 const j=state.journey;
 if(townEditor||placement||brush||styling>=0)return;
 if(j?.rooms){doorMarkers(j);branchMarker10(j)}
 (j?j.nodes:state.town).forEach((n,i)=>{
  if(n.done||n.t==='trap'||!j&&!ready(n))return;
  const hit=j&&enemy(n),source=roomSupply(j,n);
  const el=document.createElement(hit?'div':'button');
  el.className=hit?'enemy':'pin'+(j?' little':'');
  if(hit)el.innerHTML=(typeof bossName41==='function'&&bossName41(j,n)?escapeVale(bossName41(j,n)):n.heroName?escapeVale(n.heroName):n.legend?'Pale king':n.t==='boss'?'Orrek':'')+meter(n.hp,n.max,'life'+i);
  else{
   el.dataset.do=(j?'target:':'get:')+i;
   el.setAttribute('aria-label',source?.name||(j?n.t:'Collect from '+structures[n.t][0]));
   el.innerHTML=icon(source?sourceIcon41(source,n):j?.wild&&wildProps[n.t]?wildProps[n.t][2]:j?({track:'wolf',camp:'fire',rune:'brassKey',shrine:j.id===1?'brassKey':'fire'}[n.t]||n.t):yields[n.t]);
  }
  const y=j?.wild&&wildProps[n.t]?wildProps[n.t][3]:j?(hit?n.beast?(n.elite?3.5:2.35):n.legend?2.42:n.t==='boss'?3:typeof bossKind41==='function'&&bossKind41(j,n)?2.4:1.48:{wood:2.64,stone:1.02,rune:1.62,camp:1.32,shrine:2.45,track:.24}[n.t]||.92):({farm:3.28,house:2.88,market:2.5}[n.t]||2.35);
  pins.append(el);pinList.push({el,n,y:source?.height??y,hit,i});
 });
 if(!j){townFocus();firstWork229();project239();staffPins260()}
 positionPins();
}
function positionPins(){
 const blocked=state.journey?.rooms?roomObstacles():null;
 for(const {el,n,y,hit,i,door,banner,work229,project239,staff260} of pinList){
  if(n.done||n.legend&&!state.journey?.tracked||state.journey?.wild&&!wildCanTap(state.journey,n)){if(!el.hidden)el.hidden=true;continue}
  const [x,z]=screenAt(n.x,y+(state.journey?.wild&&typeof landRise42==='function'?landRise42(state.journey,n):0),n.z);
  // A transparent doorway target must stay on the arch. Never slide it onto unrelated floor.
  const obscured=door&&(!blocked||x<0||x>innerWidth||z<0||z>innerHeight||hudBounds.some(r=>x>=r.left&&x<=r.right&&z>=r.top&&z<=r.bottom));
  const hide=!!(obscured||staff260&&staffHidden260(el,x,z)||project239&&hideProject239(x,z,el)||work229&&!roomForJob229(x,z)||hit&&state.journey?.wild&&z<154&&x>innerWidth-101||banner&&(innerHeight<480||zoom<.85||z<170||x<60||x>innerWidth-60));
  if(el.hidden!==hide)el.hidden=hide;
  if(hide)continue;
  if(door)el.classList.toggle('near151',goal?.door===el.dataset.do.slice(5)||dist(state.journey,n)<2.75);
  let px=x,pz=z;
  if(hit&&state.journey?.wild&&x>=0&&x<=innerWidth){
   const edge=(el._half43??=Math.ceil(el.offsetWidth/2)+4);
   px=clamp(x,edge,innerWidth-edge);
  }
  if(blocked&&!hit)[px,pz]=roomPin(blocked,px,pz,door,n.plate);
  // Keep the CSS anchor and touch target together without relaying out the town.
  if(!state.journey&&'translate' in el.style){
   if(el._px42!==px||el._py42!==pz){
    if(el._px42===undefined&&pinList.length<=20)el.style.willChange='translate';
    el._px42=px;el._py42=pz;
    el.style.translate=px+'px '+pz+'px';
   }
  }else{
   if(el._px42!==px){el._px42=px;el.style.left=px+'px'}
   if(el._py42!==pz){el._py42=pz;el.style.top=pz+'px'}
  }

  if(state.journey)el.classList.toggle('pursued15',autoGather?.target===n||autoGather?.engaged15===n);
  if(hit){$('life'+i).style.width=100*n.hp/n.max+'%';el.classList.toggle('warning',!!n.wind&&n.wind<=dodgeWindow)}
 }
 if(!state.journey&&typeof pickupGroups15==='function')pickupGroups15(pinList);
}
function pop(n,msg){
 const el=document.createElement('b');el.className='pop';el.textContent=msg;
 const [x,z]=screenAt(n.x,1.56,n.z);el.style.left=x+'px';el.style.top=z+'px';
 pins.append(el);el.onanimationend=()=>el.remove();
}
function recenter(x=0,z=0){
 focus={x,z};zoom=1;cityYaw=0;updateCam();positionPins();
}
function refresh(){
 if(autoGather&&autoGather.j!==state.journey)cancelControls();
 closePanel();save();rebuild();screen();
}
function questPanel(){
 panel('Journal','quest',questDetail()+verdictPanel(),false);
 modal.firstElementChild.classList.add('journalPage');
 if(state.lastClaim151?.chapter===state.chapter&&story[state.chapter-1])chapterCelebration(state.chapter,false,true);
 bindQuestTracker();
 if(typeof bindEcho43==='function')bindEcho43();
 if(typeof bindStories5==='function')bindStories5();
}
function buildPanel(){catalog()}
function inspect(i){management(i)}
function bagPanel(){
 hrPage=hrFresh();heroPanel();
}
function realmPanel(){upgrades()}
function market(){
 stationView('market','service',inventory()+goods.slice(0,3).map(g=>'<div class="marketLine">'+icon(g)+'<b>'+supplyNames[g]+'</b></div>'+
 [10,50].map(q=>'<div class="split">'+stockTrade15(state,g,q,true)+stockTrade15(state,g,q,false)+'</div>').join('')).join('')+stationRecipes('market'));
}
function status(){
 if(state.journey.road)return roadView();
 if(state.journey.vale280)return valePause280();
 if(state.journey.wild)return wildMap();
 if(state.journey.rooms)return mapPanel();
 const j=state.journey;
 panel(zones[j.id][0],'map',adventureChart(j)+'<p>'+zones[j.id][1]+'</p>'+prices({...j.loot,steel:j.steelEarned})+'<p>'+j.kills+' defeated · '+j.xp+' XP</p><small>Tap to walk or use the stick. Tap a resource to approach it. Hold Strike near enemies. Dodge out of the red circle before the blow lands.</small>'+cta('close','Resume')+cta('leave','Return to Crownvale',''));
 bindAdventureChart(j);
}
function homecoming(fell=false){
 const j=state.journey;if(!j)return;
 if(typeof updateJobs41==='function')updateJobs41(state);
 fell=fell||j.hp<=0;
 if(typeof remember189==='function')remember189(state,j,fell);
 const roadPay179=typeof settleRoad179==='function'?settleRoad179(state,j,fell):'';
 const casePay189=typeof returnTales189==='function'?returnTales189(state,j,fell):'';
 const legacyPay189=typeof settleArms189==='function'?settleArms189(state,j,fell):'';
 settleSeam10(state,j,fell);
 const household=typeof companionJourney6==='function'?companionJourney6(state,j,fell).map(x=>'<p>'+escapeVale(x)+'</p>').join(''):'';
 const border=typeof dominionReturn7==='function'?dominionReturn7(state,j,fell):'';
 const skillMarks=typeof finishStyle9==='function'?finishStyle9(state,j,fell):'';
 const pathMarks=typeof pathReturn8==='function'?pathReturn8(state,j,fell):'';
 const wards=typeof wardReturn7==='function'?wardReturn7(state,j,fell):'';
 const tempered=typeof temper6==='function'?temper6(state,j,fell):'';
 const recruits=typeof returnCrown5==='function'?returnCrown5(state,j,fell):'';
 const evidence=typeof recordEcho43==='function'&&recordEcho43(state,j,fell);
 const stamps=typeof grade5==='function'?grade5(state,j,fell):'';
 const lost=fell?lostSupplies(state,j):null,cue=fell?'lament':victoryKind(j);
 document.querySelector('#banner41[data-mission]')?.remove();
 const won=!fell&&!!cue;
 const local190=(typeof legendReturn219==='function'?legendReturn219(state,j,won):'')+
  (typeof courtReturn219==='function'?courtReturn219(state,j,won):'')+
  (typeof settleCrown209==='function'?settleCrown209(state,j,fell):'')+
  (typeof citizenReturn190==='function'?citizenReturn190(state,j,won):'')+
  (typeof returnChronicle190==='function'?returnChronicle190(state,j,fell):'')+
  (typeof returnVale190==='function'?returnVale190(state,j,fell):'');
 const shifts17=[];
 const rescue174=houseReturn174(state,j,won);
 const haul174=won?award174(state,trailKey(j)):'';
 const crewPay270=won&&typeof companionReturn270==='function'?companionReturn270(state):[];
 if(won&&staffTotal17(state))posts17.forEach(([,k],i)=>{
  const n=postYield17(state,i);
  if(n){state[k]+=n;shifts17.push(icon(k)+'+'+n)}
 });
 const paid17=(shifts17.length?'<div class="paid17">Workers '+shifts17.join(' ')+'</div>':'')+
  (crewPay270.length?'<div class="paid17">Companions '+crewPay270.join(' ')+'</div>':'');
 const march13=typeof councilReturn13==='function'?councilReturn13(state,j,won):'';
 const echoes13=typeof bondsReturn13==='function'?bondsReturn13(state,j,won,fell):'';
 const watchPay13=!fell&&typeof settleWatch13==='function'?settleWatch13(state,j):'';
 const city13=!fell&&typeof worksReturn13==='function'?worksReturn13(state,j,won):'';
 const questResult161=trailList161(state,j,true);
 state.journey=null;const labor16=won?winJobs16(state):'';if(won)delete state.scars16;if(state.vault?.region)delete state.vault;
 const outcome10=recordTrip10(state,j,fell)+(typeof settleLamp11==='function'?settleLamp11(state,j,fell):'');
 goal=null;stick=null;buttonHeld=false;recenter();refresh();redrawScene();
 const title=fell?'Defeat':j.medal?'Trial star earned':j.trial?'Trial unfinished':j.trophy?'Pale king slain':j.wild&&j.cleared?'Journey complete':j.saga?.early280?'Mission complete':j.cleared?'Sanctum cleared':'Home again';
 const place=routeInfo(trailKey(j)).name;
 const surveyed=j.wild?exploration(j)+'% mapped':j.rooms?visited(j)+' of '+Object.keys(j.rooms).length+' rooms explored':'';
 const loss=fell?fallSummary(j,lost)+(typeof battleLoss10==='function'?battleLoss10(j):''):'';
 const named161=j.trail161?.some(t=>t.match&&t.title.toLowerCase()===missionTitle41(j).toLowerCase());
 const main=won?(named161?'':'<strong class="mission151">✓ '+escapeVale(missionTitle41(j))+'</strong>')+(labor16?'<small>'+labor16+'</small>':''):'';
 const journal=results14(outcome10,watchPay13,city13,echoes13)+(evidence?'<p>✓ Evidence · Journal</p>':'');
 const town=(march13?'<p>'+escapeVale(march13)+'</p>':'')+wards+border+household+recruits+stamps;
 const hero=skillMarks+pathMarks+tempered+(typeof combatReceipt42==='function'?combatReceipt42(j):'');
 const route='<p>'+place+(surveyed?' · '+surveyed:'')+'</p>';
 endScene(title,main+loss+questResult161+endingBenefits(j)+paid17+local190+roadPay179+casePay189+legacyPay189+(rescue174?'<div class="haul174">'+rescue174+'</div>':'')+(haul174?'<div class="haul174">'+icon('bag')+haul174+'</div>':'')+(won?lesson17(state):'')+route+returnGroup151('quest','Journal',journal)+returnGroup151('keep','Town',town)+returnGroup151('helm','Hero',hero),cue,j);
}
function settings(){
 const old=modal.querySelector('.settings15'),scroll=old?.closest('.card').scrollTop||0;
 const local=storageOK?'Saved locally · '+Math.floor((state.activeMs||0)/3600000)+'h '+Math.floor((state.activeMs||0)/60000)%60+'m active':'Storage blocked. Keep this session open.';
 const active=old?.querySelector('.config151[open]')?.dataset.section151;
 panel('Settings','helm',settings151(local),false);
 if(active)modal.querySelector('[data-section151="'+active+'"]').open=true;
 if(old)modal.firstElementChild.scrollTop=scroll;
}
function licenses15(){
 panel('Licenses','quest','<nav class="audioDemo15">'+['Three.js','Cinzel','Nunito'].map((name,i)=>btn('license15:'+i,name)).join('')+'</nav><p>Saltwind · Original instrumental generated with Sound for Crownvale.</p><pre class="legal"></pre>',false);
 showLicenses();
 const legal=modal.querySelector('.legal'),text=legal.textContent;
 const cuts=[0,...[...text.matchAll(/^Copyright [^\n]*(?:Cinzel|Nunito)[^\n]*/gm)].map(m=>m.index)];
 if(cuts.length!==3)return;
 legal.replaceChildren(...cuts.map((start,i)=>{const span=document.createElement('span');span.id='notice15'+i;span.style.scrollMarginTop='80px';span.textContent=text.slice(start,cuts[i+1]);return span}));
}
function help(){
 panel('Field guide','quest',guide151(),false);
}
function plan(t,index=-1){
 if(index<0&&(lockReason(state,t,0)||!canPay(state,price(t,0))))return buildingOffer(t);
 closePanel();
 let at=index>=0?state.town[index]:null;
 if(!at){
  const preferred=snapPlot(focus);
  const choices=[[preferred.x,preferred.z],[5.9,-2.7],[6.5,5.6],[-2.1,9.4],[9.6,1.4],[6.6,9.8],[1.9,10.3],[-3.6,-6.1],[4.3,-7.2],[10.4,-5]];
  let valid=choices.find(([x,z])=>!plot(state,x,z));
  if(!valid){
   search:for(const r of [12,22,34])for(let z=-r;z<=r;z+=.5)for(let x=-r;x<=r;x+=.5)if(!plot(state,x,z)){valid=[x,z];break search}
  }
  if(!valid)return estates();
  at={x:valid[0],z:valid[1]};
 }
 placement={t,index,x:at.x,z:at.z,turn:at.turn||0};
 if(index>=0)root3.children.find(o=>o.userData.build===index).visible=false;
 streetScene();focus={x:at.x,z:at.z};zoom=townEditor?.beforePlan?.zoom||.84;updateCam();
 const p=bake(plannedModel(t,at,index));p.rotation.y=(at.turn||0)*PI/2;preview=new T.Group();preview.add(p);
 const tile=box3(preview,0x29dd67,0,.15,0,3.42,.1,3.42);tile.material=new T.MeshBasicMaterial({color:0x29dd67});
 p.position.y=.21;
 for(const d of [-1,1]){
  const a=box3(preview,0x29dd67,0,.31,1.74*d,3.56,.16,.11);a.material=tile.material;
  const b=box3(preview,0x29dd67,1.74*d,.31,0,.11,.16,3.56);b.material=tile.material;
 }
 p.material=new T.MeshLambertMaterial({flatShading:true,vertexColors:true,transparent:true,opacity:.73});
 root3.add(preview);screen();
}
function ghost(){
 const {x,z,index}=placement,issue=plot(state,x,z,index);
 preview.position.set(x,0,z);preview.children[1].material.color.set(issue?0xeb3943:0x29dd67);
 $('valid').textContent=plotHint(x,z,issue);
 if(typeof placementImpact10==='function')placementImpact10(state,placement,issue);
 if(!issue&&['tower','fortress'].includes(placement.t)&&typeof coverReadout15==='function'){
  const cover=coverReadout15(state,placement);
  if(cover)$('valid').textContent='Cover · '+cover;
 }
 document.querySelector('[data-do=put]').disabled=!!issue;
}
function leavePlan(reset=true){
 if(placement.index>=0)root3.children.find(o=>o.userData.build===placement.index).visible=true;
 preview.children[0].material.dispose();preview.children[1].material.dispose();
 preview.children[0].geometry.dispose();preview.removeFromParent();preview=null;placement=null;
 if(reset)recenter();
}
function puzzle(j,hint=false){return puzzleUI.shrine(j,hint)}
function action(a){
 const [op,arg]=a.split(':'),i=Number(arg),s=state,j=s.journey;

 if(op==='vale')return valeAction280(a);
 if(!j&&op==='legend219')return legendAction219(arg);
 if(!j&&op==='baker229'&&modal.hidden&&!townEditor&&s.town[i]?.t==='farm')return inspect(i);
 if(!j&&op==='work229')return workAction229(arg);
 if(!j&&op==='court219')return courtAction219(arg);
 if(!j&&op==='meet209')return meet209(i);
 if(!j&&op==='treaty209')return sign209(arg);
 if(!j&&op==='front16')return frontAction16(arg);
 if(frontActive16()){if(op==='close'||op==='goBack')frontAction16('resume');return}
 if(typeof roadAction179==='function'&&roadAction179(op,arg))return;
 if(!j&&op==='site240'&&!townEditor&&modal.hidden){
  const job=s.jobs16?.queue.find(task=>task.id===i);
  if(!job)return;
  jobsAction16();
  const row=modal.querySelector('[data-task16="'+i+'"]');
  if(row)focusSite240(row);
  return;
 }
 if(!j&&op==='jobs16')return jobsAction16(arg);
 if(!j&&op==='citizen190')return citizenAction190(arg);
 if(j&&op==='dig190')return excavation190(j,arg);
 if(op==='chronicle190')return chronicleAction190(arg);
 if(!j&&op==='tales189')return talesAction189(arg);
 if(!j&&op==='supply16'){
  if(claimGift16(state)){save();screen();workPanel16();soundCue('gear');toast('Daily supplies collected')}
  return;
 }
 if(audit10.enabled)note10('control',op);
 if(!j&&op==='siege14')return siegeAction14(arg);
 if(!j&&op==='council13')return councilAction13(a.slice(10));
 if(!j&&op==='bonds13')return bondsAction13(a.slice(8));
 if(!j&&op==='watch13')return watchAction13(a.slice(8));
 if(!j&&op==='works13')return worksAction13(a.slice(8));
 if(op==='approach10'||op==='cross10'){stopGather();return branchAction10(op,i)}
 if(op==='auditClear'||op==='auditToggle')return toggleLog10(op==='auditClear');
 tone(440,.055);
 if(j?.road)return roadAction(op);
 if(op!=='autoGather'&&op!=='autoRun41')stopGather();
 if(typeof bossAction41==='function'&&bossAction41(a))return;
 if(!j&&typeof workshopAction==='function'&&workshopAction(op,arg,i))return;
 if(typeof worldAction==='function'&&worldAction(op,arg,i,a))return;
 if(typeof companionAction270==='function'&&companionAction270(a))return;
 if(!j&&op==='regional270')return regionalAction270(a);
 if(domainAction(a)||archiveAction(op)||heroAction(a)||sagaAction(a)||townAction(op,arg,i))return;
 switch(op){
  case 'skyHint':return puzzleUI.sky(j,true);
  case 'unseal':j.order.pop();save();return puzzle(j);
  case 'unsky':j.code.pop();save();return alignPanel();
  case 'close':dismissPanel();return;
  case 'home':recenter();return;
  case 'motion6':return motionToggle6();
  case 'access43':return switchAccess43(arg);
  case 'settings':return settings();
  case 'audio':s.sound=!s.sound;if(s.sound)soundtrack.unlock(true);soundtrack.sceneMix();save();return settings();
  case 'graphics':s.quality=!s.quality;resize();rebuild();redrawScene();save();return settings();
  case 'help':return help();
  case 'reset':return panel('New game','helm','<p>Highkeep '+lvl(state,'keep')+' · '+state.town.length+' buildings<br>Erase your local kingdom, quest progress and equipment? This cannot be undone.</p>'+cta('settings','Keep my kingdom')+cta('records','Back up my town','')+cta('erase','Erase and start over','red'),false);
  case 'erase':{
   const next=initJobs16(fresh());
   try{
    writePrimary(localStorage,key,JSON.stringify(next),localStorage.getItem(key));
    state=next;loadedVale=null;readFailed=false;
    for(const suffix of ['-backup','-previous','-legacy','-repair15'])localStorage.removeItem(key+suffix);
   }catch(err){
    console.error(err);
    if(state!==next)return toast('Reset failed. Kingdom unchanged.');
    recenter();refresh();return toast('Reset complete. Old backups could not be erased.');
   }
   recenter();return refresh();
  }
  case 'stock':if(!j)showStock15();return;
  case 'inquiry':if(!j)casePanel(i);return;
  case 'quest':return questPanel();
  case 'tales':return sidePanel();
  case 'legend':return legendPanel();
  case 'startHunt':if(depart(s,0,true))startRoad();return;
  case 'pickLock':return startLock();
  case 'safeGold':return resolveChest(false);
  case 'policy42':return choosePolicy42(arg);
  case 'autoRun41':return toggleRun41();
  case 'autoGather':return toggleGather();
  case 'forgePick':
   if(activeService()==='forge'&&stationMake10(s,'pick')){save();screen();smithy();soundCue('gear');toast('Tempered pick · '+s.lockpicks+' owned')}
   return;
  case 'undoNine15':{const old=nineOwner15===s&&undoNine15.pop();if(!s.moon&&old){s.tiles=old.tiles;selected=old.selected;save()}return ninePanel()}
  case 'nine':selected=s.tiles.indexOf(0);return ninePanel();
  case 'nineHint':return ninePanel(true);
  case 'nineReset':stashNine15(s);s.tiles=[...fixedTablets];selected=1;save();return ninePanel();
  case 'tile':if(s.tiles[i]&&!fixedTablets[i])stashNine15(s);selected=i;setTablet(s,i,0);save();return ninePanel();
  case 'digit':stashNine15(s);if(setTablet(s,selected,i)){selected=s.tiles.indexOf(0);save()}return ninePanel();
  case 'checkNine':if(winNine(s)){fanfare();save();screen();return ninePanel()}return toast('Some lines still do not total 15.');
  case 'build':return;
  case 'lookDone':case 'cancelStreets':resetTool();refresh();return;
  case 'realm':seeBorder15();return realmPanel();
  case 'inspect':return inspect(i);
  case 'keep':return lvl(s,'quarry')?inspect(0):buildPanel();
  case 'forge':return smithy();
  case 'market':return market();
  case 'bag':return bagPanel();
  case 'catalog':if(!j)return craftCatalog(arg);return;
  case 'smith':return smithy();
  case 'survey':return cityMap(true);
  case 'cityMap':return cityMap();
  case 'locate':closePanel();recenter(s.town[i].x,s.town[i].z);return toast(structures[s.town[i].t][0]+' · Lv '+s.town[i].l);
  case 'travel':if(!returnToWorld())worldAtlas(opening175(state));return;
  case 'outdoors':return outdoorAtlas();
  case 'oaths':return oathBoard();
  case 'oathBrief':return oathBrief(i);
  case 'swear':if(swear(s,i))startRoad();return;
  case 'wildBrief':return wildBrief(arg);
  case 'wild':if(startWild(s,arg))startRoad();return;
  case 'selectSky':if(!j.code.includes(i))j.code.push(i);save();return alignPanel();
  case 'clearSky':j.code=[];save();return alignPanel();
  case 'solveSky':if(alignSky(s))return wildComplete(j);return toast('The rings grind to a halt. Check the clues.');
  case 'status':return status();
  case 'objective151':if(j&&!j.road)return objective151(j);return;
  case 'leave':
   if(j?.stepWon270)return homecoming();
   if(j?.wild&&!j.cleared)return panel('End the journey?','map',leaveField14(state,j)+prices(j.loot)+cta('close','Keep exploring')+cta('confirmLeave','Return to Crownvale',''),false);
   if(j?.rooms&&(!j.cleared||j.trial&&!j.medal))return panel('Leave the dungeon?','map','<b>Pending · '+escapeVale(missionTitle41(j))+'</b><p>Keep supplies + XP · Reset map, key and blessing</p>'+prices(j.loot)+cta('close','Stay in the dungeon')+cta('confirmLeave','Return to Crownvale',''),false);
   return homecoming();
  case 'confirmLeave':return homecoming();
  case 'target':return approach(j.nodes[i]);
  case 'act':if(typeof useField9==='function'&&useField9(state))return;return interact();
  case 'vitals15':if(j){
   const gained=tonicAmount15(state);
   return panel('Health','heart','<div class="kit">'+j.hp+' / '+health(state)+' HP · '+icon('potion')+' ×'+s.potion+'</div>'+cta('dose15',j.oath&&j.id===3?'Oath · No tonics':!s.potion?'Out of tonics':gained?'Use 1 tonic · +'+gained+' HP':'Full health','green',!s.potion||!gained||j.oath&&j.id===3)+cta('close','Resume',''),false)
  }return;
  case 'dose15':if(j&&tonic(s)){save();closePanel();fieldHUD()}return;
  case 'heal15':if(j&&j.hp<=health(s)*.35&&tonic(s)){save();fieldHUD();closePanel();toast('Healed · '+j.hp+' HP')}return;
  case 'drink':if(j.oath&&j.id===3)return toast('The empty flask · No tonics');if(tonic(s)){tone(792,.27);save();fieldHUD()}else toast(s.potion?'Already at full health':'Brew at the Alchemist');return;
  case 'evade':if(evade(j,stick)){goal=null;tone(244,.23,'triangle')}return;
  case 'plan':return plan(arg);
  case 'move':return plan(s.town[i].t,i);
  case 'rotatePlan':placement.turn=(placement.turn+1)%4;preview.children[0].rotation.y=placement.turn*PI/2;return;
  case 'cancel':leavePlan();streetScene();screen();return;
  case 'put':{
   const {x,z,t,index}=placement;
   if(index<0&&timed16(s))return requestBuild16(placement);
   if(!construct(s,t,x,z,index))return toast('Cannot build here');
   s.town[index<0?s.town.length-1:index].turn=placement.turn;
   leavePlan(false);fanAndRefresh(structures[t][0]+(index<0?' built':' moved'));startConstruction(index<0?s.town.length-1:index);return;
  }
  case 'up':
   if(timed16(s))return requestUpgrade16(i);
   if(!upgrade(s,i))return toast('Check the upgrade requirements');
   save();rebuild();screen();management(i,true);soundCue('gear');startConstruction(i,true);return;
  case 'judgment':if(passJudgment(s,arg)){save();screen();questPanel();fanfare()}return;
  case 'claim':
   if(claim(s)){
    s.lastClaim151={chapter:s.chapter,grant:s.chapter===10?pendingRestoration(s):null};
    save();screen();questPanel();soundtrack.result(s.chapter===10?'coronation':'triumph');
   }return;
  case 'all':{
   const before={...s};s.town.forEach((_,i)=>collect(s,i));
   closePanel();screen();save();tone(876,.14);
   if(typeof cityReward15==='function'&&cityReward15(before))return;
   return toast(goods.filter(g=>s[g]>before[g]).map(g=>'+'+(s[g]-before[g])+' '+g).join(' · ')||'Stores are filling');
  }
  case 'get':{
   if(typeof collectGroup15==='function'&&collectGroup15(i))return;
   const b=s.town[i],n=collect(s,i);if(!n)return inspect(i);
   screen();save();tone(890,.16);if(typeof cityReward15==='function')cityReward15(null,b,n);if(!modal.hidden){management(i);modal.querySelector('.station')?.insertAdjacentHTML('afterbegin','<div class="receipt" role="status">'+icon(yields[b.t])+'+'+n+' · '+supplyNames[yields[b.t]]+'</div>');return}pop(b,'+'+n+' '+yields[b.t]);return;
  }
  case 'buy':case 'sell':{
   if(s.journey||!lvl(s,'market')||!goods.slice(0,3).includes(arg))return;
   const buying=op==='buy';
   if(!pay(s,buying?{gold:5}:{[arg]:10}))return toast('Not enough '+(buying?'gold':arg));
   give(s,buying?{[arg]:10}:{gold:3});screen();save();market();return;
  }
  case 'craft':{
   if(!stationMake10(s,arg))return toast('Check workshop and supplies');
   save();screen();if(arg==='potion')brewHouse();else smithy();soundCue('gear');toast(arg==='potion'?'Red tonic · '+s.potion+' owned':arg==='blade'?'Shared gear · +6 ATK':'Shared gear · +18 HP');return;
  }
  case 'brief':return briefing(i);
  case 'training':return trainingPanel();
  case 'train':
   if(!train(s,arg))return toast('Need '+(shortages(tuition(s,arg))||'a training point'));
   save();screen();trainingPanel();fanfare();return;
  case 'trials':return trialsPanel();
  case 'trial':
   if(trialStart(s,i,true))startRoad();
   return;
  case 'door':return roomDoor(arg);
  case 'seek':closePanel();return approach(threat(j));
  case 'pledge':if(pledge(s,arg)){closePanel();save();makePins();fieldHUD();fanfare();toast('Blessing active until you return')}return;
  case 'privacy':return privacyPanel();
  case 'licenses':return licenses15();
  case 'license15':return $('notice15'+i)?.scrollIntoView();
  case 'sample15':if(s.sound&&['triumph','lament'].includes(arg))soundtrack.result(arg);return;
  case 'zone':
   if(depart(s,i))startRoad();return;
  case 'seal':if(!j.order.includes(seals[i]))j.order.push(seals[i]);break;
  case 'light':j.lights=toggle(j.lights,i);tone(j.lights[i]?680:188,.13);break;
  case 'clear':j.order=[];j.lights=[false,true,false,false,true];break;
  case 'hint':return puzzle(j,true);
  case 'solve':{
   const n=j.nodes.find(n=>n.t==='shrine');
   if(!harvest(s,n))return toast('The stones are silent. Try a different order.');
   if(j.rule280&&!j.medal){closePanel();save();fieldHUD();fanfare();return toast(starHint280(j).text)}
   fanfare();save();fieldHUD();return panel('The bell awakens','brassKey','<p>The bronze sings again. A hidden chamber opens under the stones.</p>'+prices({...cost(5,6,1,4),steel:j.steelEarned})+cta('leave','Return home')+cta('close','Keep exploring',''));
  }
  default:return;
 }
 save();puzzle(j);
}
function fanAndRefresh(msg){refresh();fanfare();toast(msg)}
function approach(n){
 if(!n||n.done||n.t==='trap'||state.journey?.wild&&!wildCanTap(state.journey,n))return;
 if(dist(state.journey,n)<(enemy(n)?heroReach(state):1.92)&&clearRoom10(state.journey,n)){goal=null;return interact(n)}
 goal={target:n,x:n.x,z:n.z};
}
function reachable(j){
 const foe=nextTarget(j,true);if(foe&&dist(foe,j)<=heroReach(state)&&clearRoom10(j,foe))return foe;
 const n=nextTarget(j);
 if(!n||enemy(n)||dist(n,j)>2.15||!clearRoom10(j,n))return null;
 // A random beacon may land on the sluice. The exact story target wins a tie.
 if(j.well10&&!autoGather){
  const task=storyAction10(j);
  if(task?.key==='gate'&&dist(j,task)<=dist(j,n))return null;
 }
 return n;
}
function searchGround(j){
 const nearby=j.nodes.filter(n=>!n.done&&(n.t==='track'||goods.includes(n.t))&&
  (!j.wild||inSight(j,n)&&wildCanTap(j,n))).sort((a,b)=>Number(b.t==='track')-Number(a.t==='track')||dist(a,j)-dist(b,j))[0];
 const pulse=document.querySelector('.strike');
 if(pulse&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  pulse.animate([{outline:'1px solid #ffdc86'},{outline:'16px solid transparent'}],{duration:460});
 if(!nearby)return toast('No tracks or supplies nearby');
 const pin=pinList.find(mark=>mark.n===nearby)?.el;
 if(pin&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  pin.animate([{boxShadow:'0 0 0 1px #ffe99b'},{boxShadow:'0 0 0 15px transparent'}],{duration:550,iterations:2});
 toast((nearby.t==='track'?'Tracks':roomSupply(j,nearby)?.name||supplyNames[nearby.t])+' · '+heading(j,nearby)+' · '+Math.ceil(dist(j,nearby))+' m');
}
function interact(n=reachable(state.journey)){
 const j=state.journey;
 if(!n&&typeof useStory10==='function'&&useStory10(j))return;
 if(j.deep6?.below)return useDeep6(j);
 if(!n&&j.land42&&nearSecret42(j))return unearth42(j);
 if(!n&&j?.front43&&typeof useFront43==='function'&&useFront43(j))return;
 if(!n&&j?.season5&&typeof useSeason5==='function'&&useSeason5(j))return;
 if(!n&&j?.deep6&&typeof useDeep6==='function'&&useDeep6(j))return;
 if(!n&&j.cleared)return searchGround(j);
 if(j.expanse!=null&&!enemy(n||{}))return useField(j,n);
 if(j.wild&&!n)return scout(j);
 if(j.wild&&wildProps[n.t])return interactWild(j,n);
 if(!n&&j.rooms)return threat(j)?approach(threat(j)):searchGround(j);
 if(!n){const found=nextTarget(j);if(found)return approach(found);goal=null;return toast('Area cleared. No tracks nearby.')}
 if(enemy(n)){
  const dmg=attack(state,n);
  if(dmg){soundtrack.at('strike',j,n);if(!j.shot)pop(n,'-'+dmg);
   if(!n.beast&&!(typeof bossKind41==='function'&&bossKind41(j,n))&&n.enraged&&!n.announced){n.announced=true;toast(n.t==='boss'?'Armor shattered · Watch for double strikes':'Frenzy · Dodge the double strike')}
   if(n.done&&!(n.role==='lord'&&j.cleared)){toast(((typeof bossName41==='function'&&bossName41(j,n))||n.heroName|| (n.legend?'Pale king':n.t==='boss'?'Orrek':zones[j.id][4]))+' defeated · +'+(n.deadXP??(n.legend?77:n.t==='boss'?100:12))+' XP'+bossReceipt41(j,n));save()}
  }
 }else if(n.t==='shrine')puzzle(j);
 else if(n.t==='camp'){if(j.oath&&j.id===3)return toast('The empty flask · No blessings');campPanel()}
 else{
  if(n.t==='chest')return lockPanel(n);
  const c=harvest(state,n);if(!c)return;
  soundtrack.at(n.t,j,n);save();
  if(n.t==='track'){
   if(j.saga&&Object.values(current(j).exits).includes('hollow')){rebuild();makePins()}
   toast(j.saga?'Trail found':'Fresh tracks · +5 damage this hunt');
  }
  else if(n.t==='rune'){soundCue('gear');toast('Brass key found · Sanctuary unlocked')}
  else pop(n,'+'+c[n.t]+' '+n.t+(typeof siteBonusLabel==='function'?siteBonusLabel(n):''));
 }
 fieldHUD();
}
function fieldHUD(){
 const j=state.journey;
 if(!j||j.road||!hud.isConnected)return;
 const act=hud.querySelector('.strike'),roll=hud.querySelector('.dodge'),area=hud.querySelector('.area');
 if(!act||!roll){cancelControls();return screen()}
 const n=reachable(j);
 heroVitals(state);
 if(typeof cueArms179==='function')cueArms179(state,n,act);
 statusVoice6(j);
 updateMini(j);
 if(typeof bossHUD41==='function')bossHUD41(j);
 if(typeof expeditionHUD41==='function')expeditionHUD41(j);
 roll.classList.toggle('counter',combatCue(j).includes('Dodge!'));
 if(j.wild){wildTrail161(j);return wildernessHUD(j,n,act)}
 const type=n?.t||'search';
 const mode=n?type:j.rooms&&!j.cleared&&threat(j)?'engage':'search';
 if(act.dataset.mode!==mode){
  act.dataset.mode=mode;
  const [pic,txt]=!n?mode==='engage'?['sword','Engage']:['search','Search']:enemy(n)?['sword','Strike']:({camp:['fire','Rest'],rune:['brassKey','Key'],chest:['chest','Open'],track:['wolf','Track'],shrine:['brassKey','Solve'],food:['food','Pick']}[type]||['axe','Gather']);
  const source=roomSupply(j,n);
  act.innerHTML=type==='chest'?icon('brassKey')+'Lockpick':icon(source?sourceIcon41(source,n):pic)+(source?.action||txt);
  act.setAttribute('aria-label',type==='chest'?'Lockpick · '+(source?.name||'Chest'):source?source.action+' · '+source.name:txt);
 }
 const target=j.nodes.find(n=>!n.done&&(n.t==='shrine'||j.legend&&(j.tracked?n.legend:n.t==='track')))||nextTarget(j,true)||nextTarget(j);
 let guide='Area cleared';
 if(target){
  const dx=target.x-j.x,dz=target.z-j.z;
  const angle=Math.atan2(dz*38+dx*12,dx*38-dz*12);
  guide=(target.legend?'Pale king':target.t==='shrine'?'Shrine':target.t==='boss'?'Orrek':enemy(target)?zones[j.id][4]:target.t)+' '+['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(angle*4/Math.PI)+8)%8]+' '+Math.ceil(dist(target,j))+' m';
 }
 const title=(j.legend?'Wild hunt':zones[j.id][0])+' · '+(j.trophy?'Trophy won':!j.legend&&complete()?'Quest complete':guide);
 if(j.rooms)updateRoomHUD(j);else if(area.textContent!==title)area.textContent=title;
 captureVitals(j);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b?.dataset.material239){source239(b);return}
 if(b?.dataset.guide229){guide229(b);return}
 if(graphicsLost&&modal.hidden)return;
 if(b?.dataset.do==='act'&&e.detail&&consumedStrike){consumedStrike=false;return}
 if(b?.dataset.do&&!b.disabled){
  const stock=b.dataset.do==='stock'&&e.target.closest('[data-stock]')?.dataset.stock;
  openPane(e.target.closest('.nameplate151 .portrait190')&&b.dataset.do.startsWith('inspect:')?b.dataset.do.replace('inspect:','meet209:'):b.dataset.do);
  if(stock){
   const entry=Array.from(modal.querySelectorAll('[data-good]')).find(x=>x.dataset.good===stock);
   if(entry){entry.classList.add('focus9');entry.parentElement.prepend(entry)}
  }
 }
 else if(e.target===modal&&!closeGuide229())dismissPanel();
});
window.gameBack=()=>{
 if(closeGuide229())return true;
 if(frontActive16()){frontAction16(modal.hidden?'pause':'resume');return true}
 if(townEditor){workshopBack();return true}
 if(!modal.hidden&&modal.querySelector('.worldSheet')){dismissWorldSheet();return true}
 if(!modal.hidden&&heroBack())return true;
 if(!modal.hidden&&modal.querySelector('.dvBack'))openPane('goBack');
 else if(!modal.hidden)dismissPanel();
 else if(styling>=0)action('lookDone');
 else if(brush)action('cancelStreets');
 else if(placement)action('cancel');
 else if(state.journey?.road)roadAction('roadPause');
 else if(state.journey)status();
 else return false;
 return true;
};
const pointers=new Map(),keys=new Set(),secondary=new Map();
let pressed10=null;
function stalePress10(b,e){
 const a=pressed10;
 return a&&(!a.j||state.journey!==a.j||a.room!==a.j.room||!a.n&&(a.mode!==b.dataset.mode||a.job!==b.dataset.job9)||reachable(a.j)!==a.n||!Number.isFinite(e.clientX+e.clientY)||!b.contains(document.elementFromPoint(e.clientX,e.clientY)));
}
let pinch=0,stickId,dragged=false,attackId=null,consumedStrike=false;
function direction(x,z){
 const l=Math.hypot(x,z);if(!l)return null;
 if(state.journey?.vale280||state.journey?.rooms||state.journey?.wild)return {x:x/l,z:z/l};
 return {x:(x*.953+z*.301)/l,z:(z*.953-x*.301)/l};
}
function steering(e){
 const base=document.querySelector('.stick');if(!base)return;
 const r=base.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,l=Math.hypot(x,z),k=Math.min(1,36/(l||1));
 base.firstChild.style.transform='translate('+x*k+'px,'+z*k+'px)';stick=l<6?null:direction(x,z);goal=null;
}
hud.onpointerdown=e=>{
 if(graphicsLost)return;
 if(e.target.closest('.stick,.actions,.hrBattle'))stopGather();
 const pad=e.target.closest('.stick');
 if(pad&&stickId==null){stickId=e.pointerId;pad.setPointerCapture(e.pointerId);steering(e)}
 const control=e.target.closest('.actions button,.hrBattle button,.bossAct41');
 if(!control||control.disabled||!modal.hidden)return;
 if(control.matches('.strike')&&attackId!=null)return;
 if(e.pointerType==='touch'&&!e.isPrimary)secondary.set(e.pointerId,control);
 if(control.matches('.strike')){
  attackId=e.pointerId;buttonHeld=true;
  const j=state.journey;
  pressed10={j,room:j?.room,n:j&&reachable(j),mode:control.dataset.mode,job:control.dataset.job9};
  consumedStrike=!!state.journey&&!state.journey.mission8?.fuse&&enemy(reachable(state.journey)||{});
  if(consumedStrike){goal=null;interact()}
  else if(control.dataset.mode==='engage'&&state.journey?.rooms&&!state.journey.mission8?.fuse&&!stick){
   const foe=threat(state.journey);
   if(foe){pressed10.n=foe;consumedStrike=true;approach(foe)}
  }
 }
};
hud.onpointermove=e=>{if(e.pointerId===stickId)steering(e)};
function release(e){
 if(e.pointerId===stickId){
  stick=null;stickId=null;const nub=document.querySelector('.stick div');if(nub)nub.style.transform='';
 }else if(e.pointerId===attackId){
  const actionButton=hud.querySelector('.strike');
  if(!consumedStrike&&(e.type!=='pointerup'||!actionButton||stalePress10(actionButton,e)))consumedStrike=true;
  pressed10=null;buttonHeld=false;attackId=null;
 }
 // Browsers synthesize clicks only for the primary finger.
 const b=secondary.get(e.pointerId);secondary.delete(e.pointerId);
 if(!b||!b.isConnected||!modal.hidden||e.type!=='pointerup'||b.disabled)return;
 if(b.dataset.do==='act'&&consumedStrike){consumedStrike=false;return}
 if(b.contains(document.elementFromPoint(e.clientX,e.clientY)))openPane(b.dataset.do);
}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
window.addEventListener('lostpointercapture',e=>{
 pointers.delete(e.pointerId);
 if(e.pointerId===stickId||e.pointerId===attackId||secondary.has(e.pointerId))release(e);
});
// A fling can suppress the browser's next tap. Reset on release inside the button.
hud.addEventListener('touchend',e=>{
 if(state.journey||!modal.hidden||graphicsLost||e.touches.length||!e.cancelable)return;
 const btn=e.target.closest('[data-do="home"],[data-do="cameraHome"]'),end=e.changedTouches[0];
 if(!btn||!end)return;
 e.preventDefault();
 if(btn.contains(document.elementFromPoint(end.clientX,end.clientY)))openPane(btn.dataset.do);
},{passive:false});
function boundedZoom(z){return state.journey?clamp(z,state.journey.rooms?.94:.69,1.68):clamp(z,.5,2.5)}
function changeZoom(z){zoom=boundedZoom(z);updateCam();positionPins()}
function moveCityCamera(from,x,y){
 const to=ground(x,y);
 focus.x=clamp(focus.x+from.x-to.x,-34,34);
 focus.z=clamp(focus.z+from.z-to.z,-32,33);
 updateCam();positionPins();
}
function cityGesture(){
 const [a,b]=pointers.values(),dx=b.x-a.x,dz=b.z-a.z;
 const x=(a.x+b.x)/2,y=(a.z+b.z)/2,length=Math.hypot(dx,dz);
 if(length<12)return;
 const grip=a.grip;
 if(!grip){
  a.grip={dx,dz,length,zoom,yaw:cityYaw,anchor:ground(x,y)};
  return;
 }
 const turn=Math.atan2(grip.dx*dz-grip.dz*dx,grip.dx*dx+grip.dz*dz);
 cityYaw=(grip.yaw+turn)%(2*PI);
 zoom=boundedZoom(grip.zoom*length/grip.length);
 // Keep the ground under the fingers stationary, even over the offset editor viewport.
 updateCam(true);moveCityCamera(grip.anchor,x,y);
}
function span(){const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.z-b.z)}
// A new dialog can appear under a lifted finger before the browser dispatches its synthetic click.
canvas.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
// Collection buttons overlay the terrain. They must participate in multi-touch
// without collecting from the building when the first finger lifts.
pins.addEventListener('pointerdown',e=>{
 if(state.journey||e.pointerType==='touch')canvas.onpointerdown(e);
});
pins.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
canvas.onpointerdown=e=>{
 if(graphicsLost||!modal.hidden||state.journey?.road||pointers.size>=2||e.button!==0)return;
 stopGather();
 canvas.setPointerCapture(e.pointerId);
 const x=e.clientX,z=e.clientY;
 pointers.set(e.pointerId,{x,z,ox:x,oz:z,resident:!!e.target?.closest('.nameplate151 .portrait190'),control:e.target?.closest('button')});if(pointers.size===1)dragged=false;
 if(state.journey){
  const start=pointers.get(e.pointerId);
  start.j=state.journey;start.room=start.j.room;
  start.mark=nearestMark151(x,z);
  if(start.mark)start.mark.el.classList.add('focus151');
 }
 if(pointers.size===2){
  clearFocus151();
  dragged=true;pinch=span();
  if(!state.journey&&!frontActive16()){pointers.values().next().value.grip=null;cityGesture()}
 }
};
canvas.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return;
 if(frontActive16()){
  const dx=e.clientX-p.x,dy=e.clientY-p.z;p.x=e.clientX;p.z=e.clientY;
  if(pointers.size===2){const d=span();if(pinch>0&&d>0)zoomFront16(d/pinch);pinch=d;return}
  if(Math.hypot(p.ox-p.x,p.oz-p.z)>7)dragged=true;
  if(dragged)panFront16(dx,dy);
  return;
 }
 const x=e.clientX,z=e.clientY,prev=pointers.size===1&&!state.journey?ground(p.x,p.z):null;
 p.x=x;p.z=z;
 if(pointers.size===2){
  if(!state.journey)return cityGesture();
  const d=span();if(pinch>0)changeZoom(zoom*d/pinch);pinch=d;return;
 }
 if(!dragged&&Math.hypot(p.ox-x,p.oz-z)>6){dragged=true;clearFocus151()}
 if(dragged&&prev)moveCityCamera(prev,x,z);
};
canvas.onpointercancel=e=>pointers.delete(e.pointerId);
canvas.onpointerup=e=>{
 const start=pointers.get(e.pointerId);
 if(!pointers.delete(e.pointerId)||dragged||!modal.hidden||state.journey?.road||Math.hypot(start.ox-e.clientX,start.oz-e.clientY)>6)return;
 const x=e.clientX,y=e.clientY,p=ground(x,y),j=state.journey;
 if(frontActive16())return targetFront16(p);
 if(j?.vale280&&j===start.j&&stickId==null)return tapVale280(j,x,y,p);
 if(start.j){
  if(j!==start.j||start.room!==j.room||stickId!=null||attackId!=null)return;
  if(start.mark){
   const {el,n,i}=start.mark;
   if(el.isConnected&&!el.hidden&&!el.disabled&&!n.done&&(i==null||j.nodes[i]===n))openPane(el.dataset.do);
   return;
  }
 }
 if(start.control){
  if(!j&&start.control.isConnected&&start.control.contains(document.elementFromPoint(x,y)))openPane(start.resident&&start.control.dataset.do?.startsWith('inspect:')?start.control.dataset.do.replace('inspect:','meet209:'):start.control.dataset.do);
  return;
 }
 if(townEditor&&!placement&&!brush)return workshopPick();
 if(styling>=0)return;
 if(brush)return setStreet(p);
 if(placement){Object.assign(placement,snapPlot(p,placement.index));ghost();return}
 if(j){
  if(j.expanse!=null&&typeof tapStar43==='function'&&tapStar43(j,x,y))return;
  let hit,nearest=Infinity;
  for(const actor of actors){
   const {obj,n}=actor;
   if(n===j||n.done||n.t==='trap'||!obj.visible||j.wild&&!wildCanTap(j,n))continue;
   const point=ray.intersectObject(obj)[0];
   if(point&&point.distance<nearest){nearest=point.distance;hit=actor}
  }
  const door=passageAt(j,p);
  if(hit)approach(hit.n);else if(door)roomDoor(door);else {const b=j.expanse!=null?60:j.wild?16:j.rooms?5:9;goal={x:clamp(p.x,-b,b),z:clamp(p.z,b===9?-10:-b,b===9?10:b)};if(j.rooms&&typeof clipChamber==='function')clipChamber(j,goal)}
 }else{
  const hit=ray.intersectObjects(root3.children.filter(o=>o.userData.build!=null),true)[0];
  if(hit)openPane('inspect:'+hit.object.parent.userData.build);
  else if(typeof tapWall250==='function')tapWall250(x,y,p);
 }
};
canvas.onwheel=e=>{e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.0015))};
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!e.repeat)window.gameBack();return}
 if(graphicsLost)return;
 if(!modal.hidden||!state.journey||state.journey.road||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d',' ','shift'].includes(e.key.toLowerCase()))return;
 if(e.key===' '&&e.target.closest?.('button'))return;
 e.preventDefault();stopGather();
 keys.add(e.key.toLowerCase());if(!e.repeat&&e.key===' '&&!(typeof useField9==='function'&&useField9(state)))interact();if(!e.repeat&&e.key==='Shift')action('evade');
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function tick(dt){
 const j=state.journey;
 if(j?.vale280)return tickVale280(state,j,dt);
 if(typeof duelPaused10==='function'&&duelPaused10(j))return;
 j.walk=false;
 const k=key=>keys.has(key)?1:0;
 const dir=stick||direction(k('d')-k('a')+k('arrowright')-k('arrowleft'),k('s')-k('w')+k('arrowdown')-k('arrowup'));
 if(dir){
  moveTo(j,dir.x,dir.z,dt*4.5*(1+.04*lvl(state,'stable'))*(typeof mountPace5==='function'?mountPace5(j):1));goal=null;
  if(j.rooms)for(const d of Object.keys(current(j).exits)){
   const [x,z]=cardinal[d];
   if(dir.x*x+dir.z*z>.65&&dist(j,gateAt(d))<.56&&!barred(j,d))return enterRoom(d);
  }
 }
 else if(autoGather)gatherTick(j,dt);
 else if(goal){
  const t=goal.target||goal;
  if(goal.target&&(t.done||!j.nodes.includes(t)||j.wild&&enemy(t)&&!inSight(j,t)))goal=null;
  else if(goal.target&&j.rooms&&!clearRoom10(j,t))turnCorner10(j,t,dt);
   else if(dist(t,j)>(goal.target?1.57:.08)||goal.target&&j.expanse!=null&&!inSight(j,t)){
   const speed=dt*4.5*(1+.04*lvl(state,'stable'))*(typeof mountPace5==='function'?mountPace5(j):1);
   if(j.expanse!=null)followField(j,t,speed);else moveTo(j,t.x-j.x,t.z-j.z,speed);
  }
  else{goal=null;if(t.door)return enterRoom(t.door);if(t.t==='trail10')return openBranch10();if(t.t&&!t.done)interact(t)}
 }
 if(!modal.hidden)return;
 if((buttonHeld&&pressed10?.n===reachable(j)||k(' '))&&!j.mission8?.fuse&&enemy(reachable(j)||{})&&!j.cool){if(buttonHeld)consumedStrike=true;goal=null;interact()}
 const hit=advance(state,dt);
 if(j.rooms&&!autoGather&&!goal?.target&&!goal?.door&&j.hp>0&&typeof stepRelief==='function')stepRelief(state);
 if(hit&&!autoGather?.run)stopGather('Danger');
 if(hit){if(j.broken&&!j.notified){j.notified=true;toast('Oath broken · Standard loot remains')}pop(j,'-'+hit);tone(68,.27,'triangle')}
 if(j.hp<=0)return homecoming(true);
 const f=1-Math.exp(-dt*12);focus.x+=(j.x-focus.x)*f;focus.z+=(j.z-focus.z)*f;
 updateCam();positionPins();fieldHUD();
 if(performance.now()-lastSave>3000)save();
}
let last=0,graphicsLost=false;
function frame(t){
 requestAnimationFrame(frame);
 // Allow the next refresh without paying the GPU query on discarded frames.
 if(document.hidden||graphicsLost||t-last<(state.quality&&!slowDevice?15.5:27.5)||renderer.getContext().isContextLost())return;
 const elapsed=(t-last)/1000,dt=Math.min(.1,elapsed);last=t;
 if(typeof probe1810!=='undefined'&&probe1810.on){
  const j=state.journey;
  const area=probe1810.suspended||!modal.hidden||endingScene?'':frontActive16()?'Siege':!j?'Town':j.road?roadMoving?j.road.riding?'Ride':'Walk':'':j.rooms?'Dungeon':'Field';
  sample1810(t,area,!!(j&&autoGather));
 }
 if(!frontActive16())pollJobs16();
 if(state.journey?.rule280&&tickTrial280(state)){save();screen()}
 if(state.journey?.step270&&typeof tickSteps270==='function'&&tickSteps270(state,state.journey)){save();screen()}
 if(!modal.hidden&&typeof framePlaces219==='function'&&framePlaces219(dt,t*.001))return;
 if(frontActive16()){if(modal.hidden){runFront16(dt);if(frontActive16())animateWorld(t*.001)}return}
 if(!modal.hidden){if(endingScene)return drawEnding(t);if(modal.querySelector('.cvTerrain')&&t*.001-atlas23.rendered>.12)drawAtlas(t*.001);return}
 if(state.journey?.road){
  tickRoad(elapsed);
  if(state.journey?.road){
   if(roadMoving)adjustResolution(t*.001);
   drawAtlas(t*.001);
  }
  return;
 }
 if(state.journey){
  if(crossingFrame42(t))return;
  tick(dt);
  if(crossingFrame42(t))return;
  if(endingScene)return;
  if(typeof tickAllies280==='function'&&state.journey&&modal.hidden)tickAllies280(state,state.journey,dt);
  if(state.journey){soundtrack.follow(state.journey,t);soundtrack.foley(state.journey,t)}
 }
 animateWorld(t*.001);
}
function redrawScene(){
 if(endingScene)return drawEnding(performance.now(),true);
 if(graphicsLost||renderer.getContext().isContextLost())return;
 if(state.journey?.road||modal.querySelector('.cvTerrain'))drawAtlas(last*.001);
 else if(worldReturn&&atlas23.view)renderer.render(atlas23.view.root,atlas23.view.mapCam);
 else animateWorld(last*.001);
}
window.addEventListener('resize',()=>{cancelControls();hudBounds=null;resize();positionPins();redrawScene()});
function cancelControls(){
 stopGather();
 releaseLock();
 keys.clear();pointers.clear();secondary.clear();atlas23.drag.clear();buttonHeld=dragged=false;consumedStrike=!!pressed10;pressed10=null;pinch=0;
 stick=goal=stickId=attackId=null;
 const nub=hud.querySelector('.stick div');if(nub)nub.style.transform='';
}
window.crownPause=()=>{probe1810.suspended=true;probe1810.scene='';playClock(state,performance.now(),true);soundtrack.pause();cancelControls();if(frontActive16())return frontAction16('pause');save();if(state.journey?.road)roadView();else if(state.journey&&modal.hidden)status()};
window.crownResume=()=>{probe1810.suspended=false;probe1810.scene='';soundtrack.resume();last=performance.now();resize();positionPins();redrawScene()};
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)window.crownPause();else window.crownResume()
});
window.addEventListener('blur',cancelControls);
setInterval(()=>{if(frontActive16())return;hud.querySelector('.jobsToggle16')?.classList.toggle('gift16',giftStatus16(state).available);hallClock();if(!state.journey&&typeof cityCollect15==='function')cityCollect15();if(stockChanged260())makePins()},1000);
if(state.journey&&!state.journey.rooms)focus={x:state.journey.x,z:state.journey.z};
if(!frontActive16())settleJobs16(state);
resize();rebuild();screen();redrawScene();if(frontActive16())frontAction16('pause');$('boot').remove();requestAnimationFrame(frame);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();graphicsLost=true;cancelControls();save();if(storageOK)toast('Graphics interrupted. Progress saved.')});
canvas.addEventListener('webglcontextrestored',()=>{
 graphicsLost=false;last=performance.now();cancelControls();
 const model=placement&&preview;
 if(model)model.removeFromParent();
 resize();rebuild();
 if(model){
  preview=model;root3.add(model);
  const moved=root3.children.find(o=>o.userData.build===placement.index);
  if(moved)moved.visible=false;
 }
 screen();redrawScene();
});
if(restored15)toast(restored15);
if(!storageOK)toast('Storage unavailable. Progress is temporary.');
if(state.journey&&!state.journey.road)status();
if('serviceWorker' in navigator&&location.protocol.startsWith('http')&&location.hostname!=='appassets.androidplatform.net'){
 navigator.serviceWorker.register('./sw.js').catch(err=>{console.warn(err);toast('Offline installation unavailable')});
}
