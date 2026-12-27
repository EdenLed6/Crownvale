'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 const shot=async key=>{if(process.env.SHOTS16)await p.screenshot({path:path.join(process.env.SHOTS16,key+'.png')})};
 await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
 await ev('document.fonts.ready');
 assert(await ev('timed16(state)&&checkSave(state)'));
 for(const [width,height] of [[320,568],[568,320],[640,360],[512,256],[360,780]]){
  await p.setViewportSize({width,height});
  await ev('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))');
  await shot('hud'+width);
  const blocked=await ev(`Array.from(document.querySelectorAll('.cityServices button')).filter(b=>{
   const {x,y,width:w,height:h}=b.getBoundingClientRect();
   return !w||!h||!b.contains(document.elementFromPoint(x+w/2,y+h/2));
  }).map(b=>b.dataset.do)`);
  assert.deepEqual(blocked,[],width+' city controls '+blocked);
  assert(await ev(`(()=>{const w=document.querySelector('.jobsToggle16').getBoundingClientRect();
   return Array.from(document.querySelectorAll('#hud .nav button')).every(el=>{const r=el.getBoundingClientRect();
   return r.left>=w.right||r.right<=w.left||r.top>=w.bottom||r.bottom<=w.top})})()`),'Work overlaps navigation '+width);
 }
 await tap('jobs16');await shot('supplies');await tap('supply16');await tap('close');
 await p.reload();assert(await ev('state.gift16.count===1&&!claimGift16(state)'));
 assert(await ev(`(()=>{const s=fresh(),d=n=>new Date(2026,2,5+n,12).getTime();
 for(let i=0;i<9;i++)if(!claimGift16(s,d(i))||s.gift16.count!==Math.min(7,i+1))return false;
 return !claimGift16(s,d(1))&&claimGift16(s,d(10))&&s.gift16.count===1})()`));
 await tap('realm');await tap('council13:open');await shot('border16');await tap('front16:enter-0');
 await tap('front16:start');
 await ev('window.gameBack()');assert(await ev("pausedFront16&&checkSave(state)"));
 await p.reload();assert(await ev('pausedFront16&&state.front16.phase==="fight"'));
 await tap('front16:resume');
 const cdp=await p.context().newCDPSession(p);
 for(const [type,xs] of [['touchStart',[125,225]],['touchMove',[105,245]],['touchEnd',[]]])
  await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:xs.map((x,id)=>({x,y:350,id}))});
 assert(await ev('frontView16.magnify>1'));await tap('front16:reset');
 await p.mouse.move(130,360);await p.mouse.down();await p.mouse.move(200,310,{steps:4});await p.mouse.up();
 assert(await ev('frontView16.u!==0'));await tap('front16:reset');
 await p.waitForFunction('state.front16.enemies.length>0');
 await tap('front16:volley');
 const xy=await ev('(()=>{const e=state.front16.enemies[0];return screenAt(e.x,0,e.z)})()');
 await p.touchscreen.tap(...xy);
 assert(await ev('state.front16.volley>0'),JSON.stringify(xy));
 const finish=active=>p.evaluate(active=>{
  const r=state.front16;
  for(let i=0;i<3600&&r.phase==='fight';i++){
   if(active&&!r.volley&&r.enemies.length){const e=r.enemies[0];orderAssault16(r,'volley',e.x,e.z)}
   tickAssault16(r,.1);
  }
  concludeFront16(r);
  const receipt=modal.querySelector('.report16');
  if(!receipt)throw Error('Missing defense result');
  receipt.querySelector('[data-do="close"]').click();
  if(modal.hidden||!receipt.isConnected)throw Error('Last battle input dismissed receipt');
  return r.phase;
 },active);
 assert.equal(await finish(true),'won');await shot('drill16');await tap('close');
 assert(await ev('state.drill16&&state.xp===15&&checkSave(state)'));
 await ev('state.chapter=2;refresh()');await tap('realm');await tap('council13:open');await tap('council13:join');
 await shot('joined16');await tap('front16:enter-0');await tap('front16:start');
 assert.equal(await finish(false),'lost');await shot('loss16');
 assert(await ev('state.scars16&&checkSave(state)'));
 const stone=await ev('state.stone');await tap('front16:mend');assert.equal(await ev('state.stone'),stone-3);
 for(let i=0;i<2;i++){
  await tap('realm');await tap('council13:open');await tap('front16:enter-0');await tap('front16:start');
  assert.equal(await finish(true),'won');await tap('close');
  assert(await ev('checkSave(state)&&state.badges16===1&&state.siege14.flags===1&&state.xp===50'));
 }
 await p.reload();assert(await ev('state.badges16===1&&state.xp===50&&!state.scars16'));
 assert(await ev(`(()=>{const s=structuredClone(state),n=s.steel;frontReward16(s,{id:6});
 return s.steel===n+3&&s.xp===120&&!frontReward16(s,{id:6})&&checkSave(s)})()`));
 assert.deepEqual(errors,[]);
 console.log('PASS phone controls, day rollover, save during attack, pinch, drag, volley, defeat, repair, repeat win and veteran payout');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
