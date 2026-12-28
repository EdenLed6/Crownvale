'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}});
  p.setDefaultTimeout(6500);
  const errors=[],ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap();
  p.on('pageerror',e=>errors.push(e.message));
  const shot=async name=>{if(process.env.FIELD229)await p.screenshot({path:path.join(process.env.FIELD229,'field-'+name+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const town="closePanel();state=fresh();state.sound=false;";
  const atlas=async chapter=>ev(town+"state.chapter="+chapter+";refresh();worldAtlas();atlasPreview('zone:0')");
  const hit=sel=>p.locator(sel).evaluate(el=>{
   const r=el.getBoundingClientRect();
   return r.width>=44&&r.height>=44&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&el.scrollWidth<=el.clientWidth+1;
  });
  await atlas(0);
  assert.equal(await ev("turns229(10,40)"),'');
  assert.match(await ev("turns229(63,64)"),/1 move left/);
  assert.match(await ev("turns229(40,40)"),/Limit reached/);
  assert.match(await ev("turns229(8,40,true)"),/No moves/);
  assert.match(await ev("nearby229(9,0,'')"),/3 starsteel/);
  assert.match(await ev("nearby229(9,1,'')"),/12 gold/);
  assert.match(await ev("nearby229(4,2,'')"),/16 → 13/);
  assert.match(await ev("state.gold=2;nearby229(4,2,'')"),/Need 3 gold/);
  assert.equal(await p.locator('.cvRibbon .storyPin229').count(),1);
  assert(await hit('.enter219'),'First story must be reachable without scrolling on a compact phone');
  assert.equal(await p.locator('.go229[data-do="zone:0"]').getAttribute('data-credit229'),'no');
  await shot('briarwood');
  await tap('.enter219');
  assert.match(await p.locator('.hands219').innerText(),/walk/i);
  await tap('[data-do="exit219"]');
  assert.match(await p.locator('.enter219').innerText(),/resume/i);
  await ev("state.places219={i:10,end:'witness'};atlasPreview('zone:0')");
  assert.equal(await p.locator('.enter219').count(),0);
  assert.equal(await p.locator('.cvRibbon .storyPin229').count(),0,'No stale lantern after the finale');
  await ev("worldAtlas('lands');atlasPreview('land:0')");
  assert.equal(await p.locator('.worldSheet [data-do=venture]').getAttribute('data-credit229'),'no');
  await ev("worldAtlas('wild');atlasPreview('wild:wood')");
  assert.equal(await p.locator('.worldSheet [data-do=\"wild:wood\"]').getAttribute('data-credit229'),'no');
  await atlas(1);
  assert.equal(await p.locator('.go229[data-do="zone:0"]').getAttribute('data-credit229'),'yes');
  for(const [w,h] of [[320,480],[360,740],[412,915],[568,320]]){
   await p.setViewportSize({width:w,height:h});
   await ev(town+"state.chapter=3;state.trackedQuest='pale';refresh();worldAtlas();atlasPreview('zone:0')");
   for(const [op,credit] of [['wolf11','yes'],['zone:0','no']]){
    const sel='.go229[data-do="'+op+'"]';
    assert.equal(await p.locator(sel).getAttribute('data-credit229'),credit);
    assert(await hit(sel),op+' '+w);
   }
   assert(await hit('.enter219'),'story '+w);
   if(w===360)await shot('choices');
  }
  await p.setViewportSize({width:360,height:740});
  await ev(town+"state.chapter=3;depart(state,0);refresh()");
  assert.match(await p.locator('.autoRun41').getAttribute('aria-description'),/boss/i);
  assert.match(await p.locator('.autoGather').getAttribute('aria-description'),/danger/i);
  await shot('controls');
  await ev("routeNote10('Danger nearby')");
  assert.match(await p.locator('.routeCue229').innerText(),/Fight/);
  await tap('.autoRun41');
  assert.equal(await p.locator('.autoRun41').getAttribute('aria-pressed'),'true');
  await tap('.autoRun41');
  assert.equal(await ev('autoGather===null'),true);
  await ev("puzzle(state.journey)");
  assert.equal(await p.locator('.pzHint').count(),0);
  assert.equal(await p.locator('.pzStatus progress').count(),1);
  await tap('.pzTorch');
  assert.equal(await ev("modal.querySelector('.pzStatus progress').value===modal.querySelectorAll('.pzLit').length"),true);
  await shot('puzzle');
  await p.setViewportSize({width:320,height:568});
  await ev(town+"state.chapter=10;depart(state,0);const j=state.journey;j.room='cache';j.nodes=current(j).nodes;current(j).seen=true;const n=j.nodes.find(n=>n.t==='chest');j.x=n.x;j.z=n.z;refresh();lockPanel(n);");
  assert.match(await p.locator('.lockOffer').innerText(),/skip/i);
  await shot('lock');await tap('[data-do=pickLock]');
  await tap('#tryPick151');assert.match(await p.locator('#pinHint').innerText(),/release/i);
  await shot('practice');await tap('#turnLock');
  assert.equal(await ev('state.journey.nodes.find(n=>n.t==="chest").pins.wear'),0);
  assert.match(await p.locator('#pinHint').innerText(),/no wear/i);
  assert.deepEqual(errors,[]);
  console.log('PASS story and dungeon routing, quest credit, four viewports, auto controls, puzzle and lock rehearsal');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
