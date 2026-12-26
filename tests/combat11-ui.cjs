'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const server=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await p.evaluate('document.fonts.ready');
  await p.evaluate(async()=>{
   state.sound=true;await soundtrack.unlock();await soundtrack.status.loading;
   window.rival11=(id,room)=>{
    endLesson10();closePanel();cancelControls();state=fresh();state.chapter=10;state.sound=false;
    depart(state,id);const j=state.journey;
    j.room=room;j.nodes=current(j).nodes;current(j).seen=true;j.rune=j.tracked=true;
    const n=threat(j);j.x=n.x;j.z=n.z+1.9;n.rest=0;
    refresh();return {j,n};
   };
  });
  const alarms=await p.evaluate(async()=>{
   const {j,n}=rival11(3,'lair');
   state.sound=true;await soundtrack.unlock();
   const audio=soundtrack.status.context,old=audio.createStereoPanner;let count=0;
   const frame=()=>{soundtrack.foley(j,1);soundtrack.foley(j,1)};
   try{
    audio.createStereoPanner=function(){count++;return old.call(this)};
    windUp(j,n);frame();const a=count;
    windUp(j,n,true);frame();const b=count;
    state.sound=false;windUp(j,n);frame();
    return [a,b,count];
   }finally{audio.createStereoPanner=old}
  });
  assert.deepEqual(alarms,[1,2,2],'warning on both swings, never twice per swing or while muted');
  const handoff=await p.evaluate(()=>{
   const {j,n}=rival11(3,'lair');windUp(j,n);n.wind=.1;toggleRun41();tick(.05);
   modal.querySelector('[data-do="takeDodge11"]').click();
   tick(.05);tick(.05);
   hud.querySelector('.strike').click();
   return [n.wind,document.getElementById('toast').textContent];
  });
  assert.deepEqual(handoff,[0,'Backswing stopped'],'interrupt must not overlap damage and weapon popups');
  const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/combat11-'+name+'.png'})};
  const layouts=[[320,568],[360,780],[390,844],[568,320]];
  let cycles=0;
  for(const [width,height] of layouts){
   await p.setViewportSize({width,height});
   for(const left of [true,false]){
    const result=await p.evaluate(left=>{
     const {j,n}=rival11(2,'vault');
     heroKit(state).bar=[0,1,2,3];state.hero.skills=[0,1,2,3];refresh();fieldHUD();
     document.documentElement.classList.toggle('left43',left);
     document.documentElement.classList.toggle('contrast43',left);
     const nodes=[...hud.querySelectorAll('button,.stick')].filter(b=>b.getBoundingClientRect().width);
     const fail=[];
     for(const [i,b] of nodes.entries()){
      const r=b.getBoundingClientRect();
      if(!b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))fail.push(b.dataset.do||'stick');
      for(const other of nodes.slice(0,i)){
       const a=other.getBoundingClientRect();
       if(Math.min(r.right,a.right)>Math.max(r.left,a.left)&&Math.min(r.bottom,a.bottom)>Math.max(r.top,a.top))fail.push([b.dataset.do,other.dataset.do]);
      }
     }
     const boss=hud.querySelector('.bossAct41'),box=boss.getBoundingClientRect();
     const dispatch=(type,id,x=box.left+box.width/2)=>boss.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:id,bubbles:true,isPrimary:false,clientX:x,clientY:box.top+box.height/2}));
     for(let i=0;i<30;i++){
      windUp(j,n);n.wind*=.55;n.duel.cd=0;fieldHUD();
      dispatch('pointerdown',11);dispatch('pointercancel',11);
      if(!n.wind||secondary.size)fail.push('cancel');
      dispatch('pointerdown',12);dispatch('pointerup',12,0);
      if(!n.wind||secondary.size)fail.push('slip');
      dispatch('pointerdown',13);dispatch('pointerup',13);
      if(n.wind||!n.duel.cd||secondary.size)fail.push('react');
     }
     return fail;
    },left);
    assert.deepEqual(result,[],width+' left='+left+' '+JSON.stringify(result.slice(0,4)));cycles+=30;
   }
  }
  for(const [id,room] of [[1,'vault'],[2,'vault'],[3,'vault'],[3,'lair']]){
   await p.setViewportSize({width:360,height:780});
   const name=await p.evaluate(([id,room])=>{
    const {j,n}=rival11(id,room);toggleRun41();gatherTick(j,.05);return bossKind41(j,n);
   },[id,room]);
   assert.equal(await p.locator('.lessonCard10 .plan11').count(),1,name);
   await photo(name+'-entry');
   await p.locator('.rivalReady41 .cta.primary').tap();
   await p.waitForFunction(()=>hud.querySelector('.bossAct41.ready'));
   await photo(name+'-tell');
   await p.locator('.bossAct41').tap();
   assert(await p.evaluate('threat(state.journey).duel.cd>0'),name);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS two-hit audio, 4 boss handoffs and counters, '+cycles+' cancel, slip and committed counter groups');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
