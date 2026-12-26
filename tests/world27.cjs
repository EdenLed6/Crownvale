'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await p.evaluate('document.fonts.ready');
  const result=await p.evaluate(()=>{
   const failures=[];let checks=0;
   const ok=(a,m)=>{checks++;if(!a)failures.push(m)};
   const reset=()=>{state=fresh();state.chapter=10;return state};
   const run=(name,fn)=>{try{fn()}catch(e){failures.push(name+' '+e.stack)}};

   run('event save guard',()=>{
    const s=reset();
    for(let i=0;i<80;i++){
     s.journey=null;sagaLaunch(s,0,'contract',i%40);
     const j=s.journey;
     if(!j.rooms.hollow){
      j.saga.encounter={id:1,used:false};
      let blocked=false;
      try{unpackVale(JSON.stringify(s))}catch(e){blocked=true}
      ok(blocked,'No treasury for lookout game trail');
      if(!blocked)sagaDecide(s,1);
      return;
     }
    }
    ok(false,'Fixture without hollow not found');
   });
   run('event guards',()=>{
    const s=reset();
    for(const id of [0,6,7]){
     s.journey=null;ok(sagaLaunch(s,0,'contract',0),'guard launch');
     const j=s.journey;
     j.saga.encounter={id,used:false};
     for(const room of Object.values(j.rooms))if(room.kind==='camp'){room.kind='cache';room.nodes=[chestAt('track',0,0)]}
     if(id===7)for(const room of Object.values(j.rooms))for(const n of room.nodes)if(enemy(n))n.elite=true;
     let rejected=false;
     try{unpackVale(JSON.stringify(s))}catch(e){rejected=true}
     ok(rejected,'Missing event target '+id);
    }
   });
   run('saga locks',()=>{
    const s=reset(),books=s.saga.books;
    ok(sagaLock(s,12,'contract',0)==='Unknown commission','bad address');
    s.chapter=1;ok(!sagaLaunch(s,0,'story',0),'royal lock');
    s.chapter=2;ok(sagaLock(s,1,'bond',0).includes(sagaBooks[0].name),'book lock');
    ok(sagaLock(s,0,'story',2)==='Finish chapter 1','story lock');
    ok(!sagaLaunch(s,0,'story',0,-1,true),'story wager refused');
    sagaPanel(10);ok(modal.textContent.includes(sagaBooks[0].name),'locked atlas');
    sagaBrief(0,'city',0);ok(modal.textContent.includes('Build Sawmill'),'plan CTA');
    sagaBrief(0,'story',2);ok(modal.textContent.includes('Finish episode 1'),'episode gate');
    books[0].story=1;books[0].bond=[0];
    const recommended=sagaRecommend(s,0);
    ok(recommended&&recommended.kind!=='bond','skip fulfilled bond');
    Object.assign(books[0],{story:8,choice:0});
    ok(!sagaRecommend(s,0),'completed book recommendation');
    ok(sagaLock(s,1,'story',0)==='Finish the royal story','story finish lock');
    sagaPanel(0);ok(modal.textContent.includes(sagaBooks[1].name),'next book');
    s.chapter=10;
    for(const b of books.slice(1,4))Object.assign(b,{story:8,choice:0});
    ok(sagaLock(s,4,'story',0)==='Highkeep 4','keep lock');
    closePanel();
   });
   run('contracts and companions',()=>{
    const s=reset(),[b,c,d]=s.saga.books;
    for(const i of [1,3]){
     ok(sagaLaunch(s,0,'contract',i,-1,true),'launch wager '+i);
     const j=s.journey,foes=j.rooms.lair.nodes.filter(enemy);
     ok(i===1?foes.length===2:foes.every(n=>n.damage>n.normalHit),'wager applied '+i);
     s.journey=null;
    }
    b.bond=[0];
    ok(sagaLaunch(s,0,'bond',1),'bond launch');
    const j=s.journey,m=j.saga;
    ok(!sagaAdvance(s,'arm'),'advance lock');
    m.stageWon=true;sagaAction('sagaCross');
    ok(modal.textContent.includes('Sharpen steel'),'road choice');
    sagaAction('sagaMarch:arm');ok(j.boon==='steel'&&m.floor===1,'arm second floor');
    Object.assign(j,{room:'lair',nodes:j.rooms.lair.nodes,cleared:true,steelEarned:0});
    for(const n of j.nodes)n.done=true;
    ok(sagaClear(s,j)&&s.saga.followers[0]===0,'second bond unlock');
    s.journey=null;c.bond=[0,1];d.bond=[0,1];
    sagaAction('sagaJoin:0');ok(s.saga.followers[0]===-1,'dismiss follower');
    sagaAction('sagaJoin:0');sagaAction('sagaJoin:1');sagaAction('sagaJoin:2');
    ok(s.saga.followers.join()==='0,1','full party guard');
    closePanel();
   });
   run('ending',()=>{
    const s=reset(),books=s.saga.books;
    for(const b of books)Object.assign(b,{story:8,choice:0});
    s.town[0].l=12;
    const seq=n=>Array.from({length:n},(_,i)=>i);
    Object.assign(books[11],{story:7,choice:-1,bond:seq(8),city:seq(4),trial:seq(4),contract:seq(32)});
    ok(sagaLaunch(s,11,'story',7,1),'final launch');
    const j=s.journey;
    j.saga.floor=2;
    Object.assign(j,{room:'lair',nodes:j.rooms.lair.nodes,cleared:true,steelEarned:0});
    for(const n of j.nodes)n.done=true;
    j.saga.choice=-1;ok(!sagaClear(s,j)&&!j.saga.awarded,'reject missing verdict');
    j.saga.choice=1;
    ok(sagaClear(s,j)&&books[11].choice===1&&s.saga.ending===sagaEnding(s),'ending vote');
    s.journey=null;sagaPanel(11);ok(modal.textContent.includes(sagaEndings[s.saga.ending][0]),'ending displayed');closePanel();
   });
   run('events',()=>{
    const s=reset();sagaLaunch(s,0,'trial',1);
    const j=s.journey,m=j.saga;
    delete m.encounter;ok(sagaFieldOffer(j)==='','legacy offer');
    for(const option of [0,1]){
     m.encounter={id:3,used:false};const e=m.encounter;
     sagaAction('sagaTactics');ok(modal.textContent.includes('Glass cargo'),'crossroads');closePanel();
     ok(sagaDecide(s,option),'orders');
     if(!option)j.hp--;
     for(let i=0;i<5;i++)sagaArrival(j);
     ok(e.lost&&!e.complete&&sagaFieldOffer(j).includes('Lost'),'failed delivery '+option);
    }
    m.encounter={id:10,used:false};ok(!sagaDecide(s,0),'unknown event');
    m.targets.forEach(k=>{j.rooms[k].seen=true;j.rooms[k].nodes.forEach(n=>n.done=true)});
    m.needsPuzzle=true;
    ok(sagaBarrier(j,'lair').includes('gate'),'cipher lock');
    sagaAction('sagaPuzzle');ok(!modal.hidden,'open gate cipher');closePanel();
    s.journey=null;depart(s,0);ok(!sagaAction('sagaCross'),'ignore outside sagas');
   });
   run('caravan',()=>{
    const s=reset();
    for(const kind of ['fire','cargo','guard']){
     s.journey=null;sagaLaunch(s,0,'contract',0);
     const j=s.journey,m=j.saga;
     m.encounter={id:kind==='guard'?7:6,used:false};
     const candidates=Object.keys(j.rooms).filter(k=>k.startsWith('r')&&!m.targets.includes(k));
     const u=j.rooms[candidates[0]];
     u.kind=kind==='fire'?'camp':'hunt';
     u.nodes=[kind==='guard'?monster(0,0,0,false):chestAt(kind==='cargo'?'food':'camp',0,0)];
     for(const room of Object.values(j.rooms))room.nodes=room.nodes.filter(n=>n.t!=='track');
     if(!j.rooms.hollow)j.rooms.hollow={nodes:[chestAt('food',1,1)]};
     ok(sagaDecide(s,kind==='fire'?1:0)&&u.nodes.some(n=>n.t==='track'),'event substitution '+kind);
     if(kind==='fire')ok(j.nodes.some(n=>n.t==='camp'),'camp delivered');
    }
    s.journey=null;sagaLaunch(s,0,'contract',0);
    const j=s.journey;
    j.saga.encounter={id:3,used:false};
    for(const room of Object.values(j.rooms))room.nodes=room.nodes.filter(n=>n.t!=='track');
    if(!j.rooms.hollow)j.rooms.hollow={nodes:[chestAt('food',1,1)]};
    ok(sagaDecide(s,1)&&j.nodes.some(n=>n.t==='track'),'hollow fallback');
   });
   const near=(j,n)=>{j.x=n.x;j.z=n.z;return n};
   run('frontier',()=>{
    const s=reset();
    ok(!startWild(s,'bad')&&!startWild(s,'wood',true),'locked hunt');
    for(const key of ['isles','marsh']){
     s.journey=null;startWild(s,key);
     const j=s.journey,target=findNode(j,'landing');
     ok(takeFrontier(s,target)==='','skip ahead refused');
     if(key==='isles'){
      refresh();
      j.x=0;j.z=8;j.face=1.1;animateWorld(1);
      const raft=root3.children.find(v=>v.visible&&v.position.x===0&&v.position.z===8&&v.rotation.y===1.1);
      ok(raft&&Math.abs(raft.rotation.z)>.001,'raft follows player');
     }
     for(let i=0;i<wildRegions[key].route.length-1;i++){
      const n=activeFrontierStep(j);
      ok(wildRelevant(j,n),'relevant active '+key+i);
      wildUse(s,near(j,n));
     }
     j.clock=1;near(j,target);
     if(key==='isles'){
      ok(wildUse(s,target).includes('low tide')&&!j.cleared,'wait for low tide');
      j.clock=7;
     }else{
      ok(j.rescued&&wildUse(s,target).includes('ferryman')&&!j.cleared,'marsh escort wait');
      near(findNode(j,'survivor'),target);
     }
     wildUse(s,target);ok(j.cleared&&!finishWild(s),'single frontier reward');
    }
   });
   run('shore',()=>{
    const s=reset();startWild(s,'coast');
    const j=s.journey,wreck=findNode(j,'wreck'),landing=findNode(j,'landing');
    ok(!wildRelevant(j,wreck)&&wildUse(s,near(j,wreck)).includes('beacons'),'unlit shore');
    ok(wildUse(s,near(j,landing)).includes('missing'),'empty landing');
    for(const n of allNodes(j,'beacon'))wildUse(s,near(j,n));
    ok(!wildRelevant(j,findNode(j,'lit')),'lit signal');
    wildUse(s,near(j,wreck));ok(wildUse(s,wreck).includes('southern'),'fisher guidance');
    const rock=findNode(j,'stone');
    ok(wildUse(s,near(j,rock))===''&&!rock.done,'ordinary supply passes through');
   });
   run('hunt',()=>{
    for(const key of ['dunes','wood','coast']){
     const s=reset();s.explorations={[key]:1};startWild(s,key,true);
     const j=s.journey;ok(!flushQuarry(s)&&!finishWild(s),'empty signs '+key);
     ok(wildUse(s,{t:'stone'})==='','foreign target');
     for(const n of j.nodes.filter(n=>n.trail!=null))wildUse(s,near(j,n));
     const n=trailPrey(j);ok(n&&!j.hunt.rushed&&!flushQuarry(s),'third sign '+key);
     n.done=true;j.found=3;
     ok(!finishWild(s),'joint guard '+key);
     if(key==='wood'){
      j.led=true;const tree=findNode(j,'treeheart');
      ok(wildUse(s,near(j,tree)).includes('closer'),'distant stag');
      near(findNode(j,'stag'),tree);
      const before=s.steel;wildUse(s,tree);
      ok(j.cleared&&s.steel===before+3&&!finishWild(s),'hunt reward');
     }
    }
   });
   run('field',()=>{
    const s=reset(),shape=shapeField(0,12);
    const pt=shape.spot(0,.0001);ok(pt!==shape.start&&shape.grid[pt],'placement expansion');
    startExpanse(s,0,1);
    const j=s.journey,at=j.x;
    expanseMove(j,0,0,1);ok(j.x===at,'zero movement');
    goal={x:100,z:100};followField(j,goal,.2);ok(!goal,'outside target');
    const blocked=fieldId(0,-12);
    j.grid.fill(0);j.grid[fieldCell(j.x,j.z)]=1;j.grid[blocked]=1;
    goal=fieldPoint(blocked);followField(j,goal,.2);ok(!goal,'disconnected target');
    j.nodes=[];useField(j);ok(!j.echo,'no active targets');
    j.cleared=true;useField(j);ok(!s.journey,'return after clearing field');closePanel();
   });
   run('march',()=>{
    const s=reset();
    s.town.push({t:'council',x:10,z:9,l:1,at:0});
    ok(!marchAction('other')&&!marchOpen(s,2),'locked march');
    s.saga.books[0].city=[1,2];marchOpen(s,1);marchAction('march:2');
    ok(modal.textContent.includes('Switch road'),'switch confirmation');
    marchAction('marchSwitch:2');
    const m=s.march;
    ok(!marchDo(m,'claim',32)&&!marchDo(m,'claim',0)&&!marchDo(m,'scout',31),'march guards');
    m.stores=0;ok(!marchDo(m,'camp',31),'short supplies');
    m.stores=100;m.men=100;
    marchAction('marchCamp:31');ok(m.camp.includes(31),'camp built');
    for(const dest of m.goals){
     let cursor=32;
     while(cursor!==dest){
      cursor+=Math.floor(cursor/6)!==Math.floor(dest/6)?Math.sign(dest-cursor)*6:Math.sign(dest-cursor);
      if(m.owned.includes(cursor))continue;
      const stores=m.stores;
      marchAction('marchClaim:'+cursor);
      if(cursor===dest)ok(m.stores===stores+2,'caravan refund');
     }
    }
    ok(!s.march&&s.honors.includes(2)&&!marchReward(s),'march award');
    closePanel();
   });
   run('roads',()=>{
    let s=reset();s.town.push({t:'mill',l:1,x:17,z:0,at:0});s.districts=['east'];
    cityMap();ok(modal.querySelectorAll('.townDot').length===s.town.length-1,'outer plot cropped');
    cityMap(true);ok(modal.querySelectorAll('.townDot').length===s.town.length,'full map');closePanel();
    for(const oath of [true,false]){
     s=reset();s.food=50;
     ok(oath?swear(s,0):trialStart(s,0),'special departure');
     s.routes=['zone:0'];startRoad();roadAction('rideRoad');
     ok(s.journey.road.riding,'riding');tickRoad(60);
     ok(!s.journey.road&&$('toast').textContent.includes(oath?oaths[0][2]:'Trial'),'arrival');
    }
    for(const seed of [0,1]){
     s=reset();depart(s,3);startRoad();
     const j=s.journey,r=j.road;r.seed=seed;
     roadAction('rideRoad');roadAction('cutRoad');roadAction('invalid');
     ok(!roadMoving,'blocked departure');
     roadAction('walkRoad');tickRoad(60);
     const e=roadEvent(),before=e.hp?j.hp:s[e.cost];
     roadAction('cutRoad');roadAction('cutRoad');
     ok(roadMoving&&(e.hp?j.hp:s[e.cost])===before-e.qty,'one fee '+seed);
     roadAction('turnHome');
    }
   });
   run('legacy road',()=>{
    const s=reset();
    sagaLaunch(s,0,'contract',0);
    startRoad();delete s.journey.saga.encounter;
    state=unpackVale(JSON.stringify(s));
    for(let i=0;i<5&&state.journey.road;i++){roadAction('walkRoad');tickRoad(50)}
    ok(!state.journey.road,'legacy route arrived');
   });
   run('disconnected map',()=>{
    const s=reset();startExpanse(s,0,1);
    const j=s.journey,spawn=fieldCell(j.x,j.z);
    for(const k of adj23(spawn))j.grid[k]=0;
    let rejected=false;
    try{unpackVale(JSON.stringify(s))}catch(e){rejected=true}
    ok(rejected,'field player trapped at spawn on disconnected save');
   });
   run('save compatibility',()=>{
    const s=reset();
    const rand=Math.random;
    try{
     Math.random=roll23(9853);
     for(let i=0;i<20;i++)for(let tier=1;tier<=5;tier++){
      s.journey=null;
      if(!startExpanse(s,i,tier))throw Error('Could not enter '+i);
      const copy=unpackVale(JSON.stringify(s)).journey;
      ok(copy.tier===tier&&copy.expanse===i&&copy.grid.join()===s.journey.grid.join(),'field round trip '+i+'/'+tier);
     }
    }finally{Math.random=rand}
    const events=new Set(),seeds=roll23(121);
    for(let i=0;i<160;i++){
     s.journey=null;
     s.visits=Math.floor(seeds()*100000);if(!sagaLaunch(s,0,'contract',i%40))throw Error('Contract launch '+i);
     const j=s.journey;
     events.add(j.saga.encounter.id);
     const copy=unpackVale(JSON.stringify(s));
     ok(sagaDecide(copy,i%2)&&copy.journey.saga.encounter.used,'decision on reload '+i);
     ok(unpackVale(JSON.stringify(copy)).journey.saga.encounter.option===i%2,'choice persisted '+i);
    }
    ok(events.size===8,'all event types '+[...events].join());
   });
   run('atlas',()=>{
    reset();closePanel();atlasPreview('zone:0');ok(modal.hidden,'closed map');
    worldAtlas('royal');
    const f=modal.querySelector('.cvTerrain');
    atlas23.scale=2;drawAtlas(0);
    const sender={pointerId:5,clientX:125,clientY:300};
    f.onpointerdown(sender);f.onpointermove({...sender,clientX:128});
    ok(!atlas23.panning,'jitter tolerance');
    f.onpointercancel(sender);
   });

   return {checks,failures};
  });
  const cdp=await p.context().newCDPSession(p);
  const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  await send('Start',{x:150,y:350,id:1});
  await send('Move',{x:190,y:395,id:1});
  await send('End');
  assert(await p.evaluate('atlas23.offset[0]>0&&atlas23.offset[1]>0&&!atlas23.drag.size'));
  await p.evaluate(()=>{
   const f=modal.querySelector('.cvTerrain');
   if(atlas23.panning)f.click();
   atlasPreview('zone:0');
   if(!modal.querySelector('.worldSheet'))throw Error('Preview absent');
   f.click();
   if(modal.querySelector('.worldSheet')||atlas23.selection)throw Error('Preview persisted');
  });
  console.log('World checks',result.checks,result.failures);
  assert.deepEqual(result.failures.concat(errors),[]);
 }finally{await browser.close()}
})();
