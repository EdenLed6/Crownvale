'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  for(const [width,height] of [[360,780],[320,568],[740,360],[844,390]]){
   await p.setViewportSize({width,height});
   const report=await p.evaluate(async()=>{
    state=fresh();state.chapter=10;state.lostPacks=Object.fromEntries(Object.keys(trailTable).map(k=>[k,cost(2,3,4,5)]));
    await document.fonts.ready;const issues=[];let markers=0;
    for(const tab of ['royal','lands','wild']){
     worldAtlas(tab);drawAtlas(2);
     const parent=modal.querySelector('.cvTerrain').getBoundingClientRect();
     for(const badge of modal.querySelectorAll('.lostMarker')){
      markers++;
      const b=badge.getBoundingClientRect(),label=badge.parentElement.firstElementChild.getBoundingClientRect();
      if(b.bottom>label.top&&b.left<label.right)issues.push('overlap '+badge.parentElement.innerText);
      if(b.top<parent.top-1||b.right>parent.right+1||b.left<parent.left-1)issues.push('boundary '+badge.parentElement.innerText);
     }
     atlasPreview(tab==='lands'?'land:2':tab==='royal'?'zone:0':'wild:wood');
     if(modal.querySelectorAll('.worldSheet .lostAt .prices span').length!==4)issues.push('missing pack preview '+tab);
    }
    return {markers,issues};
   });
   console.log(width,report.markers,report.issues.slice(0,4));errors.push(...report.issues);assert.equal(report.markers,36);
  }
  assert.deepEqual(errors,[]);console.log('PASS 144 recovery pins clear of names and screen edges, 12 pack previews');
 }finally{await b.close()}
})();
