'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),server=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await tap('settings');await p.locator('[data-section151=controls]>summary').tap();
  assert.equal(await p.locator('.access43').count(),1,'no control options');
  assert.equal(await p.locator('.access43 button:visible').count(),4);
  for(const k of ['left','large','contrast','quiet'])await tap('access43:'+k);
  await p.waitForFunction('soundtrack.status.limiter?.ratio.value===5&&soundtrack.status.limiter.threshold.value===-24');
  assert(await ev('checkSave(state)&&!checkSave({...state,access43:{left:2}})'));
  await p.reload();
  assert(await ev('state.access43.left&&state.access43.quiet&&state.access43.large'));
  await ev('state.chapter=2;refresh();questPanel()');
  assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'));
  await ev('closePanel();depart(state,0);refresh()');
  for(const [width,height] of [[320,640],[360,780],[393,852],[844,390],[740,360]]){
   await p.setViewportSize({width,height});
   const rects=await ev(`(()=>{const list=['.stick','.strike','.tonic','.dodge','.autoRun41','.autoGather','.hrBattle'].map(k=>document.querySelector(k)).filter(Boolean);
    return list.map(b=>[b.className,...['left','top','right','bottom'].map(k=>Math.round(b.getBoundingClientRect()[k]))])})()`);
   assert(rects[0][1]>width*.5&&rects[1][3]<width*.5,JSON.stringify(rects));
   for(const [i,a] of rects.entries()){
    assert(a[1]>=0&&a[2]>=0&&a[3]<=width+1&&a[4]<=height+1,JSON.stringify(rects));
    for(const d of rects.slice(i+1))assert(a[1]>=d[3]||a[2]>=d[4]||a[3]<=d[1]||a[4]<=d[2],JSON.stringify(rects));
   }
   if(process.argv.includes('--shots')&&width===360)await p.screenshot({path:'qa/left43.png'});
  }
  assert.deepEqual(errors,[]);console.log('PASS mobile controls, 5 layouts, text, save, audio compressor');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
