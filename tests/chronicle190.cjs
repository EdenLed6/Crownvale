'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(6000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=x=>p.evaluate(x),tap=q=>p.locator(q+':visible').last().tap();
  const shot=async k=>{if(process.env.SHOTS190)await p.screenshot({path:path.join(process.env.SHOTS190,'chronicle-'+k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const conflicts=await p.evaluate(()=>{
   const rng=roll23(39217),original=Math.random;Math.random=rng;
   let tested=0,overlap=0,dig=0;
   try{
    for(let n=0;n<20;n++)for(const side of [0,1])for(const prior of [0,1])for(let seed=0;seed<5;seed++){
     const s=fresh();s.chapter=10;s.sound=false;s.chronicle190={record:Array(n).fill(prior),plan:-1,lands:Array(20).fill(3)};
     const choice=dispatch190(s).choices[side];
     const r=province189(s,choice.i,true);r.plan=0;
     arm190(s,n,choice.i);
     if(!startExpanse(s,choice.i,5))throw Error('start');
     const j=s.journey;installRoad179(s,j);
     const q=j.march190;
     if(!q||!checkSave(s))throw Error('invalid combined launch');
     if(q.sites.some(x=>j.road179.sites.includes(x)||j.relief189?.sites.includes(x)))overlap++;
     if([...j.road179.sites,...q.sites,...j.relief189?.sites||[]].includes(digSite190(j)))dig++;
     tested++;
    }
   }finally{Math.random=original}
   return {tested,overlap,dig};
  });
  assert.deepEqual(conflicts,{tested:400,overlap:0,dig:0});console.log('PASS combined markers',conflicts);
  await ev('document.fonts.ready');await ev("state.chapter=2;state.sound=false;refresh();worldAtlas('lands');atlasPreview('land:0')");
  assert.equal(await p.locator('.offer190').count(),1,'Missing regional campaign');
  await tap('.offer190 summary');
  await p.waitForFunction("modal.querySelector('.offer190[open]')?.closest('.atlasScroll91').scrollTop>0");
  const folded=await ev("(()=>{const el=modal.querySelector('.offer190'),box=el.closest('.atlasScroll91').getBoundingClientRect();return el.getBoundingClientRect().bottom<=box.bottom+2})()");
  assert(folded,'Opened case control hidden beneath travel footer');await shot('offer');
  await tap('.offer190 [data-do^="chronicle190:"]');assert.equal(await ev('state.chronicle190.plan'),0);
  await tap('[data-do="venture"]');await p.reload();assert(await ev('!!state.journey?.march190&&checkSave(state)'));
  await ev('delete state.journey.road;refresh()');await tap('[data-do="status"]');await shot('field');
  assert.equal(await p.locator('.march190').count(),1);
  await ev('closePanel();homecoming(true)');assert(await ev('state.chronicle190.record.length===0'));
  const stats=await p.evaluate(()=>{
   const ok=(v,k)=>{if(!v)throw Error(k)};
   const ends=new Set(),jobs=new Set(),names=new Set(),zones=new Set(),outcomes=new Set();
   let maps=0,wins=0,counters=0;
   for(let path=0;path<4;path++){
    const s=fresh();s.chapter=10;s.sound=false;
    ok(validChronicle190(s),'old save');
    for(let n=0;n<20;n++){
     const beat=dispatch190(s),side=path<2?path:(n+path)%2;
     ok(beat.n===n,'missing decision '+n);
     names.add(beat.title);
     const route=beat.choices[side];jobs.add(route.job);zones.add(route.i);
     ok(arm190(s,n,route.i),'arm '+n);
     ok(validChronicle190(s),'invalid order');
     const tested=s.chronicle190;
     ok(!validChronicle190({...s,chronicle190:{...tested,lands:Array(20).fill(9)}}),'malformed influence');
     ok(!validChronicle190({...s,chronicle190:{...tested,record:Array(21).fill(0)}}),'excessive history');
     if(halls43[route.i]){ok(startExpanse(s,route.i,route.risk,true),'below');ok(!s.journey.march190,'underground mission');s.journey=null;}
     if(route.risk>1){ok(startExpanse(s,route.i,route.risk-1)&&!s.journey.march190,'low risk');s.journey=null}
     ok(startExpanse(s,route.i,route.risk),'launch');const j=s.journey,q=j.march190;
     ok(q&&validChronicle190(s)&&checkSave(s),'active save '+n);
     const bad=JSON.parse(JSON.stringify(s));bad.journey.march190.sites[0]=845;
     ok(!validChronicle190(bad),'bad site');
     ok(!returnChronicle190(s,{...j,road:{}},false),'on road');
     ok(!returnChronicle190(s,j,true),'fell');
     ok(!returnChronicle190(s,{...j,hp:0},false),'zero hp');
     ok(!returnChronicle190(s,j,false),'early');
     ok(s.chronicle190.record.length===n,'early payment');
     const flood=fieldFlood(j.grid,fieldCell(j.x,j.z));
     ok(q.sites.every(k=>flood.dist[k]>0),'inaccessible');maps++;
     const arrive=()=>Object.assign(j,fieldPoint(q.sites[q.step]));
     if(q.job===3||q.job===5){
      arrive();tickMarch190(j,.04);
      ok(q.step===1,'first relay');j.hp--;tickMarch190(j,q.job===3?.04:99);ok(q.step===0,'did not reset relay');counters++;
     }
     for(let z=0;z<500&&!q.done;z++){
      arrive();j.fog.fill(1);j.found=3;j.kills=5;j.cleared=true;
      tickMarch190(j,.1);
      if(q.job===6&&nearMarch190(j))setDial190(j,lock190(j));
     }
     ok(q.done,'unresolved '+q.job);
     const before=s.xp;
     ok(returnChronicle190(s,j,false)&&s.xp>before,'no reward '+n);
     const receipt=s.xp;ok(!returnChronicle190(s,j,false)&&receipt===s.xp,'duplicate');
     s.journey=null;
     ok(validChronicle190(s)&&checkSave(s),'save after result '+n);
     ok(s.chronicle190.lands.includes(3),'no rival');wins++;
    }
    ok(!dispatch190(s),'end');
    outcomes.add(s.chronicle190.lands.join(''));ends.add(ending190(s));
   }
   ok(ends.size>=3&&outcomes.size>=3&&jobs.size===8&&zones.size===20&&names.size===20,'variation');
   return {maps,wins,counters,endings:ends.size,regions:zones.size,titles:names.size,jobs:jobs.size};
  });
  for(const [width,height] of [[320,480],[360,760],[393,852],[620,330]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();state=fresh();state.sound=false;state.chapter=5;refresh();worldAtlas('lands');atlasPreview('land:0')");
   await tap('.offer190 summary');await tap('.offer190 .pledge190');
   assert(await ev("state.chronicle190.plan===0&&modal.querySelector('.offer190').scrollWidth<=modal.querySelector('.offer190').clientWidth+1"));
   await tap('.offer190 .pledge190');assert(await ev('state.chronicle190.plan===-1'));
   await ev("atlasPreview('land:1')");await tap('.offer190 summary');await tap('.offer190 .pledge190');
   assert(await ev("state.chronicle190.plan===1"));
  }
  await p.setViewportSize({width:360,height:760});
  await ev(`closePanel();state.chronicle190.record=[0,0];const target=dispatch190(state).choices[1];
   arm190(state,2,target.i);startExpanse(state,target.i,target.risk);
   Object.assign(state.journey,fieldPoint(state.journey.march190.sites[0]));surveyField(state.journey);refresh();fieldMap(state.journey)`);
  assert.equal(await p.locator('.dials190 button').count(),3);
  await shot('cipher');
  const key=await ev("lock190(state.journey)");
  await p.locator('.dials190 button').nth((key+1)%3).tap();
  assert(await ev('!state.journey.march190.done&&state.journey.march190.slip===1'));
  await p.locator('.dials190 button').nth(await ev("lock190(state.journey)")).tap();
  assert(await ev('state.journey.march190.done&&checkSave(state)'));
  await ev('closePanel();homecoming(false)');
  assert(await ev('state.chronicle190.record.length===3&&checkSave(state)'));await shot('result');
  await p.reload();assert(await ev('state.chronicle190.record.length===3&&checkSave(state)'));
  await ev("state.sound=false;worldAtlas('lands')");await shot('world');
  assert(await ev("document.querySelectorAll('.owner190').length===3"),'No territorial markers');
  for(const danger of [0,1,2,3]){
   assert(await ev(`(()=>{
    const s=fresh();s.chapter=10;s.chronicle190={record:[1,1,1],plan:-1,lands:Array(20).fill(${danger})};
    for(let i=0;i<20;i++){
     if(!startExpanse(s,i,2)||!checkSave(s))return false;
     const j=s.journey;
     if(Boolean(j.common190)!==(${danger}===1))return false;
     if(j.nodes.filter(n=>n.role==='').length!==6+Math.floor(i/6)+Number(${danger}===3))return false;
     j.cleared=true;returnChronicle190(s,j,false);
     if(s.chronicle190.lands[i]!==(${danger}===3?0:${danger}))return false;
     s.journey=null;
    }
    return true;
   })()`));
  }
  assert.deepEqual(errors,[]);console.log('PASS',stats,'four layouts, cipher controls, reload, influence across 80 regional starts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
