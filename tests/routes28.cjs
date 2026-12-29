'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  assert(await ev("typeof startCommission==='function'"),'Contract orders offer no wilderness alternative');
  const result=await p.evaluate(()=>{
   const fields=new Set(),tiers=new Set(),ok=(v,name)=>{if(!v)throw Error(name)};
   for(let r=0;r<12;r++)for(let i=0;i<40;i++){
    const s=fresh();s.chapter=10;s.town[0].l=12;
    for(let n=0;n<r;n++)Object.assign(s.saga.books[n],{story:8,choice:1});
    ok(startCommission(s,r,i),'launch');const j=s.journey;
    fields.add(j.expanse);tiers.add(j.tier);
    ok(checkSave(s),'invalid '+r+'/'+i);
    ok(!startCommission(s,r,i),'double depart');
    if(i%10===0){
     const restored=unpackVale(JSON.stringify(s));
     const q=restored.journey;q.tier=q.tier%5+1;ok(!checkSave(restored),'wrong danger');
     q.tier=j.tier;q.commission.index=45;ok(!checkSave(restored),'bad id');
     ok(!completeCommission(s,j),'premature award');
    }
    const m=sagaJob(s,r,'contract',i),pay=sagaPay(s,m),before=s.steel;
    for(const n of j.nodes)if(n.site!=null||n.role==='guard'||n.role==='lord'){
     n.done=true;if(n.angle)n.turn=n.angle;if(n.hp)n.hp=0;
    }
    j.found=3;j.escort=false;
    resolveField(s);
    ok(j.cleared&&j.commission.awarded&&s.hero.wins===1&&s.saga.books[r].contract.includes(i),'missing credit');
    ok(s.steel===before+pay.steel+j.tier+1,'wrong steel');
    ok(sagaFame(s)[i%4]>=1,'missing vote');
    ok(checkSave(s),'bad cleared save '+r+'/'+i);
    const stash=JSON.stringify(s);
    resolveField(s);ok(!completeCommission(s,j),'duplicate');
    ok(stash===JSON.stringify(s),'double award');
    s.journey=null;ok(!startCommission(s,r,i),'repeat farm');
   }
   return [fields.size,tiers.size];
  });
  assert.deepEqual(result,[20,5]);
  await ev('state=fresh();state.chapter=2;refresh()');
  await tap('travel');await tap('quests175');await tap('sagas');await tap('sagaList:0:contract');await tap('sagaShow:0:contract:0');
  await tap('sagaPreview:0:contract:0:outdoor');assert(await ev('!state.journey'));
  await tap('sagaField:0:contract:0');assert(await ev('state.journey.road&&state.journey.commission.index===0'));
  await p.reload();assert(await ev('!!state.journey?.commission'));
  await tap('roadPause');await tap('turnHome');assert(await ev('!state.journey&&!state.saga.books[0].contract.length'));
  assert.deepEqual(errors,[]);
  console.log('PASS 480 alternate field contracts, 20 maps, 5 danger levels, credit, validation, touch launch, reload and retreat');
 }finally{await b.close()}
})();
