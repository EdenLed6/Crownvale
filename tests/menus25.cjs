'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
  const errors=[],failures=[],ev=s=>p.evaluate(s);
  p.on('pageerror',e=>errors.push(e.message));
  const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap({timeout:6000});
  const check=async(s,msg)=>{if(!await ev(s))failures.push(msg)};
  const file=process.argv.includes('--baseline')?'backup-v2.4/web/index.html':'web/index.html';
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(file)).href);
  await ev('document.fonts.ready');
  await ev(`state.sound=false;state.chapter=10;state.town[0].l=4;
   ['forge','forge','academy','council'].forEach((t,i)=>state.town.push({t,x:8,z:4*i-7,l:i===0?3:1,at:Date.now()}));
   state.saga.books[0].city=[0];give(state,cost(500,500,500,500));state.steel=100;refresh()`);
  await tap('settings');await p.locator('[data-section151=about]>summary').tap();await tap('privacy');await tap('licenses');await ev('gameBack()');
  await check('!!modal.querySelector(\x60[data-do="licenses"]\x60)','Back from Licenses skips Privacy');
  await tap('close');await tap('settings');await p.locator('[data-section151=save]>summary').tap();await tap('reset');await ev('gameBack()');
  await check('!!modal.querySelector(\x60[data-do="reset"]\x60)','Back from New game leaves Settings');
  await ev('closePanel()');
  await tap('realm');await tap('inspect:6');
  await check('modal.innerText.includes("Best")&&!modal.querySelector(".benefit strong")','Weaker duplicate promises false shared gear rank');
  await tap('station:service');await tap('hr:catalog');
  await p.locator('.headrow .dvBack').tap();
  await check('!!modal.querySelector(".craftRow")','Pattern arrow leaves Smithy instead of Basics');
  await tap('close');
  await ev('openPane("inspect:7");openPane("station:service");openPane("vaults");openPane("vaultOpen:0");gameBack()');
  await check('!!modal.querySelector(\x60[data-do="vaultOpen:0"]\x60)','Vault Back leaves Academy');
  await p.setViewportSize({width:640,height:360});
  await ev('closePanel();openPane("inspect:8");openPane("station:service");openPane("marchList");openPane("march:0");modal.firstChild.scrollTop=220;openPane("marchCell:31")');
  await check('modal.firstChild.scrollTop>100','Selecting a road tile loses the board');
  await tap('marchReset');await ev('gameBack()');
  await check('!!modal.querySelector(".marchGrid")','Road restart Back abandons board');
  await check(`(()=>{const s=fresh();give(s,cost(100,100,100,100));s.steel=5;s.town[0].l=2;s.town[1].at=Date.now()-610000;
   const n=s.food-price("farm",1).food;
   return upgrade(s,1)&&s.food===n+2&&!ready(s.town[1])&&ready(s.town[1],Date.now()+291000)===2})()`,'Old batches repriced when upgrading');
  await check(`(()=>{const s=fresh();s.saga.books[0].city=[0];marchOpen(s,0);s.march.owned.push(0);s.march.turn++;return !marchValid(s)})()`,'Disconnected road accepted');
  await check(`(()=>{const s=fresh();s.tiles[0]=0;return !checkSave(s)&&!setTablet(s,1.5,4)})()`,'Broken fixed tablet accepted');
  await check(`(()=>{const s=fresh();s.town.push({...s.town[0]});return !checkSave(s)})()`,'Duplicate keep accepted');
  await check(`(()=>{const s=fresh();s.tiles[1]=8;return !checkSave(s)})()`,'Duplicate tablet accepted');
  await check(`(()=>{const s=fresh();s.saga.books[0].city=[0];marchOpen(s,0);s.march.camp=[32];return !marchValid(s)})()`,'Free camp at crown');
  await check(`(()=>{const s=fresh();s.saga.books[0].city=[0];marchOpen(s,0);const m=s.march;
   return marchDo(m,'scout',8)&&marchDo(m,'scout',10)&&new Set(m.seen).size===m.seen.length&&marchValid(s)})()`,'Scouting overlapping cells duplicates fog data');
  await ev('closePanel();depart(state,0,true);state.journey.tracked=true;refresh()');
  await check('document.querySelector(".area span").textContent.includes("key")','Legend still asks for collected tracks');
  await ev('state.journey.rune=true;updateRoomHUD(state.journey)');
  await check('document.querySelector(".area span").textContent.includes("Pale")','Hunt fails to update after key');
  await ev('state.journey=null;trialStart(state,0);state.journey.cleared=true;refresh()');
  await check('document.querySelector(".area span").textContent.includes("7 rooms")','Trial incorrectly reports completion with missing rooms');
  await ev(`const h=state.hero;h.skills=[15,17,19,21,23];h.wins=15;heroKit(state).bar=[0,1,4,5];state.journey=null;swear(state,3);state.journey.hp-=20;refresh()`);
  await check('document.querySelectorAll(".hrArt")[3].disabled&&!heroCast(state,3)','No-heal oath shows enabled heal');
  await ev('state.journey.oath=false;heroVitals(state)');
  await check('!document.querySelectorAll(".hrArt")[3].disabled&&heroCast(state,3)','Legal heal unavailable');
  await ev('state.journey.hp=health(state);state.journey.heroCD[5]=0;heroVitals(state)');
  await check('document.querySelectorAll(".hrArt")[3].disabled','Full health shows enabled heal');
  for(const [width,height] of [[320,568],[640,360]]){
   await p.setViewportSize({width,height});
   const probe=await ev(`(()=>{
    state=fresh();state.sound=false;state.chapter=10;state.gold=99999;state.steel=99999;
    state.town=buildingOrder.map((t,i)=>({t,x:i%6*4,z:Math.floor(i/6)*4,l:11,at:1}));
    state.domain.known=studies.map(q=>q.id);
    state.domain.bars=1000;state.domain.ore=10000;state.domain.ink=99999;
    give(state,cost(50000,50000,50000));refresh();
    const errors=[];let visited=0;
    const check=label=>{
     const card=modal.querySelector('.card');
     if(card.scrollWidth>card.clientWidth+1)errors.push(label+' overflow '+(card.scrollWidth-card.clientWidth));
     if(card.querySelectorAll('.dvBack').length>1)errors.push(label+' duplicate back');
     for(const b of card.querySelectorAll('button:not(:disabled)')){
      const rect=b.getBoundingClientRect();if(!rect.height)continue;
      const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
      if(x<0||x>=innerWidth)errors.push(label+' offscreen '+b.dataset.do);
      if(rect.height<38||rect.width<35)errors.push(label+' tiny '+b.dataset.do);
      if(y>card.querySelector('header').getBoundingClientRect().bottom&&y<card.getBoundingClientRect().bottom-12&&!b.contains(document.elementFromPoint(x,y)))errors.push(label+' intercepted '+b.dataset.do);
     }
     visited++;
    };
    openPane('realm');check('all');
    for(const [i,t] of buildingOrder.entries()){
     openPane('inspect:'+i);check(t+' upgrade');
     openPane('station:ranks');check(t+' ranks');
     if(stationInfo[t]){openPane('station:service');check(t+' service')}
     gameBack();if(!modal.querySelector('.sites'))errors.push(t+' return');
    }
    return {errors,visited};
   })()`);
   failures.push(...probe.errors.map(msg=>width+' '+msg));console.log(width,probe.visited,'station views visited');
  }
  await check(`(()=>{const recipes=artisanRecipes();
   return recipes.length===24&&recipes.every(r=>{
    const i=state.town.findIndex(b=>b.t===r.site);
    openPane('inspect:'+i);openPane('station:service');
    const before={...state};
    const button=modal.querySelector('[data-do="convert:'+r.i+'"]');
    if(!button||button.disabled)return false;
    button.click();
    return activeService()===r.site&&[...goods,'potion'].every(k=>state[k]===before[k]-(r.c[k]||0)+(r.out[k]||0));
   })})()`,'Recipe cost, output or owner');
  assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
  console.log('PASS 2.5 station navigation, production, road integrity, trial and legend cues, art availability');
 }finally{await browser.close()}
})();
