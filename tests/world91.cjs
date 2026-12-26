'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),issues=[];
  p.on('pageerror',e=>issues.push(e.message));p.setDefaultTimeout(5000);
  const ev=x=>p.evaluate(x),tap=q=>p.locator(q).tap();
  const shot=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/world91-'+tag+'.png'})};
  const check=(v,msg)=>{if(!v)issues.push(msg)};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const tally=await ev(()=>{
   let credit=0,invalid=0,dupe=0,weak=0;
   for(let i=0;i<20;i++){
    const s=fresh();s.chapter=2;
    const j=s.journey={expanse:i,wild:'expanse',tier:3,deep6:{sites:[0,1,2],delivered:2},hp:health(s),found:3,kills:9,mission8:{step:3},grid:[1,1,1,1],fog:[1,1,1,1],cleared:true};
    for(const extra of [{road:{}},{under43:true},{hp:0}]){
     const trial=s.journey={...j,...extra};traceHome9(s,trial,false);if(s.trace9?.mask[i])invalid++;
    }
    s.journey=j;
    traceHome9(s,j,false);
    if(s.trace9?.mask[i]===6)credit++;
    if(traceHome9(s,j,false).length)dupe++;
    s.journey=null;if(!checkSave(s))invalid++;
    s.journey={...j,tier:1,tracePaid9:false};s.trace9=newTrace9();s.trace9.focus=i;traceHome9(s,s.journey,false);
    for(let k=1;k<=2;k++)if(chronicles9[i][3+k]===6&&s.trace9.mask[i]&(1<<k))weak++;
   }
   return {credit,dupe,invalid,weak};
  });
  console.log('Frontier evidence',tally);check(tally.credit===20,'Lost clues without explicit focus');
  check(!tally.dupe&&!tally.invalid&&!tally.weak,'Invalid evidence');
  await ev("state.chapter=2;state.sound=false;state.trackedQuest='pale';traceCommand9(state,'follow',1);refresh()");
  await tap('.nav [data-do=travel]');await tap('.atlasTabs [data-do=expeditions]');await tap('[data-do="country:1"]');
  check(!/Different trip/.test(await p.locator('.worldSheet').innerText()),'Contradictory tracked trip');
  await shot('preview');
  for(const [width,height] of [[320,480],[390,844],[640,320],[360,740]]){
   await p.setViewportSize({width,height});
   const hit=await ev(`(()=>{
    const b=modal.querySelector('[data-do=venture]'),r=b.getBoundingClientRect();
    return r.height>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   })()`);
   check(hit,'Hidden start '+width);
  }
  let runs=0;
  for(const [width,height] of [[320,480],[320,568],[360,740],[480,270],[640,320],[740,360]]){
   await p.setViewportSize({width,height});
   const result=await ev(()=>{
    const bad=[];let count=0;
    for(const tab of ['royal','wild','lands']){
     for(const [key] of atlasPlaces(tab)){
      if(!key.includes(':'))continue;
      atlasPreview(key);count++;
      const sheet=modal.querySelector('.worldSheet'),scroll=sheet.querySelector('.atlasScroll91');
      const travel=sheet.querySelector('.split button:last-child'),r=travel.getBoundingClientRect();
      if(!travel.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))bad.push(key+' hit');
      if(sheet.scrollWidth>sheet.clientWidth+1||scroll.scrollWidth>scroll.clientWidth+1||scroll.clientHeight<44)bad.push(key+' size '+sheet.scrollWidth+'/'+sheet.clientWidth+' '+scroll.scrollWidth+'/'+scroll.clientWidth+' '+scroll.clientHeight);
     }
    }
    return {bad,count};
   });
   runs+=result.count;check(!result.bad.length,width+' layout '+result.bad.slice(0,4).join(' '));
  }
  console.log('Map previews',runs);
  await p.setViewportSize({width:360,height:740});
  await tap('[data-do="dismissWorld"]');
  await tap('[data-do="country:7"]');await tap('[data-do=under43]');
  check(await ev("!modal.querySelector('.traceBanner9')&&atlas23.under43"),'underground clue');
  await tap('[data-do="risk:4"]');await tap('[data-do=venture]');
  check(await ev('state.journey.under43&&state.journey.tier===4&&checkSave(state)'),'Travel');
  await ev("action('roadPause');action('turnHome');state.routes=['land:7'];startExpanse(state,7,2);startRoad();action('rideRoad');action('roadPause');action('close')");
  check(await ev("state.journey.road.riding&&!hud.querySelector('[data-do=rideRoad]')&&hud.querySelector('[data-do=walkRoad]').textContent.includes('Resume')"),'Paused ride lost its mode');
  await ev("action('turnHome');state.trace9=newTrace9();state.trace9.mask[4]=3;state.trace9.recent=[4];state.trace9.last=4;state.trace9.gain=3;refresh()");
  await tap('.nav [data-do=quest]');await tap('.chronicles9 summary');
  check(await p.locator('.traceStrip9 select').inputValue()==='4','Ready case displaced by random suggestion');
  await shot('case');
  await ev("closePanel();state=fresh();state.chapter=2;state.sound=false;refresh();worldAtlas('lands');atlasPreview('land:0')");
  await tap('.atlasExtra91 summary');await tap('[data-do="risk:3"]');
  check(await ev("modal.querySelector('.atlasExtra91').open"),'Conditions collapsed on tier');
  await tap('[data-do=venture]');await tap('[data-do=walkRoad]');
  await ev("tickRoad(20);state.journey.fog.fill(1);homecoming(false);closePanel()");
  await p.reload();
  check(await ev('state.trace9?.mask[0]===2&&checkSave(state)'),'Unpinned evidence not saved on homecoming');
  const stale=await ev(()=>{
   closePanel();worldAtlas('lands');atlasPreview('land:1');dismissWorldSheet();
   try{action('risk:3');return !atlas23.selection&&!modal.querySelector('.worldSheet')}catch(e){return e.message}
  });
  check(stale===true,'Stale risk button '+stale);
  await ev("closePanel();state=fresh();state.chapter=2;state.sound=false;sagaLaunch(state,0,'contract',0);recenter();refresh();updateRoomHUD(state.journey)");
  check(await ev("sagaCanDecide(state.journey)&&document.querySelector('.area strong').textContent.includes(sagaBooks[0].name)"),'saga caption');
  assert.deepEqual(issues,[]);
  console.log('PASS unpinned clues, map guidance, four layouts, underground, ride, ready case');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
