'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v7.0/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');

 const fs=require('node:fs');
 fs.mkdirSync('store/v80',{recursive:true});
 const list=[];
 async function shot(name){
  await ev('document.fonts.ready');
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
  const file='store/v80/'+name+'.png';
  await p.screenshot({path:file});
  const data=fs.readFileSync(file);
  assert.equal(data.readUInt32BE(16),1080);assert.equal(data.readUInt32BE(20),1920);
  list.push(file);
 }
 const fresh='state=fresh();state.quality=true;state.sound=false;state.chapter=10;refresh();';
 await ev(fresh);await shot('01-town');
 await tap('travel');await shot('02-atlas');
 await ev('closePanel();state.chapter=2;questPanel()');await p.locator('.river7>summary').tap();await p.locator('[data-river="begin:0:0"]').tap();
 await p.locator('.river7').evaluate(el=>el.scrollIntoView({block:'center'}));await shot('03-river');
 for(const [i,label] of [[0,'04-riverbanks'],[14,'06-coast']]){
  await ev(`(()=>{
   ${fresh}
   const f=Math.random;Math.random=roll23(783441);
   try{startExpanse(state,${i},2,${i===9})}finally{Math.random=f}
   const j=state.journey;
   if(!j.under43){Object.assign(j,terrain42(j).gates[1].point);j.z+=fieldScale*1.4;}
   surveyField(j);refresh();animateWorld(1);
  })()`);
  await shot(label);
 }
 await ev(fresh+'Object.assign(state,{gold:300,food:300,stone:300,wood:300});management(0);action("station:service")');
 await p.locator('.dais5 summary').tap();
 for(const k of ['envoy','coast7','chart7'])await p.locator('[data-do^="r5:'+k+':"]:visible').first().tap();
 await shot('05-ports');await ev('closePanel()');
 await ev(fresh+'startExpanse(state,0,2);refresh();fieldHUD()');
 await tap('hr:plan5');await p.locator('.duty8 summary').tap();await shot('07-contracts');await ev('closePanel()');
 await ev(fresh+'startExpanse(state,0,2);Object.assign(state.journey,fieldPoint(state.journey.deep6.sites[0]));surveyField(state.journey);refresh();recenter(state.journey.x,state.journey.z);fieldHUD()');
 await tap("act");await p.locator('[data-dive6="1"]').tap();await ev("animateWorld(1)");await shot('08-underways');
 await ev(fresh+'state.outlands=Array(20).fill(1);state.armory42={ranks:Array(20).fill(1),kits:[[0,1],[-1,-1],[-1,-1]]};action("hero");action("hr:relics")');
 
 console.log('PASS '+list.length+' screenshots, 1080x1920');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
