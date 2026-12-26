'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 const shot=async f=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/hall14-'+f+'.png'})};
 await p.goto(pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev("state=fresh();state.sound=false;refresh();document.fonts.ready");
 await tap('realm');await tap('viewSites:locked');
 await tap('works13:open');await ev('gameBack()');
 assert(await p.locator('[data-do="viewSites:locked"].active').isVisible(),'Great works Back lost Kingdom filter');
 for(const a of ['bonds13','council13']){
  await tap(a+':open');await tap('goBack');assert(await p.locator('[data-do="viewSites:locked"].active').isVisible(),a);
 }
 await tap('viewSites:all');
 for(const [width,height] of [[360,780],[320,568],[262,534],[640,320],[390,844]]){
  await p.setViewportSize({width,height});
  await shot('town'+width);
  const issues=await ev(`[...modal.querySelectorAll('.card,.site,.realmRoad13 button,.hallFilter button,.realmTabs9 summary,.buildTab9')].filter(e=>e.clientWidth&&(e.scrollWidth>e.clientWidth+2||e.offsetHeight<42)).map(e=>[e.className,e.clientWidth,e.scrollWidth,e.offsetHeight])`);
  assert.deepEqual(issues,[],width+' '+JSON.stringify(issues));
  assert.equal(await p.locator('.site .yield14').count(),await ev('state.town.length'));
  await p.locator('.wards7 summary').tap(); assert(await p.locator('.realmRoad13').isVisible());
  await tap('works13:open');await ev('gameBack()');assert(await p.locator('.wards7[open]').isVisible(),'restore district');
  await p.locator('.buildTab9').tap();
 }
 await tap('inspect:0');await shot('keep');await tap('goBack');
 await tap('close');
 await ev("state=fresh();state.sound=false;state.works13=blankWorks13();state.works13.focus=0;startExpanse(state,0,1);state.journey.survey13.n=3;refresh();openPane('leave')");
 assert.match(await p.locator('#modal').innerText(),/Hartwalk/);
 await shot('exit');await tap('confirmLeave');await shot('return');
 assert.match(await p.locator('#modal').innerText(),/Plan secured/);
 assert.match(await p.locator('#modal').innerText(),/Unfinished/);
 assert.equal(await ev('state.works13.proof'),1);
 assert.deepEqual(errors,[]);console.log('PASS 5 screen sizes, Kingdom Back, filters, districts, Hartwalk partial return');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
