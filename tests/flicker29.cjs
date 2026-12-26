'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v2.8/web/index.html':'web/index.html')).href);
  const samples=await p.evaluate(()=>{
   const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
   const a=new Uint8Array(w*h*4),b=new Uint8Array(a.length),samples=[];
   // Project the same point onto a different pixel. Interior surfaces must not change colour.
   for(const mode of ['royal','lands','saga','wild']){
    const v=chartScene(mode,false),c=v.mapCam;
    v.man.visible=v.halo.visible=v.pennant.visible=false;
    const k=v.width/(w-40);
    Object.assign(c,{left:-w*k/2,right:w*k/2,top:h*k/2,bottom:-h*k/2});c.updateProjectionMatrix();
    function read(dx,dst){
     const z=-dx*k/.86;c.position.set(dx*k,86,z+100*Math.sqrt(1-.86**2));c.lookAt(dx*k,0,z);
     renderer.render(v.root,c);
     gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,dst);
    }
    read(0,a);
    let unstable=0,checked=0,all=0;
    for(const shift of [3,9,17]){
     read(shift,b);
     for(let y=shift+3;y<h-3;y++)for(let x=shift+3;x<w-3;x++){
      const i=4*(y*w+x),j=i-4*shift*(w+1);
      const delta=(i,j,data)=>Math.max(Math.abs(a[i]-data[j]),Math.abs(a[i+1]-data[j+1]),Math.abs(a[i+2]-data[j+2]));
      if(delta(i,j,b)<=18)continue;
      all++;
      if([4,-4,4*w,-4*w].some(off=>delta(i,i+off,a)>5))continue;
      unstable++;
     }
     checked+=(w-shift-6)*(h-shift-6);
    }
    samples.push({mode,unstable,all,checked});
    v.root.traverse(o=>{if(o.userData.batched)o.geometry.dispose()});
   }
   return samples;
  });
  console.log(JSON.stringify(samples));
  assert(samples.every(s=>s.unstable<=5),'Interior colours changed on whole-pixel pan');
 }finally{await b.close()}
})();
