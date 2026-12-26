'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(4000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).tap();
  const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/charts32-'+tag+'.png'})};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.1/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  await ev('state.sound=false;state.chapter=10;action("zone:0");action("walkRoad");tickRoad(9);status()');
  assert(await ev('!!modal.querySelector(".adventureChart")'),'Illustrated terrain chart');
  assert.equal(await ev('modal.querySelectorAll(".mapgrid .cell").length'),1);
  assert.equal(await ev('modal.querySelectorAll(".mapgrid [data-do^=door]").length'),0);
  await photo('first');
  await tap('#modal header [data-do=close]');
  const mini=()=>ev('$("radar").toDataURL()');
  const before=await mini();
  await ev('state.journey.nodes.push({t:"wood",x:state.journey.x+2,z:state.journey.z});fieldHUD()');
  assert.notEqual(await mini(),before,'Supplies change while stationary');
  await ev('state.journey.nodes.at(-1).done=true;fieldHUD()');
  assert.equal(await mini(),before,'Collected supplies disappear immediately');
  await ev('state.journey.nodes.pop();fieldHUD()');
  await ev('state.journey.x+=2;state.journey.face+=1;fieldHUD()');
  assert.notEqual(await mini(),before,'live position and heading');
  await tap('.radar');
  await ev('Object.values(state.journey.rooms).forEach(r=>r.seen=true);status()');
  await photo('rooms');
  assert.equal(await ev('modal.querySelectorAll(".mapgrid .cell").length'),7);
  await tap('.chartPlus');
  assert(await ev('Number(modal.querySelector(".chartView").dataset.zoom)>1'));
  await tap('.chartReset');
  await tap('.mapgrid [data-do="door:E"]');
  await p.waitForFunction('state.journey.room==="camp"');
  await ev('state.journey=null;startWild(state,"wood");refresh()');
  await tap('.radar');
  await photo('mist');
  const first=await ev('$("atlas").toDataURL()');
  await ev('state.journey.fog.forEach(row=>row.fill(1));status()');
  assert.notEqual(await ev('$("atlas").toDataURL()'),first);
  await photo('wood');
  const box=await p.locator('.chartView').boundingBox(),cx=box.x+box.width/2,cy=box.y+box.height/2;
  const cd=await p.context().newCDPSession(p);
  const gesture=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
  await gesture('touchStart',[[cx-25,cy],[cx+25,cy]]);await gesture('touchMove',[[cx-45,cy],[cx+45,cy]]);await gesture('touchEnd',[]);
  assert(await ev('Number(modal.querySelector(".chartView").dataset.zoom)>1'));
  await gesture('touchStart',[[cx,cy]]);await gesture('touchMove',[[cx-52,cy-52]]);await gesture('touchEnd',[]);
  assert(await ev('!modal.hidden&&!goal'));
  await tap('.chartReset');await tap('#atlas');
  assert(await ev('modal.hidden&&!!goal'));
  await ev('state.journey=null;startExpanse(state,4,3);refresh();state.journey.fog.fill(1);status()');
  await photo('expanse');
  await ev('state.journey=null;sagaLaunch(state,0,"contract",6);refresh();status()');
  assert.equal(await ev('modal.querySelectorAll(".sagaMap .cell").length'),1);
  await ev('Object.values(state.journey.rooms).forEach(r=>r.seen=true);state.journey.tracked=true;status()');
  await photo('saga');
  for(const [width,height] of [[320,568],[568,320],[844,390],[390,844]]){
   await p.setViewportSize({width,height});
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'));
   await tap('.chartPlus');await tap('.chartReset');
  }
  const coverage=await p.evaluate(()=>{
   const canvas=document.createElement('canvas');canvas.width=canvas.height=188;
   let doors=0;
   for(let i=0;i<12;i++){
    const j=state.journey;
    j.saga.region=i;j.rooms=sagaGraph(3781+i,24).rooms;j.nodes=j.rooms.entry.nodes;
    for(const r of Object.values(j.rooms))r.seen=true;
    panel('Atlas','map',adventureChart(j),false);bindAdventureChart(j);
    const cells=modal.querySelectorAll('.sagaMap .cell');
    if(cells.length!==24)throw Error('Missing mapped locations');
    const targets=Array.from(cells).filter(b=>!b.disabled);
    if(targets.length!==Object.keys(current(j).exits).length)throw Error('Missing adjacent rooms');
    for(const b of targets){
     const box=b.getBoundingClientRect();
     if(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)!==b)throw Error('Blocked adjacent room');
     doors++;
    }
    paintChart(canvas,j,true);
   }
   const variants=new Set();
   for(let i=0;i<20;i++){
    state.journey=null;
    if(!startExpanse(state,i,1+i%5))throw Error('Missing region');
    const j=state.journey;
    const land=frontierOutline(j.grid,roll23(j.seed)),ctx=canvas.getContext('2d');
    ctx.resetTransform();
    for(let i=0;i<841;i++){
     const x=(i%29+.5)*320/29,y=(Math.floor(i/29)+.5)*320/29;
     if(ctx.isPointInPath(land,x,y,'evenodd')!==!!j.grid[i])throw Error('Terrain mismatch '+j.expanse+' / '+i);
    }
    paintChart(canvas,j,true);
    j.fog.fill(1);paintChart(canvas,j);
    variants.add(canvas.toDataURL());
   }
   return {doors,variants:variants.size};
  });
  assert.equal(coverage.variants,20);
  assert(coverage.doors>=12);
  console.log('PASS 12 saga maps with 24 rooms each',coverage);
  assert.deepEqual(errors,[]);
  console.log('PASS adventure charts, fog, discovery, minimap, touch navigation, pan/pinch and 4 layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


