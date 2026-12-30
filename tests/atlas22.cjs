'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 const ev=q=>p.evaluate(q),button=a=>p.locator('#modal [data-do="'+a+'"]'),tap=a=>button(a).tap();
 try{
  await p.goto(pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev("state.chapter=0;state.sound=false;action('travel')");
  assert.equal(await p.locator('.cvChart').count(),1,'Travel opens an illustrated world atlas');
  for(const [chapter,required] of [[0,1],[1,1],[2,2],[4,2],[5,3],[7,3],[8,4],[10,4]]){
   await ev("state.chapter="+chapter+";action('travel')");
   assert.equal(await p.locator('.cvChart [data-do^="brief:"]:enabled:not([data-gate15])').count(),required);
   await tap('brief:0');await tap('oaths');await tap('levels270');
   assert.equal(await button('previewTrial15:0').isEnabled(),chapter===10);
   await tap('close');await tap('dismissWorld');
   const locked=p.locator('.cvChart [data-do^="brief:"][data-gate15]');
   assert.equal(await locked.count(),4-required);
   for(const pin of await locked.all()){
    await pin.tap();
    assert.equal(await p.locator('.lock15').count(),1);
    assert.equal(await p.locator('.worldSheet [data-do^="zone:"]').count(),0);
    assert.equal(await ev('state.journey'),null);
    await tap('dismissWorld');
   }
   await tap('outdoors');
   assert.equal(await p.locator('.cvChart .contract').count(),12);
   assert.equal(await p.locator('.cvChart .contract[data-gate15]').count(),chapter>=2?0:9);
   assert.equal(await p.locator('.cvChart .contract:enabled:not([data-gate15])').count(),chapter>=2?12:3);
  }
  await ev("state.chapter=10;state.targetPlan='b:0';state.explorations={wood:1,coast:1,dunes:1};state.alpha=true;state.seals=true;state.fire=true;state.boss=true");
  for(const [w,h] of [[320,568],[360,740],[390,844],[412,915],[540,320],[568,320],[667,375],[740,360],[844,390],[1024,680],[768,1024],[1280,800]]){
   await p.setViewportSize({width:w,height:h});
   for(const op of ['travel','outdoors']){
    await ev("action('"+op+"')");
    const problems=await ev(`(()=>{
     const card=modal.firstChild,issues=[];
     if(card.scrollWidth>card.clientWidth+1||card.getBoundingClientRect().bottom>innerHeight+.1)issues.push('overflow');
     const pins=[...card.querySelectorAll('.cvPin')],map=card.querySelector('.cvTerrain').getBoundingClientRect();
     for(const [i,button] of pins.entries()){
      const a=button.getBoundingClientRect(),label=button.querySelector('.cvRibbon');
      if(a.width<44||a.height<44||!button.getAttribute('aria-label'))issues.push(button.dataset.do+' reach');
      if(a.left<map.left-.5||a.right>map.right+.5||a.top<map.top-.5||a.bottom>map.bottom+.5)issues.push(button.dataset.do+' outside');
      if(a.bottom>card.getBoundingClientRect().bottom+1||a.top<card.querySelector('header').getBoundingClientRect().bottom-1)issues.push(button.dataset.do+' clipped');
      const [type,id]=button.dataset.do.split(':');
      if(id!==undefined){
       const t=routeInfo((type==='wildBrief'?'wild:':'zone:')+id);
       if(!button.ariaLabel.includes(t.name)||!button.ariaLabel.includes('danger '+t.risk+' of 5')||!label.innerText.includes(t.seconds+'s')||label.querySelectorAll('.hot').length!==t.risk||button.classList.contains('known')!==t.known)issues.push(button.dataset.do+' route mismatch');
      }
      if(label.scrollWidth>label.clientWidth+1)issues.push(button.dataset.do+' text');
      if(!button.querySelector('svg'))issues.push('no art');
      for(const other of pins.slice(i+1)){
       const b=other.getBoundingClientRect();
       if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)issues.push(button.dataset.do+' overlap '+other.dataset.do);
      }
     }
     return issues;
    })()`);
    assert.deepEqual(problems,[],w+'x'+h+' '+op+' '+problems.join(', '));
   }
  }
  assert.equal(await p.locator('.roamOffer').count(),3);
  await tap('wildBrief:wood');assert.equal(await p.locator('#roamHunt').count(),1);
  await ev("state.targetPlan='b:0';action('travel')");
  assert.equal(await p.locator('#modal .pinned').count(),0,'Tracking belongs to town management');
  for(const op of ['quests175','cityMap','outdoors'])assert.equal(await button(op).count(),1,op+' missing');
  await tap('quests175');for(const op of ['tales','sagas'])assert.equal(await button(op).count(),1);
  await tap('dismissWorld');
  assert.equal(await p.locator('.cvChart .known').count(),4);
  await tap('brief:0');assert.equal(await button('zone:0').count(),1);
  await tap('oaths');await tap('levels270');for(const op of ['oathBrief:0','previewTrial15:0'])assert(await button(op).isEnabled());
  await tap('close');assert.match(await p.locator('.worldSheet .pay11').textContent(),/Starsteel/i);
  const routes=await ev("Object.keys(trailTable).filter(k=>/^(wild|zone):/.test(k))");
  assert.equal(routes.length,16);
  for(const key of routes){
   const [kind,name]=key.split(':'),wild=kind==='wild';
   await ev(wild?"action('outdoors')":"action('travel')");
   await tap((wild?'wildBrief:':'brief:')+name);
   assert.equal(await button(key).count(),1,key+' destination');
   assert.equal(await ev('!!state.journey'),false,key+' skipped briefing');
   const info=await p.evaluate(route=>routeInfo(route),key);
   assert.equal(await p.locator('#modal h2').textContent(),info.name);
   assert.match(await p.locator('.routeTag').innerText(),new RegExp('Walk\\s+'+info.seconds+'s.*Road\\s+'+info.risk+'/5','s'));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS atlas touch, chapter gates, 16 route previews, hunts, 12 lands, 12 sizes without pin collisions');
 }finally{await browser.close()}
})();
