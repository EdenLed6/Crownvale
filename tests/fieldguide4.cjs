'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v3.2/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/v4-'+tag+'.png'})};

 assert.equal(await p.locator('.resources .stat').count(),8);
 await photo('stock');
 await tap('stock');assert.equal(await p.locator('.stockEntry').count(),8);await photo('stockDetails');await tap('close');
 for(const [width,height] of [[320,568],[360,780],[390,844],[568,320],[844,390],[480,270],[1024,760]]){
  await p.setViewportSize({width,height});
  assert.deepEqual(await ev(`(()=>{
   state=fresh();state.domain.ink=9999999;state.domain.bars=10000;state.gold=999999;state.steel=9999;screen();
   const bar=hud.querySelector('.resources').getBoundingClientRect(),hero=hud.querySelector('.profile').getBoundingClientRect();
   const bad=[];
   if(hero.right>bar.left+1||Math.abs(hero.y-bar.y)>2)bad.push('alignment');
   for(const b of hud.querySelectorAll('.resources,.profile,.settings,.stat,.tools button,.quest,.cityServices button,.nav button')){
    const r=b.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    if(!b.contains(hit)||r.x<0||r.right>innerWidth+1||b.matches('.stat')&&b.scrollWidth>b.clientWidth+1)bad.push([b.className,b.innerText,r.x,r.y,r.width,b.scrollWidth,hit?.className]);
   }
   return bad;
  })()`),[],String(width));
 }
 await p.setViewportSize({width:360,height:780});
 await ev('state=fresh();state.chapter=2;state.trackedQuest="pale";screen()');
 await tap('quest');assert.match(await p.locator('.questNote').innerText(),/Pale King/i);await photo('journal');await tap('close');
 await tap('travel');await tap('brief:0');await tap('oaths');await tap('levels270');await tap('oathBrief:0');
 assert.equal(await p.locator('.currentTask').count(),0,'Unrelated city instructions in World');
 await tap('close');await tap('dismissWorld');await tap('quests175');await tap('tales');assert.equal(await ev('modal.querySelector(".questMatch").dataset.do'),'legend');await photo('tales');await tap('close');await tap('close');
 await ev('action("zone:0")');assert.match(await p.locator('.questTrip').innerText(),/Different/);await photo('wrongRoad');
 await ev('state.journey=null;action("startHunt")');assert.match(await p.locator('.questTrip').innerText(),/Tracked/);
 await ev('action("walkRoad");tickRoad(60);status()');assert.match(await p.locator('.questSteps').innerText(),/Tracks/);
 await ev('state=fresh();refresh();action("steel")');assert.match(await p.locator('.card').innerText(),/ore/i);await photo('steel');
 await ev('action("sagaCrew")');assert.match(await p.locator('.card').innerText(),/errand/i);await photo('party');
 console.log('PASS unified stock, mobile controls, tracking, correct and wrong trips, party and rewards');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
