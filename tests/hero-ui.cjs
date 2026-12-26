'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const launch=async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.stack));
 p.setDefaultTimeout(6000);
 const ev=s=>p.evaluate(s);
 const tap=async a=>{
  try{await p.locator('[data-do="'+a+'"]:visible').last().tap()}
  catch(err){throw new Error([a,...errors,err.message].join('\n'))}
  assert.deepEqual(errors,[]);
 };
 const bounds=async()=>{
  const shape=await ev('(()=>{const c=document.querySelector(".card");return [c.scrollWidth-c.clientWidth,...[...c.querySelectorAll(".hrBook button:not([hidden])")].filter(b=>b.getBoundingClientRect().height<47).map(b=>b.dataset.do)]})()');
  assert.deepEqual(shape,[0]);
 };
 try{
  const file=process.argv.includes('--source')?'web/index.html':'Crownvale.html';
  await p.goto(require('url').pathToFileURL(require('path').resolve(file)).href);
  await p.evaluate(()=>document.fonts.ready);assert.deepEqual(errors,[]);
  await tap('bag');await bounds();
  assert.equal(await p.locator('.hrSlot').count(),8);
  await tap('close');
  await ev('Object.assign(state.hero,{lands:1,dust:30,wins:30,marks:1});state.steel=9;give(state,cost(300,300,300,300));state.town.push({t:"forge",x:6,z:-3,at:Date.now(),l:2},{t:"barracks",x:9,z:4,l:1,at:1});refresh()');
  await tap('realm');await tap('inspect:5');await tap('station:service');await tap('hr:catalog');await bounds();
  await p.locator('#hrFilter').fill('Hollow');assert.equal(await p.locator('.hrPattern:visible').count(),10);
  await tap('hr:item:140');assert(await ev('modal.innerText.includes("region 11")'));
  await tap('hr:back');await p.locator('#hrFilter').fill('');await tap('hr:item:10');await tap('hr:make:10');
  await tap('hr:gem:10:0');await tap('hr:enchant:10:2');await tap('close');
  await tap('bag');await tap('hr:slot:0');await tap('hr:item:10');await tap('hr:equip:10');await tap('close');
  await tap('realm');await tap('inspect:6');await tap('station:service');
  await tap('hr:tree');await tap('hr:learn:0');await tap('hr:tree:0:2');await tap('hr:learn:2');await tap('hr:tree:0:4');await tap('hr:learn:4');
  await tap('hr:bar');await tap('hr:bind:0:2');
  await tap('close');await tap('bag');await tap('hr:kit:1');assert.equal(await ev('heroWeapon(state)'),0);await tap('hr:kit:0');
  await p.reload();assert.deepEqual(errors,[]);
  assert.equal(await ev('heroWeapon(state)'),3);assert.equal(await ev('heroKit(state).bar[0]'),2);
  for(const [width,height] of [[320,568],[844,390],[667,375],[390,844]]){
   await p.setViewportSize({width,height});
   await tap('bag');await bounds();
   if(process.argv.includes('--captures')&&width===390)await p.screenshot({path:'qa/v2-armory.png'});
   await tap('close');await tap('realm');await tap('inspect:6');await tap('station:service');await tap('hr:tree');await bounds();
   if(process.argv.includes('--captures')&&width===390)await p.screenshot({path:'qa/v2-talents.png'});
   await tap('hr:bar');await bounds();await tap('close');await tap('bag');await tap('hr:slot:0');await tap('hr:item:10');await bounds();
   await tap('close');
  }
  await ev('state.hero.skills.push(1,3,5,6,7,8);heroKit(state).bar=[0,1,2,3];depart(state,0);refresh()');
  for(const [width,height] of [[320,568],[844,390],[667,375],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   const overlaps=await ev('(()=>{const rect=el=>el.getBoundingClientRect(),a=rect(document.querySelector(".hrBattle"));return [...document.querySelectorAll(".action,.stick,.area,.hp,.exitRun")].filter(b=>{const t=rect(b);return t.right>a.left&&t.left<a.right&&t.top<a.bottom&&t.bottom>a.top}).map(b=>b.className)})()');
   assert.deepEqual(overlaps,[],width+' × '+height+' overlap '+overlaps);
   if(width>height)assert(await ev('document.querySelector(".hrBattle").getBoundingClientRect().left>innerWidth*.68'),'Keep center and southern gate clear in landscape');
  }
  await tap('hr:cast:1');assert(await ev('state.journey.might>0'));
  assert.deepEqual(errors,[]);console.log('PASS armory touch, pattern search, forge, enchants, talents, 3-kit selector, reload, art casting and HUD sizes');
 }finally{await browser.close()}
};
launch().catch(err=>{console.error(err);process.exitCode=1});
