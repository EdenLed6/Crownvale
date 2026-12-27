'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  await p.goto(url);
  const ev=s=>p.evaluate(s),tap=s=>p.locator('[data-do="council13:'+s+'"]').tap();
  assert.equal(await ev('typeof council13'),'function','Border towns panel must be loaded');
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/council13-'+name+'.png'})};
  await ev("state=fresh();state.sound=false;refresh();council13()");
  assert.equal(await p.locator('.c13join:disabled').count(),1);
  await ev('state.chapter=1;refresh();council13()');
  assert.equal(await p.locator('.c13join:disabled').innerText(),'Join towns · Finish chapter 2');
  await ev('state.chapter=2;refresh()');
  await p.locator('[data-do="realm"]').tap();await tap('open');
  await shot('begin');await tap('join');
  assert.equal(await ev('state.council13.turn'),0);
  await tap('pick-2');await tap('court');
  await shot('court');
  await p.locator('.c13envoy').tap();
  assert.equal(await ev('state.realms5.peers[1].trust'),2);
  await p.locator('.c13envoy').tap();
  assert(await ev('state.realms5.peers[1].pact'));
  await tap('market');await tap('pick-0');await shot('market');
  const offer=await p.locator('.c13trade').getAttribute('data-do');
  await p.locator('.c13trade').tap();
  assert(await ev('state.council13.sold'));
  const before=await ev('JSON.stringify(state.council13)');
  await ev('action('+JSON.stringify(offer)+')');
  assert.equal(before,await ev('JSON.stringify(state.council13)'));
  assert(await ev('checkSave(state)&&validCouncil13(unpackVale(JSON.stringify(state)))'));
  await ev("councilReturn13(state,{id:0},true);council13(0,'works')");
  await shot('claim');await p.locator('.c13claim').tap();
  assert.equal(await ev('state.council13.owner[0]'),3);
  await shot('choice');
  for(const [width,height] of [[262,534],[320,430],[390,844],[568,320]]){
   await p.setViewportSize({width,height});
   for(const tab of ['market','works','court']){
    await tap(tab);
    assert(await ev("['.c13board','.c13map','.c13controls','.c13tabs','.card'].every(k=>{const e=document.querySelector(k);return e&&e.scrollWidth<=e.clientWidth+1})"),'layout '+width+' '+tab);
   }
  }
  assert.deepEqual(errors,[]);
  const summary=await p.evaluate(()=>{
   const test=(condition,message)=>{if(!condition)throw Error(message)};
   const s=fresh();s.chapter=2;s.council13=newMarch13();
   const c=s.council13,doit=(op,i,k=0)=>marchDo13(s,op,i,k,c.seq);
   const travel=(j,success=true)=>councilReturn13(s,j,success);
   const invariant=()=>test(checkSave(s)&&validCouncil13(s)&&checkSave(unpackVale(JSON.stringify(s))),'invalid state roundtrip '+JSON.stringify(c));
   const untouched=()=>JSON.stringify(s),original=untouched();
   test(!travel({id:0},false)&&!travel({id:0,road:{}},true)&&!travel({id:0,hp:0},true)&&!doit('claim',0),'unearned action');
   test(original===untouched(),'failed action moved state');
   const poor=structuredClone(s);poor.stone=0;
   test(!marchDo13(poor,'trade',0,0,0)&&!poor.council13.sold,'overdraft');
   const receipt={id:0};
   test(travel(receipt)&&!travel(receipt)&&!travel({id:0})&&c.seals===1&&c.turn===1,'replay');
   test(doit('claim',0)&&c.owner[0]===3,'first border capture');
   s.wood=s.stone=s.gold=s.food=s.steel=10000;
   travel({id:2});test(c.seals===2,'hard destination');
   const duel=attackMarch13(s,c);
   test(duel?.house===1&&c.owner[duel.i]!==1,'forecast absent');
   test(!doit('raise',0)&&doit('raise',0,1)&&c.path[0]===1,'branch choice');
   travel({wild:'wood'});test(c.owner[duel.i]===1,'forecast mismatch');
   test(!doit('raise',0),'keep gate');
   test(travel({wild:'coast'})&&travel({id:0}),'rotation');
   invariant();
   const seq=c.seq;test(doit('trade',0)&&!doit('trade',0)&&!marchDo13(s,'repair',0,0,seq),'stale command');
   const defense=structuredClone(s),d=defense.council13;
   d.owner.fill(3);d.guard.fill(1);
   const raid=attackMarch13(defense,d);
   test(raid&&d.owner[raid.i]===3,'no rival');
   const protectedState=structuredClone(defense);
   protectedState.realms5=newRealms5(protectedState);
   protectedState.realms5.peers[raid.house].pact=true;
   test(!attackMarch13(protectedState,protectedState.council13),'pact ignored');
   councilReturn13(defense,{id:1},true);
   test(d.owner[raid.i]===raid.house&&!d.guard[raid.i],'invasion');
   for(const val of [{rank:[1]},{path:'corrupt'},{recent:['zone:0','zone:0','wild:coast']},{seals:-1},{compact:true},{guard:[8,8,8,8,8,8]},{ruling:[0,1,0]}]){
    const tmp={...s,council13:{...c,...val}};
    test(!validCouncil13(tmp)&&!checkSave(tmp),'invalid March data accepted '+JSON.stringify(val));
   }
   // Venture as three formal allies, then build every branch with the existing wallets.
   s.town[0].l=6;
   for(let i=0;i<6;i+=2){
    for(let k=0;k<2;k++){
     s.victories++;resolveRealms5(s);
     test(doit('envoy',i),'envoy spent');
    }
    test(s.realms5.peers[i>>1].pact,'alliance absent');
   }
   const winRoad=()=>{
    for(let id=0;id<4;id++)if(travel({id}))return;
    throw Error('no available route');
   };
   for(let i=0;i<6;i++){
    while(c.seals<12)winRoad();
    if(c.owner[i]!==3)test(doit('claim',i),'missing charter '+i);
    if(!c.rank[i])test(doit('raise',i,1+i%2),'specialty '+i);
    test(doit('raise',i),'outpost '+i);
    const lock=untouched();
    test(!doit('raise',i)&&lock===untouched(),'missing founding expedition gate');
    const key=marchProof13[i][c.path[i]-1];
    const [mode,n]=key.split(':');
    travel(mode==='wild'?{wild:n}:{expanse:Number(n)});
    test(c.proofs[i]&&doit('raise',i),'rank three '+key);
    if(i%2){
     const alt=structuredClone(s);
     test(marchDo13(alt,'congress',i,2-(i>>1)%2,c.seq),'alternate verdict');
     test(doit('congress',i,1+(i>>1)%2)&&!doit('congress',i,1),'verdict '+i);
    }
    invariant();
   }
   while(c.seals<10)winRoad();
   test(doit('compact',0)&&c.compact&&!doit('compact',0),'truce');
   const before=s.steel;
   test(doit('reserve',0)&&s.steel===before+3,'reserve trade');
   invariant();
   state=s;save();rebuild();screen();council13(5,'court');
   return {wins:c.turn,hold:hold13(c),ruling:c.ruling,compact:c.compact};
  });
  await p.setViewportSize({width:360,height:780});await shot('peace');
  await p.reload();assert(await ev('state.council13?.compact&&cityScenery.some(o=>o.name==="March banners")'));
  assert.deepEqual(errors,[]);
  console.log('PASS March towns, delayed claims, pacts, mobile controls, trade, six missions, invasion, branch gates, peace and cold reload',summary);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
