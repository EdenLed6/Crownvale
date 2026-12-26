'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  p.setDefaultTimeout(6400);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await p.evaluate('document.fonts.ready');
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/foes14-'+name+'.png'})};
  await p.evaluate(()=>{
   closePanel();state=fresh();state.sound=false;state.chapter=10;
   Math.random=roll23(72);startExpanse(state,1,1);
   const j=state.journey,n=j.nodes.find(n=>n.role==='lord');
   j.found=3;
   for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x-2;j.z=n.z;n.rest=0;
   if(!armDuel43(j,n,1)||!checkSave(state))throw Error('bad boss setup');
   recenter(j.x,j.z);refresh();
  });
  await p.locator('[data-do="autoRun41"]').tap();
  await p.locator('.rivalReady41').waitFor();
  assert(await p.evaluate('!autoGather&&!!modal.querySelector(".counter14")'),'no star counter preview');
  assert(await p.evaluate("modal.querySelector('.rivalHint41').textContent.includes('Ghost resin')&&!modal.innerText.includes('Kindle')"),'completed field goal shown instead of warden reward');
  const left=await p.evaluate('state.journey.nodes.find(n=>n.role==="lord").wind');
  for(const [width,height] of [[320,480],[568,320],[390,844],[360,780]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>{
    const el=modal.firstElementChild;
    return el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('.split button')].every(b=>{
     const r=b.getBoundingClientRect();return r.height>=44&&r.top>=0&&r.bottom<=innerHeight;
    });
   }),'clipped handoff '+width);
   if(width===360||width===568)await shot('ward-'+width);
  }
  assert.equal(await p.evaluate('state.journey.nodes.find(n=>n.role==="lord").wind'),left,'combat ran behind a guide');
  await p.locator('.rivalReady41 .cta.primary').tap();
  await p.waitForFunction('modal.hidden&&actors.find(a=>a.n.role==="lord")?.ring?.userData?.star43?.visible');
  const point=await p.evaluate(()=>{
   const {ring,n}=actors.find(a=>a.n.role==='lord');
   const [,,x,z]=duels43[n.beast.form43],pt=ring.localToWorld(new T.Vector3(x,-z,.022)).project(cam);
   return [(pt.x+1)*innerWidth/2,(1-pt.y)*innerHeight/2];
  });
  await p.touchscreen.tap(...point);
  await p.waitForFunction('state.journey.counter>0');
  assert(await p.evaluate('state.journey.nodes.find(n=>n.role==="lord").open>0&&!autoGather'),'no opening');
  await p.locator('.strike').tap();
  assert(await p.evaluate('state.journey.nodes.some(n=>n.role==="lord"&&n.hp<n.max)'));
  await p.evaluate(()=>{
   closePanel();cancelControls();state=fresh();state.sound=false;state.chapter=10;
   startExpanse(state,0,2);
   const j=state.journey,n=bestiaryFoe(0,5,2,0,0);
   j.grid.fill(1);j.fog.fill(1);j.hazards=[];j.nodes=[n];j.x=0;j.z=1.6;n.rest=0;
   bestiaryTick(state,n,.02,0,0);
   recenter(j.x,j.z);refresh();
  });
  await p.waitForFunction('actors.some(a=>a.n.beast?.swipe14&&a.ring?.visible)');
  await shot('rake');
  const hp=await p.evaluate('state.journey.hp');
  await p.locator('[data-do="autoRun41"]').tap();
  await p.waitForFunction('state.journey.hp<'+hp);
  await p.locator('[data-do="autoRun41"]').tap();
  assert(await p.evaluate('!autoGather&&!state.journey.immune'),'auto granted immunity or resumed');
  assert.deepEqual(errors,[]);
  console.log('PASS 4 mobile handoffs, real tap to intercept boss, counterattack, Auto damage and Stop');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
