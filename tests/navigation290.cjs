'use strict';
const {chromium,devices}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const failures=[];
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:devices['Pixel 5'].userAgent,viewport:{width:360,height:740}});
  p.on('pageerror',e=>failures.push(e.message));p.setDefaultTimeout(4500);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('#modal [data-do="'+k+'"]:visible').first().tap();
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev("state=fresh();state.chapter=10;state.sound=false;state.food=100;screen();document.fonts.ready");
  const check=(ok,label)=>{if(!ok)failures.push(label)};
  const map=()=>ev('[atlas23.mode,atlas23.scale,...atlas23.offset,atlas23.selection,atlas23.filter175,atlas23.focus175,state.trackedQuest]');
  const back=()=>p.keyboard.press('Escape');
  await p.locator('#hud [data-do="travel"]').tap();
  await tap('atlasIn');await tap('brief:0');
  await ev('atlas23.offset=[19,-13];drawAtlas(last*.001)');
  const home=await map();
  await tap('enter219');await p.waitForFunction(()=>!!roadView219);
  await ev("window.mapDraws=0;const render=renderer.render.bind(renderer);renderer.render=(r,...args)=>{if(r===atlas23.view.root)window.mapDraws++;return render(r,...args)}");
  await back();await tap('tales');
  check(await ev('window.mapDraws>0&&!roadView219'),'Android backdrop after inn');
  await tap('close');assert.deepEqual(await map(),home);
  for(const pin of [true,false]){
   if(!pin)await tap('dismissWorld');
   const view=await map();
   for(const [tool,child,parent] of [
    ['tales','tales189:board','nine'],['tales','wake42','nine'],['tales','inquiry:0','nine'],['tales','legend','nine'],
    ['tales','vale:open','nine'],['sagas','sagaAtlas','sagaCrew'],['sagas','sagaCrew','sagaAtlas'],
    ['sagas','sagaList:0:contract','sagaAtlas'],['oaths','levels270','oathBrief:0'],['oaths','oathBrief:0','levels270'],
    ['trials','previewTrial15:0','previewTrial15:3']
   ]){
    await tap(tool);await tap(child);await back();
    const atParent=await p.locator('#modal [data-do="'+parent+'"]:visible').count()&&await ev('!!worldReturn');
    check(atParent,tool+' > '+child+' wrong Back, pin '+pin);
    if(await ev('!!worldReturn'))await tap('close');
    assert.deepEqual(await map(),view);
   }
   await tap('tales');await tap('tales189:board');await tap('tales189:read-0');await back();
   check(await ev('!!modal.querySelector(".caseGrid189")'),'case file Back');
   if(await ev('!!worldReturn'))await tap('close');
   assert.deepEqual(await map(),view);
  }
  for(const [width,height] of [[320,568],[360,740],[412,915],[568,320]]){
   await p.setViewportSize({width,height});
   const crew=p.locator('.atlasTools [data-do="sagaCrew"]');
   check(/Companions/.test(await crew.innerText()),'roster label '+width);
   check(await crew.evaluate(el=>[...el.parentNode.children].every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight>=44&&b.offsetWidth>=44)),'roster fit '+width);
   await tap('sagaCrew');await tap('close');
  }
  assert.deepEqual(failures,[]);console.log('PASS Android backdrop, World child Back, X, pin context and roster fit');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
