'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
async function travel(page,command){
 if(!/^(zone:|wild:|trial:|swear:|sagaLight:|sagaStart:|sagaField:|startHunt|roamHunt)/.test(command))return;
 const started=performance.now();
 for(let leg=0;leg<6;leg++){
  const ride=page.locator('[data-do="rideRoad"]:visible');
  await (await ride.count()?ride:page.locator('[data-do="walkRoad"]:visible')).tap();
  await page.waitForFunction(()=>!roadMoving);
  if(await page.evaluate(()=>!state.journey.road)){
   console.log('Route',command,Math.round(performance.now()-started),'ms');return;
  }
 }
 throw Error('Journey did not complete '+command);
}
async function observe(page,tag){
 const file='qa/'+tag+'.jsonl';
 fs.writeFileSync(file,'');
 await page.exposeFunction('report28',data=>fs.appendFileSync(file,JSON.stringify(data)+'\n'));
 await page.addInitScript(()=>{
  let t0=performance.now(),frame=0,lastTime=0,lastMode='',input=0,analyser,data;
  let scenes={};
  document.addEventListener('pointerdown',()=>input++,true);
  const sample=now=>{
   requestAnimationFrame(sample);
   if(!window.gameBack||document.hidden)return;
   const j=state.journey,mode=!modal.hidden?'menu':j?.road?'road':j?.saga?'saga':j?.wild?'wild':j?'dungeon':townEditor?'build':'town';
   const row=scenes[mode]??={gaps:[],peak:0,quiet:0,heard:0,stalls:0};
   const count=renderer.info.render.frame;
   if(mode!==lastMode){lastMode=mode;lastTime=0}
   if(count!==frame){
    if(lastTime){row.gaps.push(now-lastTime);if(now-lastTime>100)row.stalls++}
    lastTime=now;frame=count;
   }
   const {context,master}=soundtrack.status;
   if(context?.state==='running'){
    if(!analyser){analyser=context.createAnalyser();analyser.fftSize=512;master.connect(analyser);data=new Float32Array(512)}
    analyser.getFloatTimeDomainData(data);
    let peak=0;
    for(const x of data)peak=Math.max(peak,Math.abs(x));
    row.peak=Math.max(row.peak,peak);
    if(peak<.0001)row.quiet++;else row.heard++;
   }
   if(now-t0<15000)return;
   for(const s of Object.values(scenes)){
    const a=s.gaps.sort((a,b)=>a-b);s.n=a.length;
    for(const p of [50,95,99])s['p'+p]=Math.round(a[Math.ceil(a.length*p/100)-1]||0);
    delete s.gaps;
   }
   report28({wall:Date.now(),duration:Math.round(now-t0),scenes,input,chapter:state.chapter,clears:state.victories,
    hp:j?.hp,heap:performance.memory?.usedJSHeapSize,gpu:renderer.info.memory,storageOK,level:level(state),buildings:state.town.length});
   t0=now;input=0;scenes={};
  };
  requestAnimationFrame(sample);
 });
}
async function exportTown(page,tag){
 const s=await page.evaluate(()=>localStorage.getItem(key));
 assert(s);fs.writeFileSync('qa/'+tag+'-save.json',s);
}
module.exports={observe,travel,exportTown};
