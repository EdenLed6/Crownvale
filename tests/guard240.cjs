'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6500);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="front16:'+k+'"]:visible').first().tap();
  const shot=async k=>{if(process.env.GUARD_SHOTS)await p.screenshot({path:path.join(process.env.GUARD_SHOTS,'guard24-'+k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev(`state.sound=false;state.town.push({x:4,z:-5,l:2,t:'tower',at:Date.now()},{x:-4,z:-5,l:1,t:'fortress',at:Date.now()});
   state.trim=[{x:0,z:-6,t:'gate'},...[-2,-1,1,2].map(x=>({x,z:-6,t:'wall'}))];
   refresh();management(5)`);
  assert.equal(await p.locator('.post240').count(),1,'Post a tower archer from the actual site');
  await tap('staff-5');await shot('tower');
  assert.match(await p.locator('.station').innerText(),/Hero Attack/);
  assert(await ev("state.town[5].sentry240===true&&checkSave(state)"));
  await ev("management(6)");
  assert(await p.locator('.post240').isDisabled(),'One free garrison');
  await ev("closePanel();action('front16:staff-6')");
  assert(!await ev("state.town[6].sentry240"),'Stale controls');
  await p.reload();
  assert(await ev("state.town[5].sentry240&&root3.getObjectByName('Watch archers')&&root3.getObjectByName('Wall sentries')"));
  await shot('city');await ev("management(5)");await tap('watch');
  assert(await ev("state.front16.forts.find(b=>b.t==='tower').sentry240===true"));
  assert(await ev(`(()=>{
   const compare=on=>{
    const trial=structuredClone(state.front16),tower=trial.forts.find(b=>b.t==='tower');
    if(!on)delete tower.sentry240;
    orderAssault16(trial,'start');trial.eta=.05;
    const q=trial.next[0];q.x=tower.x;q.z=tower.z-3;
    tickAssault16(trial,.05);
    const enemy=trial.enemies[0];
    return enemy.max-enemy.hp;
   };
   const c=structuredClone(state),swapped=structuredClone(state);
   swapped.town[5].sentry240=1;c.watch240={West:{pike:[3,1.5]}};
   if(checkSave(c)||checkSave(swapped))return false;
   c.watch240={West:{pike:[3,1]}};c.town[6].sentry240=true;
   if(!checkSave(c)||sentries240(c).active.has(c.town[6]))return false;
   c.domain.workers[2]=1;if(!sentries240(c).active.has(c.town[6]))return false;
   const remap=createAssault16(c),[x,z]=[Math.round(remap.keep.x),Math.round(remap.keep.z)];
   c.watch240={[remap.bearing]:{bow:[0,0]}};
   restoreGuard240(c,remap);
   const post=remap.posts239.bow;
   if(post.x===x&&post.z===z||!validAssault16(remap))return false;
   return compare(true)===14&&compare(false)===10;
  })()`),'Terrain recheck, reserve activation, actual damage and invalid saves');
  assert(await ev(`(()=>{
   const moved=structuredClone(state);moved.town[5].x=24;
   return sentries240(moved).count===0&&!sentries240(moved).active.size;
  })()`),'A distant outpost cannot consume a Highkeep archer');
  await tap('bow');await p.touchscreen.tap(...await ev("screenAt(2,0,-8)"));
  const posts=await ev("JSON.stringify(state.front16.posts239)");
  assert(posts);await tap('start');
  await ev("frontAction16('pause');frontAction16('quit');enterFront16(0)");
  assert.equal(await ev("JSON.stringify(state.front16.posts239)"),posts);
  assert.match(await p.locator('.call16').innerText(),/North posts/);
  await shot('line');
  await tap('start');
  await ev("state.front16.keep.hp-=32;updateFront16(state.front16,true)");
  for(const [width,height] of [[320,568],[640,360],[360,780]]){
   await p.setViewportSize({width,height});
   await ev("resize();animateWorld(1);updateFront16(state.front16,true)");
   assert(await ev(`[...hud.querySelectorAll('.front16 button:not([hidden])')].every(b=>{
    const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   })`),'Repair and controls visible at '+width);
  }
  await shot('repair');await tap('fix-0');
  assert(await ev("state.front16.keep.repair>0&&state.front16.repairs===state.front16.maxRepairs-1&&checkSave(state)"));
  await ev("action('front16:fix-0')");
  assert(await ev("state.front16.repairs===state.front16.maxRepairs-1"));
  await tap('pause');await p.reload();
  assert(await ev("state.front16.forts.some(b=>b.sentry240)&&checkSave(state)"));
  await ev(`(()=>{
   frontAction16('quit');enterFront16(0);frontAction16('start');
   const r=state.front16;
   r.next[0].x=4;r.next[0].z=-8;r.eta=.05;
   tickAssault16(r,.05);updateFront16(r,true);animateWorld(1);
  })()`);
  assert.equal(await p.locator('.hurt240').innerText(),'-14');
  assert(await ev("frontView16.batches.get('body:pike').count>state.front16.allies.filter(a=>a.t==='pike').length"),'Rampart guards remain visible until the wall falls');
  await shot('impact');
  await ev("frontAction16('pause');frontAction16('quit');management(5)");
  await tap('dismiss-5');assert(await ev("!state.town[5].sentry240&&checkSave(state)"));
  assert.deepEqual(errors,[]);
  console.log('PASS persistent tower staffing, gate watch, recalled posts, direct worker repair and save validation');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
