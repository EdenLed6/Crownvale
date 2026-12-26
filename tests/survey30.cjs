'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const c=await p.context().newCDPSession(p),ev=s=>p.evaluate(s),errors=[];
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v2.9/web/index.html':'web/index.html')).href);
  for(const full of [false,true]){
   await ev('cityMap('+full+')');
   const chart=p.locator('.townChart'),r=await chart.boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
   const vector=()=>ev(`(()=>{
    const [a,b]=[...modal.querySelectorAll('.townDot')].map(el=>el.getBoundingClientRect());
    return [b.x-a.x,b.y-a.y];
   })()`);
   const start=await vector();
   const a={x:x-40,y,id:1},b={x:x+40,y,id:2};
   await send('Start',a);await send('Start',a,b);
   await send('Move',{x,y:y-60,id:1},{x,y:y+60,id:2});await send('End');
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
   const after=await vector();
   console.log({full,start,after});
   assert.ok(Math.hypot(after[0]+1.5*start[1],after[1]-1.5*start[0])<1);
   const before=await chart.locator('.townDot').first().boundingBox();
   await send('Start',{x,y,id:1});await send('Move',{x:x+25,y:y-18,id:1});await send('End');
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
   const end=await chart.locator('.townDot').first().boundingBox();
   assert.ok(Math.hypot(end.x-before.x-25,end.y-before.y+18)<1);
   await chart.locator('.chartNorth').tap();
   assert.ok((await vector()).every((n,i)=>Math.abs(n-start[i])<1));
   await chart.locator('.townDot').nth(1).tap();
   await p.waitForFunction('modal.hidden&&focus.x===state.town[1].x&&focus.z===state.town[1].z');
  }
  assert.deepEqual(errors,[]);console.log('PASS centered and full city survey gestures, reset and selection');
 }finally{await browser.close()}
})();
