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

 const inspect=async k=>p.locator('[data-proof="'+k+'"]').tap(),select=async k=>p.locator('[data-answer="'+k+'"]').tap();
 await tap('travel');await tap('quests175');await tap('tales');assert.equal(await p.locator('[data-do^="inquiry:"]').count(),3);
 for(let i=0;i<3;i++){
  const answer=[1,2,0][i];
  await ev('state=fresh();state.trackedQuest="case'+i+'";refresh();action("tales")');
  await tap('inquiry:'+i);
  assert(await ev('!resolveCase(state,'+i+',0)'));
  for(let k=0;k<6;k++){
   if(k===3)await p.locator('[data-room="1"]').tap();
   if(k%3===0){
    for(const [width,height] of [[320,568],[568,320],[390,844]]){
     await p.setViewportSize({width,height});
     assert(await ev(`modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1&&[...modal.querySelectorAll('[data-proof]')].every(el=>el.getBoundingClientRect().width>=44)`));
    }
    await photo('inquiry'+i+'-'+k);
   }
   const sceneTop=(await p.locator('.clueView').boundingBox()).y;
   await inspect(k);
   assert.equal((await p.locator('.clueView').boundingBox()).y,sceneTop,'Clue moved after inspection');
   await inspect(k);
   assert.equal(await ev('clueCount(caseRecord(state,'+i+'))'),k+1);
   if(k===2){
    await p.reload();assert.equal(await ev('clueCount(caseRecord(state,'+i+'))'),3);
    await ev('action("tales")');await tap('inquiry:'+i);
   }
  }
  await p.locator('[data-solve]').tap();await select((answer+1)%3);assert.equal(await ev('state.xp'),0);
  await select(answer);if(!i)await require('./mystery270.cjs')(p,'talk');await p.locator('[data-fate="1"]').tap();
  assert.equal(await ev('state.xp'),0);assert.equal(await ev('caseRecord(state,'+i+').choice'),0);
  await p.locator('[data-seal15]').tap();
  assert.deepEqual(await ev('[state.xp,caseRecord(state,'+i+').choice,checkSave(state),activeQuest(state).key,resolveCase(state,'+i+',1)]'),[75+25*i,1,true,'main',false]);
  await photo('solved'+i);await p.reload();
  assert.equal(await ev('caseRecord(state,'+i+').choice'),1);
 }
 assert(await ev(`(()=>{const s=fresh();s.inquiries=[0,1,2].map(()=>({room:0,mask:63,choice:0}));for(const i of [0,1,2])if(!resolveCase(s,i,2)||!checkSave(s))return false;
  if(s.xp!==300)return false;s.inquiries[0].mask=4;if(checkSave(s))return false;s.inquiries[0].mask=99;return !checkSave(s)})()`));
 console.log('PASS 3 cases, 6 crime scenes, 18 clues, 6 choices, wrong answers, replay, quest credit, 3 layouts, mid-case reload and save validation');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
