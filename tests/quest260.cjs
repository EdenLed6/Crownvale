'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  const ev=s=>p.evaluate(s),tap=s=>p.locator(s+':visible').first().tap();
  const shot=async key=>{if(process.env.SHOTS260)await p.screenshot({path:path.join(process.env.SHOTS260,key+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await tap('[data-do=quest]');await shot('campaign');
  await tap('[data-tab161=available]');await shot('choices');
  await tap('[data-track=case0]');await shot('case');
  assert.equal(await p.locator('.folio [aria-current=step]').count(),1,'One next step');
  const check=async key=>{
   const g=await ev('objective260(state)');
   assert.equal(g.key,key);
   const card=await p.locator('.folio [aria-current=step]').innerText();
   for(const t of [g.action,g.where,g.progress,g.reward])if(t)assert(card.includes(t),t+' missing from '+card);
   assert.equal(await p.locator('.folio [data-objective260]:visible').count(),1);
   assert.equal(await p.locator('.folio [data-objective260]').getAttribute('data-objective260'),key);
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'));
  };
  await check('case0');
  await tap('[data-do=close]');
  assert.match(await p.locator('#hud .quest').innerText(),/Hearth Inn/);
  await p.reload();await tap('[data-do=quest]');await check('case0');
  await tap('[data-track=main]');await check('main');
  await tap('[data-tab161=completed]');
  assert.equal(await p.locator('.folio [aria-current=step]:visible').count(),0);
  for(const [w,h] of [[320,568],[640,360]]){
   await p.setViewportSize({width:w,height:h});
   await ev("state=fresh();state.chapter=2;toggleJob41(state,'pale');toggleJob41(state,'case0',true);screen();questPanel()");
   await check('pale');await shot('wolf'+w);
   const chapter=await ev("questGuide(state,'main').progress");
   assert((await p.locator('[data-entry161=main] .trackChoice').innerText()).includes(chapter),'Campaign count must agree with map when a side quest is tracked');
   await tap('[data-focus161=case0]');await check('case0');
   await ev('state.inquiries=[{mask:63,room:0,choice:0}];screen();questPanel()');
   assert.match(await p.locator('.questNote').innerText(),/deduction/i);
   await ev("closePanel();action('travel');mapBook175()");
   const top=p.locator('.questRows175 [aria-current=step]');
   assert.equal(await top.count(),1);
   assert.match(await top.innerText(),/deduction/i);
   assert.equal(await top.getAttribute('data-id175'),'case0');
   await ev("closePanel()");
  }
  await ev('state=fresh();state.chapter=1;state.alpha=true;screen();questPanel()');
  assert.match(await p.locator('.folio [aria-current=step]').innerText(),/Claim reward/);
  assert.equal(await p.locator('.folio [data-do=claim]:visible').count(),1);
  assert.deepEqual(errors,[]);console.log('PASS primary objective, case, hunt, pins, save, deduction, campaign claim and phone layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
