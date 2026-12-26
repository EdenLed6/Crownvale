'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  assert(await ev("typeof raiseBell==='function'"),'No civic milestone for completed provinces');
  const data=await p.evaluate(()=>{
   const check=(v,msg)=>{if(!v)throw Error(msg)};
   const s=state=fresh();s.chapter=10;s.gold=100000;s.town[0].l=12;
   for(const t of buildingOrder.slice(1))if(!lvl(s,t))s.town.push({t,l:1,x:0,z:0,at:0});
   for(const bad of [-1,3.3,13,'0',1])check(!checkSave({...s,bells:bad}),'corrupt bell count '+bad);
   const meshes=new Set();
   function count(){
    const keep=plannedModel('keep',s.town[0],0);let size=0;
    keep.traverse(m=>{if(m.isMesh)size+=m.geometry.attributes.position.count});
    meshes.add(size);
   }
   count();
   for(let r=0;r<12;r++){
    const b=s.saga.books[r];
    check(!raiseBell(s,r),'early');
    b.story=8;b.choice=0;if(r===11)s.saga.ending=0;
    check(!raiseBell(s,r),'missing works');
    b.city=[0,1,2,3];s.town.find(u=>u.t===sagaWorkers[r][0]).l=1;
    check(!raiseBell(s,r),'low rank');
    for(const t of sagaWorkers[r])s.town.find(u=>u.t===t).l=12;
    const cash=s.gold;
    s.gold=0;check(!raiseBell(s,r),'credit');s.gold=cash;
    check(raiseBell(s,r)&&s.gold<cash&&!raiseBell(s,r)&&checkSave(s),'bell '+r);
    count();
   }
   check(heroStats(s).regen===12,'regen');
   const j={hp:1};s.journey=j;check(tonic(s)&&j.hp===1+45+5*12+30,'tonic');
   s.journey=null;
   const bonus=fieldVision({expanse:0})-8.4;
   const raised=s.bells,cost=100000-s.gold;
   state=fresh();state.chapter=10;state.gold=500;state.town[0].l=3;
   state.town.push({t:'mill',x:7,z:-4,l:3,at:1},{t:'lodge',x:-7,z:5,l:3,at:2});
   for(const h of state.town)h.l=3;
   Object.assign(state.saga.books[0],{story:8,choice:1,city:[0,1,2,3]});refresh();
   return {raised,cost,bonus,models:meshes.size};
  });
  assert.deepEqual(data,{raised:12,cost:65000,bonus:2.25,models:13});
  await tap('realm');await tap('inspect:0');await tap('station:service');
  assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'));
  await tap('bell:0');
  assert(await ev('state.bells===1&&state.gold===400'));
  await p.reload();assert(await ev('state.bells===1&&state.gold===400'));
  assert.deepEqual(errors,[]);console.log('PASS paid once, save, locks, effects, 320px touch',data);
 }finally{await b.close()}
})();
