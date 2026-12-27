'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
 p.setDefaultTimeout(4200);
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));
 const ev=s=>p.evaluate(s),tap=sel=>p.locator(sel+':visible').first().tap();
 const shot=async k=>{if(process.env.SHOTS161)await p.screenshot({path:path.join(process.env.SHOTS161,'journal-'+k+'.png')})};
 await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
 await ev('document.fonts.ready');
 await tap('[data-do=quest]');
 assert.equal(await p.locator('[data-tab161]').count(),3,'Journal has Active, Available and Completed tabs');
 assert.equal(await p.locator('.folio .sideQuests:visible').count(),0,'New offers are mixed into Active');
 await shot('start');
 await tap('[data-tab161=available]');await shot('available');
 await tap('[data-track=moon]');
 assert.equal(await ev('activeQuest(state).key'),'moon');
 await tap('[data-tab161=active]');await shot('tracked');
 await p.reload();assert.equal(await ev('activeQuest(state).key'),'moon');
 await ev('state.chapter=2;screen();questPanel()');
 const f=await ev(`(()=>{
 const s=state;
 if(!toggleJob41(s,'job0-0-0')||!toggleJob41(s,'job0-2-0',true)||!toggleJob41(s,'pale',true)||!toggleJob41(s,'case0',true))throw Error('Pin rejected');
 if(toggleJob41(s,'case1',true))throw Error('Fourth pin');
 if(!toggleJob41(s,'main'))throw Error('Switch primary');
 save();return [checkSave(s),guides41(s).length,acceptedGuides161(s).map(g=>g.key)];
 })()`);
 assert.deepEqual(f.slice(0,2),[true,4]);assert(f[2].includes('moon')&&f[2].includes('job0-0-0'));
 await p.reload();
 assert(await ev('acceptedGuides161(state).some(g=>g.key==="job0-0-0")'));
 await tap('[data-do=quest]');await shot('full');
 assert(await ev('Array.from(modal.querySelectorAll(".pinStrip41 [data-focus161]")).every(b=>b.clientWidth>125&&b.clientHeight<=70)'), 'Pins must read across on mobile');
 await tap('[data-tab161=available]');await shot('offers');
 await tap('[data-tab161=completed]');await shot('completed');
 assert.equal(await p.locator('.folio .jobRow41:visible').count(),0,'Completed tab contains an active quest');
 assert.match(await p.locator('.folio').innerText(),/Timber for the Crown/);
 assert(await ev(`(()=>{
 const s=structuredClone(state);depart(s,0);s.journey.kills=2;s.journey.tracked=true;
 updateJobs41(s);const xp=s.xp;updateJobs41(s);
 if(xp!==s.xp||s.jobs41.done.length!==2||!checkSave(s))return false;
 s.journey=null;return !toggleJob41(s,'job0-0-0')&&checkSave(s);
 })()`));
 assert(await ev(`[null,{},['bogus'],['pale','pale'],['job11-0-0'],['job0-0-2']].every(accepted=>!checkSave({...state,jobs41:{...state.jobs41,accepted}}))`));
 assert(await ev(`(()=>{const s=fresh();s.chapter=2;s.trackedQuest='case0';s.jobs41={pins:['main','pale'],done:[]};s.inquiries=[{choice:0,mask:63,room:0},{choice:0,mask:0,room:0},{choice:0,mask:0,room:0}];s.inquiries[0].choice=1;updateJobs41(s);return s.trackedQuest==='main'&&!s.jobs41.pins.includes('main')&&checkSave(s)})()`));
 assert(await ev(`(()=>{
 const s=fresh();s.chapter=10;s.town[0].l=12;
 for(let r=0;r<4;r++)Object.assign(s.saga.books[r],{story:8,choice:1});
 return toggleJob41(s,'job0-2-0')&&toggleJob41(s,'main')&&!toggleJob41(s,'job4-2-0');
 })()`),'One search cannot pay twice after switching focus');
 for(const [width,height] of [[320,568],[360,780],[568,320],[640,360]]){
  await p.setViewportSize({width,height});
  for(const tab of ['active','available','completed']){
   await tap('[data-tab161='+tab+']');
   assert(await ev('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'),width+' '+tab);
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS journal tabs, primary + three pins, saved background order credit, promotion, ledger, 12 phone layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
