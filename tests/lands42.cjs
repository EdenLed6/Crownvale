'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
 const ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>errors.push(e.stack));
 const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/land42-'+name+'.png'})};
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.1/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');
 assert(await ev('typeof routeLand42==="function"'),'No branch geography');
 const summary=await ev(`(()=>{
 const ok=(v,s)=>{if(!v)throw Error(s)};
 let n=0,links=0;const types=new Set(),seen=new Set();
 const saved=Math.random;
 try{
  for(let i=0;i<20;i++){
   for(let t=0;t<60;t++){
    const seed=t*154321+4358,{grid,start,list}=shapeField(i,seed),info=routeLand42(i,seed);
    types.add(info.type);
    const end=fieldId(0,-12),gates=info.gates.map(g=>g.cell);
    const shut=grid.slice();for(const cell of gates)shut[cell]=0;
    ok(fieldFlood(shut,start).dist[end]===-1,'gap '+i+' '+t);
    for(const cell of gates){
     const test=shut.slice();test[cell]=grid[cell];
     ok(test[cell]&&fieldFlood(test,start).dist[end]>=0,'dead bank '+i+' '+t+' '+cell);
     links++;
    }
    ok(fieldFlood(grid,start).list.length===list.length,'orphan');
    n++;
   }
   Math.random=roll23(i+473);
   state=fresh();state.chapter=10;state.sound=false;startExpanse(state,i,i%5+1);
   const j=state.journey,info=terrain42(j),s=state;
   ok(validLands42(s)&&checkSave(s),'save '+i);
   const original=JSON.stringify(s);
   const old=JSON.parse(original);delete old.journey.land42;
   ok(checkSave(old)&&!landRise42(old.journey,old.journey),'legacy');
   for(const bad of [{boon:3},{cache:-1},{cache:1.42},{boon:0.5}]){
    const x=JSON.parse(original);Object.assign(x.journey.land42,bad);
    ok(!checkSave(x),'corrupt journey '+JSON.stringify(bad));
   }
   for(const d of [[20],[1,1],'broken',[.1]])ok(!checkSave({...s,discoveries42:d}),'bad history');
   const g=info.gates[i%3];Object.assign(j,g.point);
   chooseCrossing42(j);seen.add(g.boon);
   ok(j.land42.boon===g.boon,'no blessing');
   Object.assign(j,info.gates[(i+1)%3].point);chooseCrossing42(j);ok(j.land42.boon===g.boon,'replaced blessing');
   ok(!unearth42(j),'distant dig');
   Object.assign(j,info.cache);surveyField(j);screen();
   const ink=s.domain.ink,xp=s.xp;
   ok(unearth42(j)&&!unearth42(j),'cache repeated');
   ok(s.domain.ink===ink+1&&s.xp===xp+15&&s.discoveries42.includes(i),'cache credit');
   ok(checkSave(s)&&unpackVale(JSON.stringify(s)).journey.land42.boon===g.boon,'travel reload');
   s.journey=null;
   startExpanse(s,i,1);Object.assign(s.journey,terrain42(s.journey).cache);
   ok(!unearth42(s.journey),'second trip duplicate');s.journey=null;
  }
 }finally{Math.random=saved}
 state=fresh();state.sound=false;refresh();$('toast').className='';
 return [n,links,types.size,seen.size];
 })()`);
 assert.deepEqual(summary,[1200,3600,5,3]);
 const dynamic=await ev(`(()=>{
  state=fresh();state.sound=false;startExpanse(state,5,1);
  const j=state.journey;screen();fieldRadar($('radar'),j,true);
  const old=trailCharts.get(j).sheet;
  j.hazards.pop();fieldRadar($('radar'),j,true);
  return trailCharts.get(j).sheet!==old;
 })()`);
 assert(dynamic,'Cleansed hazards are still shown on the chart');
 const heights=await ev(`(()=>{
  let low=0,high=0;
  for(let i=0;i<20;i++){
   const s=fresh();s.chapter=10;startExpanse(s,i,2);
   const j=s.journey,mesh=reliefMesh42(j,regions23[i],terrain42(j));
   mesh.geometry.computeBoundingBox();const {min,max}=mesh.geometry.boundingBox;
   low=Math.min(low,min.y);high=Math.max(high,max.y);mesh.geometry.dispose();
  }
  return [low,high];
 })()`);
 assert(heights[0]>=-1.01&&heights[1]<1,'Shore heights outside walkable world '+heights);
 const views=[];
 for(const i of [14,7,3,12,2,0]){
  await ev(`(()=>{
   const f=Math.random;Math.random=roll23(783441);
   try{state=fresh();state.chapter=10;state.sound=false;startExpanse(state,${i},2)}finally{Math.random=f}
   const j=state.journey;
   const g=terrain42(j).gates[1];
   Object.assign(j,g.point);j.z+=fieldScale*1.4;
   surveyField(j);refresh();animateWorld(1);
  })()`);
  await shot('crossing-'+i);
  const stats=await ev(`(()=>{
   const k=renderer.info.render, a=actors.find(a=>a.n===state.journey);
   const j=state.journey;
   return {i:j.expanse,draw:k.calls,tris:k.triangles,offset:Math.abs(a.shadow.position.y-landRise42(j,j)-.064)};
  })()`);
  assert(stats.offset<.001);assert(stats.draw<160);assert(stats.tris<130000);
  views.push(stats);
 }
 await p.locator('.radar').tap();await shot('chart');
 assert.equal(await p.locator('.crossings42 span').count(),3);
 await p.locator('[data-do="close"].cta').last().tap();
 await ev('(()=>{const j=state.journey;Object.assign(j,terrain42(j).cache);surveyField(j);fieldHUD();updateCam();positionPins();animateWorld(3)})()');
 await shot('cache');
 assert.equal(await p.locator('.strike').textContent(),'Unearth');
 await p.locator('.strike').tap();assert.deepEqual(await ev('state.discoveries42'),[0]);
 await p.reload();assert.deepEqual(await ev('state.discoveries42'),[0]);
 console.log('PASS geography',summary,'mobile render',views);
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
