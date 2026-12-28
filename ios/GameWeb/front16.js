'use strict';
// The siege belongs to the save. Pointer gestures, pause UI and animations are transient.
let pausedFront16=false,command16='rally',paintAt16=0;
function liveAssault16(){return state.front16||null}
function frontActive16(){return !!liveAssault16()}
function validRealm16(s){
 if(s.drill16!==undefined&&s.drill16!==true)return false;
 const n=s.badges16??0;
 if(!Number.isInteger(n)||n<0||n>4095||((n>>6)&~n))return false;
 if(s.banners1810!==undefined&&(!Number.isInteger(s.banners1810)||s.banners1810<0||s.banners1810>63||(s.banners1810&~(n>>6))))return false;
 if(s.scars16!=null&&s.scars16!==true)return false;
 const gift=s.gift16;
 if(gift!==undefined&&(!gift||!Number.isSafeInteger(gift.day)||gift.day<0||gift.day>1e8||!Number.isInteger(gift.count)||gift.count<1||gift.count>7))return false;
 const r=s.front16;
 return r===undefined||(!s.journey&&!!r&&typeof validAssault16==='function'&&validAssault16(r)&&
   (!r.elite1810||!!(n&(1<<r.id)))&&(r.phase==='fight'||r.phase==='prepare')&&(s.council13||r.id===0)&&(!r.id||r.id<6||!!(n&(1<<(r.id-6)))));
}
function localDay16(now=Date.now()){
 const d=new Date(now);
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function giftStatus16(s,now=Date.now()){
 const day=localDay16(now),g=s.gift16,available=!g||day>g.day;
 const count=!available?g.count:!g||day!==g.day+1?1:Math.min(g.count+1,7);
 return {day,count,available,reward:{gold:count+1,food:2+count,wood:count>=4?4:0}};
}
function dividend16(s){
 const g=giftStatus16(s);
 return '<section class="day16"><div><strong>Daily supplies</strong><small>Day '+g.count+' / 7 · '+(g.available?'Ready':'Collected')+'</small>'+
 '<span>'+Array.from({length:7},(_,i)=>'<i class="'+(i<g.count?'lit':'')+'"></i>').join('')+'</span></div>'+
 btn('supply16',g.available?'Claim'+prices(g.reward):'✓ Tomorrow','claim16','Daily supplies',!g.available)+
 '<small>Daily visits grow the gift. A missed day resets only the bonus.</small></section>';
}
function claimGift16(s,now=Date.now()){
 const g=giftStatus16(s,now);
 if(!g.available||s.journey||s.front16)return false;
 give(s,g.reward);s.gift16={day:g.day,count:g.count};return true;
}
function frontierGoal16(s,i){
 if(!(s.badges16&1<<i))return '';
 const rank=2+Math.floor(i/2),need=1+i,known=s.domain?.known?.length||0;
 if(lvl(s,'keep')<rank)return 'Highkeep '+lvl(s,'keep')+' / '+rank;
 if(known<need)return 'Research '+known+' / '+need;
 const site=['mill','stable','farm','tower','quarry','barracks'][i];
 if(lvl(s,site)<2)return structures[site][0]+' '+lvl(s,site)+' / 2';
 return '';
}
function frontDoor16(s,i){
 const intro=!s.council13;
 if(intro)i=0;
 const clear=!!(s.badges16&1<<i),expert=!!(s.badges16&1<<(i+6)),req=clear?frontierGoal16(s,i):'';
 const hard=clear&&!req,id=i+(hard?6:0),gift=border13[i][1];
 const title=intro?'Defend Highkeep':(hard?'Veteran · ':'Defend ')+border13[i][0];
 const sub=intro?(s.drill16?'Practice · No losses':'Live drill · +15 XP'):clear&&req?'Veteran needs '+req:expert?'Mastered · Practice':sorties14[id][1]+' attack · +'+(hard?18:10)+' '+supplyNames[gift];
 return '<div class="frontDoor16">'+btn('front16:enter-'+id,icon('shield')+'<span>'+title+'<small>'+sub+'</small></span><b>›</b>','march16')+
 (hard?btn('front16:enter-'+i,'Normal','plain16'):'')+'</div>'+
 (expert&&!intro?btn('front16:elite-'+(i+6),badge15('pennant')+'Expert siege · '+(s.banners1810&1<<i?'Banner won':'4 steel + 90 XP'),'elite1810'):'')+
 (typeof armyTreaty189==='function'?armyTreaty189(s):'');
}
function frontReward16(s,r){
 const id=r.id,i=id%6,b=1<<id;
 if(r.elite1810){
  if(r.phase!=='won'||id<6||!(s.badges16&b)||(s.banners1810&1<<i))return '';
  s.banners1810=(s.banners1810||0)|1<<i;
  s.steel+=4;s.xp+=90;
  return '<p>'+badge15('pennant')+border13[i][0]+' banner · +4 steel · +90 XP</p>';
 }
 if(s.badges16&b)return '';
 s.badges16=(s.badges16||0)|b;
 const goods16={[border13[i][1]]:id>=6?18:10,steel:id>=6?3:0};
 give(s,goods16);s.steel+=goods16.steel;
 const xp=id>=6?70:35;s.xp+=xp;
 if(!s.siege14)s.siege14={wins:0,flags:0,run:null};
 const prior=!!(s.siege14.wins&b);
 s.siege14.wins|=b;
 if(!prior)s.siege14.flags|=b;
 const message=winJobs16(s);
 return prices(goods16)+'<p>+'+xp+' XP'+(message?' · '+message:'')+'</p>'+
 (prior?'':'<small>'+border13[i][0]+' · 1 raid shield '+(s.council13.owner[i]===3?'active':'stored until claimed')+'</small>');
}
function enterFront16(id,elite=false){
 if(!Number.isInteger(id)||id<0||id>=12||state.journey||townEditor||placement||brush||state.front16||(!state.council13&&id!==0))return;
 if(elite){
  if(id<6||!(state.badges16&1<<id))return;
 }else if(id>=6&&(!(state.badges16&1<<(id-6))||frontierGoal16(state,id-6)))return;
 const r=createAssault16(state,id,elite);
 if(typeof restoreGuard240==='function')restoreGuard240(state,r);
 if(state.scars16)r.keep.hp=Math.ceil(r.keep.max*.9);
 document.getElementById('banner41')?.remove();
 cancelControls();closePanel();state.front16=r;
 pausedFront16=false;command16='rally';paintAt16=0;
 resetFront16();refresh();redrawScene();
}
function concludeFront16(r,abandon=false){
 if(r!==liveAssault16())return;
 const won=r.phase==='won',first=!(state.badges16&1<<r.id),trial=!state.council13;
 delete state.front16;pausedFront16=false;
 let receipt='';
 if(won){
  delete state.scars16;
  if(!trial)receipt=frontReward16(state,r);
  else if(!state.drill16){state.drill16=true;state.xp+=15;receipt='<p>+15 XP · Highkeep drill</p>'}
 }else if(!abandon&&!trial&&first)state.scars16=true;
 cancelControls();settleJobs16(state);recenter();refresh();redrawScene();
 if(abandon)return;
 soundtrack.result(won?'triumph':'lament');
 const broken=state.scars16?'<small>Next defense starts at 90% integrity. Win a trip or repair now.</small>'+cta('front16:mend',icon('stone')+'3 · Repair Highkeep','',state.stone<3):'';
 const lost='<p>'+r.bearing+' breach · Wave '+r.wave+'</p>'+(typeof breach229==='function'?breach229(r):'')+broken;
 panel(won?'Highkeep held':'Keep breached',won?'crown':'shield','<div class="report16">'+icon(won?'shield':'build')+
  '<h3>'+sorties14[r.id][0]+'</h3><b>'+r.kills+' defeated · '+r.wave+' / '+r.waves+' waves</b>'+
  (won?receipt||'<p>Practice complete</p>':(typeof breachGuard239==='function'?breachGuard239(r):'')+lost)+
  '<small>All buildings retained</small>'+cta('close','Back to town','green')+
  (!won?cta('front16:'+(r.elite1810?'elite-':'enter-')+r.id,'Try again',''):'')+'</div>',false);
 // A volley tap released on the first result frame must not dismiss the reward.
 const report=modal.querySelector('.report16');
 if(!won&&typeof replayGuard239==='function')replayGuard239();
 const controls=Array.from(modal.querySelectorAll('button:enabled'));
 for(const button of controls)button.disabled=true;
 setTimeout(()=>{
  if(!report?.isConnected)return;
  for(const button of controls)button.disabled=false;
 },600);
}
function frontAction16(op){
 const r=liveAssault16();
 if(!r){
  if(op==='continue'&&state.scars16&&modal.querySelector('.report16'))return state.council13?council13():enterFront16(0);
  if(/^(staff|dismiss)-/.test(op)&&typeof assignGuard240==='function')return assignGuard240(op);
  if(op?.startsWith('wall-')&&typeof wallAction250==='function')return wallAction250(op);
  if(op==='replay'&&typeof replayGuard239==='function')return replayGuard239();
  if(op==='watch'&&typeof watchGuard229==='function')return watchGuard229();
  if(/^elite-\d+$/.test(op))return enterFront16(+op.slice(6),true);
  if(/^enter-\d+$/.test(op))return enterFront16(+op.slice(6));
  if(op==='mend'&&state.scars16&&state.stone>=3&&modal.querySelector('.report16')){
   state.stone-=3;delete state.scars16;closePanel();refresh();toast('Highkeep repaired');
  }
  return;
 }
 if(op==='resume'){closePanel();pausedFront16=false;last=performance.now();return}
 if(op==='quit'&&modal.querySelector('.pause16'))return concludeFront16(r,true);
 if(op==='pause'){
  pausedFront16=true;save();
  panel('Defense paused','shield','<section class="pause16"><h3>'+sorties14[r.id][0]+' · '+r.wave+'/'+r.waves+'</h3>'+
   cta('front16:resume','Resume','green')+'<small>'+(storageOK?'Saved on this device':'Save unavailable')+'</small>'+
   '<details><summary>Leave defense</summary>'+cta('front16:quit','Abandon · No reward','red')+'</details></section>',false);return;
 }
 if(pausedFront16||!modal.hidden)return;
 if(/^fix-\d+$/.test(op)&&typeof fixGuard240==='function')return fixGuard240(r,+op.slice(4));
 if(op==='post'&&r.phase==='prepare'&&typeof postGuard229==='function')return postGuard229(r);
 if(op==='reset'){resetFront16();return}
 if(op==='start'&&r.phase==='prepare'&&orderAssault16(r,'start')){
  if(typeof rememberGuard240==='function')rememberGuard240(state,r);
  command16='rally';save();soundCue('gear');drawFront16();return;
 }
 if(r.phase==='prepare'&&r.roster.includes(op)){command16=op===command16?'rally':op;updateFront16(r,true);return}
 if(['rally','repair','volley'].includes(op)){command16=op;updateFront16(r,true)}
}
function targetFront16(p){
 const r=liveAssault16();
 if(!r||!p||!modal.hidden||pausedFront16||!Number.isFinite(p.x+p.z))return;
 const op=command16;
 if(!orderAssault16(r,op,p.x,p.z))return toast(op==='repair'?(r.repairs?'Tap a damaged building':'Repairs spent'):op==='volley'?(r.volley>0?'Arrows reloading':'Aim at a red squad'):'Choose open ground');
 if(r.phase==='prepare'&&typeof recalled240!=='undefined')recalled240.delete(r);
 if(r.phase==='prepare'&&op==='rally')r.rally240=true;
 if(r.phase==='prepare')hud.querySelector('.front16').classList.add('deployed17');
 else if(typeof markOrder229==='function')markOrder229(r,op);
 command16='rally';soundCue('gear');updateFront16(r,true);
}
function drawFront16(){
 const r=liveAssault16();
 pinList=[];pins.replaceChildren();
 const cmd=(key,pic,text)=>btn('front16:'+key,icon(pic)+'<span>'+text+'</span>','order16',text);
 hud.innerHTML='<section class="front16"><div class="watch16">'+btn('front16:pause','Ⅱ','round','Pause defense')+
 '<div class="crest16">'+icon('shield')+'<div><strong>Highkeep</strong><div class="bar16"><b></b></div></div><b class="hp16"></b></div>'+
 btn('front16:reset',centerIcon,'round','Center battlefield')+'</div><div class="next16"></div>'+
 '<div class="belt16"><div class="call16" role="status"></div><div class="orders16">'+(r.phase==='prepare'&&typeof ordersGuard239==='function'?ordersGuard239(r,cmd):cmd('rally','sword',r.phase==='prepare'?'Move guards':'Rally'))+
 (r.phase==='prepare'?btn('front16:start',icon('shield')+'Start defense','begin16'):cmd('volley','bow','Volley')+cmd('repair','build','Repair'))+
 '</div></div></section>';
 if(typeof mountGuard229==='function')mountGuard229(r);
 if(r.posts239||r.rally240)hud.querySelector('.front16').classList.add('deployed17');
 updateFront16(r,true);
}
function updateFront16(r,force=false){
 if(!force&&performance.now()-paintAt16<125)return;
 paintAt16=performance.now();
 const box=hud.querySelector('.front16');if(!box)return;
 const label=(q,v)=>{const el=box.querySelector(q);if(el&&el.textContent!==v)el.textContent=v};
 const prep=r.phase==='prepare',left=Math.ceil(r.volley||0),bearing=r.bearing;
 const unit=r.next?.[0]?.t;
 const incoming=({sapper:'Sappers',archer:'Archers',rider:'Riders',horse:'Riders',raider:'Raiders'})[unit]||'Raiders';
 label('.hp16',Math.max(0,Math.ceil(r.keep.hp))+' / '+r.keep.max);
 const bar=box.querySelector('.bar16 b'),width=Math.max(0,Math.min(100,100*r.keep.hp/r.keep.max));
 if(bar.style.width!==width+'%')bar.style.width=width+'%';
 label('.next16',prep?bearing+' · '+incoming+' · '+r.waves+' waves'+(r.cover239?' · +'+r.cover239+' HP each':''):'Wave '+r.wave+' / '+r.waves+' · '+(r.eta>0?incoming+' in '+Math.ceil(r.eta)+'s':r.kills+' defeated'));
 const repairable=b=>b.hp>0&&b.hp<b.max&&!b.repair;
 const keepHit=repairable(r.keep),damaged=keepHit||r.forts.some(repairable);
 // Targets can disappear between selecting an order and placing it.
 if(command16==='volley'&&(!r.enemies.length||left))command16='rally';
 if(command16==='repair'&&(!damaged||!r.repairs))command16='rally';
 const teach=!state.drill16&&!state.badges16&&!prep&&command16==='rally';
 const hint=teach&&!left&&r.enemies.length;
 const mend=teach&&!hint&&damaged&&r.repairs;
 box.classList.toggle('hint16',!!hint);
 box.classList.toggle('mend17',!!mend);
 const threat=assault16.threat(r);
 const warning=threat&&!r.elite1810.broken;
 const fireClock=threat==='fire'&&r.enemies.length?' '+Math.ceil(4-r.elite1810.clock)+'s':'';
 const cue=warning?({shield:r.enemies.length===1?'Shield · Volley last foe':'Shields · Volley 2+ foes',rush:'Rush · Rally on foes',fire:'Fire'+fireClock+(r.repairs?' · Repair Highkeep':' · No repairs')})[threat]:'';
 const counter=warning&&r.enemies.length&&({shield:'volley',rush:'rally',fire:'repair'})[threat];
 box.classList.toggle('warning1810',!!warning);
 label('.call16',prep&&warning?cue:prep?(box.classList.contains('deployed17')?'✓ Guards set · Start defense':'Tap a post or open ground'):
  hint?'Tap Volley, then a red squad':mend?(keepHit?'Tap Repair, then Highkeep':'Repair a damaged building'):
  command16==='repair'?(keepHit?'Tap Highkeep to repair':'Tap a damaged wall or building'):command16==='volley'?(counter==='volley'?cue:'Tap enemies to rain arrows'):
  cue||(!threat?'':'✓ Countered · Rally guards')||(r.time<9?'Protect Highkeep · Tap to move guards':'Tap ground to rally'));
 for(const b of box.querySelectorAll('.order16')){
  const k=b.dataset.do.split(':')[1];
  const pressed=String(k===command16),disabled=k==='volley'?!r.enemies.length||left>0:k==='repair'?!r.repairs||!damaged:false;
  if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed);
  b.classList.toggle('counter1810',k===counter&&!disabled);
  if(b.disabled!==disabled)b.disabled=disabled;
  const name=k==='volley'?(left?'Volley in '+left+' seconds':r.enemies.length?'Volley':'Volley when attackers arrive'):k==='repair'?'Repair · '+r.repairs+' left':null;
  if(name&&b.getAttribute('aria-label')!==name)b.setAttribute('aria-label',name);
  if(k==='volley'||k==='repair')label('[data-do="front16:'+k+'"] span',k==='volley'?(left?'Volley '+left+'s':'Volley'):'Repair ×'+r.repairs);
 }
 if(typeof paintGuard229==='function')paintGuard229(r);
}
function runFront16(dt){
 const r=liveAssault16();
 if(pausedFront16||!r||r.phase==='prepare')return;
 tickAssault16(r,dt);
 if(r.phase==='won'||r.phase==='lost')return concludeFront16(r);
 updateFront16(r);
 if(performance.now()-lastSave>5000)save();
}
