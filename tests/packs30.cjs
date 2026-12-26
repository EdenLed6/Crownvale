'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const result=await page.evaluate(()=>{
   const keys=Object.keys(trailTable),bags=Object.fromEntries(keys.map(k=>[k,cost(1,2,3,1)]));
   let walked=0,rode=0;
   for(const [i,key] of keys.entries()){
    const check=(ok,label)=>{if(!ok)throw Error(key+' '+label)};
    const [type,n]=key.split(':');
    state=fresh();state.chapter=10;state.town[0].l=12;state.sound=false;
    if(type==='saga')for(let r=0;r<+n;r++)Object.assign(state.saga.books[r],{story:8,choice:1});
    const start=()=>type==='zone'?depart(state,+n):type==='wild'?startWild(state,n):type==='land'?startExpanse(state,+n,2):sagaLaunch(state,+n,'story',0);
    state.routes=[key];
    check(start(),'departure');loot(state,cost(7,8,15,5),3);state.journey.hp=0;
    homecoming(true);
    const lost=state.lostPacks[key];
    check(goods.every(g=>lost[g]===bags[key][g]),'loss');
    closePanel();state.lostPacks=structuredClone(bags);
    state=unpackVale(JSON.stringify(state));check(start(),'repeat');
    const stock=goods.map(g=>state[g]);
    startRoad();const mode=i%2?'walkRoad':'rideRoad';
    if(i%2)walked++;else rode++;
    roadAction(mode);tickRoad(.1);check(!!state.lostPacks[key]&&!!state.journey.road,'early');
    check(checkSave(state),'travel save');
    for(let step=0;step<6&&state.journey.road;step++){
     if(!roadMoving)roadAction('walkRoad');
     tickRoad(35);
    }
    check(!state.journey.road&&Object.keys(state.lostPacks).length===47&&!state.lostPacks[key],'arrival');
    check(goods.every((g,k)=>state[g]===stock[k]+lost[g]&&!state.journey.loot[g]),'recovery');
    const saved=unpackVale(localStorage.getItem('crownvale-v1'));
    check(!saved.lostPacks[key]&&saved.wood===state.wood,'persisted');
    check(hud.querySelector('.packReceipt')?.innerText.includes('recovered'),'receipt');
   }
   return {walked,rode};
  });
  console.log(result);assert.deepEqual(result,{walked:24,rode:24});assert.deepEqual(errors,[]);
  console.log('PASS loss and arrival ledger, unrelated packs retained, persistence and receipt across all destinations');
 }finally{await b.close()}
})();
