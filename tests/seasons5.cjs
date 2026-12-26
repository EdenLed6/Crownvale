'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(7000);
 const ev=s=>p.evaluate(s);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 await ev('state=fresh();state.chapter=10;state.sound=false;refresh();worldAtlas("lands");atlasPreview("land:0")');
 assert.equal(await p.locator('.weather5').count(),1,'missing season forecast');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/seasons5-'+tag+'.png'})};
 await photo('forecast');
 const result=await ev(`(()=>{
  const ok=(x,msg)=>{if(!x)throw Error(msg)};
  const rng=Math.random,events=[0,0,0,0],climates=new Set();let layouts=0,shortcuts=0;
  try{
   closePanel();
   for(let i=0;i<20;i++)for(let w=0;w<4;w++)for(let t=0;t<10;t++){
    Math.random=roll23(i*12345+332*w+t);
    const s=state=fresh();s.chapter=10;s.sound=false;s.victories=w*3;
    ok(season5(s)===w,'wrong season');
    const age=s.activeMs;s.activeMs=658000000;
    ok(season5(s)===w,'wall time used');s.activeMs=age;
    startExpanse(s,i,t%5+1);
    const j=s.journey,f=j.season5;
    ok(f&&f.weather===w&&validSeasons5(s)&&checkSave(s),'weather '+i+'/'+w+'/'+t);
    climates.add(f.weather);ok(j.nodes.filter(n=>n.beast?.boss===-1&&n.beast.variant%5===(i+w)%5).length>=2,'missing seasonal migration');
    const route=fieldFlood(j.grid,fieldCell(j.x,j.z));
    ok(f.sites.every(k=>route.dist[k]>0&&!j.hazards.includes(k)),'site route');
    if(f.ford>=0){
     shortcuts++;ok(route.dist[f.ford]>0,'ford unreachable');
     Object.assign(j,fieldPoint(f.ford+116));
     for(let d=3;d>=-4;d--){
      const k=f.ford+d*29;
      expanseMove(j,0,-fieldScale,fieldScale);
      ok(fieldCell(j.x,j.z)===k,'winter crossing collision');
     }
    }
    for(const bad of [{weather:4},{kind:5},{sites:[-1]},{actions:[99]},{paid:true},{project:5},{grant:4}])
     ok(!validSeasons5({...s,journey:{...j,season5:{...f,...bad}}}),'invalid '+JSON.stringify(bad));
    const legacy=structuredClone(s);delete legacy.journey.season5;ok(checkSave(legacy),'legacy field');
    events[f.kind]++;layouts++;
   }
  }finally{Math.random=rng;state=fresh();state.sound=false;refresh()}
  return {layouts,events,seasons:climates.size,shortcuts};
 })()`);
 assert.equal(result.layouts,800);assert.equal(result.seasons,4);assert(result.events.every(n=>n>0));assert(result.shortcuts>0);
 console.log('PASS seasons, placement, migration, invalid saves',result);
 await ev(`(()=>{
  window.solveVisit5=j=>{
   const f=j.season5,r=puzzleSeason5(j);
   if(f.kind===0)return [0,1,2];
   if(f.kind===1)return r.shards;
   const todo=[[r.start,[]]],seen=new Set();
   for(const [p,path]of todo){
    if(p.won)return path;
    for(let i=0;i<(f.kind===2?3:25);i++){
     const q=r.move(p,i);
     if(!q||q.lost||seen.has(JSON.stringify(q)))continue;
     seen.add(JSON.stringify(q));todo.push([q,path.concat(i)]);
    }
   }
   throw Error('unsolvable: '+j.seed);
  };
  window.approach5=()=>{
   const j=state.journey;
   Object.assign(j,fieldPoint(siteCell5(j.season5)));
   surveyField(j);refresh();animateWorld(1);fieldHUD();$('toast').className='';
   if(!seasonHint5(j)||reachable(j))throw Error('blocked by '+reachable(j)?.t);
  };
  window.finishTest5=s=>{
   const j=s.journey;
   for(const n of j.nodes){
    if(n.site!=null){n.done=true;n.turn=n.angle}
    if(n.role==='guard'||n.role==='lord'){n.done=true;n.hp=0}
   }
   j.found=3;j.escort=false;resolveField(s);
  };
 })()`);
 const tap=async n=>p.locator('[data-visit5="'+n+'"]').tap();
 for(const [kind,i]of [0,7,6,10].entries()){
  const keep=kind%3+1;
  const path=await ev(`(()=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;state.victories=${kind*3};
   const rng=Math.random;
   try{Math.random=roll23(5188+${i});startExpanse(state,${i},1)}finally{Math.random=rng}
   const j=state.journey;
   j.immune=100;
   if(j.season5.kind!==${kind})throw Error('wrong activity');
   approach5();
   return solveVisit5(j);
  })()`);
  await photo('terrain'+i);
  await p.locator('button.strike').tap();
  if(kind===0){
   for(let step=1;step<=2;step++){
    assert.equal(await ev('state.journey.season5.actions.length'),step);
    await ev('approach5()');await p.locator('button.strike').tap();
   }
  }else{
   assert.equal(await p.locator('.visit5').count(),1,'opening activity '+kind);
   await photo('activity'+kind);
   if(kind===1){
    for(let n=0;n<16&&await ev('!replay5(state.journey).lost');n++)if(!path.includes(n))await tap(n);
    assert(await ev('replay5(state.journey).lost&&checkSave(state)'));
    await tap('reset');
   }
   for(const [step,n]of path.entries()){
    await tap(n);
    assert(await ev('checkSave(state)&&unpackVale(JSON.stringify(state)).journey.season5.actions.length==='+ (step+1)),'save after '+step+' '+kind);
    if(step===0){
     await ev('closePanel();state=unpackVale(JSON.stringify(state));approach5()');
     await p.locator('button.strike').tap();
    }
   }
  }
  assert(await ev('replay5(state.journey).won'));
  if(kind===0)await photo('build');
  await tap('keep'+keep);
  assert(await ev(`(()=>{
   const s=state,j=s.journey,f=j.season5;
   if(!modal.hidden||f.grant!==${keep}||f.paid||s.seasons5?.[${i}]||!checkSave(s))throw Error('early payment');
   finishTest5(s);
   if(!checkSave(s)||!f.paid||payWorks5(s,j)||chooseWorks5(s,j,3))throw Error('win or payment');
   const h=s.seasons5[${i}];
   if(h.works!==1||h.project!==f.grant||h.seed!==j.seed)throw Error('history');
   const copy=unpackVale(JSON.stringify(s));copy.seasons5[${i}].works++;if(validSeasons5(copy))throw Error('credit forged');
   state=unpackVale(JSON.stringify(s));state.journey=null;
   startExpanse(state,${i},1);
   const next=state.journey,a=next.season5;
   if(next.seed!==j.seed||a.kind===f.kind||a.project!==f.grant||!checkSave(state))throw Error('returning');
   if(a.project===1){
    next.hp=10;Object.assign(next,terrain42(next).gates[0].point);
    chooseCrossing42(next);chooseCrossing42(next);
    if(next.hp!==30)throw Error('shelter');
   }
   if(a.project===2&&seasonSight5(a)-seasonSight5({...a,project:0})!==2)throw Error('watchpost');
   if(a.project===3){
    finishTest5(state);if(next.ore!==2)throw Error('smithy');
   }
   refresh();animateWorld(1);
   return checkSave(state)&&renderer.getContext().getError()===0;
  })()`),'history '+kind);
  await photo('home'+i);
  console.log('PASS touch, save, victory, build and return',i,path);
 }
 const lifecycle=await ev(`(()=>{
  const ok=(x,msg)=>{if(!x)throw Error(msg)};
  const rng=Math.random;
  let boards=0,returns=0,stories=0;
  try{
   for(let kind=0;kind<4;kind++)for(let n=0;n<180;n++){
    const j={run:n%11,tier:n%5+1,seed:n*119893+324,season5:{kind,actions:[]}};
    j.season5.actions=solveVisit5(j);ok(replay5(j).won,'impossible activity '+kind);
    if(kind===2)ok(j.season5.actions.length===4+Math.floor((j.tier-1)/2),'river difficulty');
    if(kind===3)ok(puzzleSeason5(j).patrol(0).length===(j.tier>=3?3:2),'patrol difficulty');
    j.season5.actions.push(0);ok(!replay5(j),'moves after completion');boards++;
   }
   for(let i=0;i<20;i++){
    Math.random=roll23(72894+i);
    let s=state=fresh();s.sound=false;s.chapter=10;s.calling5=emptyCalling5();s.discoveries42=[0];
    const hero=callingKit5(s);hero.item=0;hero.paths=[1,2];
    let project=0,land;
    for(let t=0;t<6;t++){
     ok(startExpanse(s,i,t%5+1),'new frontier');
     const j=s.journey,f=j.season5;
     ok(f&&f.ford>=0&&f.ranger&&f.scholar&&seasonSight5(f)>=2,'kit abilities');
     ok(f.project===project&&(!land||land.seed===j.seed),'project persistence');
     if(land){
      ok(land.grid.every((v,k)=>j.grid[k]===v),'terrain lost');
      ok(j.nodes.some((n,k)=>n.x!==land.nodes[k].x||n.z!==land.nodes[k].z),'same patrol');
     }
     land=j;
     f.actions=solveVisit5(j);
     ok(checkSave(s),'before payout '+i+' '+t);
     project=1+(i+t)%3;
     if(t%2===0)ok(chooseWorks5(s,j,project)&&!f.paid,'in advance');
     finishTest5(s);
     if(t%2)ok(chooseWorks5(s,j,project)&&f.paid,'late choice');
     const h=s.seasons5[i];
     ok(!payWorks5(s,j)&&h.works===t+1&&h.project===project&&checkSave(s),'invalid receipt');
     s=state=unpackVale(JSON.stringify(s));s.journey=null;returns++;
    }
   }
   for(const legacy of [1,2]){
    const s=state=fresh();s.sound=false;s.chapter=10;
    startExpanse(s,7,1);const j=s.journey,f=j.season5;
    f.legacy=legacy;f.actions=solveVisit5(j);finishTest5(s);
    j.hp=15;const xp=s.xp;
    ok(chooseWorks5(s,j,1)&&s.xp-xp===(legacy===2?30:20)&&j.hp===(legacy===1?33:15),'story modifier');
    stories++;
   }
   return {boards,returns,stories};
  }finally{Math.random=rng;state=fresh();state.sound=false;refresh()}
 })()`);
 console.log('PASS solvability, evolving sites, career perks, early and late awards',lifecycle);
 await p.setViewportSize({width:320,height:568});
 for(const i of [6,10]){
  const path=await ev(`(()=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;
   const rng=Math.random;
   try{Math.random=roll23(5188+${i});startExpanse(state,${i},5)}finally{Math.random=rng}
   const j=state.journey;j.immune=120;
   approach5();
   return solveVisit5(j);
  })()`);
  await p.locator('button.strike').tap();
  assert(await ev('document.querySelector(".visit5").scrollWidth<=document.querySelector(".visit5").clientWidth'));
  await photo('small'+i);
  for(const n of path)await tap(n);
  await tap('keep2');
  assert(await ev('state.journey.season5.grant===2&&checkSave(state)'));
 }
 console.log('PASS 320x568 touch, Legend currents and sentry');
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
