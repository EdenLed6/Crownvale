'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(6500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:require('path').join(process.env.TEMP,'cv10-'+name+'.png')})};
  const resume=async()=>{
   await p.reload();
   const close=p.locator('#modal:not([hidden]) button[data-do="close"]').first();
   if(await close.isVisible())await close.tap();
   assert(await p.evaluate('modal.hidden'));
  };
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  for(const side of [1,2]){
   await p.setViewportSize(side===1?{width:360,height:780}:{width:320,height:568});
   await p.evaluate(side=>{
    closePanel();state=fresh();state.sound=false;state.chapter=10;
    state.mysteries7=riverBlank7();
    const a=state.mysteries7;
    a.origins[0]=side-1;a.answers[0]=side;a.returns[0]=1;
    recenter();refresh();
   },side);
   assert(await p.evaluate(()=>wellScene10.group.visible&&!!wellScene10.wheel===(state.mysteries7.answers[0]===2)));
   assert(await p.evaluate(()=>state.town.every(b=>dist(b,wellScene10.site)>=(b.t==='keep'?3.9:2.6))),'story building obstructs an existing door');
   await shot('town'+side);
   await p.evaluate(()=>action('build'));
   await p.waitForFunction(()=>!wellScene10.group.visible);
   await p.evaluate(()=>{window.gameBack();questPanel()});
   assert(await p.evaluate('!townEditor&&wellScene10.group.visible'));
   const open=p.locator('.river7>summary');
   if(!await p.locator('.river7').evaluate(e=>e.open))await open.tap();
   await p.locator('.wellNotes10>summary').tap();
   await p.locator('.wellNotes10 details summary').tap();
   await p.locator('.wellNotes10').evaluate(el=>el.scrollIntoView({block:'center'}));
   assert(await p.evaluate('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
   await shot('notes'+side);
   await p.evaluate(side=>{
    closePanel();
    const random=Math.random;Math.random=()=>.753;
    try{startExpanse(state,side-1,1)}finally{Math.random=random}
    refresh();
   },side);
   const at=async(key,verb)=>{
    const label=await p.evaluate(k=>{
     const j=state.journey,p=wellSites10(j)[k];
     Object.assign(j,{x:p.x,z:p.z+1.65});if(k==='gate')j.clock=0;
     recenter(j.x,j.z);surveyField(j);fieldHUD();
     return hud.querySelector('.strike').dataset.mode;
    },key);
    assert.equal(label,verb);
    await shot(key+side);
    await p.locator('.strike').tap();
    assert(await p.evaluate('checkSave(state)'));
   };
   await at('sacks','Inspect');
   await resume();assert(await p.evaluate('state.story10.clues===1'));
   await at('wheel','Listen');
   assert(await p.evaluate('state.story10.leg===1'));
   await p.evaluate(()=>{
    const i=state.journey.expanse;state.journey=null;
    const random=Math.random;Math.random=()=>.753;
    try{startExpanse(state,i,1)}finally{Math.random=random}
    refresh();
   });
   await at('load','Carry');
   await p.evaluate(()=>{const j=state.journey;for(const n of j.nodes){if(enemy(n)&&!n.role){n.done=true;n.hp=0}}});
   await at('gate',side===1?'Unseal':'Drain');
   await resume();
   assert(await p.evaluate('state.journey.well10.open&&state.journey.well10.cargo===1'));
   await shot('open'+side);
  }
  assert.deepEqual(errors,[]);console.log('PASS town edit visibility, field actions and reload across 2 verdicts, 2 touch layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
