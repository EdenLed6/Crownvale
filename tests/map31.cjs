'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v3.0/web/index.html':'web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('#modal [data-do="'+a+'"]:visible').first().tap({timeout:4500});
  await ev('state.sound=false;state.chapter=10;screen()');
  await p.locator('#hud [data-do=travel]').tap();
  await tap('atlasIn');
  await tap('brief:0');
  await ev('atlas23.offset=[21,-14];drawAtlas(last*.001)');
  const read=()=>ev('[!!modal.querySelector(".cvChart"),atlas23.mode,atlas23.scale,atlas23.offset,atlas23.selection,atlas23.tier,!!modal.querySelector(".worldSheet")]');
  const old=await read();
  await ev('window.renderedMap=false;const mapRender=renderer.render.bind(renderer);renderer.render=(root,...args)=>{window.renderedMap=root===atlas23.view?.root;return mapRender(root,...args)}');
  assert.equal(old[4],'zone:0');
  let checks=0;
  for(const op of ['sagas','tales','oathBrief:0','sagaCrew','previewTrial15:0','cityMap']){
   for(const exit of ['close','back','outside','goBack']){
    await ev('openPane("'+op+'")');
    assert(await ev('!!modal.querySelector(".headrow")'),op);
    assert(await ev('getComputedStyle(hud).visibility==="hidden"'),'City HUD behind World window');
    if(exit==='back'){
     await ev('window.dispatchEvent(new Event("resize"))');
     assert(await ev('window.renderedMap'),'Map background survives resize');
    }
    if(exit==='outside')await ev('modal.click()');
    else if(exit==='back')await p.keyboard.press('Escape');
    else await tap(exit);
    assert.deepEqual(await read(),old,op+' / '+exit);
    checks++;
   }
  }
  await tap('dismissWorld');
  await tap('quests175');await tap('tales');await tap('close');
  assert.equal((await read())[4],null);
  await tap('expeditions');await tap('country:0');await tap('risk:4');await tap('atlasIn');
  const frontier=await read();
  await ev('openPane("cityMap")');await tap('close');
  assert.deepEqual(await read(),frontier);
  await p.keyboard.press('Escape');assert.equal((await read())[4],null);
  await tap('close');assert(await ev('modal.hidden'));
  await p.locator('#hud [data-do=cityMap]').tap();await tap('close');
  assert(await ev('modal.hidden&&!paneHistory.length'));
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   await p.locator('#hud [data-do=travel]').tap();
   await tap('brief:0');
   assert.match(await p.locator('.worldSheet .pay11').textContent(),/starsteel/i);
   for(const op of ['oathBrief:0','previewTrial15:0']){
    await tap('oaths');await tap('levels270');
    await tap(op);await tap('close');
    assert.equal((await read())[4],'zone:0',op+' lost selected pin on '+width);
   }
   await tap('dismissWorld');
   for(const op of ['tales','sagas']){
    await tap('quests175');await tap(op);await tap('close');
    assert.equal((await read())[4],null,op+' lost World navigation on '+width);
   }
   await tap('brief:0');
   assert.equal(await p.locator('.atlasExit').innerText(),'City');
   if(process.argv.includes('--captures'))await p.screenshot({path:'qa/map31-'+width+'.png'});
   await tap('dismissWorld');await tap('close');
   assert(await ev('modal.hidden'));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS World child returns',checks,'plus sheet, risk, camera and clean exit');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
