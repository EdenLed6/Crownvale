'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
  const errors=[],ev=s=>p.evaluate(s),hit=q=>p.locator(q+':visible').last().tap(),tap=k=>hit('[data-do="'+k+'"]'),group=k=>hit('[data-section151="'+k+'"]>summary');
  const snap=n=>process.env.SHOTS151?p.screenshot({path:path.join(process.env.SHOTS151,n+'.png'),animations:'disabled'}):null;
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5100);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const size=()=>ev("parseFloat(getComputedStyle(hud.querySelector('.nav [data-do=build]')).fontSize)");
  const base=await size();
  await tap('settings');
  assert.equal(await p.locator('[data-section151]').count(),5,'settings groups');
  await snap('settings');
  assert(await ev("modal.firstChild.scrollHeight<=modal.firstChild.clientHeight+1"),'small phone defaults fit');
  await group('sound');await tap('audio');
  assert.equal(await p.locator('[data-section151=sound][open]').count(),1);
  assert.equal(await p.locator('input[data-mix]:visible').count(),3);
  await tap('audio');await group('controls');
  assert.equal(await p.locator('[data-section151][open]').count(),1);
  for(const k of ['left','contrast','large'])await tap('access43:'+k);
  await hit('[data-setting9=scale]');
  assert(await size()>base,'permanent text scales');
  assert(await ev("document.querySelector('.preview9 .hit9').getBoundingClientRect().left<document.querySelector('.preview9 .joystick151').getBoundingClientRect().left"));
  for(const profile of [[320,568],[360,780],[568,320]]){
   await p.setViewportSize({width:profile[0],height:profile[1]});
   await p.locator('.preview9').scrollIntoViewIfNeeded();
   assert.deepEqual(await ev(`(()=>{
    const box=modal.querySelector('.preview9').getBoundingClientRect(),items=Array.from(modal.querySelectorAll('.preview9 [data-key151]'),a=>a.getBoundingClientRect()),problems=[];
    if(items.length<10)problems.push('missing HUD');
    items.forEach((r,i)=>{if(r.left<box.left-1||r.right>box.right+1||r.bottom>box.bottom+1||r.top<box.top-1)problems.push('outside '+i);
     for(const s of items.slice(0,i))if(r.left<s.right-1&&r.right>s.left+1&&r.top<s.bottom-1&&r.bottom>s.top+1)problems.push('collision '+i)});
    return problems;
   })()`),[]);
   await snap('controls'+profile[0]);
  }
  await p.setViewportSize({width:320,height:568});await tap('graphics');
  assert.equal(await p.locator('[data-section151=controls][open]').count(),1);
  await tap('help');
  for(const k of ['pinch','swap','strike']){
   await hit('[data-demo151='+k+']');
   assert.equal(await p.locator('[data-demo151='+k+'][aria-pressed=true]').count(),1);
  }
  await snap('guide');await tap('goBack');
  assert.equal(await p.locator('[data-section151=controls][open]').count(),1);
  await group('about');await tap('privacy');
  const link=p.locator('a.helpdesk151');
  assert.equal(await link.getAttribute('href'),'https://github.com/EdenLed6/Crownvale/issues');
  assert.match(await p.locator('#modal').innerText(),/public/i);
  await tap('licenses');assert.equal(await p.locator('.legal > span').count(),3);
  await tap('close');await p.reload();await p.locator('[data-do=settings]').waitFor();
  assert(await ev('state.shell9.scale===1&&state.access43.left&&state.access43.large&&state.access43.contrast'));
  await tap('settings');await tap('records');assert.match(await p.locator('#modal').innerText(),/uninstall/i);
  assert.deepEqual(errors,[]);
  console.log('PASS settings groups, active state, support and licenses, three illustrated gestures, HUD sample and reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
