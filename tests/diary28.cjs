'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const p=await browser.newPage({viewport:{width:320,height:568}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.context().setOffline(true);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('qa/Playtest-2.8.html')).href);
  const select=(k,i)=>p.locator('[name='+k+']').selectOption({index:i});
  for(const i of [0,1]){
   await p.fill('[name=minutes]','45');await p.fill('[name=chapter]','Gloamwood');
   await p.fill('[name=note]','<i>offline</i>');
   await select('source',i);await select('reason',2);await select('fun',4);await select('repeat',4);await select('stop',1);
   await p.click('button[type=submit]');
  }
  await p.reload();
  assert.equal(await p.locator('li').count(),2);
  assert.equal(await p.locator('li i').count(),0);
  assert.equal(await p.locator('progress').evaluate(e=>e.value),45);
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#download')]);
  const data=fs.readFileSync(await d.path());
  assert.equal(JSON.parse(data).length,2);
  p.on('dialog',d=>d.accept());
  await p.click('#undo');await p.click('#undo');
  await p.locator('summary').click();
  const load=buffer=>p.setInputFiles('#load',{name:'log.json',mimeType:'application/json',buffer});
  await load(Buffer.from('[{"minutes":"-1000"}]'));
  await p.waitForFunction("document.querySelector('output').innerText.includes('Invalid')");
  await load(data);
  await p.waitForFunction("document.querySelectorAll('li').length===2");
  assert.equal(await p.locator('progress').evaluate(e=>e.value),45);
  assert.deepEqual(errors,[]);console.log('PASS offline diary. Checkpoint time excluded, stored notes rendered as text, export, undo, bad input, restore, 320px width.');
 }finally{await browser.close()}
})();
