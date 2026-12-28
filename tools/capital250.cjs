'use strict';
// Run in the extracted game. Distinguish frame cost from canvas size changes.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:390,height:844}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await page.evaluate(()=>document.fonts.ready);
  const info=await page.evaluate(async()=>{
   closePanel();state=fresh();state.sound=false;state.quality=true;
   state.town=Array.from({length:108},(_,i)=>({t:buildingOrder[i%36],l:12,x:(i%12-5.5)*4.9,z:Math.floor(i/12)*5-20,at:Date.now()}));
   resize();rebuild();screen();
   const gaps=[],sizes=new Set();
   let frame=renderer.info.render.frame,t=performance.now(),w=canvas.width,changes=0,long=0,near=0,changed=-5;
   for(let i=-32;i<300;i++){
    let idle=0;
    do{
     await new Promise(requestAnimationFrame);
     if(++idle>32)throw Error('Rendering stopped');
    }while(frame===renderer.info.render.frame);
    frame=renderer.info.render.frame;
    const now=performance.now();
    if(i>=0){
     const gap=now-t;gaps.push(gap);sizes.add(canvas.width);
     if(w!==canvas.width){changes++;changed=i}
     if(gap>50){long++;if(i-changed<=2)near++}
    }
    w=canvas.width;t=now;
   }
   const q=p=>+gaps.sort((a,b)=>a-b)[Math.ceil(p*gaps.length)-1].toFixed(1);
   return {frames:gaps.length,p50:q(.5),p95:q(.95),over50ms:long,resizes:changes,onResizeOrTwoFollowing:near,widths:[...sizes],mechanisms:spinners.length,offCamera:spinners.filter(o=>!o.part.visible).length};
  });
  assert.deepEqual(errors,[]);
  assert(info.mechanisms>info.offCamera&&info.offCamera>0);
  console.log('PASS 108 buildings, off-camera machinery paused, 300 frame intervals',JSON.stringify(info));
 }finally{await browser.close()}
})()
