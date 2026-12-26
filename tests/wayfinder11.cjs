'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap({timeout:4000});
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev("state=fresh();state.sound=false;state.chapter=2;state.trackedQuest='pale';refresh();worldAtlas()");
  assert.equal(await p.locator('[data-do=find11]').count(),1);
  await tap('atlasIn');await tap('find11');
  assert.match(await p.locator('.pickList11').innerText(),/Pale King/);
  await tap('wolf11');
  assert.match(await p.locator('.wolfSheet11').innerText(),/4 Starsteel/);
  await ev('gameBack()');
  await tap('purpose11:ore');
  assert.equal(await p.locator('.pick11').count(),20);
  await tap('see11:land:0');
  const body=()=>p.locator('.worldSheet').innerText();
  assert.match(await body(),/iron ore/i);assert.match(await body(),/boss/i);
  assert.match(await body(),/Pale King/);
  await tap('risk:5');
  assert.equal(await ev("modal.querySelector('[data-earn11=ore]').dataset.amount"),'5');
  await ev('gameBack()');assert.equal(await p.locator('.pick11').count(),20);
  await ev('gameBack()');assert(await ev("atlas23.mode==='royal'&&atlas23.scale===1.4&&!state.journey"));
  await tap('find11');await tap('purpose11:keepsake');
  assert.equal(await p.locator('.pick11').count(),3);
  await tap('see11:wild:wood');assert.match(await body(),/stag/i);
  await ev('gameBack();gameBack()');
  for(const [width,height] of [[320,568],[360,780],[390,844],[568,320],[640,320],[262,534]]){
   await p.setViewportSize({width,height});
   await ev("worldAtlas();action('find11')");
   const bad=await ev(`(()=>{
    const bad=[];
    for(const filter of ['best','steel','ore','ink','keepsake','tale']){
     action('purpose11:'+filter);
     const sheet=modal.querySelector('.findSheet11');
     for(const b of sheet.querySelectorAll('button')){
      const r=b.getBoundingClientRect();
      if(r.width<47.9||r.height<47.9||r.right>innerWidth+.5||r.left<0||b.scrollWidth>b.clientWidth+1)bad.push([b.dataset.do,r.width,r.height]);
     }
     if(sheet.scrollWidth>sheet.clientWidth+1||sheet.querySelector('.pickList11').clientHeight<52)bad.push(filter);
    }return bad;
   })()`);
   assert.deepEqual(bad,[],width+' '+JSON.stringify(bad.slice(0,5)));
  }
  await ev("gameBack();worldAtlas();action('find11')");
  await tap('wolf11');await tap('startHunt');
  assert(await ev('state.journey.legend&&state.journey.road&&checkSave(state)'));
  assert.deepEqual(errors,[]);
  console.log('PASS purpose, costs, zone changes, tracking, map camera restoration, 6 layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
