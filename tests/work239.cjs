'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:760},hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(5500);
  const ev=x=>page.evaluate(x),tap=x=>page.locator(x).first().tap();
  const shot=async k=>{if(process.env.SHOTS239)await page.screenshot({path:path.join(process.env.SHOTS239,'work-'+k+'.png'),animations:'disabled'})};
  await page.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("state.sound=false;refresh();management(1)");
  await shot('start');
  assert(await ev(`(()=>{
    const s=fresh(),b=s.town[1],now=Date.now();
    b.at=now;
    return postWorker17(s,0,1,now)&&ready(b,now+240000,s)===1
  })()`),'Windmill should produce its first staffed batch after four minutes');
  const point=async selector=>{
   const r=await page.locator(selector).first().boundingBox();
   assert(r,selector);return {x:r.x+r.width/2,y:r.y+r.height/2};
  };
  const cdp=await page.context().newCDPSession(page);
  async function drag(a,b){
   const start=await point(a),end=await point(b);
   for(const [type,pts] of [['touchStart',[start]],['touchMove',[end]],['touchEnd',[]]]){
    await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
   }
  }
  const send='.post229 .add229',slot='.post229 .slots229',back='.post229 .sub229';
  await drag(send,'.stationArt');assert.equal(await ev('staffTotal17(state)'),0,'Drop outside site');
  await drag(send,slot);
  assert.deepEqual(await ev('[state.posts17?.[0],state.hands239?.[0],batch239(state,"farm"),trip229?.body.name]'),[1,'p0',240000,'Wren']);
  await shot('sent');
  await ev('gameBack()');
  await page.waitForFunction('trip229?.body.visible===true&&trip229.body.parent===root3');
  await page.reload();await ev('management(1)');
  assert.match(await page.locator(slot).innerText(),/Wren/);
  await drag('.post229 [data-person239]',back);
  assert.equal(await ev('freeHands(state)'),5);
  await ev('state.town[1].l=3;management(1)');
  await tap(send);await tap(send);
  assert.equal(await ev('staffTotal17(state)'),2);
  await drag('.post229 [data-person239="0"]',back);
  assert.deepEqual(await ev('roster239(state).slice(0,2)'),[null,'p0']);
  await tap(back);await tap(send);
  assert.equal(await ev('staffTotal17(state)'),1);
  assert.deepEqual(await ev(`(()=>{
   const s=initJobs16(fresh()),now=Date.now(),b=s.town[1];
   b.at=now-450000;
   const twin={...b,x:9,z:9,at:now-75000};s.town.push(twin);
   postWorker17(s,0,1,now);
   const saved=JSON.parse(JSON.stringify(s));
   const result=[ready(b,now,s),ready(twin,now+179999,s),ready(twin,now+180000,s),ready(twin,now+224999,s),ready(twin,now+225000,s),
    ready(saved.town[1],now+120000,saved),collect(s,1,now+120000),ready(b,now+360000,s)];
   postWorker17(s,0,-1,now+240000);
   result.push(ready(b,now+389999,s),ready(b,now+390000,s),ready(twin,now+99999999,s));
   s.hands239=['not-a-role'];result.push(validRoster161(s));
   delete s.hands239;result.push(validRoster161(s));
   return result;
  })()`),[1,0,0,0,1,2,2,1,0,1,8,false,true]);
  await ev(`closePanel();state=initJobs16(fresh());state.sound=false;state.chapter=9;state.boss=true;state.town[0].l=4;
   state.town[1].l=3;state.steel=900;state.domain.bars=50;for(const k of goods)state[k]=800;
   state.domain.known.push(0);refresh();management(1)`);
  await tap('[data-do="up:1"]');
  await drag('.active229 .add229','.active229 .slots229');
  assert.equal(await ev('crew161(state)'),2);
  assert.equal(await ev("document.getElementById('toast').classList.contains('on')&&document.getElementById('toast').textContent.includes('1h 40m')"),false,'Old finish time still showing');
  assert.deepEqual(await ev('roster239(state).slice(0,2)'),['j1','j1']);
  for(const [width,height] of [[320,568],[360,760],[640,360],[412,915]]){
   await page.setViewportSize({width,height});
   assert.deepEqual(await ev(`[...modal.querySelectorAll('.shift239,.shift239 button,.post229,.active229,.station')].filter(v=>v.scrollWidth>v.clientWidth+1||v.matches('button')&&v.clientHeight<42).map(v=>v.className)`),[],String(width));
   if(width===320||width===412)await shot('building'+width);
  }
  await ev('gameBack();workPanel16()');
  await tap('.roster239 summary');
  assert.match(await page.locator('.roster239').innerText(),/Windmill/);
  assert.match(await page.locator('.roster239').innerText(),/Wren/);
  await shot('census');
  await ev("gameBack();state.motion6=true;refresh();management(1)");
  await tap(send);
  assert.equal(await ev('trip229'),null);
  assert.equal(await ev('staffTotal17(state)'),1);
  assert.deepEqual(errors,[]);
  console.log('PASS staffed output, partial clock, duplicate sites, cap, offline, roster identity, touch drag, recall, walk, upgrade and four widths');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
