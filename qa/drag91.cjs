'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 await page.goto(require('node:url').pathToFileURL(path.resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 await page.evaluate(()=>document.fonts.ready);
 const cdp=await page.context().newCDPSession(page);
 const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
 let pending=0,stale=0;
 for(let i=0;i<32;i++){
 await page.evaluate(()=>{
  worldAtlas('lands');atlas23.scale=2;drawAtlas(0);
  window.events91=[];
  const field=modal.querySelector('.cvTerrain');
  for(const e of ['pointerdown','pointermove','gotpointercapture','lostpointercapture'])field.addEventListener(e,k=>events91.push([e,k.clientX,atlas23.drag.size]));
 });
 await send('Start',[{x:143,y:311,id:1}]);
 await send('Move',[{x:171,y:342,id:1}]);
 await send('Move',[{x:183,y:360,id:1}]);
 await page.evaluate(()=>{const field=modal.querySelector('.cvTerrain'),[id]=atlas23.drag.keys();if(!field.hasPointerCapture(id))throw Error('no capture');field.releasePointerCapture(id);events91.push(['release'])});
 await send('Move',[{x:179,y:358,id:1}]);
 const a=await page.evaluate(()=>[atlas23.drag.size,events91.slice()]);
 await page.waitForFunction(()=>events91.some(e=>e[0]==='pointermove'&&Math.abs(e[1]-179)<1),null,{timeout:4000});
 const after=await page.evaluate(()=>[atlas23.drag.size,events91]);
 if(a[0])pending++;
 if(after[0])stale++;
 if(i===0||a[0]||after[0])console.log(JSON.stringify({i,a,after}));
 await send('End',[]);
 }
 console.log({pending,stale});assert.equal(stale,0);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
