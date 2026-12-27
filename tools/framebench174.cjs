'use strict';
const {chromium}=require('playwright'),{execFileSync}=require('node:child_process');
const app=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const args=['--enable-unsafe-swiftshader'];
 if(!process.argv.includes('--default'))args.push('--use-gl=angle','--use-angle=swiftshader');
 const b=await chromium.launch({channel:'chrome',args});
 try{
 for(const version of ['17.0','17.4','17.4','17.0']){
  const page=await b.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:3,viewport:{width:390,height:844}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  let hits=0;
  if(version==='17.0')await page.route(/\/(world|atlas)\.js$/i,async r=>{
   const name=r.request().url().split('/').at(-1);
   const body=execFileSync('git',['show','ce510af3538cf3b84be352bc638db84b538f437b:web/'+name],{encoding:'utf8'});
   hits++;return r.fulfill({status:200,contentType:'text/javascript',body});
  });
  await page.goto(app);
  const samples=await page.evaluate(()=>{
   state=fresh();state.sound=false;state.quality=true;slowDevice=true;detailScale=.67;
   Math.random=roll23(17);resize();rebuild();screen();
   const gl=renderer.getContext(),data=new Uint8Array(4);
   // Include a blocking pixel read to catch queued GPU work after every render.
   const run=draw=>{
     const a=[];
     for(let i=0;i<25;i++){
      const t=performance.now();draw(i%20);
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data);
      if(i>=5)a.push(performance.now()-t);
     }
     a.sort((x,y)=>x-y);
     return [a[9].toFixed(1),a[18].toFixed(1)]
   };
   const pan=run(i=>{focus.x=(i-10)*.5;focus.z=0;cityYaw=i*.1;updateCam();drawWorld()});
   const idle=run(()=>drawWorld());
   state.chapter=10;state.routes=['land:19'];startExpanse(state,19,2);startRoad();roadAction('rideRoad');
   const ride=run(i=>{state.journey.road.progress=(i+.5)/20;drawAtlas(i/20)});
   state=fresh();state.quality=true;state.sound=false;depart(state,0);resize();rebuild();screen();
   const hall=run(()=>drawWorld());
   const info=gl.getExtension('WEBGL_debug_renderer_info');
   if(gl.getError()!==gl.NO_ERROR)throw Error('GL error');
   return {renderer:info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'unknown',width:canvas.width,pan,idle,ride,hall};
  });
  if(hits!==(version==='17.0'?2:0)||errors.length)throw Error('Asset mismatch or page error '+errors.join(', '));
  console.log(version,JSON.stringify(samples));await page.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
