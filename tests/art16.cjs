'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=require('node:url').pathToFileURL(path.resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[],frames=[];
  page.on('pageerror',e=>errors.push(e.stack));
  const ev=js=>page.evaluate(js),snap=async k=>{
   if(process.env.ART16_DIR)await page.screenshot({path:path.join(process.env.ART16_DIR,'art'+k+'.png')});
   frames.push([k,await ev('renderer.info.render.calls')]);
  };
  await page.goto(url);await ev('document.fonts.ready');
  await ev("state.sound=false;action('front16:enter-0');animateWorld(1)");
  assert.deepEqual(await ev("[state.front16.phase,frontView16.batches.get('fang').count]"),['prepare',6]);
  await snap('first');
  await ev("action('front16:start');pausedFront16=true;for(let i=0;i<32;i++)tickAssault16(state.front16,.25);updateFront16(state.front16,true);animateWorld(5)");
  assert.deepEqual(await ev("[state.front16.phase,frontView16.batches.get('enemy').count]"),['fight',3]);
  await snap('start');
  // The north approach runs behind Highkeep. The target ring must survive roof occlusion.
  assert(await ev(`(()=>{const batch=frontView16.batches.get('enemy');
   return batch.count===state.front16.enemies.length && batch.material.transparent &&
    !batch.material.depthTest&&!batch.material.depthWrite&&batch.renderOrder>0})()`),'Attackers disappear behind Highkeep');
  await ev(`{const r=state.front16;Object.assign(r.enemies[0],{x:r.keep.x,z:r.keep.z-2.2});paintFront16(5);drawWorld()}`);
  await snap('roof');
  assert(await ev("frontView16.batches.get('enemy').material.vertexColors"),'Red on a red roof needs a contrasting rim');
  await ev(`state.trim=Array.from({length:10},(_,i)=>({x:i-4,z:-8,t:i===4?'gate':'wall'}));
   state.town.push({x:4,z:-5,l:4,t:'tower'},{x:-4,z:-5,l:4,t:'stable'});
   state.front16=createAssault16(state,0);orderAssault16(state.front16,'start');
   for(let i=0;i<34;i++)tickAssault16(state.front16,.25);
   refresh();redrawScene()`);
  await snap('wall');
  assert.deepEqual(await ev(()=>{
   const r=state.front16,v=frontView16,g=v.gates[0];
   g.node.open=true;r.time+=.1;r.keep.hp*=.5;r.keep.repair=1;
   r.shots.push({x:0,z:0,tx:1,tz:-8,f:.32,t:'arrow',team:'ally'});
   paintFront16(5);
   const active=g.lift>0&&['gate','fire','hammer','shot'].every(k=>v.batches.get(k).count>0);
   g.node.dead=true;g.node.hp=0;r.keep.repair=0;command16='repair';paintFront16(6);
   return [active,v.batches.get('gate').count,v.batches.get('rubble').count,v.batches.get('hammer').count>0];
  }),[true,0,1,true]);
  for(const [width,height] of [[640,320],[320,568],[412,915]]){
   await page.setViewportSize({width,height});
   if(width>height){await ev('resize();updateFront16(state.front16,true);animateWorld(6)');await snap('land')}
   const bad=await ev(()=>{
    const bad=[],wide=innerWidth>innerHeight;
    for(let id=0;id<12;id++){
     const run=createAssault16(state,id),previous=frontView16;
     frontView16=frontSetup16(run);fitFront16(frontView16,true);
     for(const unit of [run.keep,...run.next,...run.allies]){
      const [x,y]=screenAt(unit.x,0,unit.z);
      const p=ground(x,y);
      if(!(x>0&&x<innerWidth&&y>(wide?55:90)&&y<innerHeight-(wide?68:118)&&Math.hypot(p.x-unit.x,p.z-unit.z)<.001))bad.push([id,x,y]);
     }
     const before=screenAt(run.keep.x,0,run.keep.z);
     panFront16(23,32);
     const after=screenAt(run.keep.x,0,run.keep.z);
     zoomFront16(2);resetFront16();
     const reset=screenAt(run.keep.x,0,run.keep.z);
     if(Math.abs(after[0]-before[0]-23)>.1||Math.abs(after[1]-before[1]-32)>.2||Math.hypot(reset[0]-before[0],reset[1]-before[1])>.01)bad.push([id,before,after,reset]);
     frontView16=previous;
    }
    frontCam16();return bad;
   });
   assert.deepEqual(bad,[]);
  }
  const memory=await ev(()=>{
   const counts=[];
   for(let i=0;i<3;i++){
    state.front16=createAssault16(state,0);rebuild();animateWorld(2);drawWorld();
    counts.push(renderer.info.memory.geometries);
   }
   return counts;
  });
  assert.equal(memory.at(-1),memory[0]);
  await page.setViewportSize({width:360,height:780});
  const sites=await ev(()=>{
   state=fresh();state.sound=false;
   const job={id:1,x:5,z:-2,t:'mill',kind:'build',total:120000,work:54000,hands:1,level:1,turn:0};
   state.jobs16={queue:[job,{...job,id:2,kind:'study'}]};rebuild();animateWorld(2);
   const s=sites16.get(1),active=sites16.size===1&&s.worker.visible&&s.bar.visible;
   const begin=s.fill.scale.x;job.work=27000;job.hands=0;animateSites16(3,false);
   const waiting=s.fill.scale.x>begin&&!s.worker.visible;
   animateSites16(3,true);const editing=!s.bar.visible;
   state.jobs16.queue=[];animateSites16(4,false);
   return [active,waiting,editing,!s.g.parent&&!sites16&&!frontView16];
  });
  assert.deepEqual(sites,[true,true,true,true]);
  assert.deepEqual(errors,[]);
  console.log('PASS art16',JSON.stringify({frames,memory,views:36,sites}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
