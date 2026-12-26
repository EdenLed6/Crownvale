const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));
 await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 await p.evaluate("state.chapter=2;state.sound=false;depart(state,0);refresh();");
 await p.evaluate(()=>{
  window.damageLog=[];let old=state.journey.hp;
  const health=document.getElementById('health');
  const record=()=>{
   const j=state.journey;
   if(!j)return;
   if(j.hp!==old){
    damageLog.push({room:j.room,elapsed:Math.round(performance.now()),from:old,to:j.hp,display:document.getElementById('health').textContent});
    old=j.hp;
   }
   if(modal.hidden)requestAnimationFrame(record);
  };
  requestAnimationFrame(record);
 });
 await p.locator('[data-do="autoRun41"]').tap();
 await p.waitForFunction('damageLog.length>0',{}, {timeout:90000});
 await p.screenshot({path:'qa/combat91-live.png'});
 await p.waitForSelector('.rivalReady41',{timeout:90000});
 const result=await p.evaluate("({hp:state.journey.hp,log:damageLog,kills:state.journey.kills,stopped:!autoGather})");
 console.log('Live touch',JSON.stringify(result));assert.deepEqual(errors,[]);assert(result.log.length===2&&result.stopped&&result.hp===80&&result.kills===2);
 console.log('PASS live real-time Auto Run');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
