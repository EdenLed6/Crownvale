'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,userAgent:'Android',viewport:{width:360,height:780}});
  p.setDefaultTimeout(4500);
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=v=>p.evaluate(v),tap=v=>p.locator(v+':visible').last().tap();
  const shot=async tag=>{if(process.env.SHOTS189)await p.screenshot({path:path.join(process.env.SHOTS189,'realm-'+tag+'.png')})};
  await ev("state.sound=false;state.chapter=10;state.landmarks179=Array(20).fill(0);state.landmarks179[0]=1;refresh();worldAtlas('lands');atlasPreview('land:0')");
  assert.equal(await p.locator('.region189').count(),1,'17.9 settlement offered no new diplomatic decision');
  await tap('.region189 summary');await p.locator('.region189').scrollIntoViewIfNeeded();await shot('offer');
  await tap('.region189 [data-choice189="1"]');
  assert.equal(await ev('state.reaches189[0].plan'),1);
  await tap('[data-do="venture"]');await p.reload();
  assert(await ev('state.journey?.relief189?.plan===1&&checkSave(state)'));
  await ev('delete state.journey.road;refresh()');await tap('[data-do="status"]');await shot('map');
  assert.equal(await p.locator('.relief189').count(),1);
  await ev('closePanel();homecoming(true)');assert(await ev('state.reaches189[0].turn===0'));
  const metrics=await p.evaluate(()=>{
   const ok=(v,l)=>{if(!v)throw Error(l)};
   const test=()=>{
    const m={scenarios:new Set(),tasks:new Set(),regionMaps:0,checks:0,alliances:0};
    for(let i=0;i<20;i++){
     const s=fresh();s.chapter=10;
     affectRealmCase189(s,i,1);affectRealmCase189(s,i,2);
     const r=province189(s,i),names=new Set();
     ok(r.links.join()==='1,1,0,0','investigation');
     for(let turn=0;turn<20;turn++){r.turn=turn;names.add(drama189(i,r)[0])}
     ok(names.size===20,'repetition');
     r.turn=0;r.flag=-1;
     for(let tier=1;tier<=5;tier++)for(let plan=0;plan<2;plan++){
      r.plan=plan;r.turn=0;
      const seed=1093+tier*103;
      r.flag=(i+tier+plan)%4;
      const base=shapeField(i,seed),post=shapeField(i,seed,false,seed,r);
      if(base.grid.join()!==post.grid.join())m.regionMaps++;
      ok(post.list.length===post.grid.filter(Boolean).length,'severed geography');
      ok(startExpanse(s,i,tier),'entry');
      const j=s.journey,q=j.relief189;
      ok(q&&q.plan===plan&&q.sites.length===3,'assignment');
      m.scenarios.add(drama189(i,r)[0]);m.tasks.add(q.job);
      const span=fieldFlood(j.grid,fieldCell(j.x,j.z)).dist;
      ok(q.sites.every(c=>span[c]>0&&!j.hazards.includes(c)),'unsafe marker');
      ok(checkSave(s)&&validWild(j)&&checkSave(JSON.parse(JSON.stringify(s))),'save at '+i+'/'+tier+'/'+plan);
      const old=q.sites[0];q.sites[0]=-1;ok(!checkSave(s),'invalid sites');q.sites[0]=old;
      q.turn++;ok(!checkSave(s),'foreign mission');q.turn--;
      let copy=structuredClone(s),trip=copy.journey;
      trip.relief189.done=true;
      const xp=copy.xp;
      realmReturn189(copy,trip,true);
      ok(copy.xp===xp&&!copy.reaches189[i].turn,'death bounty');
      const go=()=>Object.assign(j,fieldPoint(reliefSite189(j)));
      if(q.job===2){go();tickRelief189(j,3);Object.assign(j,fieldPoint(q.sites[0]));tickRelief189(j,1);ok(!q.ticks,'left circle')}
      if(q.job===8){for(let k=1;k<=3;k++){go();tickRelief189(j,.1);ok(q.fires===k,'relay skipped')}}
      if(q.job===7)j.fog.fill(1);
      if(q.job===1)j.kills=3;
      if(q.job===0||q.job===9)j.nodes.filter(n=>n.stash).slice(0,2).forEach(n=>n.done=true);
      if(q.job===5)q.done=true; // The actual parley control runs separately.
      go();tickRelief189(j,q.job===2?8:.1);
      ok(q.done&&!q.failed,'unreachable result '+q.job);
      const before=s.xp;const receipt=realmReturn189(s,j,false);
      ok(receipt&&s.xp>before&&r.turn===1&&r.plan===-1,'payout');
      const after=s.xp;
      ok(!realmReturn189(s,j,false)&&s.xp===after,'duplicate');
      s.journey=null;ok(checkSave(s),'paid save');m.checks++;
     }
     for(const n of r.links)if(n===3)m.alliances++;
    }
    return {regions:m.regionMaps,checks:m.checks,crises:m.scenarios.size,missions:m.tasks.size,alliances:m.alliances};
   };
   return test();
  });
  assert.equal(metrics.checks,200);assert.equal(metrics.crises,20);assert.equal(metrics.missions,10);assert(metrics.regions>160);
  console.log('PASS branches and geography',metrics);
  await ev("closePanel();state=fresh();state.sound=false;state.chapter=10;affectRealmCase189(state,1,1);state.reaches189[1].plan=0;startExpanse(state,1,2);Object.assign(state.journey,fieldPoint(reliefSite189(state.journey)));refresh();action('status')");
  const food=await ev('state.food');await tap('[data-do^="parley189:"]');
  assert.equal(await ev('state.food'),food-3);
  await ev("action('parley189:0')");assert.equal(await ev('state.food'),food-3);
  await ev("closePanel();homecoming();closePanel();worldAtlas('lands');atlasPreview('land:1')");
  assert.equal(await ev('state.reaches189[1].turn'),1);await shot('aftermath');
  for(const [width,height] of [[320,480],[360,780],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   await ev("worldAtlas('lands');atlasPreview('land:1')");
   await tap('.region189 summary');await tap('[data-choice189="0"]');
   assert(await ev("modal.querySelector('.region189').scrollWidth<=modal.querySelector('.region189').clientWidth+1"),'clipping');
   await tap('[data-choice189="0"]');assert.equal(await ev('state.reaches189[1].plan'),-1);
  }
  console.log('PASS parley costs, stale response, four touch layouts and cancellation');
  await p.setViewportSize({width:360,height:780});
  await ev("closePanel();state=fresh();state.sound=false;openPane('learn')");
  await tap('.artsButton179');await tap('.quarters189 summary');
  await p.locator('.quarters189').scrollIntoViewIfNeeded();await shot('quarters');
  assert.equal(await p.locator('.quarters189>div').count(),6);
  await p.evaluate(()=>{
   for(const [k,[,,a,b]] of crafts189.entries()){
    const s={town:[{t:a,x:-3,z:4},{t:b,x:4,z:4}]};
    if(!joins189(s,k))throw Error('Lost pair on boundary');
    s.town[1].z++;
    if(joins189(s,k))throw Error('Far district counted');
   }
   for(const job of [3,4,6,9]){
    const j={hp:88,kills:1,...fieldPoint(fieldId(-9,0)),relief189:{job,sites:[200,201,202],left:.01,last:89,hits:4}};
    tickRelief189(j,.02);
    if(!j.relief189.failed||j.relief189.done)throw Error('Failure ignored for job '+job);
   }
  });
  const balance=await p.evaluate(()=>{
   const full=fresh();full.town.push({t:'stable',x:5,z:-5,l:3},{t:'barracks',x:10,z:-5,l:7},{t:'tower',x:10,z:-8,l:2});
   const g=province189(full,2,true);g.links[1]=3;
   const battle=createAssault16(full,10);
   if(battle.roster.length!==5||!battle.signal189||!validAssault16(battle))throw Error('Full roster treaty absent');
   orderAssault16(battle,'start');
   for(let i=0;i<30&&!battle.enemies.length;i++)tickAssault16(battle,.25);
   const hostile=battle.enemies[0];
   if(!hostile||!orderAssault16(battle,'volley',hostile.x,hostile.z)||battle.volley!==9||!validAssault16(battle))throw Error('Signal fire bonus not applied');
   battle.signal189=1;
   if(validAssault16(battle))throw Error('Invalid signal');
   const economic=(region,tier,clear,rotate)=>{
    const s=fresh();s.chapter=10;
    for(const [,,a,b] of crafts189)s.town.push({t:a,x:0,z:-8,l:8},{t:b,x:5,z:-8,l:8});
    const baseline=[s.gold,s.wood,s.stone,s.food,s.domain.ore,s.xp];
    const iList=Array.from({length:60},(_,idx)=>rotate?idx%20:region);
    for(const i of iList){
     const r=province189(s,i,true);
     r.plan=0;
     const {job,k}=delivery189(s,i,r,r.plan);
     const j={expanse:i,tier,hp:100,cleared:clear,relief189:{job,k,plan:r.plan,turn:r.turn,done:true}};
     realmReturn189(s,j,false);
    }
    const [gold,wood,stone,food,ore,xp]=[s.gold,s.wood,s.stone,s.food,s.domain.ore,s.xp].map((q,k)=>q-baseline[k]);
    return {gold,wood,stone,food,ore,xp};
   };
   const defense=(kind,active=true)=>{
    const s=fresh();s.town[0].l=4;
    if(kind)s.town.push({t:'barracks',x:6,z:-6,l:3},{t:'tower',x:0,z:-5,l:2},{t:'forge',x:8,z:2,l:2});
    if(kind===2){const r=province189(s,1,true);r.links[1]=3}
    const result={wins:0,repairs:0,spent:0,hp:0,volleys:0,training:0};
    for(let id=0;id<12;id++){
     const r=createAssault16(s,id);result.repairs+=r.repairs;result.training=r.training;
     if(!validAssault16(r))throw Error('invalid defense');
     orderAssault16(r,'start');
     for(let step=0;step<800&&r.phase==='fight';step++){
      if(active&&step%8===0&&r.enemies.length){
       const n=r.enemies[0];
       if(!r.volley&&orderAssault16(r,'volley',n.x,n.z))result.volleys++;
       if(r.keep.hp<r.keep.max-80&&orderAssault16(r,'repair',r.keep.x,r.keep.z))result.spent++;
      }
      tickAssault16(r,.25);
     }
     if(r.phase==='won')result.wins++;
     result.hp+=r.keep.hp;
    }
    result.hp=Math.round(result.hp/12);return result;
   };
   return {
    farm:economic(4,1,false,false),rush:economic(4,5,false,false),raid:economic(4,5,true,false),roam:economic(4,5,true,true),
    fresh:defense(0),linked:defense(1),treaty:defense(2),noOrders:defense(2,false)
   };
  });
  console.log('Balance',JSON.stringify(balance));
  assert(balance.treaty.hp>balance.linked.hp&&balance.treaty.wins>balance.noOrders.wins,'Orders matter even with a Garrison reserve');
  assert(balance.rush.xp===balance.farm.xp&&balance.rush.ore===0,'Risk rewards require victory');
  assert.equal(balance.farm.ore,0,'Uncleared low risk excursions must not print ore');
  assert(balance.roam.ore>balance.raid.ore&&balance.roam.xp>balance.rush.xp,'Varying regional contracts should beat one route');
  assert(balance.treaty.training>1.19&&balance.treaty.repairs>balance.linked.repairs);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
