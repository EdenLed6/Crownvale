'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}}),errors=[];
  p.setDefaultTimeout(4500);
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await p.evaluate(()=>document.fonts.ready);
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s).first().tap(),act=a=>tap('[data-do="'+a+'"]');
  const shot=async n=>{if(process.env.LATE24)await p.screenshot({path:path.resolve(process.env.LATE24,n+'.png')})};
  const fresh='closePanel();state=fresh();state.sound=false;refresh();';
  const court="courtReturn219(state,{cleared:true,hp:10,expanse:0,wild:'expanse'},true);courtPanel219()";
  const inside=async selector=>p.locator(selector).first().evaluate(e=>{const r=e.getBoundingClientRect(),c=e.closest('.card').getBoundingClientRect();return r.height>=44&&r.top>=c.top&&r.bottom<=c.bottom+1});
  const fit=async()=>assert(await ev("modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1"),'card overflow');
  for(const [width,height] of [[320,568],[390,844],[568,320],[412,915]]){
   await p.setViewportSize({width,height});
   await ev(fresh+'worksBoard13(0)');
   if(height>=568)assert(await inside('[data-do="works13:take-0"]'),'First survey action must fit on screen at '+width);
   await fit();
   await shot('late24-work'+width);
   await tap('.costs240 summary');assert.match(await p.locator('.costs240').innerText(),/Sawmill/);
   await act('works13:take-0');assert.equal(await ev('state.works13.focus'),0);
   assert.equal(await p.locator('.steps240 [aria-current]').innerText(),'Survey','tracking does not complete the survey');
   await act('works13:pick-1');await act('works13:take-1');await act('keep15');
   assert.equal(await ev('state.works13.focus'),0);
   await ev(fresh+'state.works13=blankWorks13();state.works13.proof=1;worksBoard13(0)');
   assert(await p.locator('.costs240').evaluate(e=>e.open));
   assert.equal(await p.locator('.steps240 li:nth-child(-n+2) i svg path').count(),2,'completed stages have visible ticks');
   if(width===320){
    await shot('late24-plan');
    assert(await inside('[data-do="works13:build-0"]'),'first build button clipped');
   }
   assert(await p.locator('[data-do="works13:build-0"]').isDisabled());
   await ev(fresh+'state.gold=0;'+court);
   await tap('.ruling219 button:first-of-type');
   assert(await p.locator('.confirm219').isDisabled());
   assert.match(await p.locator('.confirm219').innerText(),/Need 4 gold/);
   assert.equal(await ev('state.court219.history.length'),0);
   assert(await ev("modal.querySelector('.ruling219').nextElementSibling.querySelectorAll('span').length===2"));
   if(width===320)await shot('late24-insufficient');
   await tap('.reset240');
   assert.equal(await p.locator('.confirm219').count(),0);
   await tap('.ruling219 button:nth-of-type(2)');await fit();
   if(width===320)await shot('late24-court');
   await tap('.confirm219');assert.equal(await ev('state.gold'),3);
   await ev(fresh+'bonds13(0)');await fit();
   if(height>=568)assert(await inside('[data-do="bonds13:lead-0"]'));
   if(width===320)await shot('late24-companion');
   await tap('.tale240 summary');assert.match(await p.locator('.tale240').innerText(),/cask/i);
   await act('bonds13:lead-0');assert.equal(await ev('state.bonds13.lead'),0);
   await act('bonds13:rest-0');assert.equal(await ev('state.bonds13.lead'),-1);
   await ev(fresh+"management(stationIndex('market'))");await tap('.guild219 summary');await fit();
   assert(await p.locator('.guildNeed239 svg').evaluate(e=>e.getBoundingClientRect().width<=32),'oversized product illustration');
   await act('citizen190:g-0-send');
   assert.equal(await ev('state.guild219.rows[0].raw'),1);
   await tap('.forecast240 summary');
   assert.match(await p.locator('.forecast240').innerText(),/Flour/);
   assert.equal(await ev('state.guild219.rows[0].raw'),1,'preview cannot consume stock');
   if(width===320)await shot('late24-guild');
   await tap('.forecast240 summary');
   await act('citizen190:g-1-tab');
   assert.match(await p.locator('.status219').innerText(),/Build/);
  }
  console.log('PASS Great works, court affordability and cancellation, companion selection and guild projections in four layouts');
  await ev(fresh+court);
  const first=p.locator('.ruling219 button').first();
  await first.hover();await first.focus();await p.keyboard.press('Enter');assert(await p.locator('.reset240').evaluate(e=>document.activeElement===e));
  await p.keyboard.press('Space');assert.equal(await ev("state.court219.history.length"),0);
  await tap('.lands240 summary');
  assert(await p.locator('.houses219').isVisible());await ev('gameBack()');
  assert(await ev('modal.hidden'));
  await ev(fresh+'worksBoard13(0)');
  const notes=p.locator('.costs240 summary');
  await notes.hover();await notes.focus();await p.keyboard.press('Enter');assert(await p.locator('.costs240').evaluate(e=>e.open));
  await ev('gameBack()');
  assert(await ev('modal.hidden'));
  for(const [width,height] of [[320,568],[390,844],[568,320],[412,915]]){
    await p.setViewportSize({width,height});
    const failures=await ev(()=>{
     const fails=[];
     for(let i=0;i<20;i++)for(const level of [0,2,3]){
      state.works13=blankWorks13();state.works13.levels.fill(2);state.works13.levels[i]=level;
      if(level===2)state.works13.proof=1<<i;
      worksBoard13(i);
      const box=modal.querySelector('.guild13');
      if(box.scrollWidth>box.clientWidth+1)fails.push([i,level]);
     }
     return fails;
    });
    assert.deepEqual(failures,[],String(width)+'px jobs');
    console.log('PASS',width,'60 work states');
  }
  console.log('PASS keyboard, hover, Back and cancellation');
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
