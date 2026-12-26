'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  assert(await ev("typeof startWatch==='function'"),'No playable consequences after the last oath');
  const checks=await p.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)};
   let count=0,floors=0;
   const patterns=new Set(),names=new Set();
   for(const side of [0,1]){
    const s=state=fresh();s.chapter=10;s.town[0].l=12;s.xp=4000000;
    ok(!startWatch(s,0,1),'early');
    const base=heroStats(s);
    for(let r=0;r<12;r++){
     const b=s.saga.books[r];b.choice=side;b.story=8;if(r===11)s.saga.ending=0;
     ok(!startWatch(s,r,0),'missing charter');
     b.contract=Array.from({length:32},(_,i)=>i+8);
     for(const corrupt of [-1,16,1.2,'1',null]){b.watch=corrupt;ok(!checkSave(s),'corrupt watch')}
     delete b.watch;
     const votes=sagaFame(s).join();
     for(const f of [2,0,3,1]){
      ok(startWatch(s,r,f),'watch '+r+' '+f);
      ok(!startWatch(s,r,f),'busy');
      const j=s.journey,m=j.saga,plan=watchPlan(s,r,f);
      patterns.add(plan.stages.join());names.add(plan.title);
      ok(new Set(plan.stages).size===3,'duplicate objective');
      if(!f)ok(j.hp===Math.floor(health(s)*.55),'rations');
      const copy=JSON.parse(JSON.stringify(s));copy.journey.saga.watch=9;
      ok(!checkSave(copy),'bad mode');
      for(let i=0;i<3;i++){
       ok(checkSave(s)&&sagaStage(m,i)===plan.stages[i],'stage '+[r,f,i]);
       const guards=j.rooms.lair.nodes.filter(enemy);
       if(f===1)ok(guards.length>=2,'solo');
       if(i===2)ok(guards.some(n=>n.heroBoss===r&&n.hp>=power(s)*20),'boss scaling');
       if(i<2){m.stageWon=true;ok(sagaAdvance(s,i?'arm':'camp'),'advance')}
       floors++;
      }
      sagaLanding(j,'lair');j.nodes.forEach(n=>n.done=true);j.cleared=true;j.steelEarned=1;
      ok(sagaClear(s,j)&&!sagaClear(s,j)&&checkSave(s),'award');
      ok(sagaFame(s).join()===votes,'double votes');
      s.journey=null;ok(!startWatch(s,r,f),'duplicate');count++;
     }
     ok(b.watch===15,'incomplete');
    }
    const v=heroStats(s);
    ok(v.hp===base.hp+48&&v.power===base.power+12&&v.stamina===base.stamina+24&&v.regen===base.regen+3,'rewards');
   }
   state=fresh();state.chapter=10;Object.assign(state.saga.books[0],{story:8,choice:0,contract:[0,1,2,3]});refresh();sagaPanel(0);
   return {count,floors,names:names.size,patterns:patterns.size};
  });
  console.log(checks);
  assert.equal(checks.count,96);assert.equal(checks.names,48);assert.equal(checks.patterns,96);
  await tap('sagaWatch:0');await p.screenshot({path:'qa/watch28.png'});
  await tap('sagaVow:0:2');await p.screenshot({path:'qa/watch28-brief.png'});
  await tap('sagaLight:0:2');
  assert(await ev('state.journey.road&&state.journey.saga.watch===true'));
  await p.reload();assert(await ev('state.journey.saga.watch&&checkSave(state)'));
  await tap('roadPause');await tap('turnHome');assert(await ev('!state.journey&&!state.saga.books[0].watch'));
  assert.deepEqual(errors,[]);
  console.log('PASS post-oath campaigns, both choices, rewards, routes, retreat and restart');
 }finally{await b.close()}
})();
