'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.2/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v4-'+tag+'.png'})};

 await ev(`window.reads=0;window.normalRead=renderer.readRenderTargetPixels;
 renderer.readRenderTargetPixels=function(target,x,y,w,h,buf){
  if(w===256&&h===306&&++reads===1){buf.fill(0);return}
  return normalRead.apply(this,arguments)
 }`);
 await tap('bag');
 const painted=()=>ev(`(()=>{const c=$('wearModel');if(!c)return false;
 const buf=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 return buf.filter((n,i)=>i%4===3&&n>0).length>5000})()`);
 assert(await painted(),'Hero missing on first Android readback');
 assert.equal(await ev('reads'),2);
 await ev('renderer.readRenderTargetPixels=normalRead');
 await tap('close');await tap('bag');
 assert(await painted());
 await tap('close');await ev(`reads=0;
 renderer.readRenderTargetPixels=function(target,x,y,w,h,buf){
  if(w===256&&h===306&&++reads<=2){buf.fill(0);buf[0]=1;return}
  return normalRead.apply(this,arguments)
 }`);
 await tap('bag');
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 assert(await painted(),'Double cold read with zero alpha left wardrobe blank');
 await ev('renderer.readRenderTargetPixels=normalRead');
 await tap('close');
 await ev('renderer.readRenderTargetPixels=(t,x,y,w,h,buf)=>buf.fill(0)');
 await tap('bag');
 assert(await painted(),'Unresolvable WebGL target must still show the equipped model');
 const pose=await ev("$('wearModel').toDataURL()");
 await p.locator('#wearModel').press('ArrowRight');
 await p.waitForFunction(pose=>document.querySelector('#wearModel').toDataURL()!==pose,pose);
 await ev('renderer.readRenderTargetPixels=normalRead');
 console.log('PASS cold blank readback recovered and ordinary hero rendered');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
