const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await tap('quest');console.log(await ev('modal.innerText'));assert((await ev('modal.innerText')).split(/\s+/).length<36,'too many words before the first action');
  assert.equal(await p.locator('#modal [data-do^="plan:"]').count(),0);await tap('close');await tap('build');await tap('plan:mill');await tap('put');await tap('doneBuild');await tap('quest');await tap('claim');await tap('close');
  await tap('bag');assert.equal(await p.locator('#modal [data-do^="craft:"]').count(),0);assert(await ev('!craft(state,"blade")'));await tap('close');
  await ev('state.boss=true;state.chapter=9;refresh()');
  for(const path of ['watch','witness']){
   await tap('quest');console.log(await ev('modal.innerText'));console.log(await ev('typeof bindQuestTracker'));await p.locator('[data-sentence15="judgment:'+path+'"]').tap();assert(await ev('!state.verdict'));
   await tap('judgment:'+path);await p.reload();
   assert.equal(await ev('state.verdict'),path);
   assert(await ev('!passJudgment(state,"'+(path==='watch'?'witness':'watch')+'")'));
   assert(await ev('!checkSave({...state,verdict:"bad"})&&!checkSave({...state,activeMs:-1})'));
   if(path==='watch')assert.equal(await ev('civicHealth(state)-civicHealth({...state,verdict:null})'),18);
   else assert.equal(await ev('effect(state,"ink")-effect({...state,verdict:null},"ink")'),2);
   await ev('delete state.verdict;refresh()');
  }
  assert(await ev('(()=>{const s=fresh();return !passJudgment(s,"watch")&&checkSave(s)})()'));
  assert(await ev('(()=>{const s={};const t=makePlayClock();t(s,0);t(s,5000);t(s,600000);t(s,601000);t(s,602000,true);t(s,605000);return s.activeMs===7000})()'));
  assert.deepEqual(errors,[]);console.log('PASS short start, locked gear, both Orrek outcomes, reload, validation, active time excluding idle and suspend');
 }finally{await b.close()}
})();


