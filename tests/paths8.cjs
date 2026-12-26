'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),host=require('../tools/serve.cjs')().listen(0,'127.0.0.1');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const tap=k=>p.locator(k).tap({timeout:6000}),ev=x=>p.evaluate(x);
  await p.goto('http://127.0.0.1:'+host.address().port+'/');
  assert(await ev("typeof pathRank8==='function'"),'paths missing');
  await tap('.nav [data-do=realm]');await tap('.paths8 summary');
  await tap('[data-path8="1"]');await tap('[data-take8]');
  assert.equal(await ev('state.paths8.active'),1);
  await p.reload();assert(await ev('checkSave(state)&&state.paths8.active===1'));
  await ev(()=>{state.paths8.points[0]=3;state.paths8.ready=false;state.wood=state.stone=state.gold=state.food=500;state.steel=10});
  const before=await ev('JSON.stringify([state.paths8,state.xp,state.domain.ink])');
  await ev("workshopPage('build');const snap8=townSnapshot();if(!construct(state,'house',8,6))throw Error('site');rememberBuild(snap8);workshopChange('undoMark')");
  assert.equal(await ev('JSON.stringify([state.paths8,state.xp,state.domain.ink])'),before,'undo must restore seal, cargo and ink');
  await ev("workshopChange('redoMark')");assert.equal(await ev('state.paths8.points[0]'),6);
  await ev("finishWorkshop(true)");assert.equal(await ev('JSON.stringify([state.paths8,state.xp,state.domain.ink])'),before);
  const results=await ev(()=>{
   const ok=(v,n)=>{if(!v)throw Error(n)};
   const s=fresh(); ok(checkSave(s),'old save');
   ok(!takePath8(s,-1)&&!takePath8(s,4)&&takePath8(s,0),'select');
   const x=s.paths8;
   for(const points of [null,-3,1.5,1e12,'2']){x.points[1]=points;ok(!checkSave(s),'bad path');x.points[1]=0}
   let paid=0;
   for(let n=0;n<300;n++){
    const j=s.journey={hp:99,cleared:true,id:n%4,kills:4,rooms:{a:{seen:true},b:{seen:true}}};
    ok(!takePath8(s,1),'in field');
    ok(pathReturn8(s,j,false),'credit');const after=JSON.stringify(x);
    ok(!pathReturn8(s,j,false)&&JSON.stringify(x)===after,'double');
    s.journey=null;paid++;
   }
   const j=s.journey={hp:0,cleared:true};ok(!pathReturn8(s,j,true),'death');
   s.journey=null;ok(checkSave(s)&&pathRank8(s,2)>3&&pathRank8(s,3)>3,'long save');
   const m=fresh();takePath8(m,1);
   const before=m.gold;ok(!ship8(m,1)&&m.gold===before,'wrong cargo');
   for(let n=0;n<64;n++){
    const i=m.paths8.freight%3;m[goods[i]]=999;
    ok(ship8(m,i),'order');ok(!ship8(m,i),'repeat');
    m.journey={hp:10,cleared:true,id:n%4};pathReturn8(m,m.journey,false);m.journey=null;
   }
   ok(checkSave(m)&&pathRank8(m,1)>1,'trade');
   const w=fresh();takePath8(w,0);w.wood=w.gold=w.stone=w.food=5000;w.steel=100;
   ok(construct(w,'house',8,6),'build');const count=w.paths8.points[0];ok(count>0,'builder');
   ok(construct(w,'house',8,6,w.town.length-1)&&count===w.paths8.points[0],'move exploit');
   ok(checkSave(w),'builder save');
   const native=fresh();native.districts=wards7.slice(1);
   for(let i=1;i<9;i++){
    const [,l,x,z]=districts[wards7[i]],k=specialty8[i];
    for(const t of ['house',trades7[k][2][0]])native.town.push({t,x,z,l:1,at:Date.now()});
    const view=wardView7(native,i,k);ok(view.active&&view.native&&view.yieldAmount===3,'local specialty '+i);
   }
   const base=health(w);takePath8(w,3);ok(health(w)===base+4,'health');
   w.routes=['zone:3'];const sec=routeInfo('zone:3',w).fast;w.paths8.points[2]=750;takePath8(w,2);
   ok(routeInfo('zone:3',w).fast<sec&&health(w)===base,'seal replacement');
   ok(new Set(Array.from({length:10},(_,n)=>illumination8(n))).size===10,'journal scenes');
   return {paid,points:x.points,freight:m.paths8.freight,builder:count};
  });
  await tap('[data-do=settings]');await p.locator('[data-section151=about]>summary').tap();await tap('.feedback151>summary');await tap('.diary8 summary');await tap('[data-note8="2"]');
  await p.reload();assert(await ev('state.paths8.notes.length===1&&checkSave(state)'));
  await ev('state.paths8.points[1]=50;state.sound=true');await tap('[data-do=settings]');
  await ev('soundtrack.status.loading');assert.equal(await ev('soundtrack.status.score'),'festival');
  await ev('window.crownPause()');await p.waitForFunction("soundtrack.status.context.state==='suspended'");
  await ev('window.crownResume()');await p.waitForFunction("soundtrack.status.context.state==='running'");
  assert.deepEqual(errors,[]);console.log('PASS paths, payment, repeat prevention, diary, music, suspend/resume',results);
 }finally{await b.close();host.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
