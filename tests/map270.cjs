'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const issues=[];
  p.on('pageerror',e=>issues.push(e.message));
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').first().tap({timeout:5000});
  const shot=async name=>{if(process.env.SHOTS270)await p.screenshot({path:require('node:path').join(process.env.SHOTS270,'map270-'+name+'.png')})};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev('state=fresh();state.sound=false;worldAtlas()');
  assert.equal(await p.locator('.atlasTools').count(),1,'Duplicate map menu');
  await shot('world');
  await tap('quests175');
  for(const key of ['tales','sagas'])assert(await p.locator('.atlasTools [data-do="'+key+'"]').isVisible());
  await shot('journal');
  await tap('dismissWorld');
  await tap('brief:0');
  await shot('brief');
  await tap('oaths');await tap('levels270');
  assert.equal(await p.locator('.dvBack:visible').count(),1,'One back action for local challenges');
  await shot('levels');
  assert.equal(await p.locator('[data-do="previewTrial15:0"]').isDisabled(),true);
  assert.equal(await p.locator('[data-do="oathBrief:0"]').isDisabled(),true);
  await tap('step270:0');
  assert(await ev('state.journey.step270===1 && checkSave(state) && !tickSteps270(state,state.journey)'));
  await tap('walkRoad');
  await p.waitForFunction(()=>!state.journey.road,null,{timeout:12000});
  await shot('tracks');
  await ev('action(stepHint270(state.journey).op)');
  await p.waitForFunction(()=>state.journey.stepWon270,null,{timeout:7000});
  assert(await ev('checkSave(state)&&state.steps270[0]===1&&!tickSteps270(state,state.journey)&&state.journey.xp===15'));
  await shot('won');
  await tap('leave');
  assert(await ev('!state.journey&&state.steps270[0]===1&&checkSave(state)'));
  await shot('return');
  await ev('state.chapter=10;state.food=100;worldAtlas()');
  for(let i=0;i<4;i++){
   await tap('brief:'+i);
   await tap('oaths');await tap('levels270');
   assert(await p.locator('[data-do="previewTrial15:'+i+'"]').isEnabled());
   assert(await p.locator('[data-do="oathBrief:'+i+'"]').isEnabled());
   assert.equal(await ev('modal.querySelector("#steps270").dataset.zone'),String(i));
   await tap('close');
   assert(await p.locator('.worldSheet .pay11').count());
   await tap('dismissWorld');
  }
  await ev(()=>{
   for(let id=0;id<4;id++){
    const s=fresh();s.chapter=10;s.medals=[0,1,3,1];s.writs=[3,1,2,1];
    const prior=JSON.stringify([s.medals,s.writs]);
    if(!validSteps270(s)||startStep270(s,7))throw Error('Legacy support');
    for(let n=1;n<=3;n++){
     if(!startStep270(s,id)||!validSteps270(s)||tickSteps270(s,s.journey))throw Error('Invalid level start '+id+' '+n);
     const j=s.journey,xp=s.xp;
     for(let k=0;k<4&&!j.stepWon270;k++){
      const goal=needStep270(j);
      if(!goal)throw Error('Premature completion');
      const room=j.rooms[goal.room];room.seen=true;
      if(goal.index!=null)room.nodes[goal.index].done=true;
      tickSteps270(s,j);
     }
     if(!j.stepWon270||!validSteps270(s)||tickSteps270(s,j)||s.xp!==xp+stepXp270(n)||j.cleared||!victoryKind(j))throw Error('Wrong payout '+id+' '+n);
     if(!validSteps270(JSON.parse(JSON.stringify(s))))throw Error('Failed round trip');
     s.journey=null;
    }
    if(startStep270(s,id)||prior!==JSON.stringify([s.medals,s.writs]))throw Error('Lost progress');
   }
   for(const steps270 of [[1,2,3],[0,0,0,4],[-1,1,1,2],null,'3'])if(checkSave({...state,steps270}))throw Error('Invalid save accepted');
  });
  assert(await ev('isPage("regional270:start:17")&&!isPage("regional270:move:1")&&!isPage("regional270:retry")'));
  assert.deepEqual(issues,[]);
  console.log('Map 27.0: touch journey, level victory, 12 goals, 4 trials, 4 oaths, save compatibility and duplicate rewards passed');
 }finally{await browser.close()}
})();
