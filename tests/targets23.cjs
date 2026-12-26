'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true});
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const errors=[];
 for(const [width,height] of [[390,844],[320,568],[568,320],[844,390]]){
  await p.setViewportSize({width,height});
  const broken=await p.evaluate(()=>{
   const problems=[];
   for(let i=0;i<8;i++){
    state.journey=null;state.chapter=10;state.visits=i;depart(state,1);
    const j=state.journey;
    for(const k of ['lair','camp','entry','cache','trial','vault']){
     j.room=k;j.nodes=current(j).nodes;recenter();screen();
     for(const b of pins.querySelectorAll('button:not([hidden])')){
      const r=b.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      if(!b.contains(t))problems.push([i,k,b.dataset.do,t?.closest('button')?.dataset.do,r.x|0,r.y|0]);
     }
    }
   }
   return problems;
  });
  if(broken.length)errors.push([width,broken.length,broken.slice(0,4)]);
 }
 if(errors.length)throw Error(JSON.stringify(errors));
 console.log('PASS 192 room and screen combinations, all item and door centers tappable');
 }finally{await b.close()}
})();
