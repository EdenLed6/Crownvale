'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const ev=f=>p.evaluate(f),tap=k=>p.locator(k).tap(),shot=async label=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/kingdom9-'+label+'.png'})};
  await p.goto(pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  const regression=await ev(()=>{
   state.sound=false;
   const s=fresh();
   s.town.splice(1,0,{t:'farm',l:1,x:12,z:-9,at:Date.now()});
   return wardView7(s,0,0).local;
  });
  assert(regression,'A distant workshop must not eclipse another near a home');
  await tap('.nav [data-do=realm]');
  assert.equal(await p.locator('.site .reason9').count(),5);
  assert(await ev('modal.innerText.split(/\\s+/).length<48'));
  await shot('sites');
  await tap('.paths8 summary');await tap('[data-path8="1"]');await tap('[data-take8]');
  assert(!await p.locator('.sites').isVisible());
  assert((await p.locator('.paths8').innerText()).includes('marks'));
  await shot('trades');
  await tap('.wards7 summary');await tap('[data-ward7="start:0"]');
  await ev('wardOrder7(state,0,"relief");save()');
  await shot('ward');
  assert(await ev("!!state.wards7&&checkSave(state)"));
  for(const [width,height] of [[320,480],[740,360],[390,844],[430,932]]){
   await p.setViewportSize({width,height});
   for(const selector of ['.paths8 summary','.buildTab9','.wards7 summary']){
    await tap(selector);
    assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'),'overflow '+width);
   }
  }
  await p.setViewportSize({width:360,height:740});
  await ev(()=>{
   const check=(v,n)=>{if(!v)throw Error(n)},s=state,w=s.wards7;
   const win=()=>{const j=s.journey={hp:50,cleared:true};check(wardReturn7(s,j,false)&&!wardReturn7(s,j,false),'return');s.journey=null};
   check(new Set(colonies9.flatMap((_,i)=>orders9(s,i))).size===5,'every trade has a port');
   check(!commission9(s,0,0),'rank gate');
   s.food=s.gold=5000;
   for(let t=0;t<3;t++){wardOrder7(s,0,'relief');win()}
   check(w.lots[0].star===1,'ward growth');
   check(!commission9(s,-1,0)&&!commission9(s,0,1),'missing trade');
   save();upgrades();
  });
  await tap('.wards7 summary');await tap('.charters9 .settlements9');await shot('charter');
  await tap('[data-house9="send:0"]');
  assert((await p.locator('.charterBody9').innerText()).includes('Next victory'));
  await p.reload();assert(await ev('state.wards7.colonies9[0].pending===0&&checkSave(state)'));
  const longRun=await ev(()=>{
   const check=(v,n)=>{if(!v)throw Error(n)},s=state,w=s.wards7;
   const win=()=>{const j=s.journey={hp:50,cleared:true};check(wardReturn7(s,j,false)&&!wardReturn7(s,j,false),'return');s.journey=null};
   const frozen=JSON.stringify(s);
   check(!commission9(s,0,0)&&!commission9(s,1,0)&&frozen===JSON.stringify(s),'double send');
   const j=s.journey={hp:0,cleared:true};
   check(!wardReturn7(s,j,true)&&!commission9(s,0,0),'death');
   s.journey=null;check(JSON.stringify(s)===frozen,'frozen');
   check(!inherit9(s,0,0),'early heir');
   wardOrder7(s,0,'relief');win();
   check(checkSave(s),'round trip');
   const old=JSON.parse(JSON.stringify(s));
   delete old.wards7.colonies9;check(checkSave(old),'migration');
   const fake=JSON.parse(JSON.stringify(s));
   fake.wards7.colonies9[0].pending=1;
   check(!checkSave(fake),'non-tradable cargo');
   const good=JSON.parse(JSON.stringify(s));good.districts=wards7.slice(1);
   const g=good.wards7;
   for(let i=1;i<5;i++){
    const [,l,x,z]=districts[wards7[i]];
    good.town.push({t:'house',l:1,x,z,at:Date.now()},{t:trades7[i][2][0],l:1,x:x+3,z,at:Date.now()});
    g.lots[i]={job:i,since:0,folk:1,streak:0,short:0,star:1,aid:false};
   }
   let generations=0;
   for(let t=0;t<360;t++){
    const n=t%3;
    g.stock.fill(5);
    const c=g.colonies9[n];
    if(c?.growth===12){check(inherit9(good,n,generations%2),'heir');check(!inherit9(good,n,1),'duplicate heir');generations++}
    const k=orders9(good,n)[t%2];
    check(commission9(good,n,k),'send '+[n,k,t]);
    const j=good.journey={hp:50,cleared:true};
    wardReturn7(good,j,false);good.journey=null;
    check(validWards7(good),'long voyage '+t);
   }
   check(generations>=25,'long progress');
   for(const key of ['growth','heir','era','pending']){
    const bad=JSON.parse(JSON.stringify(good));bad.wards7.colonies9[0][key]=99.5;
    check(!validWards7(bad),'reject '+key);
   }
   const dynasty=JSON.parse(JSON.stringify(s));
   const d=dynasty.wards7;
   d.day=30;d.colonies9[0].growth=12;
   check(inherit9(dynasty,0,0),'hearth keeper');
   const prev=dynasty.food;
   settle9(dynasty);
   check(dynasty.food===prev+3,'hearth must keep rewarding a staffed orchard');
   d.lots[0].star=0;settle9(dynasty);check(dynasty.food===prev+3,'inactive legacy');
   return {generations};
  });
  await ev('save()');
  await p.reload();assert(await ev('state.wards7.colonies9[0].growth>0&&checkSave(state)'));
  await ev('state.wards7.day=30;state.wards7.colonies9[0].growth=12;upgrades()');
  await tap('.wards7 summary');await tap('[data-ward7="go:1"]');
  assert((await p.locator('.wards7 section').innerText()).includes('Expand'));
  await tap('[data-ward7="go:0"]');await tap('.charters9 .settlements9');await shot('heir');
  await tap('[data-house9="heir:0"]');
  await p.reload();assert(await ev('state.wards7.colonies9[0].era===1&&checkSave(state)'));
  await ev('state.wood=state.stone=state.food=state.gold=200;refresh()');
  await tap('.nav [data-do=build]');await shot('build');
  await tap('[data-do="plan:mill"]');await tap('[data-do=put]');await tap('[data-do=cancelStreets]');
  assert(await ev('!townEditor&&state.town.length===5'));
  await tap('[data-restore9]');assert(await ev('townEditor&&state.town.length===6'));
  await tap('[data-do=doneBuild]');await p.reload();assert(await ev('state.town.length===6&&checkSave(state)'));
  assert.deepEqual(errors,[]);console.log('PASS district layout, blockers, 360 voyages, custody, legacy, malformed, restore',longRun);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
