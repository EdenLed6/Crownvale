'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),serve=require('../tools/serve.cjs');
(async()=>{
 const server=serve().listen(0,'127.0.0.1');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,reducedMotion:'reduce',viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  assert.deepEqual(errors,[]);
  const run=source=>p.evaluate(source);
  const tap=action=>p.locator('.pz [data-do="'+action+'"]').tap();
  const ready=()=>p.locator('.pzReady').count();
  const intro='state=fresh();state.chapter=7;state.sound=false;';
  await run(intro+'depart(state,1);puzzle(state.journey)');
  await tap('hint');
  assert.equal(await p.locator('.pzHint').count(),1);
  await tap('hint');
  assert.equal(await p.locator('.pzHint').count(),0);
  await tap('seal:1');
  assert.equal(await p.locator('.pzConflict').count(),1);
  await tap('unseal');
  assert.equal(await p.locator('.pzConflict').count(),0);
  for(const i of [2,1,0,3])await tap('seal:'+i);
  assert.equal(await ready(),1);
  assert.equal(await p.locator('.pzMatched').count(),4);
  assert.equal(await run("document.activeElement.dataset.do"),'solve');
  await p.keyboard.press('Tab');
  assert.equal(await run("document.activeElement.dataset.do"),'close');
  await p.keyboard.press('Shift+Tab');
  assert.equal(await run("document.activeElement.dataset.do"),'solve');
  await run(intro+'depart(state,2);puzzle(state.journey)');
  await tap('light:2');
  assert.equal(await p.locator('.pzChange').count(),3);
  await tap('clear');
  for(let step=0;step<2;step++){
   await tap('hint');
   const tip=await p.locator('.pzHint').innerText();
   const bowl=Number(tip.match(/brazier (\d)/)[1])-1;
   await tap('light:'+bowl);
  }
  assert.equal(await ready(),1);
  assert.equal(await run("modal.getAnimations({subtree:true}).length"),0);
  await run(intro+"action('nine')");
  assert.equal(await p.locator('.pzTile.pzFixed:disabled').count(),3);
  const keyBounds=()=>run("[...document.querySelectorAll('.pzNum')].map(b=>{const r=b.getBoundingClientRect();return [b.dataset.do,r.x,r.y,r.width,r.height]})");
  const original=await keyBounds();
  await tap('digit:7');
  assert.deepEqual(await keyBounds(),original,'Keypad moved after placing a number');
  assert.equal(await p.locator('.pzNum:disabled').count(),1);
  assert.equal(await p.locator('.pzSum.pzBad').count(),2);
  await tap('tile:1');
  assert.equal(await p.locator('.pzSum.pzBad').count(),0);
  for(const i of [1,6,5,7,4,2]){
   await tap('digit:'+i);
   assert.deepEqual(await keyBounds(),original,'Keypad moved after placing '+i);
  }
  assert.equal(await p.locator('.pzNum:disabled').count(),6);
  assert.equal(await p.locator('.pzSum.pzGood').count(),8);
  assert.equal(await ready(),1);
  for(let run=0;run<4;run++){
   const code=await p.evaluate(run=>{
    state=fresh();state.sound=false;state.explorations={dunes:run};startWild(state,'dunes');
    const j=state.journey;
    j.found=3;j.reading=[2,0,3,1];alignPanel();
    return j.pattern.map(i=>skyHue.indexOf(allNodes(j,'obelisk').find(o=>o.index===i).hue));
   },run);
   await tap('skyHint');
   await tap('selectSky:'+code[3]);
   assert.equal(await p.locator('.pzConflict').count(),1);
   await tap('unsky');
   for(const i of code)await tap('selectSky:'+i);
   assert.equal(await ready(),1);
  }
  await run(intro+"action('nine')");
  for(const [width,height] of [[320,568],[375,667],[390,844],[568,320],[640,360],[844,390]]){
   await p.setViewportSize({width,height});
   const issues=await run(`(()=>{
    const errors=[];
    const drawers=[()=>ninePanel(),()=>puzzle({id:1,order:[]}),
     ()=>puzzle({id:2,lights:[true,false,true,false,false]}),
     ()=>puzzleUI.sky({code:[],pattern:[1,3,2,0],nodes:skyHue.map((hue,index)=>({t:'obelisk',hue,index}))})];
    for(const draw of drawers){
     draw();
     const card=modal.querySelector('.pzCard');
     const id=card.querySelector('.pz').dataset.board;
     if(card.scrollWidth>card.clientWidth+1)errors.push(id+' horizontal overflow');
     if(innerWidth>=375&&innerHeight>=360&&card.scrollHeight>card.clientHeight+1)errors.push(id+' vertical overflow');
     for(const b of card.querySelectorAll('.pz button')){
      const r=b.getBoundingClientRect();
      if(r.width<43.9||r.height<43.9)errors.push(id+' '+b.dataset.do+' '+r.width+'x'+r.height);
     }
    }
    return errors;
   })()`);
   assert.deepEqual(issues,[],width+'x'+height+' '+issues.join(', '));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS four puzzle boards, hints, edits, conflicts, sky rotations, touch sizes, reduced motion and keyboard focus');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

