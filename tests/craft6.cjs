'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(5000);
 const errors=[],ev=s=>page.evaluate(s),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/craft6-'+name+'.png'})};
 const fixture='state=fresh();state.chapter=10;state.sound=false;state.town.push({t:"forge",x:10,z:-9,l:4,at:Date.now()});state.outlands=Array(20).fill(1);state.steel=150;state.domain.bars=80;state.gold=500;refresh()';
 await ev(fixture);await tap('catalog');
 await page.locator('.runes6 summary').tap();
 const pick=k=>page.locator('[data-rune="'+k+'"]').tap();
 await pick('view:3');await pick('make:3');await pick('set:3');
 await pick('view:8');await pick('make:8');await pick('set:8');await photo('sockets');
 assert(await ev('checkSave(state)&&heroStats(state).traits[10]===32&&heroStats(state).traits[5]===14'));
 await page.reload();assert(await ev('sockets6(state).length===2&&validCraft6(state)'));
 const results=await page.evaluate(()=>{
  const s=structuredClone(state),ok=(v,n)=>{if(!v)throw Error(n)};
  delete s.craft6;
  const old=s.steel;s.outlands[11]=0;
  ok(!inscribe6(s,1,'make')&&s.steel===old,'missing pattern charged');s.outlands[11]=1;
  for(let i=0;i<10;i++){
   ok(inscribe6(s,i,'make')&&!inscribe6(s,i,'make'),'double charge');
   ok(inscribe6(s,i,'set')&&validCraft6(s),'socket');
   const j={hp:100,expanse:i+10,tier:3,cleared:true};
   ok(!temper6(s,j,true)&&temper6(s,j,false)&&!temper6(s,j,false),'temper once');
   ok(heroStats(s).traits[dies6[i][2]]>=dies6[i][3]*1.25,'effect');
   ok(inscribe6(s,i,'clear'),'remove');
  }
  ok(inscribe6(s,0,'set')&&inscribe6(s,1,'set')&&!inscribe6(s,2,'set'),'limit');
  s.hero.active=1;ok(!sockets6(s).length,'kit');
  s.craft6.kits[1]=[7,7];ok(!validCraft6(s),'duplicate socket');return true;
 });
 assert(results);
 await ev('management(5);action("station:service")');assert.equal(await page.locator('.runes6').count(),1);
 for(const [width,height] of [[320,568],[740,360],[390,844]]){
  await page.setViewportSize({width,height});await ev('modal.querySelector(".runes6").open=true');
  assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
 }
 console.log('PASS 10 runes, 20 molds, rank-3 mastery, 2 sockets, craft / forge touch and reload');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
