'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const ev=a=>p.evaluate(a);
  await ev("state=fresh();state.chapter=1;state.sound=false;refresh();worldAtlas();atlasPreview('zone:0')");
  const sheet=await p.locator('.cvChart').innerText();
  assert.equal((sheet.match(/defeat the pack leader/gi)||[]).length,1,sheet);
  assert.match(sheet,/steel/i);
  await ev("dismissWorldSheet();state.chapter=2;state.trackedQuest='pale';worldAtlas();atlasPreview('zone:0')");
  assert.match(await p.locator('.worldSheet').innerText(),/Pale King/i);
  await ev("closePanel();depart(state,0);refresh();fieldHUD()");
  const result=await ev(`(()=>{
   const j=state.journey,act=hud.querySelector('.strike'),a=j.nodes[0],n=j.nodes[1];
   Object.assign(j,{x:a.x,z:a.z});fieldHUD();
   const r=act.getBoundingClientRect(),params={clientX:r.x+r.width/2,clientY:r.y+r.height/2,pointerId:42,pointerType:'touch',bubbles:true,isPrimary:true};
   act.dispatchEvent(new PointerEvent('pointerdown',params));
   Object.assign(j,{x:n.x,z:n.z});fieldHUD();
   act.dispatchEvent(new PointerEvent('pointerup',params));
   act.dispatchEvent(new PointerEvent('click',{...params,detail:1}));
   return !a.done&&!n.done&&!goal;
  })()`);
  assert(result,'release harvested a different resource');
  await ev('homecoming(false)');
  assert.match(await p.locator('.card').innerText(),/Pale King/i);
  for(const [width,height] of [[360,780],[320,568],[390,844],[640,320]]){
   await p.setViewportSize({width,height});
   for(const page of ['catalog','learn']){
    const small=await ev(`(()=>{closePanel();action('${page}');return [...modal.querySelectorAll('.craftTools button,.craftResult ~ button,.dvCard button,.headrow button,.studyTabs button,[data-do^="learn:"],[data-do^="studyZoom:"]')].filter(el=>{const r=el.getBoundingClientRect();return r.width*r.height>0&&Math.min(r.width,r.height)<47.99}).map(el=>el.dataset.do)})()`);
    assert.deepEqual(small,[],width+' '+page+' '+small);
   }
  }
  const tide=await ev(`(()=>{
   state=fresh();state.chapter=10;state.sound=false;state.mysteries7=riverBlank7();
   const a=state.mysteries7;a.origins[0]=1;a.answers[0]=2;a.returns[0]=1;state.story10={leg:1,clues:3};
   startExpanse(state,1,1);const j=state.journey;Object.assign(j,wellSites10(j).gate,{clock:7.95});j.well10.cargo=2;refresh();
   const act=hud.querySelector('.strike'),r=act.getBoundingClientRect(),params={clientX:r.x+r.width/2,clientY:r.y+r.height/2,pointerId:40,pointerType:'touch',bubbles:true,isPrimary:true};
   act.dispatchEvent(new PointerEvent('pointerdown',params));const before=act.textContent;
   j.clock=8.02;fieldHUD();const after=act.textContent;
   act.dispatchEvent(new PointerEvent('pointerup',params));act.dispatchEvent(new PointerEvent('click',{...params,detail:1}));
   return [before,after,j.well10.cargo];
  })()`);
  assert.deepEqual(tide,['High tide','Drain',2]);
  assert.deepEqual(errors,[]);console.log('PASS trip intent, mismatched release, receipt, management targets across four layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
