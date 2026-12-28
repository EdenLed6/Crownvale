'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  p.setDefaultTimeout(4300);
  const errors=[],ev=x=>p.evaluate(x),tap=k=>p.locator('.cvChart [data-do="'+k+'"]:visible').first().tap();
  p.on('pageerror',e=>errors.push(e.message));
  const shot=async name=>{if(process.env.CV_SHOTS)await p.screenshot({path:path.resolve(process.env.CV_SHOTS,'field25-'+name+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const setup="closePanel();state=fresh();state.sound=false;state.chapter=2;";
  await ev(setup+"toggleJob41(state,'pale');toggleJob41(state,'job0-0-0');refresh();worldAtlas()");
  await tap('quests175');await tap('show175:pale');
  assert.equal(await ev("modal.querySelector('.focus175 .mark175').dataset.emblem239"),'wolf','Focused secondary quest should get its own emblem');
  assert.equal(await ev("state.trackedQuest"),'job0-0-0');
  await shot('secondary');await tap('brief:0');
  assert.equal(await ev("modal.querySelector('.worldSheet .selected250')?.dataset.do"),'wolf11');
  assert.equal(await ev("modal.querySelector('.go229[data-credit229=yes]').dataset.do"),'zone:0');
  await shot('split');
  await ev(setup+"state.chapter=10;state.works13=blankWorks13();state.works13.levels.fill(1,0,4);state.works13.focus=-1;state.watch13={turn:0,side:1};worldAtlas('lands');mapBook175()");
  await tap('show175:watch-land-10');await tap('country:10');
  assert.equal(await p.locator('[data-do=venture].selected250').count(),1);
  await tap('risk:1');
  assert.equal(await p.locator('[data-do=venture].selected250').count(),0,'a blocked survey must lose the highlight');
  await ev(setup+"refresh();worldAtlas()");
  await tap('quests175');await tap('filter175:available');
  await tap('show175:job0-0-0');await tap('brief:0');
  assert.equal(await ev("modal.querySelector('.worldSheet .selected250').dataset.do"),'take179:job0-0-0');
  await tap('dismissWorld');await tap('quests175');await tap('show175:lantern250');await tap('brief:0');
  assert.equal(await ev("modal.querySelector('.worldSheet .selected250').dataset.do"),'enter219');
  assert.equal(await ev("!!state.places219"),false);
  await shot('lantern');
  await ev(setup+"state.explorations={wood:1,coast:1,dunes:1};refresh();worldAtlas('wild')");
  await tap('quests175');await tap('show175:skill250_coast');await tap('wildBrief:coast');
  assert.equal(await ev("modal.querySelector('.worldSheet .selected250').dataset.do"),'wild:coast');
  for(const [width,height] of [[320,568],[390,844],[740,360]]){
   await p.setViewportSize({width,height});
   await shot('coast'+width);
   assert(await ev("(()=>{const r=modal.querySelector('.selected250').getBoundingClientRect();return r.x>=0&&r.y>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1})()"));
  }
  const skills=await ev(`(()=>{
   const reports=[];
   for(const k of wildKeys){
    for(const earn of [false,true]){
     closePanel();state=fresh();state.chapter=4;state.sound=false;state.explorations={[k]:1};
     const s=state;
     startWild(s,k);
     const j=s.journey,visit=n=>{j.x=n.x;j.z=n.z;updateWild(j,.1)},take=n=>{visit(n);wildUse(s,n)};
     if(!checkSave(JSON.parse(JSON.stringify(s))))throw Error(k+' invalid opening');
     if(k==='wood'){
      if(!earn)findNode(j,'wood').done=true;
      allNodes(j,'wisp').forEach(take);
      const stag=findNode(j,'stag');
      for(let i=0;i<90;i++)visit(stag);
      take(findNode(j,'treeheart'));
     }else if(k==='coast'){
      allNodes(j,'beacon').forEach(take);take(findNode(j,'wreck'));
      if(earn)for(let i=0;i<100;i++)visit(findNode(j,'lit'));
      for(let i=0;i<100;i++)visit(findNode(j,'landing'));
      take(findNode(j,'landing'));
     }else{
      const read=()=>allNodes(j,'obelisk').forEach(take);
      if(earn)read();
      allNodes(j,'relic').forEach(take);
      if(!earn)read();
      visit(findNode(j,'orrery'));j.code=j.pattern.map(i=>skyHue.indexOf(allNodes(j,'obelisk')[i].hue));alignSky(s);
     }
     if(!j.cleared||!checkSave(JSON.parse(JSON.stringify(s)))||finishWild(s))throw Error('invalid completion '+k);
     reports.push([k,earn,!!s.boons250]);
     s.journey=null;const saved=JSON.parse(JSON.stringify(s));startWild(saved,k);
     const next=saved.journey;
     if(!checkSave(saved)||Math.abs(sight(next)-baseSight250(next)-(earn?1.5:0))>.0001)throw Error(k+' missing sight bonus');
     next.skill250='forged';
     if(checkSave(saved))throw Error('bad quest flag admitted');
     startWild(s,k,true);
     if(s.journey.skill250||!checkSave(s))throw Error('challenge leaked into hunt');
    }
   }
   return reports;
  })()`);
  assert.equal(skills.length,6);
  for(const [key,want,received] of skills)assert.equal(received,want,key);
  assert(await ev("!checkSave({...fresh(),boons250:8})&&!checkSave({...fresh(),boons250:1})"));
  await ev(setup+"state.explorations={wood:1};startWild(state,'wood');refresh();wildMap()");
  assert.match(await p.locator('.skill250').innerText(),/Leave every tree/);
  assert(await ev("(()=>{const s=fresh();s.explorations={wood:1};startWild(s,'wood');const k=findNode(s.journey,'wood');useSupplies(s,s.journey,k);s.journey=null;startWild(s,'wood');return wildSkillState250(s.journey)==='keep'})()"),'pre-harvested timber is not this run');
  await p.setViewportSize({width:360,height:740});
  await ev(setup+"state.explorations={coast:2,dunes:1,wood:1};state.boons250=2;refresh();questPanel()");
  await p.locator('.skills250 summary').tap();
  assert.equal(await p.locator('.skills250 .skill250').count(),2);
  await p.locator('.skills250 .skill250').last().scrollIntoViewIfNeeded();
  await shot('journal');
  await p.locator('[data-tab161=completed]').tap();
  assert.match(await p.locator('.receipts161').innerText(),/Warm the castaway/);
  await ev("gameBack();worldAtlas('wild');mapBook175()");
  await p.locator('[data-id175=skill250_dunes]').scrollIntoViewIfNeeded();
  await shot('book');
  assert.deepEqual(errors,[]);
  console.log('PASS secondary quest route, split credit, location activity and wild challenge');
 }finally{await b.close()}
})()
