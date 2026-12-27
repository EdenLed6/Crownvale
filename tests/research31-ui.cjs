'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  await ev('openPane("learn")');
  assert(await ev('!!modal.querySelector(".researchMap")'),'Preview before Academy');
  assert(await ev('modal.querySelector(".dvCard").innerText.includes("Academy required")'));
  assert.match(await p.locator('.studyNeed').innerText(),/Build › Lore/);
  await tap('study:2');await tap('pinStudy:2');assert(await ev('state.targetPlan==="r:2"'));
  await tap('close');
  await ev('state.town.push({t:"academy",l:1,x:8,z:6,at:1});state.town[0].l=2;state.domain.ink=50;state.gold=100;openPane("learn")');
  await tap('study:0');await tap('studyPay:0');
  assert(await ev('state.domain.known.join()==="0"'));
  await p.screenshot({path:'qa/research31.png'});
  await tap('study:2');await tap('studyPay:2');
  assert(await ev('state.domain.known.join()==="0,2"&&!state.targetPlan'));
  await tap('study:3');await tap('studyPay:3');
  await p.reload();assert(await ev('state.domain.known.join()==="0,2,3"'));
  await ev('openPane("learn")');
  for(let i=0;i<6;i++){
   await tap('learn:'+i);
   assert.equal(await p.locator('.researchMap [data-do^="study:"]').count(),20);
   assert.equal(await p.locator('.researchMap path.thread').count(),23);
   assert.equal(await ev('modal.querySelector(".researchMap").dataset.school'),String(i));
  }
  const zoom=()=>ev('Number(modal.querySelector(".researchMap").dataset.zoom)');
  const z=await zoom();
  await tap('studyZoom:1');assert(await zoom()>z);
  await tap('studyZoom:-1');assert(Math.abs(await zoom()-z)<.01);
  const map=p.locator('.researchMap'),box=await map.boundingBox(),cx=box.x+box.width/2,cy=box.y+box.height/2;
  const cd=await p.context().newCDPSession(p);
  const gesture=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
  await gesture('touchStart',[[cx-25,cy],[cx+25,cy]]);
  await gesture('touchMove',[[cx-40,cy],[cx+40,cy]]);
  await gesture('touchEnd',[]);
  assert(await zoom()>z,'two finger pinch');
  const before=await ev('modal.querySelector(".researchPlane").style.transform');
  await gesture('touchStart',[[cx,cy+65]]);await gesture('touchMove',[[cx,cy-65]]);await gesture('touchEnd',[]);
  assert.notEqual(await ev('modal.querySelector(".researchPlane").style.transform'),before,'drag');
  await tap('studyZoom:0');
  assert(await ev('!!modal.querySelector(".researchPlane > div[hidden]")&&!modal.querySelector(".selected").parentElement.hidden'));
  await gesture('touchStart',[[cx,cy+48]]);
  await gesture('touchMove',[[cx,cy-48]]);
  await gesture('touchMove',[[cx,cy-132]]);
  await gesture('touchEnd',[]);
  assert(await ev('modal.querySelector(".researchMap").camera.y < -140'),'drag follows beyond the original node');
  await tap('studyZoom:0');
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   await ev('action("study:119")');
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'),'overflow at '+width);
   assert(await ev('modal.firstChild.scrollHeight<=modal.firstChild.clientHeight+1'),'actions clipped at '+width);
   assert(await ev('modal.querySelector(".researchMap").clientHeight>=134'));
   const card=p.locator('.dvCard');
   await card.scrollIntoViewIfNeeded();
   assert(await card.isVisible());
   await p.screenshot({path:'qa/research31-'+width+'.png'});
  }
  await p.setViewportSize({width:390,height:844});await tap('close');
  await tap('realm');await tap('inspect:5');await tap('station:service');
  assert(await ev('activeService()==="academy"'));
  await tap('vaults');await tap('learn');await tap('learn:4');
  await tap('studyPay:80');
  assert(await ev('state.domain.known.join()==="0,2,3,80"'));
  await ev('gameBack()');
  assert.equal(await ev('modal.querySelector("h2").innerText'),'Upgrades');
  assert.deepEqual(errors,[]);
  console.log('PASS mobile research preview, pin, alternate route, save reload, 6 maps, pinch, drag and 4 layouts');
 }finally{await b.close()}
})()
