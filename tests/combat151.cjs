'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 const shot=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/combat151-'+tag+'.png'})};
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 const start='closePanel();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,7,1);refresh()';
 await ev('document.fonts.ready');await ev(start);
 const check=async(name,test)=>{try{await test();console.log('OK',name)}catch(e){console.error('FAIL',name,e.message);process.exitCode=1}};
 await check('Direct skills, locked mount and fighting style',async()=>{
  assert.equal(await p.locator('.skills151:visible').count(),1);
  await tap('hr:skills151');
  assert.equal(await p.locator('.skillBook151 .order5:visible').count(),6);
  assert(await p.locator('[data-do="hr:order5:ride"]').isDisabled());
  assert.match(await p.locator('[data-do="hr:order5:ride"]').innerText(),/Needs stable/);
  assert(await ev("Array.from(modal.querySelectorAll('.order5')).every(b=>b.scrollWidth<=b.clientWidth)"),'order overflow');
  assert.equal(await p.locator('.skillBook151 .duty8:visible').count(),0);
  assert.match(await p.locator('.mastery151').innerText(),/0\/3/);
  await shot(360);
  await p.locator('.school7 summary').tap();
  await p.locator('[data-school7="choose:0"]').tap();
  assert.equal(await ev('selected7(state)'),0);
  await tap('hr:order5:brace');
  assert(await ev('modal.hidden&&tactics5(state.journey).brace>0&&checkSave(state)'));
 });
 await check('Telegraph, stamina, cooldown, counter and stale touches',async()=>{
  await ev(start);
  const checks=await p.evaluate(()=>{
   const j=state.journey;
   heroKit(state).bar=[0,1,-1,-1];screen();
   const foe={x:j.x+.12,z:j.z,t:'wolf',wind:.4,range:4};
   j.nodes=[foe];j.stamina=42;
   const cue=()=>{heroVitals(state);return Array.from(document.querySelectorAll('.answer151')).map(b=>b.dataset.do)};
   const shown=()=>document.querySelector('.guard151')?.getBoundingClientRect().width>0;
   const data=[cue(),shown()];
   foe.range=.05;data.push(cue(),shown());
   heroAction('hr:guard151');data.push(j.stamina);
   foe.range=4;j.stamina=14;cue();data.push(shown());
   j.stamina=42;j.heroCD=[2,0];data.push(cue(),!!document.querySelector('.hrArt').style.getPropertyValue('--cool151'));
   heroAction('hr:guard151');heroAction('hr:guard151');data.push(j.stamina);
   j.heroCD=[0,0];data.push(cue());
   foe.wind=0;foe.open=1;j.heroCD=[0,0];data.push(cue());j.stamina=28;data.push(cue(),shown());
   return data;
  });
  assert.deepEqual(checks,[['hr:cast:0'],true,[],false,42,false,[],true,27,[],[],['hr:cast:1'],false]);
 });
 await check('Brace by touch in a real hunt',async()=>{
  await ev("closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,0);const j=state.journey;j.room='lair';j.nodes=current(j).nodes;current(j).seen=true;j.rune=j.tracked=true;const n=threat(j);j.x=n.x;j.z=n.z+1.2;n.rest=0;windUp(j,n);n.wind=1.5;refresh()");
  await p.locator('.guard151:visible').waitFor();
  await shot('brace');await tap('hr:guard151');
  assert(await ev("modal.hidden&&state.journey.battle5?.brace>0&&checkSave(state)"));
 });
 await check('Safe rehearsal, interruption and real bind',async()=>{
  await p.setViewportSize({width:320,height:568});
  await ev("closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,0);const j=state.journey;j.room='cache';j.nodes=current(j).nodes;current(j).seen=true;const n=j.nodes.find(n=>n.t==='chest');j.x=n.x;j.z=n.z;n.reserve='wood';n.pins={target:74,angle:0,wear:22,reinforced:false};refresh();lockPanel(n)");
  await tap('pickLock');
  assert.equal(await p.locator('#tryPick151:visible').count(),1);
  const shaft=()=>p.locator('#tumblerPick path').first().getAttribute('d');
  await p.locator('#tryPick151').tap();
  assert.match(await shaft(),/Q/);await shot(320);
  assert.match(await p.locator('#pinTool').innerText(),/22% wear/);
  await ev('releaseLock()');
  assert.doesNotMatch(await shaft(),/Q/);
  assert.equal(await ev("state.journey.nodes.find(n=>n.t==='chest').pins.wear"),22);
  await p.locator('#tryPick151').tap();await p.locator('#turnLock').tap();
  assert.doesNotMatch(await shaft(),/Q/);
  await p.locator('#turnLock').focus();await p.keyboard.down('Enter');
  await p.waitForSelector('.pickBench.binding');
  assert.match(await shaft(),/Q/);await p.keyboard.up('Enter');
  assert.doesNotMatch(await shaft(),/Q/);
  assert(await ev("state.journey.nodes.find(n=>n.t==='chest').pins.wear>22"));
 });
 await check('Both hands, small landscape and portrait layouts with incoming hit',async()=>{
  await ev(start);
  const problems=new Set();
  for(const [width,height] of [[320,480],[320,568],[360,740],[390,844],[640,320],[568,320],[512,256],[844,390]]){
   await p.setViewportSize({width,height});
   const issues=await p.evaluate(()=>{
    const issues=[];
    for(const aid of [true,false])for(const size of [0,1,2])for(const left of [false,true]){
     heroKit(state).bar=[0,1,2,3];screen();
     ensureShell9(state).scale=size;state.motion6=aid;state.access43={large:aid,contrast:aid,left};applyAccess43();
     planVitals5(state,{wind:1});
     if(!hud.querySelector('.guard151'))issues.push([size,left,'missing brace']);
     for(const q of hud.querySelectorAll('.skills151,.guard151')){
      const r=q.getBoundingClientRect();
      if(r.width<44||r.height<44||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)issues.push([size,left,q.className,'edge']);
      for(const b of hud.querySelectorAll('button,.stick')){
       const s=b.getBoundingClientRect();
       if(q!==b&&Math.min(r.bottom,s.bottom)>Math.max(r.top,s.top)&&Math.min(r.right,s.right)>Math.max(r.left,s.left))issues.push([size,left,q.classList[0],b.classList[0],r.left,r.top,s.left,s.top,s.width,s.height]);
      }
     }
    }
    return issues;
   });
   for(const i of issues)problems.add(width+' '+i.join(','));
   if([568,512].includes(width))await shot(width);
   await ev("state.access43={large:true,contrast:true,left:true};applyAccess43();heroAction('hr:skills151')");
   assert(await ev("Array.from(modal.querySelectorAll('.order5')).every(b=>b.scrollWidth<=b.clientWidth)"),'order overflow at '+width);
   await ev('closePanel()');
  }
  assert.equal(problems.size,0,[...problems].join('\n'));
 });
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
