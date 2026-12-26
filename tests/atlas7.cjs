'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/132 Mobile Safari/537.36'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('node:url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 for(const [width,height] of [[360,780],[740,360],[320,568]]){
  await p.setViewportSize({width,height});
  const ret=await p.evaluate(()=>{
   state.chapter=10; state.sound=false;
   const r=renderer.render;let calls=0;
   renderer.render=function(...args){calls++;return r.apply(this,args)};
   try{
    for(const mode of ['royal','wild','lands','royal','lands']){
     worldAtlas(mode);
     for(const scale of [1,1.55,2.1]){
      atlas23.scale=scale;atlas23.offset=[20,-24];drawAtlas(10);
      const field=modal.querySelector('.cvTerrain'),sheet=field.querySelector('canvas'),v=atlas23.view;
      if(!sheet||sheet!==v.ground.material.map.image)throw Error('missing direct paper');
      const f=field.getBoundingClientRect(),h=sheet.getBoundingClientRect();
      if(h.left>f.left||h.right<f.right||h.top>f.top||h.bottom<f.bottom)throw Error('uncovered edge');
      for(const el of field.querySelectorAll('.cvPin')){
       const pin=el.getBoundingClientRect(),pt=v.points[+el.dataset.index];
       const diff=Math.abs(pin.left+pin.width/2-h.left-h.width*(.5+pt.x/(v.width+28)));
       if(diff>1)throw Error('pin drift '+diff);
      }
     }
    }
    worldAtlas('lands');return calls;
   }finally{renderer.render=r}
  });
  assert.equal(ret,0);if(process.argv.includes('--shots'))await p.screenshot({path:'qa/paper7-'+width+'.png'});
  await p.locator('.atlasTabs [data-do=travel]').tap();await p.locator('.atlasExit').tap();
 }
 assert.deepEqual(errors,[]);console.log('PASS 45 Android map positions with zero WebGL submits, three sizes, pin alignment and exits');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
