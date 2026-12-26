'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true});
  const errors=[],ev=s=>p.evaluate(s);
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.0/web/index.html':'web/index.html')).href);
  await ev('document.fonts.ready');await ev('state.sound=false;screen()');
  const sizes=[[360,780],[320,568],[390,844],[568,320],[640,360],[844,390],[768,1024],[1024,768],[412,915],[360,640],[320,480],[600,490]];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   if(process.argv.includes('--captures'))await p.screenshot({path:'qa/dock31-'+width+'x'+height+'.png'});
   const faults=await p.evaluate(()=>{
    const issues=[];
    for(const op of ['catalog','learn','build','bag','quest','travel','realm','cityMap','home','all']){
     const b=hud.querySelector('button[data-do="'+op+'"]');
     if(!b){issues.push('missing '+op);continue}
     const {left,top,right,bottom,width,height}=b.getBoundingClientRect();
     if(left<0||right>innerWidth||bottom>innerHeight||top<0)issues.push('offscreen '+op);
     if(['catalog','learn'].includes(op)&&(width<44||height<44||b.scrollWidth>b.clientWidth+1))issues.push('small '+op);
     for(const x of [.2,.5,.8])for(const y of [.2,.5,.8]){
      const target=document.elementFromPoint(left+x*width,top+y*height)?.closest('button');
      if(target!==b)issues.push(op+' blocked by '+target?.dataset.do);
     }
    }
    return issues;
   });
   assert.deepEqual(faults,[],width+'x'+height);
  }
  assert.deepEqual(errors,[]); console.log('PASS',sizes.length,'layouts, 10 controls, 9 hit points per control');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
