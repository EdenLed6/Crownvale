'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  p.setDefaultTimeout(4000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap(),doTap=a=>tap('[data-do="'+a+'"]');
  const shot=async n=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.resolve(process.env.CV_SHOTS,'town239-'+n+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  for(const [width,height] of [[360,740],[320,568],[640,360],[412,915]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();state=initJobs16(fresh());state.sound=false;refresh()");
   assert.equal(await ev("hud.querySelector('.quest .plan239')?.dataset.site"),'mill','match physical building to first goal');
   await shot('home'+width);
   await ev("state.gold=4;screen()");
   const stock="JSON.stringify([state.wood,state.gold,state.stone,state.domain.known,state.domain.ink])",before=await ev(stock);
   for(const [action,k] of [['catalog','wood'],['learn','ink']]){
    await doTap(action);
    const item='[data-material239="'+k+'"]';
    assert.equal(await p.locator(item).count(),1);
    if(k==='wood'&&width===360)assert(await ev("modal.querySelector('.craftCosts').getBoundingClientRect().bottom<=modal.querySelector('.craftBody10').getBoundingClientRect().bottom+1"),'visible even short on gold');
    if(k==='ink')assert.equal(await ev("modal.querySelector('.effect239').dataset.change"),'0:1');
    await shot(action+width);
    await tap(item);
    const panel=p.locator('.supply239');
    assert((await panel.innerText()).includes(k==='wood'?'Sawmill':'Frontier'));
    assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().bottom<=innerHeight+1));
    await shot(k+width);
    await ev('gameBack()');
    assert.equal(await panel.count(),0);
    assert(await ev('document.activeElement.matches('+JSON.stringify(item)+')'));
    await tap(item);
    await tap('.supply239 button');
    assert.equal(await ev(stock),before);
    await ev('gameBack()');
   }
   if(width===360){
    await tap('.startWork229');
    const star=p.locator('.station [data-material239="steel"]');
    assert.equal(await star.count(),1,'upgrade source stays in place');
    assert.equal(await p.locator('.rankPreview91[data-level="2"]').count(),1);
    await star.tap();
    assert.match(await p.locator('.supply239').innerText(),/Briarwood/);
    await ev('gameBack()');
    assert(await ev("document.activeElement.dataset.material239==='steel'"));
    await ev('gameBack()');
    const craft=p.locator('.cityServices [data-do=catalog]');
    await craft.hover();
    await p.mouse.down();
    await p.waitForFunction(()=>document.querySelector('#toast.on')?.textContent.includes('Compare gear'));
    await p.mouse.up();
    assert(await ev('modal.hidden'));
    await doTap('realm');await doTap('bonds13:open');await doTap('bonds13:lead-0');await doTap('bonds13:view-1');
    assert.match(await p.locator('[data-do="bonds13:lead-1"]').innerText(),/Replace Kit/i);
    await ev('gameBack();closePanel()');
    assert.equal(await ev("(()=>{const v=freshCourt219();return (courtPreview239(v,0,1,0).match(/<i>/g)||[]).length})()"),4);
    for(const a of ['build','plan:mill','put','doneBuild'])await doTap(a);
    assert(await p.locator('.siteClock239').isVisible());
    await shot('building');
    await tap('.siteClock239');
    assert(await p.locator('[data-task16]').count());
    await ev('gameBack()');
    await ev("state.town[1].at-=360000;screen()");
    const prev=await ev('state.food');
    await doTap('all');
    assert((await ev('state.food'))>prev);
    assert(await p.locator('.flight239').count());
    await ev("state.motion6=true;state.town[1].at-=360000;screen()");
    await doTap('all');
    assert.equal(await ev("document.querySelectorAll('.flight239').length"),0);
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS town239 goal, project, production, accessible source previews and research at four sizes');
 }finally{await browser.close()}
})()
