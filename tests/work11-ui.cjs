'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6500);
  const ev=x=>p.evaluate(x),tap=key=>p.locator('[data-do="'+key+'"]:visible').last().tap();
  const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/work11-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');await ev('state.sound=false;save()');
  await tap('catalog');await tap('catalog:pick-r9');await p.locator('[data-fav9]').tap();
  await tap('catalog:pick-ingot');await p.locator('[data-plan10]').tap();await tap('close');
  await p.reload();await tap('catalog');
  for(const [width,height] of [[360,780],[320,568],[640,320],[568,320]]){
   await p.setViewportSize({width,height});
   await tap('catalog:stars');
   assert.deepEqual(await ev("[...modal.querySelectorAll('.craftTile')].map(el=>el.dataset.do)"),['catalog:pick-r9']);
   assert(await ev("modal.querySelector('[data-do=\"catalog:stars\"]').getBoundingClientRect().width>=48"));
   assert.equal(await ev("document.querySelector('.craftBook').selected"),'r9');
   await tap('catalog:pick-r9');
   assert.equal(await p.locator('.craftStars11').getAttribute('aria-pressed'),'true');
   await photo('favorite-'+width);
   await p.locator('[data-project10]').tap();
   assert.match(await p.locator('#craftDetail').innerText(),/Iron ingot/);
   assert.match(await p.locator('#craftDetail').innerText(),/Frostmere|Frontiers/);
   await photo('ore-'+width);
  }
  await tap('close');await p.setViewportSize({width:360,height:780});
  await ev("state=fresh();state.chapter=10;state.sound=false;state.domain.known=[40,41,42,60,61,62,100,101,102];save();refresh()");
  await tap('learn');await tap('learn:2');await tap('study:42');
  assert.match(await p.locator('.trailStudy10').innerText(),/vault/i);
  await photo('research');await tap('close');
  await ev('depart(state,1);refresh()');await tap('approach10');
  await p.locator('.crossPanel10').waitFor();await photo('traders');await tap('cross10:41');
  assert.equal(await ev('state.journey.room'),'cache');
  assert.equal(await p.locator('[data-do="approach10"]').count(),0);
  await p.reload();assert.equal(await ev('state.journey.branch10.choice'),41);
  await ev("closePanel();homecoming(false);closePanel();depart(state,3);refresh()");
  await tap('approach10');await p.locator('.crossPanel10').waitFor();await photo('siege');await tap('cross10:62');
  assert(await ev("state.journey.room==='vault'&&state.journey.rooms.lair.nodes[0].hp<state.journey.rooms.lair.nodes[0].max"));
  assert.deepEqual(errors,[]);
  console.log('PASS 4 sizes, exact favorite tier, project materials, research, physical shortcuts, reload and Orrek');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
