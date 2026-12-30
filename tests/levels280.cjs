'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  const snap=async name=>{if(process.env.WORLD280_DIR)await p.screenshot({path:require('node:path').join(process.env.WORLD280_DIR,name+'.png')})};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev("state=fresh();state.chapter=10;state.sound=false;screen();action('travel')");
  assert.deepEqual(await ev("Array.from(modal.querySelectorAll('.atlasTools button'),b=>b.dataset.do)"),['tales','sagas','oaths','steel','sagaCrew','trials'],'Restore map controls');
  for(const [width,height] of [[320,568],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   const hidden=await ev(`Array.from(modal.querySelectorAll('.atlasTools button')).filter(b=>{
    const r=b.getBoundingClientRect();return r.width<44||!b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
   }).map(b=>b.dataset.do)`);
   assert.deepEqual(hidden,[],'Map controls at '+width);
   await snap('world'+width);
  }
  await tap('brief:0');await snap('briarwood');
  assert.equal(await p.locator('.worldSheet [data-do="vale:open"]').count(),0);
  await tap('tales');assert.equal(await p.locator('[data-do="vale:open"]:visible').count(),1);
  await tap('close');assert.equal(await ev("atlas23.selection"),'zone:0');
  await tap('dismissWorld');
  for(const key of ['steel','oaths','sagaCrew','sagas','tales']){
   await tap(key);await tap('close');assert(await p.locator('.atlasTools').isVisible(),key+' returns to the same map');
  }
  await tap('trials');await snap('trials');
  await tap('previewTrial15:0');
  assert.doesNotMatch(await p.locator('#modal').innerText(),/every room|seven rooms/i);
  await tap('trial:0');
  await tap('walkRoad');await p.waitForFunction(()=>!state.journey.road,null,{timeout:15000});
  assert(await ev('state.journey.rule280===1&&checkSave(state)&&!tickTrial280(state)'));
  await snap('wolftrail');
  await tap(await ev('directionHint(state.journey).op'));
  await p.waitForFunction(()=>state.journey.tracked);
  await ev('save()');await p.reload();
  assert(await ev("state.journey.tracked&&state.journey.rule280===1"));
  await ev("closePanel();screen()");
  await tap(await ev('directionHint(state.journey).op'));
  await p.waitForFunction(()=>state.journey.medal,null,{timeout:8500});
  assert.deepEqual(await ev('[visited(state.journey),state.medals[0],state.journey.steelEarned,checkSave(state),awardTrial(state),tickTrial280(state)]'),[2,1,6,true,false,false]);
  await snap('won');await tap('leave');
  assert(await ev('!state.journey&&state.medals[0]===1'));
  const coverage=await p.evaluate(()=>{
   const routes=new Set(),stepCounts=[],visits=[];
   for(let id=0;id<4;id++)for(let tier=1;tier<=3;tier++)for(let seed=0;seed<8;seed++){
    const s=fresh();s.chapter=10;s.visits=seed;s.medals=[0,0,0,0];s.medals[id]=tier-1;
    const test=(valid,why)=>{if(!valid)throw Error(id+' / '+tier+' / '+seed+' · '+why)};
    test(trialStart(s,id,true),'start');
    const j=s.journey,start=s.steel,ore=s.domain.ore;
    routes.add(starRoute280(j)[0]);
    test(!tickTrial280(s)&&!awardTrial(s),'early award');
    for(const bad of [{rule280:3},{rule280:null},{medal:true},{trial:0},{trial:4},{trial:1.2},{saga:{}},{legend:true},{oath:true},{step270:1},{cleared:true}]){
     test(!checkSave({...s,journey:{...j,...bad}}),'bad save '+JSON.stringify(bad));
    }
    let moves=0;
    while(!j.medal){
     const hint=directionHint(j);
     test(++moves<=25,'stuck at '+JSON.stringify(hint));
     test(checkSave(JSON.parse(JSON.stringify(s))),'checkpoint '+j.room);
     if(hint.d){
      Object.assign(j,gateAt(hint.d));
      test(passage(j,hint.d),'blocked '+j.room+' '+hint.d);
     }else if(hint.op==='seek'){
      const n=threat(j);
      test(hitEnemy(s,n,50000)>0,'combat');
     }else if(hint.op.startsWith('target:')){
      const item=j.nodes[+hint.op.slice(7)];
      test(item&&!item.done,'target '+hint.op);j.x=item.x;j.z=item.z;
      if(item.t==='camp')test(pledge(s,'guard'),'pledge');
      else{
       if(item.t==='shrine'){
        if(id===1)j.order=answer.slice();
        else for(const k of [0,2])j.lights=toggle(j.lights,k);
       }
       test(harvest(s,item),'harvest '+item.t);
      }
     }else throw Error('Unexpected hint '+hint.op);
     tickTrial280(s);
    }
    test(s.medals[id]===tier&&s.steel===start+6&&j.ore===3&&s.domain.ore===ore+3+(id===2&&tier===3?2:0)&&j.xp>=80&&!!victoryKind(j),'award '+JSON.stringify([s.medals,s.steel,start,s.domain.ore,ore,j.xp,victoryKind(j),j.convoy,j.ore,j.steelEarned]));
    test(checkSave(JSON.parse(JSON.stringify(s))),'saved victory');
    test(!checkSave({...s,medals:[0,0,0,0]}),'victory without a star');
    test(!checkSave({...s,journey:{...j,medal:false}}),'victory flag mismatch');
    const snapshot=JSON.stringify(s);
    test(!tickTrial280(s)&&!awardTrial(s)&&snapshot===JSON.stringify(s),'duplicate');
    stepCounts.push(moves);visits.push(visited(j));
   }
   const legacy=fresh();legacy.chapter=10;trialStart(legacy,0);
   const j=legacy.journey;
   if(!checkSave(legacy)||j.rule280||tickTrial280(legacy))throw Error('legacy attempt');
   j.cleared=true;
   if(awardTrial(legacy))throw Error('legacy premature payment');
   for(const room of Object.values(j.rooms))room.seen=true;
   if(!awardTrial(legacy)||awardTrial(legacy))throw Error('legacy completion');
   return [routes.size,stepCounts.length,Math.max(...visits),Math.max(...stepCounts)];
  });
  assert.equal(coverage[0],12);assert.equal(coverage[1],96);assert(coverage[2]<7,'No route should require every room');
  console.log('PASS restored toolbar and live trial via map, 12 routes and 96 simulated completions, legacy medal recovery, maximum rooms and actions',coverage.slice(2));
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
