'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(6000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=fn=>p.evaluate(fn),tap=q=>p.locator(q+':visible').last().tap(),shot=async n=>{
   if(process.argv.includes('--shots'))await p.screenshot({path:'qa/field151-'+n+'.png'});
  };
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('state=fresh();state.sound=false;state.chapter=10;depart(state,0);refresh()');
  const baseline=await ev('state.journey.room');
  await tap('#hud .area');
  assert(await ev('!!modal.querySelector(".task151 .chartView")'),'objective needs a focused chart');
  assert.equal(await ev('state.journey.room'),baseline);
  assert(await ev("!!modal.querySelector('.task151 .aim151')"));
  assert(await ev("modal.querySelector('.task151 .aim151').textContent.length===1"),'direction on exit ring');
  assert.equal(await ev("modal.querySelectorAll('.task151 button.cell:enabled').length"),0,'objective never moves character');
  assert(await ev("modal.querySelector('.chartKey').textContent.includes('Unknown')"),'legend explains undiscovered rooms');
  await shot('task');await tap('[data-do="close"]');
  await tap('.radar');assert.equal(await ev('!!modal.querySelector(".task151")'),false);
  assert.equal(await ev('modal.querySelector(".chartView").dataset.zoom'),'1');
  await tap('[data-do="close"]');
  for(const [width,height] of [[320,568],[640,360],[430,932],[360,780]]){
   await p.setViewportSize({width,height});
   await tap('#hud .area');
   assert(await ev(()=>{
    const view=modal.querySelector('.chartView').getBoundingClientRect(),aim=modal.querySelector('.aim151').getBoundingClientRect();
    const resume=modal.querySelector('.cta[data-do=close]').getBoundingClientRect();
    return Math.hypot(view.x+view.width/2-aim.x-aim.width/2,view.y+view.height/2-aim.y-aim.height/2)<2&&resume.y>=0&&resume.bottom<=innerHeight;
   }),'centered goal and pinned Resume at '+width);
   await tap('.cta[data-do="close"]');
  }
  assert(await ev(()=>{
   const m=pinList.find(p=>p.door&&!p.el.hidden);
   goal={door:m.el.dataset.do.slice(5)};positionPins();
   const on=m.el.classList.contains('near151');
   document.documentElement.classList.add('still6');
   const still=getComputedStyle(m.el).animationName==='none';
   document.documentElement.classList.remove('still6');
   goal=null;positionPins();
   return on&&still&&!m.el.classList.contains('near151');
  }),'approach cue respects reduced motion');
  const xy=await ev(()=>{
   const j=state.journey;
   j.nodes.splice(0,j.nodes.length,{t:'wood',x:-3,z:-3},{t:'stone',x:3,z:-3});
   makePins();
   const marks=pinList.filter(m=>m.i!=null);
   const fixture=document.createElement('style');
   fixture.textContent=marks.map(({el},i)=>'#pins [data-do="'+el.dataset.do+'"]{left:'+(140+32*i)+'px!important;top:330px!important}').join('');
   document.head.append(fixture);
   return marks.map(({el})=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
  });
  const input=await p.context().newCDPSession(p);
  const finger=(type,points)=>input.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({id,x,y}))});
  const [x,y]=xy[0];await finger('touchStart',[[x+13,y]]);
  assert.equal(await ev('pins.querySelector(".focus151")?.dataset.do'),'target:0','nearest mark beats paint order');
  await finger('touchMove',[[x+30,y]]);await finger('touchMove',[[x+13,y]]);await finger('touchEnd',[]);
  assert(await ev('!goal&&!pins.querySelector(".focus151")&&!pointers.size'),'reverse drag must not collect');
  await finger('touchStart',[[x,y]]);await finger('touchStart',[[x,y],[x+80,y]]);await finger('touchMove',[[x,y],[x+100,y]]);
  await finger('touchEnd',[]);assert(await ev('!goal&&!pointers.size'),'pinch must not collect');
  await finger('touchStart',[[x,y]]);await ev("window.dispatchEvent(new Event('blur'))");
  assert(await ev('!goal&&!pins.querySelector(".focus151")&&!pointers.size'),'blur must clear the press');
  await finger('touchEnd',[]);
  await p.touchscreen.tap(x+13,y);
  assert(await ev('goal?.target===state.journey.nodes[0]'),'release selects nearest visible object');
  await ev('cancelControls();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,7,3);refresh()');
  await tap('.take9');assert.match(await p.locator('.offerSheet9').innerText(),/before victory/i);
  await tap('[data-duty8="1"]');
  for(let step=0;step<3;step++){
   await ev('Object.assign(state.journey,missionPoint8(state.journey));surveyField(state.journey);recenter(state.journey.x,state.journey.z);fieldHUD()');
   assert.equal(await ev('hud.querySelectorAll(".jobStrip151 .done151").length'),step);
   assert(await ev('!!pins.querySelector(".post151:not([hidden])")'));
   assert.equal(await ev("hud.querySelector('.tactics5 b').textContent"),'Ⅱ');
   if(!step)await shot('post');
   await tap('.take9');assert.match(await p.locator('.offerSheet9').innerText(),/Side job/i);await tap('[data-do="close"]');
   await tap('.strike');assert.equal(await ev('state.journey.mission8.step'),step+1);
  }
  assert(await ev('!state.journey.cleared&&!state.journey.mission8.paid&&checkSave(state)'));
  await tap('.take9');assert.match(await p.locator('.offerSheet9').innerText(),/Win the Frontier/i);
  await tap('[data-do="close"]');await tap('#hud .area');await shot('frontier');
  await tap('[data-do="close"]');
  await ev('cancelControls();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,2);Object.assign(state.journey,fieldPoint(state.journey.deep6.sites[0]));surveyField(state.journey);refresh();recenter(state.journey.x,state.journey.z);fieldHUD()');
  await tap('.strike');await tap('[data-dive6="1"]');
  await tap('#hud .area');
  assert(await ev("!!modal.querySelector('.task151 .aim151')&&!modal.querySelector('[data-escape6]')"),'cave objective shows an exit without rope action');
  await shot('cave');await tap('[data-do="close"]');
  await tap('.radar');assert(await ev("!!modal.querySelector('[data-escape6]')"));
  assert.deepEqual(errors,[]);
  console.log('PASS objective focus, map independence, touch overlap, drag reversal, pinch, three live rescue posts and unpaid bonus');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
