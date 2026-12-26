'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.1/web/index.html':'web/index.html')).href);
  await ev('state.sound=false');await tap('catalog');
  const field=p.locator('#craftSearch');
  await field.fill('lockpick');
  assert.equal(await p.locator('.craftTile').count(),1);
  assert(await p.locator('#craftDetail button[data-do^=catalog]').isDisabled());
  await tap('close');
  await ev('state.town.push({t:"forge",x:7,z:6,l:1,at:1});refresh()');
  await tap('catalog');await field.fill('lockpick');
  await tap('catalog:make-pick');
  assert.deepEqual(await ev('[state.lockpicks,state.wood,state.stone,state.gold]'),[1,51,34,12]);
  await tap('close');await ev('action("forgePick")');
  assert.equal(await ev('state.lockpicks'),1);
  await ev('openPane("inspect:5")');await tap('station:service');await tap('forgePick');
  await p.reload();assert.equal(await ev('state.lockpicks'),2);
  assert(await ev('[-1,0.3,1000,"1"].every(lockpicks=>!checkSave({...state,lockpicks}))'));
  assert(await ev('!checkSave({...state,journey:{nodes:[{t:"chest",pins:{wear:-2}}]}})'));
  const ranks=await ev('Array.from({length:16},(_,n)=>{state.domain.known=Array.from({length:n},(_,i)=>80+i);return lockTraining(state)})');
  assert.deepEqual(ranks,[0,0,0,0,1,1,1,1,1,2,2,2,2,2,3,3]);
  await tap('learn');await tap('learn:4');await ev('openPane("study:83")');
  assert.match(await p.locator('.studySelection').innerText(),/lockpick/i);
  assert.deepEqual(errors,[]);
  console.log('PASS station and catalog pick, exact costs, persistence, tiers and invalid saves');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
