'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/controls6-'+name+'.png'})};
 await ev('state=fresh();state.sound=false;state.chapter=10;refresh()');
 const quick=selector=>page.evaluate(selector=>{
  const b=document.querySelector(selector),r=b.getBoundingClientRect(),t=new Touch({identifier:1,target:b,clientX:r.x+r.width/2,clientY:r.y+r.height/2});
  for(const type of ['touchstart','touchend'])b.dispatchEvent(new TouchEvent(type,{touches:type==='touchstart'?[t]:[],changedTouches:[t],bubbles:true,cancelable:true}));
 },selector);
 await quick('[data-do="travel"]');assert(await ev('!!modal.querySelector(".cvChart")'),'quick tap lost');
 await quick('[data-do="expeditions"]');assert.equal(await page.locator('.cvPin').count(),20);
 await tap('close');await tap('settings');await page.locator('[data-section151=play]>summary').tap();await tap('motion6');await page.reload();
 assert(await ev('state.motion6===true&&document.documentElement.classList.contains("still6")'));
 await ev('state.chapter=10;startExpanse(state,5,2);refresh();state.journey.hp=19;toggleRun41();tick(.05)');
 assert(await ev('!autoGather&&!modal.hidden&&modal.innerText.includes("Low health")'),'unsafe auto');
 await photo('guard');await tap('close');
 assert(await ev('modal.hidden&&!autoGather&&state.journey.hp===19'));
 assert(await ev('hud.querySelector(".dodge").remove();fieldHUD();!!hud.querySelector(".dodge")'), 'recover lost action row');
 assert(await ev('state.path42={first:"wood",locks:false,caution:false,override6:true};!dangerPause42(state.journey)'));
 assert(await ev('state.path42.caution=true;dangerPause42(state.journey)'));
 assert(await ev('state.path42.override6=1;!checkSave(state)'));
 assert(await ev('!!document.getElementById("speak6")&&document.getElementById("speak6").getAttribute("aria-live")==="polite"'));
 console.log('PASS missing synthetic clicks, saved reduced motion, low HP protection, manual override and audible status');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
