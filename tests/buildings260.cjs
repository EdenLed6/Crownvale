'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap(),query=p.locator('.find250 input');
  const shot=async key=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.join(process.env.CV_SHOTS,'sites26-'+key+'.png')})};
  p.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev("closePanel();state=initJobs16(fresh());state.sound=false;refresh();openPane('realm');document.fonts.ready");
  await shot('starter');
  assert(await query.isVisible(),'Starter kingdom needs search');
  const types=()=>ev('[...modal.querySelectorAll(".sites .site:not([hidden])")].map(el=>state.town[+el.dataset.do.split(":")[1]].t)');
  await query.fill('research');
  assert.match(await p.locator('.miss250').innerText(),/Academy.*Lore/s,'Show the workshop even before it exists');
  await shot('missing');
  await query.fill('bread');assert((await types()).includes('farm'));
  await tap('.find250 button');
  assert.equal(await ev("siteAction260(state,state.town[1]).label"),'Assign');
  assert(await ev("Object.keys(structures).every(t=>!!siteUse260(t))"),'All structures need a purpose');
  await ev("closePanel();for(const [i,t] of ['forge','mill','tower','academy','quarry','guild','garden','abbey','alchemist','mine','barracks'].entries())state.town.push({t,x:10,z:3*i-16,l:2,at:Date.now()});state.town[1].at-=360000;openPane('realm')");
  for(const [q,t] of [['research','academy'],['sword','forge'],['ingot','forge'],['brew','alchemist'],['ore','mine'],['train','barracks']]){
   await query.fill(q);assert((await types()).includes(t),q);
  }
  assert(await ev("(()=>{const s={...state,chapter:4,trackedQuest:'main'};return activeQuest(s).title==='Earn keepsakes'&&siteTarget260(s)===null})()"),'World keepsakes must not target Highkeep');
  await query.fill('ore');assert(!(await types()).includes('forge'),'ore must not match Forest equipment');
  await query.fill('no such task');assert(await p.locator('.miss250').isVisible());
  await tap('.find250 button');
  const filter=p.locator('.purpose260');
  await filter.selectOption('tasks');
  assert((await types()).includes('farm'));await shot('actions');
  await tap('.site[data-do="inspect:1"]');
  assert(await p.locator('.station .batch').isEnabled());
  assert.match(await p.locator('.useDetail260').innerText(),/Every 5 min/i);
  assert(await p.locator('.station .blocker').isVisible());
  await tap('.station .batch');await ev('gameBack()');
  assert.equal(await filter.inputValue(),'tasks');
  await filter.selectOption('all');
  await query.fill('research');await tap('.sites .site:visible');
  assert(await p.locator('.stationTabs [data-do="station:service"]').isVisible());
  assert.match(await p.locator('.useDetail260').innerText(),/Each saga win/i);
  assert.match(await p.locator('.station .benefit').first().innerText(),/2.*3/s);
  await shot('academy');await ev('gameBack()');assert.equal(await query.inputValue(),'research');
  await tap('.find250 button');
  for(const [width,height] of [[320,568],[640,360],[412,915],[262,534]]){
   await p.setViewportSize({width,height});
   await query.fill('ore');await shot('ore'+width);
   assert(await ev('modal.querySelector(".hall14 h2").getBoundingClientRect().height<30'),width+' split heading');
   await query.fill('');
   assert.deepEqual(await ev('[...modal.querySelectorAll(".shelf14,.site,.find250")].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className)'),[],width+' overflow');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS starter search, intent, tasks, collect, Back, research and four screen sizes');
 }finally{await browser.close()}
})();
