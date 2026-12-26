'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=(ok,msg)=>{if(!ok)errors.push(msg)};
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v2.4/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');
  const observations=await p.evaluate(async()=>{
   state.chapter=10;action('zone:0');action('roadPause');
   const result=[],render=renderer.render.bind(renderer);
   let displayed;
   renderer.render=(root,...args)=>{if(root===atlas23.view?.root)displayed='atlas';else if(root===scene)displayed=zone<0?'town':'room';return render(root,...args)};
   const verify=(expected,tag)=>{if(displayed!==expected)result.push(tag+': '+displayed)};
   crownResume();verify('atlas','Resume while paused');
   window.dispatchEvent(new Event('resize'));verify('atlas','Resize while paused');
   action('close');action('walkRoad');tickRoad(10);verify('room','Arrival');
   action('leave');action('confirmLeave');
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   verify('town','Return summary');
   if(modal.hidden||state.journey)result.push('Missing summary');
   return result;
  });
  errors.push(...observations);console.log('Scene ownership',errors);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
