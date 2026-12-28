'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
 p.setDefaultTimeout(4000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap();
 const shot=async s=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.resolve(process.env.CV_SHOTS,'town-'+s+'.png')})};
 await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
 for(const [width,height] of [[360,760],[320,568],[640,360],[412,915]]){
  await p.setViewportSize({width,height});
  await ev("closePanel();state=initJobs16(fresh());state.sound=false;refresh()");
  assert.equal(await p.locator('.jobsToggle16 .crew229').count(),1,'Missing crew indicator');
  if(width===360){
   await shot('home');
   assert.equal(await p.locator('#pins [data-do="inspect:1"]').count(),0);
   const roof=await ev('(()=>{const b=state.town[3];return screenAt(b.x,1,b.z)})()');
   await p.touchscreen.tap(...roof);
   assert.equal(await ev("modal.querySelector('.sitePanel').dataset.site"),'3');
   await ev('gameBack()');
   await tap('.startWork229');
   await tap('.post229 .add229');
   assert.equal(await ev('state.posts17[0]'),1);
   await ev('gameBack()');
   assert.equal(await p.locator('.startWork229').count(),0);
   await ev('state=initJobs16(fresh());state.sound=false;refresh()');
  }
  await tap('.cityServices [data-do=catalog]');
  const locked=await ev('JSON.stringify([state.wood,state.stone,state.gold,state.food,state.town])');
  for(const kind of ['forge','academy']){
   if(kind==='academy'){await ev('gameBack()');await tap('.cityServices [data-do=learn]')}
   const trigger=p.locator('[data-guide229="'+kind+'"]').first();
   await trigger.tap();
   const preview=p.locator('.route229');
   assert.match(await preview.innerText(),kind==='forge'?/Smithy/:/Academy/);
   assert(await preview.locator('canvas').count());
   assert(await ev("(()=>{const e=modal.querySelector('.route229'),r=e.getBoundingClientRect();return e.scrollWidth<=e.clientWidth+1&&r.top>=0&&r.bottom<=innerHeight+1})()"),kind+width);
   if(width===360||width===640)await shot(kind+width);
   await ev('gameBack()');
   assert.equal(await preview.count(),0);assert(await trigger.isVisible());
   assert.equal(await ev('JSON.stringify([state.wood,state.stone,state.gold,state.food,state.town])'),locked);
  }
  await ev('gameBack()');await tap('.nav [data-do=bag]');
  assert.equal(await p.locator('.role229').count(),1);
  await ev('gameBack()');
 }
 const r=await ev(`(()=>{state=fresh();state.sound=false;refresh();const i=state.town.findIndex(b=>b.t==='farm');workerTrip229(i,1);
 const w=trip229;if(!w)return false;const route=w.path.length;
 animateCrew229(1,false);animateCrew229(1.08,false);const visible=w.body.visible;
 animateCrew229(9,false);return [route,visible,!w.body.parent,trip229===null]})()`);
 assert(r&&r[0]>1&&r.slice(1).every(Boolean),JSON.stringify(r));
 assert.deepEqual(errors,[]);console.log('PASS in-place station guide, no spending, Back, hero and worker walk at four layouts',r);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
