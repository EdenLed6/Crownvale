'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:320,height:590}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const tap=q=>p.locator(q+':visible').last().tap(),ev=s=>p.evaluate(s);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');await ev('state.sound=false');
  const open=async()=>{await tap('[data-do=settings]');await tap('[data-section151=about]>summary');await tap('.feedback151>summary')};
  await open();
  assert.equal(await p.locator('[data-probe1810=start]').count(),1,'Missing phone check');
  await tap('[data-probe1810=start]');await tap('#modal [data-do=close]');
  await p.waitForFunction(()=>probe1810.rows.Town?.n>=3);
  await open();
  assert.match(await p.locator('.report1810 textarea').inputValue(),/Town.*ms/);
  assert(await ev('modal.querySelector(".report1810").scrollWidth<=modal.querySelector(".report1810").clientWidth+1'));
  await tap('[data-probe1810=stop]');
  assert(await ev('!probe1810.on && probe1810.rows.Town.n>=3'));
  await tap('[data-probe1810=clear]');
  assert(await ev('!Object.keys(probe1810.rows).length'));
  const test=await ev(`(()=>{
   const start=JSON.stringify(state);
   probe1810.on=true;
   for(const t of [1,17,33,113])sample1810(t,'Town',false);
   sample1810(160,'',false);sample1810(40000,'Town',false);sample1810(41000,'Fight',true);
   sample1810(41032,'Fight',true);sample1810(41064,'Fight',false);
   const r=probe1810.rows.Town,f=probe1810.rows.Fight;
   probe1810.on=false;
   return [r.n,r.slow,r.total,percentile1810(r,.95),f.total,f.auto,JSON.stringify(state)===start];
  })()`);
  assert.deepEqual(test,[3,1,112,80,64,32,true]);
  await p.reload();assert(await ev('!probe1810.on && !Object.keys(probe1810.rows).length'));
  assert.deepEqual(errors,[]);console.log('PASS local timing controls, real town frames, P95, auto split, pauses, menu exclusion, no persistence');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
