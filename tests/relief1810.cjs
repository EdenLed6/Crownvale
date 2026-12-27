'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android',viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=v=>p.evaluate(v),tap=v=>p.locator(v+':visible').last().tap();
  const result=await ev(()=>{
   const ok=(v,l)=>{if(!v)throw Error(l)};
   const s=fresh();s.chapter=10;
   const r=province189(s,0,true);r.plan=0;
   startExpanse(s,0,2);
   const j=s.journey;
   s.depleted={'land:0':Array.from({length:6},(_,n)=>'cache-'+n)};
   ok(regionCard189(s,0,2,true).includes('chart 30%'),'No warning for depleted caches');
   j.nodes.filter(n=>n.stash).forEach(n=>n.done=n.spentBefore=true);
   j.fog.fill(1);
   Object.assign(j,fieldPoint(reliefSite189(j)));
   tickRelief189(j,.1);
   ok(j.relief189.done,'Depleted supply mission cannot finish even at 100% exploration');
   const jobs=new Set(),old=new Set();
   for(let i=0;i<20;i++)for(let turn=0;turn<40;turn++)for(let plan=0;plan<2;plan++){
    const a={turn,plan:-1};
    jobs.add(delivery189(s,i,a,plan).job);
    a.plan=plan;
    old.add(delivery189(s,i,a,plan).job);
    ok(delivery189(s,i,a,plan).job===drama189(i,a)[2+plan],'Legacy plan changed');
   }
   return {jobs:jobs.size,old:old.size};
  });
  assert.deepEqual(result,{jobs:20,old:10});
  console.log('PASS',result);
  const summary=await ev(()=>{
   const ok=(v,l)=>{if(!v)throw Error(l)};
   const totals={entry:0,finished:0,declined:0},examples={};
   for(let i=0;i<20;i++)for(const tier of [1,5])for(const plan of [0,1]){
    const s=fresh();s.chapter=10;
    const r=province189(s,i,true);r.turn=1;r.plan=plan;r.return1810=true;
    ok(startExpanse(s,i,tier),'launch');
    const j=s.journey,q=j.relief189;
    ok(q.job>=10&&q.job<=19&&q.return1810&&checkSave(s),'bad journey '+q.job);
    delete q.return1810;ok(!checkSave(s),'cross-version trial');q.return1810=true;
    examples[q.job]={i,plan};totals.entry++;
    const go=()=>Object.assign(j,fieldPoint(reliefSite189(j)));
    const stashes=j.nodes.filter(n=>n.stash);
    const fail=other=>{
     const trip=structuredClone(j);other(trip);tickRelief189(trip,.1);
     ok(trip.relief189.failed&&!trip.relief189.done,'missed loss '+q.job);
     totals.declined++;
    };
    tickRelief189(j,.1);ok(!q.done,'instant '+q.job);
    if(q.job===10){
     stashes[0].done=stashes[3].done=true;go();tickRelief189(j,.1);
     ok(!q.done,'duplicate category');stashes[1].done=true;
    }
    if(q.job===11||q.job===19)fail(t=>t.nodes.find(n=>n.stash).done=true);
    if(q.job===11)j.kills=2;
    if(q.job===12){
     go();tickRelief189(j,2);j.hp--;tickRelief189(j,2);
     ok(!q.ticks&&!q.fires,'hit broke no concentration');
     tickRelief189(j,3);ok(q.fires===1&&!q.done,'missing second kiln');go();
    }
    if(q.job===13||q.job===16){
     j.kills=1;go();tickRelief189(j,.1);
     ok(q.fires===1&&!q.done&&checkSave(s),'escort save');
     if(q.job===13){
      fail(t=>t.kills++);
      q.oath1810=5;ok(!checkSave(s),'future kills');q.oath1810=j.kills;
     }else{
      j.hp--;tickRelief189(j,.2);
      fail(t=>t.hp--);
     }
     go();
    }
    if(q.job===14){
     fail(t=>t.relief189.left=.01);
     const before=q.left;j.hp--;tickRelief189(j,.2);ok(q.left<before-8,'dispatch hit');
     for(let k=0;k<3;k++){go();tickRelief189(j,.1);ok(q.fires===k+1,'post')}
    }
    if(q.job===17){j.fog.fill(1);tickRelief189(j,.1);ok(!q.done,'survey no sites');j.found=2}
    if(q.job===19)go();
    if(q.job===15||q.job===18){go();ok(reliefCard189(s,j).includes('parley189:'),'missing action');continue}
    tickRelief189(j,5);
    ok(q.done&&!q.failed,'failed '+q.job);
    ok(validRealm189(JSON.parse(JSON.stringify(s))),'restore '+q.job);
    const xp=s.xp;
    realmReturn189(s,j,false);
    ok(s.xp>xp&&r.turn===2&&r.plan===-1&&!r.return1810,'credit '+q.job);
    totals.finished++;
   }
   return {totals,examples};
  });
  assert.equal(Object.keys(summary.examples).length,10);
  assert.deepEqual(summary.totals,{entry:80,finished:64,declined:40});
  console.log('PASS',summary.totals);
  for(const [width,height] of [[320,480],[360,780],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   const {i,plan}=summary.examples[18];
   await ev("closePanel();state=fresh();state.sound=false;state.chapter=10;province189(state,"+i+",true).turn=1;refresh();worldAtlas('lands');atlasPreview('land:"+i+"')");
   await tap('.region189 summary');await tap('[data-choice189="'+plan+'"]');
   assert(await ev("state.reaches189["+i+"].return1810"));
   await tap('[data-do="venture"]');await p.reload();
   assert(await ev('state.journey?.relief189?.job===18&&checkSave(state)'));
   await ev('delete state.journey.road;Object.assign(state.journey,fieldPoint(reliefSite189(state.journey)));refresh();action("status")');
   const code=await ev('code1810(state.journey)');
   const pick=k=>tap('.signals1810 button[aria-label="'+['Fire','Shield','Heart'][k]+'"]');
   assert(await ev('modal.querySelector(".signals1810").scrollWidth<=modal.querySelector(".signals1810").clientWidth+1'));
   await pick(code[0]);await ev("action('parley189:1-0-"+code[0]+"')");
   assert.equal(await ev('state.journey.relief189.fires'),1);
   await pick(code[0]);assert.equal(await ev('state.journey.relief189.fires'),0);
   for(const k of code)await pick(k);
   assert(await ev('state.journey.relief189.done&&checkSave(state)'));
  }
  for(const survey of [false,true]){
   const {i,plan}=summary.examples[15];
   const cost=await ev("closePanel();state=fresh();state.sound=false;state.chapter=10;Object.assign(province189(state,"+i+",true),{turn:1,plan:"+plan+",return1810:true});startExpanse(state,"+i+",2);Object.assign(state.journey,fieldPoint(reliefSite189(state.journey)));if("+survey+")state.journey.fog.fill(1);refresh();action('status');state.food");
   await tap('[data-do="parley189:1"]');
   assert.equal(await ev('state.food'),cost-(survey?0:3));
   assert(await ev('state.journey.relief189.done&&checkSave(state)'));
  }
  console.log('PASS 4 touch layouts, selection, reload, stale code, wrong code, sequence, 2 envoy costs');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
