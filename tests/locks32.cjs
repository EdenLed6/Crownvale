'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('#modal [data-do="'+a+'"]').tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.1/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  const reset=async(tier=0)=>p.evaluate(tier=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,Math.min(tier,3));
   const j=state.journey;j.room=tier===4?'vault':'cache';j.nodes=current(j).nodes;current(j).seen=true;
   const n=j.nodes.find(n=>n.t==='chest');j.x=n.x;j.z=n.z;n.reserve='wood';
   refresh();lockPanel(n);
  },tier);
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/lock32-'+name+'.png'})};
  const cd=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:0}]});
  const chest='state.journey.nodes.find(n=>n.t==="chest")';
  const position=async selector=>{
   const r=await p.locator(selector).boundingBox();
   return [r.x+r.width/2,r.y+r.height/2];
  };
  await reset();await tap('pickLock');
  assert(await ev(()=>{const p=state.journey.nodes.find(n=>n.t==='chest').pins;
   p.target=74;p.angle=-74;
   const raf=window.requestAnimationFrame,button=document.getElementById('turnLock');
   let next;
   try{
    window.requestAnimationFrame=cb=>{next=cb;return 0};
    button.onkeydown({key:'Enter',preventDefault(){}});
    let t=performance.now();
    for(let i=0;i<16&&!document.querySelector('.binding');i++)next(t+=8);
    button.onkeyup({key:'Enter'});return p.wear>=1;
   }finally{window.requestAnimationFrame=raf}
  }),'first contact at 125 Hz must register wear');
  await reset();
  assert(!/d20|Roll/.test(await ev('modal.innerText')),'No dice');
  await shot('offer');
  await tap('pickLock');await shot('first');
  assert.equal(await ev('typeof validLocks'),'function');
  await ev('window.ticks=0;window.CrownHaptics={tick(){window.ticks++}}');
  const rect=await p.locator('.lockDial').boundingBox();
  const center=rect.x+rect.width/2,pivot=rect.y+rect.height*135/214;
  await touch('touchStart',center,rect.y+15);
  await touch('touchMove',center+90,pivot-90);await touch('touchEnd');
  assert(Math.abs(await ev(chest+'.pins.angle')-45)<=1,'Rotate pick by touch');
  await ev(chest+'.pins.target=-63');
  const at=await position('#turnLock');
  await touch('touchStart',...at);
  await p.waitForFunction('document.querySelector(".binding")');
  await touch('touchCancel');assert(await ev(chest+'.pins.wear>0&&ticks===1'));
  await ev('save()');
  const prior=await ev(chest+'.pins');
  await p.reload();assert.deepEqual(await ev(chest+'.pins'),prior);
  await ev('closePanel();lockPanel()');await tap('pickLock');
  assert.equal(await ev('document.querySelector(".lockDial").getAttribute("aria-valuenow")'),'45');
  await touch('touchStart',...at);await ev('crownPause()');
  assert(!await ev('!!document.querySelector(".turning")'));
  await touch('touchEnd');await ev('crownResume()');
  await ev('state.lockpicks=1;'+chest+'.pins.wear=98');
  await touch('touchStart',...at);
  await p.waitForFunction(chest+'.pins.reinforced');
  await touch('touchEnd');await shot('reinforced');
  assert.deepEqual(await ev('[state.lockpicks,'+chest+'.pins.wear]'),[0,0]);
  assert(await ev('checkSave(state)'));
  await touch('touchStart',...at);
  await p.waitForFunction('document.querySelector(".card").innerText.includes("pick snaps")');
  await touch('touchEnd');
  assert.equal(await ev('state.journey.loot.gold'),1);
  assert(await ev('checkSave(state)'));
  await shot('broken');
  for(let t=0;t<5;t++){
   await reset(t);await tap('pickLock');
   assert.equal(await ev('lockGrade(state.journey)'),t);
   const start=await ev('state.potion');
   await ev(chest+'.pins.target=40');
   const a=40*Math.PI/180;
   await touch('touchStart',center+105*Math.sin(a),pivot-105*Math.cos(a));
   await touch('touchEnd');
   await touch('touchStart',...await position('#turnLock'));
   await p.waitForFunction(chest+'.done');await touch('touchEnd');
   assert(await ev('modal.innerText.includes("Lock opened")'),'releasing turn should not close reward receipt');
   await ev('resolveChest(false);action("safeGold");action("pickLock")');
   assert.deepEqual(await ev('[state.journey.loot.gold,state.potion,checkSave(state)]'),[7+t*2,start+2,true]);
  }
  await shot('open');
  for(const [width,height] of [[320,568],[568,320],[640,360],[390,844],[844,390]]){
   await p.setViewportSize({width,height});await reset(4);await tap('pickLock');
   await shot('layout'+width);
   const faults=await ev(`(()=>{const issues=[],card=modal.firstElementChild;
    for(const b of card.querySelectorAll('button,.lockDial')){
     const r=b.getBoundingClientRect();
     if(!b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))||r.height<38||r.width<37||r.bottom>innerHeight||r.top<0)issues.push(b.innerText+' target '+r.top+'..'+r.bottom);
    }
    if(card.scrollWidth>card.clientWidth+1)issues.push('horizontal overflow');
    return issues})()`);
   assert.deepEqual(faults,[],width+'x'+height);
   await tap('safeGold');assert.equal(await ev('state.journey.loot.gold'),3);
  }
  await reset(4);await tap('pickLock');
  await ev(chest+'.pins.target=9');
  await touch('touchStart',...await position('#turnLock'));
  await p.waitForFunction('document.querySelector(".binding")');
  await touch('touchEnd');
  assert(await ev('!'+chest+'.done'),'Master lock resists a nine-degree error');
  await reset(4);
  await ev('state.domain.known=Array.from({length:14},(_,i)=>80+i)');
  await tap('pickLock');await ev(chest+'.pins.target=9');
  await touch('touchStart',...await position('#turnLock'));
  await p.waitForFunction(chest+'.done');await touch('touchEnd');
  assert(await ev('state.journey.loot.gold===15&&checkSave(state)'),'Training widens Master tolerance');
  await reset(2);await tap('pickLock');
  assert(await ev('validLocks(state)'));
  assert(await ev('!harvest(state,'+chest+',{gold:99,tonics:99})&&!harvest(state,'+chest+',20)'),'No forged outcome');
  for(const bad of [{wear:-1},{wear:100},{angle:81},{target:-75},{target:1.3},{reinforced:1}]){
   assert(await p.evaluate(bad=>{
    const s=structuredClone(state);Object.assign(s.journey.nodes.find(n=>n.t==='chest').pins,bad);
    return !validLocks(s)&&!checkSave(s);
   },bad));
  }
  assert(await ev('[-1,0.5,1000,null].every(k=>!validLocks({...state,lockpicks:k}))'));
  await ev('closePanel();action("pickLock");action("safeGold");resolveChest(true)');
  assert.equal(await ev('state.journey.loot.gold'),0);
  assert.deepEqual(errors,[]);
  console.log('PASS five lock grades, clean rewards, precise touch rotation, safe exit, wear, snap, reserve pick, suspend, restoration, invalid states, duplicate protection and 5 layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
