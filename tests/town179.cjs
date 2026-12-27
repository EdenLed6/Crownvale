'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(4500);
  const ev=x=>p.evaluate(x),tap=selector=>p.locator(selector+':visible').last().tap();
  const shot=async k=>{if(process.env.SHOTS179)await p.screenshot({path:path.join(process.env.SHOTS179,'town-'+k+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;openPane('learn')");
  assert.equal(await p.locator('.artsButton179').count(),1,'Research exposes applied branches before Academy');
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   assert(await p.locator('.headrow h2').isVisible(),'Research title at '+width);
   await tap('.artsButton179');
   assert.equal(await p.locator('.artsTree179 section').count(),5);
   assert.equal(await p.locator('[data-art179]').count(),10);
   assert(await ev('modal.querySelector(".artsTree179").scrollWidth<=modal.querySelector(".artsTree179").clientWidth+1'),'art overflow '+width);
   if(width===390)await shot('research');
   await tap('[data-art179="cartographer"]');
   assert(await ev('modal.querySelector(".researchMap .selected").dataset.do==="study:84"'),'correct study centered');
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'),'header overflow '+width);
  }
  await tap('[data-do="close"]');
  await p.setViewportSize({width:360,height:780});
  assert.equal(await ev(`(()=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const s=structuredClone(state),base=JSON.stringify(s);
   for(let k=0;k<8;k++){
    const t=roadSites179[k],a=arts179[t],town=[{t,l:1}];
    const q={town,domain:{known:[]}};
    check(roadSupport179(q,k)&&!roadSupport179(q,k,2),'basic '+t);
    q.domain.known.push(a.id);
    check(!roadSupport179(q,k,2),'underlevel '+t);
    town.push({t,l:a.level});
    check(roadSupport179(q,k,2),'researched '+t);
    const run=fresh();
    run.town[0].l=12;
    Object.assign(run.town[4],{t,l:a.level});
    run.domain.known=studies.map(study=>study.id);
    const loaded=unpackVale(JSON.stringify(run));
    check(startExpanse(loaded,regions179.indexOf(k),2),'launch '+t);
    installRoad179(loaded,loaded.journey);
    const resumed=unpackVale(JSON.stringify(loaded));
    check(resumed.journey.road179.support===2,'save support '+t);
    const j=resumed.journey;
    j.road179.step=k===0||k===3?2:1;
    j.road179.mode=0;
    Object.assign(j,target179(j));
    check(roadCard179(j).includes(aidNames179[k]),'visible action '+t);
    j.road179.used=true;
    check(!roadCard179(j).includes(aidNames179[k]),'spent action '+t);
   }
   check(!roadSupport179(s,-1)&&!roadSupport179(s,8)&&!roadSupport179(s,'0'),'invalid road');
   check(JSON.stringify(s)===base,'save changed');
   const all=Object.keys(arts179);
   check(new Set(all.map(t=>arts179[t].id)).size===10,'discoveries');
   s.town.push(...all.map(t=>({t,l:12})));
   s.domain.known=[];
   check(amount174(s,0)===2&&!freePass179(s,1)&&lockTraining(s)===0,'gated');
   check(temper179(s,{hp:40,max:100},0)===.05&&!temper179(s,{hp:40,max:100},3),'edge');
   s.domain.known=all.map(t=>arts179[t].id);
   check(amount174(s,0)===3&&amount174(s,1)===2&&lockTraining(s)===1,'batch & cipher');
   check(temper179(s,{hp:40,max:100},3)===.1&&!temper179(s,{hp:60,max:100},0),'weapon condition');
   check(recover179(s,1)>1&&recover179(s,0)===0&&recover179(s,health(s)-1)===health(s),'triage');
   const saved=state;
   try{
    state=s;
    state.journey={id:3,hp:1,road:{seed:0,stage:1,progress:1/3,riding:false}};
    for(let i=0;i<8;i++){
     state.journey.road.seed=i;
     check(roadEvent().qty===0&&roadEvent().can&&freePass179(s,i),'free crossing '+i);
    }
    s.domain.known=[];
    check(roadEvent().qty>0&&!roadEvent().can,'1 hp remains unsafe');
   }finally{state=saved}
   return true;
  })()`),true);
  await ev('state.town.push({t:"cartographer",l:2,at:1,x:8,z:4});management(state.town.length-1)');
  assert.match(await p.locator('.townPower179').innerText(),/Rope work/);
  await shot('building');
  await tap('[data-do="close"]');
  await ev('state.town.at(-1).l=3;state.chapter=10;state.domain.known=[80,81,83,84];action("zone:3");state.journey.road.seed=0;roadView()');
  assert.match(await p.locator('#roadOptions').innerText(),/Ahead · Fallen oak/);
  await tap('[data-do="walkRoad"]');
  await ev('tickRoad(8)');
  const before=await ev('[state.journey.hp,state.journey.road.progress]');
  assert.match(await p.locator('[data-do="cutRoad"]').innerText(),/Cartographer/);
  await shot('crossing');
  await tap('[data-do="cutRoad"]');
  assert(await ev('state.journey.hp==='+before[0]+'&&state.journey.road.progress>'+before[1]),'free shortcut');
  await ev('gameBack()');
  await tap('[data-do="turnHome"]');
  await ev('state.town.push({t:"academy",l:1,x:5,z:5,at:1});management(state.town.length-1)');
  await tap('[data-do="station:service"]');
  await tap('.artsButton179');
  assert(await p.locator('[data-art179="cartographer"].lit').isVisible());
  await tap('[data-art179="stable"]');
  assert(await ev('activeService()==="academy"&&modal.querySelectorAll(".artsButton179").length===1'),'Academy stays in station');
  await p.setViewportSize({width:320,height:568});
  assert(await ev('modal.querySelector(".headrow").scrollWidth<=modal.querySelector(".headrow").clientWidth+1'),'Academy controls fit');
  await shot('academy');
  await tap('[data-do="station:upgrade"]');
  assert.equal(await p.locator('.artsButton179').count(),0,'no stale controls on upgrade');
  assert.deepEqual(errors,[]);
  console.log('PASS 5 branches · 10 unlocks · 8 crossing costs · 8 saved support actions · 4 touch layouts · weapon, tonic, triage and cipher gates');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
