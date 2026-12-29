'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const ev=s=>p.evaluate(s),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const schedule=window.setInterval;
   window.setInterval=(fn,ms,...args)=>{
    if(ms===1000&&String(fn).includes('hallClock()'))window.tickSites=fn;
    return schedule(fn,ms,...args);
   };
  });
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('closePanel();state=initJobs16(fresh());state.sound=false;refresh()');
  assert(await ev('(()=>{const first=pins.firstElementChild;tickSites();return first.isConnected})()'),'idle tick must preserve the original touch target');
  assert.equal(await p.locator('.startWork229').count(),1);
  assert.equal(await p.locator('.siteAction260').count(),0,'do not duplicate first baker');
  await ev("state.chapter=2;state.town.push({t:'mill',l:1,x:4,z:-4,at:Date.now()});refresh()");
  const pin=p.locator('.siteAction260[data-do="inspect:1"]');
  assert(await pin.isVisible(),'idle Windmill offers staffing');
  await pin.tap({timeout:3500});
  assert.equal(await ev('modal.querySelector(".sitePanel").dataset.site'),'1');
  await p.locator('.post229 .add229').first().tap({timeout:3500});
  await ev('gameBack()');
  assert.equal(await pin.count(),0,'staffed Windmill no longer asks for crew');
  await ev('state.town[1].at-=480000;tickSites()');
  assert.equal(await p.locator('#pins [data-do="get:1"]').count(),1,'stored food can be collected');
  assert(await ev('(()=>{const before=pins.firstElementChild;tickSites();return before.isConnected})()'));
  await ev("action('build')");
  assert.equal(await p.locator('.siteAction260').count(),0,'clean editor');
  assert.deepEqual(errors,[]);
  console.log('PASS stable city taps, assignment, readiness and editor isolation');
 }finally{await browser.close()}
})()
