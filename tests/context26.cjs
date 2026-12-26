'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.5/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');

  await ev('action("build");action("move:1");window.ext=renderer.getContext().getExtension("WEBGL_lose_context")');
  assert(await ev('!!ext'));
  for(const screen of ['placement','walk']){
   if(screen==='walk'){
    await ev('action("cancel");action("doneBuild");state.chapter=10;depart(state,1);refresh()');
    await p.keyboard.down('ArrowRight');
    await p.waitForFunction('state.journey.x>.1');
   }
   await ev('ext.loseContext()');
   await p.waitForFunction('graphicsLost');
   await p.setViewportSize({width:844,height:390});
   const frozen=await ev('state.journey?.x');
   await p.keyboard.up('ArrowRight');
   await ev('ext.restoreContext()');
   await p.waitForFunction('!graphicsLost&&renderer.info.render.calls>0');
   check(await ev('!keys.size&&!goal&&!stick'),'stuck input');
   if(screen==='placement')check(await ev('placement.index===1&&preview.parent===root3'),'preview missing');
   else check(await ev('state.journey.x')===frozen,'player drift');
   await p.setViewportSize({width:390,height:844});
  }
  console.log('GPU loss and restoration with resize',errors);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
