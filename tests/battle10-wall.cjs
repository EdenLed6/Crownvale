'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await p.evaluate(()=>{
  const reset=()=>{
   closePanel();cancelControls();state=fresh();state.chapter=10;state.sound=false;depart(state,0);
   const j=state.journey;j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;
   const foe=threat(j);j.x=-.75;j.z=-5.75;foe.x=-1.5;foe.z=-5;
   const floor=gatherGround(j);
   if(!floor.open[floor.cell(j)]||!floor.open[floor.cell(foe)]||clearRoom10(j,foe))throw Error('Fixture requires a recessed wall');
   refresh();return {j,foe};
  };
  const {j,foe}=reset();
  windUp(j,foe);foe.wind=.01;
  const through=attack(state,foe),incoming=advance(state,.05);
  const runs=[];
  for(const mode of ['held','auto']){
   const {j,foe}=reset(),start=foe.hp,button=hud.querySelector('.strike');
   const press=type=>button.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:6,pointerType:'touch',isPrimary:true}));
   if(mode==='held')press('pointerdown');else toggleRun41();
   let leaked=false,steps=0;
   for(;steps<50&&foe.hp===start;steps++){
    tick(.05);
    if(foe.hp!==start&&!clearRoom10(j,foe))leaked=true;
   }
   if(mode==='held')press('pointerup');
   runs.push({mode,leaked,around:dist(j,{x:-.75,z:-5.75})>.01,hit:foe.hp<start,steps});
  }
  return {through,incoming,runs};
 });
 console.log(result);
 assert.equal(result.through,0);assert.equal(result.incoming,0);
 assert(result.runs.every(r=>r.hit&&r.around&&!r.leaked));
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
