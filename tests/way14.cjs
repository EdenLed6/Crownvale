'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const ev=x=>p.evaluate(x),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/way14-'+name+'.png'})};
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  const fresh2="state=fresh();state.chapter=2;state.sound=false;state.trackedQuest='pale';state.works13=blankWorks13();state.works13.focus=0;bondsInit13(state);state.bonds13.lead=0;refresh();";
  await ev(fresh2+"worldAtlas();action('atlasIn');finder11('best');openPick11('land:0')");
  await tap('exitFind11');
  assert.deepEqual(await ev('[atlas23.mode,atlas23.scale,!!atlas23.find11,!!state.journey]'),['royal',1.4,false,false],'Close finder preview must restore original map camera');
  await tap('find11');await shot('find');await tap('wolf11');
  const preview=()=>p.locator('.worldSheet').innerText();
  assert.match(await preview(),/384 HP/);assert.match(await preview(),/Road 1\/5/);await shot('wolf');
  await ev('gameBack()');await tap('see11:land:0');
  assert.match(await preview(),/Return alive/);assert.match(await preview(),/boss optional/i);assert.match(await preview(),/Pale King/);
  await shot('trip');await ev('gameBack();gameBack()');await tap('expeditions');await shot('map');
  assert.match(await p.locator('[data-do="country:0"]').getAttribute('aria-label'),/Hartwalk/);
  await tap('country:0');await tap('venture');
  assert.match(await p.locator('.roadAim41').innerText(),/Hartwalk/);
  assert(await ev('!!state.journey.survey13&&checkSave(state)'));
  await ev(fresh2+"state.works13.levels.fill(1,0,4);state.works13.focus=-1;state.watch13={turn:0,side:1};worldAtlas('lands');atlasPreview('land:10')");
  await tap('risk:1');assert.match(await preview(),/No credit.*Risk 4/i);
  assert.doesNotMatch(await preview(),/Return alive/);
  await shot('low');await tap('venture');
  assert(await ev('state.journey.tier===1&&!state.journey.watch13'));
  assert.doesNotMatch(await p.locator('.roadAim41').innerText(),/Draw their fire/);
  await ev(fresh2+"state.works13.levels.fill(1,0,4);state.works13.focus=4;worldAtlas('lands');atlasPreview('land:7')");
  await tap('under43');assert.match(await preview(),/No credit.*surface/i);
  assert.doesNotMatch(await preview(),/Return alive/);
  await tap('under43');assert.match(await preview(),/Listening vault/);
  await ev("worldAtlas('wild');atlasPreview('wild:wood')");
  assert.match(await preview(),/Kit/);assert.match(await preview(),/Return alive/);
  const counts=await ev(`(()=>{
   const s=state;let works=0,watch=0;
   for(let focus=0;focus<20;focus++)for(let rank=0;rank<3;rank++){
    s.works13.focus=focus;s.works13.levels[focus]=rank;
    const spec=workSpec13(s,focus);
    for(let tier=1;tier<=5;tier++)for(let under43 of [false,true]){
     const j={expanse:spec.region,tier,under43};embarkWorks13(s,j);
     const view=stakes14(s,j).find(a=>a.kind==='plan');
     if(!view||!!j.survey13!==view.eligible)throw Error('works '+focus+' '+rank+' '+tier+' '+under43);
     works++;
    }
   }
   s.works13.focus=-1;
   for(let turn=0;turn<60;turn++)for(let side of [0,1]){
    s.watch13={turn,side};
    const o=watchSelected13(s);
    for(let tier=1;tier<=5;tier++)for(let under43 of [false,true]){
     const j={expanse:o.region,tier,under43};embarkWorks13(s,j);
     const view=stakes14(s,j).find(a=>a.kind==='watch');
     if(!view||!!j.watch13!==view.eligible)throw Error('watch '+turn+' '+side+' '+tier+' '+under43);
     watch++;
    }
   }
   return [works,watch];
  })()`);
  assert.deepEqual(counts,[600,1200]);
  assert.deepEqual(errors,[]);
  console.log('PASS 14.0 map camera, tracked hunt, return terms, insufficient risk, route exclusion, companion, 600 work and 1200 Watch admission comparisons');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
