'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/tales14-'+name+'.png'})};
  const tap=selector=>p.locator(selector).first().tap();
  const pick=n=>tap('[data-road14="'+n+'"]');
  const enter=async(k,name)=>{
   const info=await p.evaluate(k=>{
    const j=state.journey;
    Object.assign(j,fieldPoint(j.post14.cells[k]));j.z+=.48;
    surveyField(j);recenter(j.x,j.z);moveInn14(0);fieldHUD();
    return [document.querySelector('.strike').dataset.mode,posts14.posts[k].node.visible,storyAction10(j)?.k];
   },k);
   assert.deepEqual(info,[['Enter','Read','Read','Solve'][k],true,k],name);
   if(k===0&&name==='inn')await photo('door');
   await tap('.strike');
   await p.locator('.inn14').waitFor();
   assert(await p.evaluate(()=>!document.getElementById('banner41')||getComputedStyle(document.getElementById('banner41')).visibility==='hidden'),'stale victory banner '+name);
   assert(await p.evaluate(()=>modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1),'horizontal scroll '+name);
   if(name)await photo(name);
  };
  await p.evaluate(()=>{closePanel();state=fresh();state.chapter=10;state.xp=2300;state.sound=false});
  for(const [idx,i] of [0,5,9,16,19].entries()){
   await p.setViewportSize(idx<2?{width:360,height:780}:idx===3?{width:320,height:568}:{width:320,height:640});
   await p.evaluate(i=>{
    // Isolate interactions from combat and bypass travel. The case still uses the real field HUD.
    state.journey=null;
    const r=Math.random;Math.random=()=>.987;
    try{startExpanse(state,i,1)}finally{Math.random=r}
    refresh();
   },i);
   await enter(0,i===0?'inn':'');
   if(!idx){
    await tap('#modal [data-do="close"]');
    assert(await p.evaluate(()=>!state.folks14));
    await enter(0,'');
   }
   await pick('begin');
   await enter(2,'');await pick('begin');
   if(idx===0){
    assert(await p.evaluate(()=>state.folks14[0]===3&&checkSave(state)));
    await p.reload();await p.waitForFunction(()=>state.journey&&state.folks14?.[0]===3&&!modal.hidden);
    await p.locator('.roadHint14').scrollIntoViewIfNeeded();await photo('fieldmap');
    await tap('#modal [data-do="close"]');
   }
   await enter(1,'');await pick('begin');
   await enter(3,['name','pour','weigh','trail','dial'][idx]);
   if(!idx){
    await pick(0);
    assert.equal(await p.locator('[data-road14="choice0"]').count(),0);
    await pick('undo');
   }
   const moves=['1','01122012011220','014','1258769a','3210'][idx];
   for(const [step,n] of [...moves].entries()){
    await pick(n);
    if(idx===1&&step===1){
     assert(await p.evaluate(()=>checkSave(state)&&restore().journey.post14.key==='01'));
     await tap('#modal [data-do="close"]');await enter(3,'');
     assert(await p.evaluate(()=>state.journey.post14.key==='01'));
    }
   }
   await p.locator('[data-road14="choice0"]').waitFor();
   if(idx===1||idx===4)await photo('ending'+idx);
   const before=await p.evaluate(()=>state.xp);
   await pick('choice'+idx%2);
   assert(await p.evaluate(({i,idx,before})=>checkSave(state)&&state.xp===before+40&&restore().folks14[i]===5+idx%2,{i,idx,before}));
  }
  const title=await p.evaluate(()=>{
   homecoming();closePanel();recenter(state.town[0].x,state.town[0].z);save();
   const cloth=root3.getObjectByName('Roadside colors');
   return !!cloth&&cityScenery.includes(cloth)&&checkSave(state)&&innJournal14(state).includes('5/5');
  });
  assert(title);await photo('colors');assert.deepEqual(errors,[]);
  console.log('PASS 5 road chapters by touch, field props, close, undo, wrong deduction, reload, poured amount retained, rewards and town colors');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
