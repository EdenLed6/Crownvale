'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.stack||e.message));
 const tap=key=>p.locator(key).first().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.0/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');
 assert.equal(await ev("(()=>{const s=fresh();s.chapter=2;const b=sagaInit(s).books[0];b.story=1;b.bond.push(0);return sagaLock(s,0,'story',1)})()"),'','One chosen job should open the next chapter');
 await ev("state=fresh();state.chapter=2;state.sound=false;save();screen();questPanel()");
 await tap('[data-tab161=available]');assert(await p.locator('.board41 summary').isVisible());
 assert.equal(await p.locator('[data-order41]').count(),4);
 await tap('[data-order41="job0-0-0"]');
 await tap('[data-tab161=available]');await tap('[data-pin41="job0-2-0"]');
 await tap('[data-tab161=available]');await tap('[data-pin41="job0-1-0"]');
 await tap('[data-tab161=available]');await tap('[data-pin41="job0-3-0"]');
 assert(await p.locator('[data-pin41="moon"]').isDisabled());
 assert.deepEqual(await ev('guides41(state).map(g=>g.key)'),['job0-0-0','job0-2-0','job0-1-0','job0-3-0']);
 if(process.argv.includes('--shots'))await p.screenshot({path:'qa/jobs41-board.png'});
 await p.reload();
 assert.equal(await ev('guides41(state).length'),4,'persist all 4 goals');
 await tap('[data-do="travel"]');
 assert.equal(await p.locator('.questArea').count(),1,'overlapping quest destination');
 assert.equal(await p.locator('.questRoute[data-do="outdoors"]').count(),1,'parallel route');
 await tap('[data-do="close"]');
 const result=await ev(`(()=>{
  const s=structuredClone(state),earned=[],old=window.jobVictory41;
  window.jobVictory41=(title,reward)=>earned.push([title,reward]);
  const xp=s.xp;
  depart(s,0,true);s.journey.kills=2;s.journey.tracked=true;updateJobs41(s);
  if(earned.length)throw Error('Legend counted as regular Briarwood');
  s.journey=null;depart(s,0);s.journey.kills=2;s.journey.tracked=true;
  updateJobs41(s);updateJobs41(s);
  window.jobVictory41=old;
  return [earned.length,s.jobs41.done.length,sagaSeals(s,0),s.xp>xp,activeQuest(s).key,checkSave(s)];
 })()`);
 assert.deepEqual(result,[2,2,2,true,'job0-1-0',true]);
 const viaRoad=await ev(`(()=>{
  const s=structuredClone(state);
  s.journey=null;
  startWild(s,'wood');
  s.journey.road={progress:1};
  return missionCredit(s,s.journey);
 })()`);
 assert(viaRoad,'Mark the correct Wild lands route even before arrival');
 const delivery=await ev(`(()=>{
  const s=fresh();s.chapter=2;
  s.wood=11;
  const key='job0-3-0';
  if(toggleJob41(s,key,false,true))throw Error('Overspend');
  s.wood=12;
  if(!toggleJob41(s,key,false,true))throw Error('Delivery rejected');
  if(toggleJob41(s,key,false,true))throw Error('Double spend');
  if(toggleJob41(s,'job0-3-4'))throw Error('Jumped 4 stages');
  if(toggleJob41(s,'job1-1-0'))throw Error('Skipped region');
  if(!checkSave(s))throw Error('Invalid receipt');
  return [s.wood,s.xp,s.jobs41.done.length,jobsBoard41(s,0).includes('Last seal')];
 })()`);
 assert.deepEqual(delivery,[0,18,1,true]);
 const tampering=await ev(`(()=>{
  const s=fresh();s.chapter=2;
  return [
   {done:['job0-3-1'],pins:[]},
   {done:['job0-3-0','job0-3-0'],pins:[]},
   {done:['job12-0-0'],pins:[]},
   {done:['job1-0-0'],pins:[]},
   {done:['job0-0-0'],pins:['job0-0-0']},
   {done:[],pins:['pale','pale']},
   {done:[],pins:['pale','moon','case0','case1']},
   {done:[],pins:['job0-0-0<script>']},
   {done:[],pins:['job0-0-1']},null
  ].map(a=>!!checkSave({...s,jobs41:a}));
 })()`);
 assert.deepEqual(tampering,Array(10).fill(false));
 // Accelerated navigation. Only enemy deaths, puzzles, city stock and initial kingdom are fixtures.
 const spent=await p.evaluate(()=>{
  const s=fresh();s.chapter=2;depart(s,1);
  const chest=s.journey.rooms.cache.nodes.find(n=>n.t==='chest');
  useSupplies(s,s.journey,chest);
  s.journey=null;s.jobs41={done:['job0-2-0'],pins:[]};
  if(!toggleJob41(s,'job0-2-1'))throw Error('Search not selected');
  depart(s,1);
  if(toggleJob41(s,'job0-0-0'))throw Error('Accepted a hunt mid-run');
  const g=activeQuest(s);
  const opened=s.journey.rooms.vault.nodes.find(n=>n.t==='chest');
  opened.done=true;
  return [g.progress,g.met,activeQuest(s).met];
 });
 assert.deepEqual(spent,['0/1',false,true],'Do not credit previously looted chests');
 const duplicates=await p.evaluate(()=>{
  const s=fresh();s.chapter=10;s.town[0].l=12;
  for(let r=0;r<4;r++)Object.assign(s.saga.books[r],{story:8,choice:1});
  if(!toggleJob41(s,'job0-2-0'))throw Error('First search');
  return [toggleJob41(s,'job4-2-0',true),toggleJob41(s,'job0-0-0',true)];
 });
 assert.deepEqual(duplicates,[false,true],'One action must not satisfy duplicate search orders');
 const campaign=await p.evaluate(()=>{
  const s=fresh();s.chapter=10;s.town[0].l=12;
  give(s,cost(5000,5000,5000,5000));
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  for(let r=0;r<12;r++){
   for(let i=0;i<8;i++){
    if(i){
     check(sagaLock(s,r,'story',i)==='Earn a seal','expected 1 seal');
     check(toggleJob41(s,nextOrder41(s,r,3),false,true),'supply '+[r,i]);
    }
    const next=sagaRecommend(s,r,false);
    check(next?.kind==='story'&&next.index===i,'player route '+[r,i]);
    check(sagaLaunch(s,r,'story',i,i===7?r%2:-1),'launch '+[r,i]);
    const j=s.journey;
    for(let move=0;!j.cleared;move++){
     check(move<400,'navigation '+[r,i,j.room]);
     const h=directionHint(j);
     if(h.op==='seek'){threat(j).done=true;finishRoom(s)}
     else if(h.d){Object.assign(j,gateAt(h.d));check(passage(j,h.d),'door '+h.d)}
     else if(h.op.startsWith('sagaTarget:')){
      const n=j.nodes[+h.op.split(':')[1]];j.x=n.x;j.z=n.z;
      check(n.t==='camp'?pledge(s,'guard'):harvest(s,n),'target '+n.t);
     }else if(h.op==='sagaPuzzle')j.saga.solved=true;
     else if(h.op==='sagaCross')check(sagaAdvance(s,'camp'),'crossing');
     else throw Error(h.op);
    }
    check(j.saga.awarded,'award '+[r,i]);s.journey=null;
    check(checkSave(s),'save '+[r,i]);
   }
  }
  return [sagaNext(s).chapter,s.jobs41.done.length,s.saga.books.reduce((n,b)=>n+b.contract.length,0),s.saga.ending>=0];
 });
 assert.deepEqual(campaign,[96,84,0,true]);
 const all=await p.evaluate(()=>{
  const s=fresh();s.chapter=10;s.town[0].l=12;give(s,cost(6000,6000,6000,6000));
  const old=window.jobVictory41,wins=[];window.jobVictory41=title=>wins.push(title);
  const lands=new Set();
  try{
   for(let r=0;r<12;r++){
    for(let lane=0;lane<4;lane++)for(let i=0;i<7;i++){
     const key='job'+r+'-'+lane+'-'+i;
     if(!toggleJob41(s,key))throw Error('Not selectable '+key);
     const g=activeQuest(s);
     if(g.key!==key)throw Error('Not focused '+key);
     if(g.price)toggleJob41(s,key,false,true);
     else{
      const area=g.areas[0],[kind,id]=area.split(':');lands.add(area);
      if(kind==='land')startExpanse(s,+id,1);
      if(kind==='wild')startWild(s,id);
      if(kind==='zone')depart(s,+id);
      const j=s.journey;
      if(!missionCredit(s,j))throw Error('Wrong destination '+key);
      if(lane===0)j.kills=j.nodes.concat(...Object.values(j.rooms||{}).map(r=>r.nodes)).filter(enemy).length;
      if(lane===1){if(j.expanse!=null)j.fog.fill(1);else j.fog.forEach(col=>col.fill(1))}
      if(lane===2){
       for(const room of Object.values(j.rooms)){
        room.seen=true;
        for(const n of room.nodes){n.done=true;if(n.t==='rune')j.rune=true;if(n.t==='track')j.tracked=true}
       }
       j.cleared=true;
      }
      updateJobs41(s);updateJobs41(s);s.journey=null;
     }
     if(!s.jobs41.done.includes(key)||toggleJob41(s,key))throw Error('Invalid completion '+key);
    }
    if(!validJobs41(s)||sagaSeals(s,r)!==28)throw Error('Receipts '+r);
    Object.assign(s.saga.books[r],{story:8,choice:1});
   }
  }finally{window.jobVictory41=old}
  return [wins.length,lands.size];
 });
 assert.deepEqual(all,[336,36]);
 for(const [width,height] of [[320,568],[568,320],[390,844]]){
  await p.setViewportSize({width,height});
  const issues=await p.evaluate(()=>{
   const s=state=fresh();s.chapter=10;s.sound=false;s.town[0].l=12;
   const bad=[];
   for(let r=0;r<12;r++){
    if(r)Object.assign(s.saga.books[r-1],{story:8,choice:1});
    s.saga.books[r].story=1;
    for(const show of [()=>questPanel(),()=>sagaPanel(r)]){
     show();if(modal.querySelector('.folio'))selectTab161('available');
     const card=modal.querySelector('.card');
     if(card.scrollWidth>card.clientWidth+1)bad.push(['width',r]);
     for(const board of card.querySelectorAll('details.board41:not([open])'))board.querySelector('summary').click();
     for(const a of card.querySelectorAll('.board41 button')){
      a.scrollIntoView({block:'center'});
      const b=a.getBoundingClientRect(),hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);
      if(b.height<44||b.width<44||!a.contains(hit))bad.push([r,a.textContent]);
     }
    }
   }
   return bad;
  });
  assert.deepEqual(issues,[]);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 4 simultaneous goals, real reload, route tags, receipts, 10 invalid saves, 96 chapters with 84 deliveries, 336 orders on 36 destinations, 72 board layouts. Combat, puzzles, stock and field progress simulated.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
