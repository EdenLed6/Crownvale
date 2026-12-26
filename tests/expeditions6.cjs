'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  page.on('pageerror',err=>errors.push(err.stack));page.setDefaultTimeout(4500);
  const ev=s=>page.evaluate(s),tap=k=>page.locator(k).first().tap();
  await page.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const shot=async tag=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/expeditions6-'+tag+'.png'})};
  const run=await page.evaluate(()=>{
   const ok=(x,m)=>{if(!x)throw Error(m)};
   let cells=0,moves=0,runs=0;
   const modes=new Set(),storms=new Set(),random=Math.random;
   try{
    for(let i=0;i<20;i++)for(let k=0;k<18;k++){
     Math.random=roll23(i*1727+k*1423);
     const s=state=fresh();s.chapter=10;s.sound=false;
     startExpanse(s,i,k%5+1,k>=15&&!!halls43[i]);const j=s.journey,d=j.deep6;
     ok(d&&checkSave(s),'bad start '+i+'/'+k);runs++;
     const {grid,paths,traps,mode}=caves6(j);modes.add(mode);
     const start=k%3,end=(start+1+k%2)%3;
     Object.assign(j,fieldPoint(d.sites[start]));
     ok(dive6(s,j,k%3)&&checkSave(s),'entry '+i+'/'+k);
     ok(!dive6(s,j,1),'redive');
     const route=paths[end],source=d.sites[start],target=d.sites[end];
     ok(route[source]>=5&&route[source]<841&&traps.length,'tunnel coverage '+i+'/'+k);
     cells+=grid.filter(Boolean).length;
     if(k===0){
      const old=structuredClone(s);old.journey.deep6.sites=[1,1,1];ok(!checkSave(old),'duplicate gate');
      for(const [key,v] of [['cargo',3],['cells',[999]],['below',false],['entry',9],['paid',true],['seen',[4,4]],['damage',3],['storm',{time:40}]]){
       const bad=structuredClone(s);bad.journey.deep6[key]=v;
       ok(!checkSave(bad),'invalid '+key);
      }
      ok(surface6(s,j,true)&&d.delivered===-1&&!d.below,'rope');
      ok(dive6(s,j,0),'rope restart');
     }
     let at=source;
     while(at!==target){
      const next=adj23(at).find(q=>route[q]===route[at]-1),goal=fieldPoint(next);
      expanseMove(j,goal.x-j.x,goal.z-j.z,fieldScale);
      updateField(j,.07);moves++;
      ok(fieldCell(j.x,j.z)===next,'blocked move '+[i,k,at,next]);
      at=next;
     }
     ok(checkSave(s),'in transit '+i+'/'+k);
     ok(surface6(s,j)&&!d.below&&d.delivered===end&&checkSave(s),'exit '+i+'/'+k);
     ok(!surface6(s,j)&&!d.paid,'award before victory');
     if(k===1||k===2){
      const b=j.nodes.find(n=>n.role==='lord');j.found=3;
      Object.assign(j,fieldPoint(b.homeCell));
      awaken6(s,b,2);ok(d.storm,'phase change');storms.add(d.storm.kind);
      const hp=j.hp;j.immune=1;tickStorm6(s,j,3);ok(j.hp===hp&&j.counter>0,'storm dodge');
      j.immune=0;awaken6(s,b,3);const outside=d.storm.kind===1;
      if(outside)Object.assign(j,fieldPoint(adj23(b.homeCell).find(q=>j.grid[q])));
      tickStorm6(s,j,3);ok(j.hp<hp,'standing in fire '+[i,k,d.storm.kind]);
     }
     for(const n of j.nodes){
      if(n.site!=null){n.done=true;n.turn=n.angle}
      if(n.role==='lord'||n.role==='guard'){n.done=true;n.hp=0}
     }
     j.found=3;resolveField(s);
     ok(j.cleared&&d.paid&&s.guilds6[i]===1<<end&&checkSave(s),'charter '+i+'/'+k);
     const old=s.xp;supplyLine6(s,j);ok(s.xp===old,'repeat payout');
    }
   }finally{Math.random=random;state=fresh();state.sound=false;refresh()}
   return {runs,cells,moves,modes:modes.size,storms:storms.size};
  });
  console.log('PASS cave routes, persistence, storm counterplay, once-only awards',run);
  assert.equal(run.modes,4);assert.equal(run.storms,3);
  for(const [width,height] of [[360,780],[320,568],[740,360]]){
   await page.setViewportSize({width,height});
   await ev('state=fresh();state.chapter=10;state.sound=false;{const r=Math.random;try{Math.random=roll23(42);startExpanse(state,0,2)}finally{Math.random=r}};Object.assign(state.journey,fieldPoint(state.journey.deep6.sites[0]));surveyField(state.journey);refresh();recenter(state.journey.x,state.journey.z);fieldHUD()');
   await shot('town'+width);
   await tap('[data-do="act"]');await shot('cargo'+width);
   await tap('[data-dive6="1"]');
   assert(await ev('state.journey.deep6.below&&checkSave(state)'));
   await page.reload();assert(await ev('state.journey.deep6.below&&state.journey.deep6.cargo===1'));
   await tap('#modal [data-do="close"]');await ev('fieldHUD();animateWorld(1)');await shot('cave'+width);
   if(width===360){
    const pad=await page.locator('.stick').boundingBox();
    const [dx,dz]=await ev('(()=>{const j=state.journey,d=j.deep6,k=d.sites[d.entry],target=fieldPoint(adj23(k).find(q=>caves6(j).grid[q]));return [Math.sign(target.x-j.x),Math.sign(target.z-j.z)]})()');
    const x=pad.x+pad.width/2,y=pad.y+pad.height/2;
    await page.mouse.move(x,y);await page.mouse.down();
    await page.mouse.move(x+dx*40,y+dz*40);
    await page.waitForFunction(()=>deepDoor6(state.journey)===-1);
    await page.mouse.up();await shot('manual');
    assert(await ev('checkSave(state)&&state.journey.deep6.seen.length>3'));
   }
   await tap('[data-do="status"]');await shot('map'+width);
   assert(await ev('(()=>{const c=modal.querySelector(".depth6 canvas").getBoundingClientRect(),r=modal.querySelector("[data-escape6]").getBoundingClientRect();return c.bottom<r.top&&r.width>120})()'));
   await tap('[data-escape6]');
   assert(await ev('!state.journey.deep6.below&&state.journey.deep6.delivered===-1'));
  }
  assert.deepEqual(errors,[]);console.log('PASS three phone layouts, door, cargo, mid-cave reload, rope and return');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
