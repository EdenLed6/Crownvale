'use strict';
// Compare the same loaded town with and without the CSS translate API.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  for(const fallback of [true,false,false,true]){
   const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
   const session=await page.context().newCDPSession(page);
   await session.send('Performance.enable');
   const layouts=async()=>(await session.send('Performance.getMetrics')).metrics.find(m=>m.name==='LayoutCount').value;
   if(fallback){
    const body=require('node:fs').readFileSync('web/game.js','utf8').replace("'translate' in el.style","false");
    await page.route('**/game.js*',route=>route.fulfill({body,contentType:'text/javascript'}));
   }
   await page.goto(url);
   await page.evaluate(fallback=>{
    state=fresh();state.sound=false;
    for(const building of state.town)building.at-=310000;
    rebuild();screen();recenter();
    if(pinList.length!==5)throw Error('Expected four pickups and a banner');
    if(Boolean(pinList[0].el.style.translate)===fallback)throw Error('Wrong path');
    for(const {el} of pinList)el.getBoundingClientRect();
   },fallback);
   const before=await layouts();
   const delta=await page.evaluate(()=>{
    let err=0;
    for(let i=0;i<48;i++){
     focus.x=Math.sin(i*.1);focus.z=Math.cos(i*.1);updateCam();positionPins();
     for(const {el,banner} of pinList){
      const rect=el.getBoundingClientRect();
      err=Math.max(err,Math.abs(rect.left+rect.width/2-el._px42),
       Math.abs((banner?rect.top+rect.height/2+12:rect.bottom)-el._py42));
     }
    }
    return err;
   });
   console.log(fallback?'left/top':'translate',await layouts()-before,'layouts for 48 forced geometry reads per marker, max error',delta.toFixed(4),'CSS pixels');
   assert(delta<.1);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
