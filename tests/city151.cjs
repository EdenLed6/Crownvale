'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},reducedMotion:'reduce',isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=name=>p.screenshot({path:'qa/city151-'+name+'.png',animations:'disabled'});
  await p.goto(require('url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');await ev('state.sound=false');
  const banner=p.locator('#pins .banner'),initial=await banner.boundingBox();
  const client=await p.context().newCDPSession(p);
  const touch=(type,points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],i)=>({x,y,id:i+1}))});
  const x=Math.round(initial.x+initial.width/2),y=Math.round(initial.y+initial.height/2);
  const scope=[];
  if(initial.height<44||!await p.locator('[data-do=home] .home151').count())scope.push('small plate or no home');
  await touch('touchStart',[[x,y]]);await touch('touchMove',[[x+48,y+33]]);await touch('touchEnd',[]);
  assert(await ev('modal.hidden&&Math.abs(focus.x)+Math.abs(focus.z)>0'),JSON.stringify([initial,errors,await ev('[focus,typeof cityYaw,modal.hidden,pointers.size,document.elementFromPoint('+x+','+y+').outerHTML.slice(0,130)]')]));
  await tap('home');
  await touch('touchStart',[[x,y],[x+64,y+64]]);await touch('touchMove',[[x-24,y+6],[x+77,y+46]]);await touch('touchEnd',[]);
  assert(await ev('modal.hidden&&Math.abs(cityYaw)>.1&&zoom>1'));
  await tap('home');assert(await ev('modal.hidden&&!cityYaw&&zoom===1'));
  await p.touchscreen.tap(x,initial.y+3);assert(await p.locator('.sitePanel').isVisible());await tap('close');
  for(const i of [1,2,3]){
   const [rx,ry]=await ev('(()=>{const b=state.town['+i+'];return screenAt(b.x,1,b.z)})()');
   await p.touchscreen.tap(rx,ry);
   assert.equal(await ev("modal.querySelector('.sitePanel')?.dataset.site"),String(i),'roof '+i+' at '+rx+','+ry);
   await tap('close');
  }
  await touch('touchStart',[[x,y]]);await touch('touchCancel',[]);
  assert(await ev('modal.hidden&&pointers.size===0'));
  await ev('state.town.push({t:"mill",l:1,x:6,z:-3,at:Date.now()});refresh()');
  await tap('quest');await tap('claim');
  const given=await ev('[state.chapter,state.xp,state.wood,state.stone,state.food,state.gold]');
  assert.equal(given[0],1);await shot('claim');
  await p.reload();await tap('quest');
  if(!await p.locator('.chapterSeal').count())scope.push('lost claim after reload');
  else{
   assert.match(await p.locator('.chapterSeal').innerText(),/Timber for the Crown/i);
   assert.match(await p.locator('.folio').innerText(),/pack leader/i);
   assert.equal(await p.locator('.chapterSeal .prices span').count(),4);
   for(const tab of ['completed','available','active']){
    await p.locator('[data-tab161='+tab+']').tap();
    assert.equal(await ev("getComputedStyle(modal.querySelector('.folio'),'::before').content.includes('Next objective')"),tab==='active',tab+' chapter caption');
   }
   await p.locator('.dismiss151').tap();await p.reload();await tap('quest');
   assert.equal(await p.locator('.chapterSeal').count(),0);assert.deepEqual(await ev('[state.chapter,state.xp,state.wood,state.stone,state.food,state.gold]'),given);
  }
  await tap('close');
  await ev('state.chapter=9;state.town[0].l=3;sagaInit(state).books[0].story=2;refresh()');
  const prior=await ev('goods.map(k=>state[k])');
  await tap('quest');await tap('claim');
  const actual=await ev('goods.map(k=>state[k])');
  assert.deepEqual(actual.map((n,i)=>n-prior[i]),[302,204,114,108]);
  assert.deepEqual(await p.locator('.chapterSeal .prices span').allTextContents(),['302','204','114','108']);
  await tap('close');
  await ev('state=fresh();state.sound=false;state.chapter=3;depart(state,0,true);homecoming(false)');
  if(!/Pale King.*escaped/i.test(await p.locator('#modal').innerText()))scope.push('no reason for zero boss credit');
  await tap('close');
  for(const [width,height] of [[320,568],[390,844],[640,360]]){
   await p.setViewportSize({width,height});
   const receipt=await ev(`(()=>{
    state=fresh();state.sound=false;state.chapter=3;depart(state,0,true);
    const j=state.journey;loot(state,cost(64,8,8,10),180);
    Object.assign(j,{cleared:true,trophy:true,kills:3,steelEarned:4,heroReward:'Silver glaive',insight:3,ore:2});
    homecoming(false);
    const card=modal.querySelector('.card'),q=sel=>card.querySelector(sel)?.getBoundingClientRect();
    return {order:q('.secured')?.bottom<=q('.relicGain')?.top,visible:q('.secured')?.bottom<=q('.cta')?.top+1,
     motion:endingScene.finished,valid:checkSave(state),fits:card.scrollWidth<=card.clientWidth+1,text:card.innerText};
   })()`);
   await shot('return'+width);
   if(!receipt.order||!receipt.visible||!receipt.fits)scope.push('receipt layout '+width+' '+JSON.stringify(receipt));
   assert(receipt.motion&&receipt.valid);assert.match(receipt.text,/Pale King/i);
   await ev('gameBack()');assert(await ev('!endingScene&&modal.hidden&&checkSave(restore())'));
  }
  await p.setViewportSize({width:320,height:568});
  await ev('state=fresh();state.sound=false;state.chapter=10;state.xp=xpNeed(90)-80;depart(state,0,true)');
  await ev(`(()=>{
   loot(state,cost(3720,1380,910,480),735);
   Object.assign(state.journey,{cleared:true,trophy:true,kills:28,steelEarned:30,insight:20,ore:37,vaultBar43:false});
   homecoming(false);
  })()`);
  await shot('high');
  assert.match(await p.locator('.endStats').innerText(),/89.*90/);
  assert.deepEqual(await p.locator('.secured .prices span').allTextContents(),['3720','1380','910','480','30','37','20']);
  assert(await ev("modal.querySelector('.secured').getBoundingClientRect().bottom<=modal.querySelector('.cta').getBoundingClientRect().top"));
  await tap('close');
  await ev("state=fresh();state.sound=false;depart(state,0,false);loot(state,cost(20,12,4,8),10);homecoming(true)");
  assert.deepEqual(await p.locator('.secured .prices span').allTextContents(),['15','9','3','6']);
  await ev("gameBack()");
  assert.deepEqual(errors,[]);assert.deepEqual(scope,[]);
  console.log('PASS city gestures, durable chapter claim and dismissal, reduced-motion victory priority, three viewport profiles');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
