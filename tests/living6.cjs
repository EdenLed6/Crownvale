'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
function exerciseLiving(){
 const ok=(x,msg)=>{if(!x)throw Error(msg)};
 const open=()=>{
  const s=fresh();Object.assign(s,{chapter:10,victories:0,food:1e4,wood:1e4,gold:1e4,stone:1e4});
  ok(!s.living6&&validLiving6(s),'previous saves');
  ok(realmAction5(s,'envoy',0,0,0),'first contact');
  resolveLiving6(s);return s;
 };
 const act=(s,op,i=0,k=0)=>realmAction5(s,op,i,k,s.realms5.seq);
 const win=s=>{s.victories++;resolveRealms5(s);resolveLiving6(s)};
 const sign=(s,op)=>act(s,op,s.living6.event.realm,s.living6.event.id);
 const test=open(),old=JSON.stringify(test);
 resolveRealms5(test);resolveLiving6(test);
 ok(old===JSON.stringify(test),'no offline debt');
 win(test);
 const c=test.realms5,w=test.living6,e=w.event,snapshot=JSON.stringify(test);
 ok(e&&checkSave(test),'first crisis');
 ok(!realmAction5(test,'relief',e.realm,e.id,2),'stale');
 ok(!act(test,'relief',(e.realm+1)%3,e.id),'wrong realm');
 const poor=JSON.parse(snapshot);poor.wood=poor.food=poor.gold=poor.stone=0;
 ok(!sign(poor,'relief')&&!sign(poor,'decree')&&sign(poor,'parley')&&checkSave(poor),'free way out');
 ok(sign(test,'relief')&&!act(test,'relief',e.realm,e.id)&&checkSave(test)&&w.polity===1,'aid once');
 const war=JSON.parse(snapshot);
 ok(sign(war,'decree')&&war.realms5.peers[e.realm].trust===-2&&war.living6.polity===2&&checkSave(war),'force');
 for(const change of [v=>v.turn++,v=>v.origin=-1,v=>v.stores[1]=7,v=>v.pressure[0]=10,v=>v.court.pop(),v=>v.court[0].heir=4,
  v=>v.peaceful=4,v=>v.peaceful=1,v=>v.polity=2,v=>v.event.realm=(v.event.realm+1)%3,v=>v.dispatch=9,v=>v.event.id=11,v=>v.event.realm=3,v=>v.event.lot=6,v=>v.event.since=3,v=>v.recent=[],v=>v.brief=[[7,0,0]],v=>v.pact=3]){
  const bad=JSON.parse(snapshot);change(bad.living6);ok(!checkSave(bad),'bad save '+change);
 }
 const depot=open();depot.town=[{t:'mill',x:2,z:-2,l:1},{t:'market',x:10,z:1,l:1}];
 win(depot);ok(depot.living6.stores[0]===1,'one brace');
 depot.town[1].x=6;win(depot);ok(depot.living6.stores[0]===3,'two braces');
 for(let k=0;k<10;k++)win(depot);
 ok(depot.living6.stores[0]===6,'cap');
 const diplomat=open(),base=exchange5(diplomat,diplomat.realms5,0),before=conflict5(diplomat,diplomat.realms5,0);
 if(typeof governor6==='function'){
  diplomat.companions6={active:0,folk:[{vow:1,trial:0,loyalty:2}]};
  ok(exchange5(diplomat,diplomat.realms5,0).need===base.need-1,'peace governor discount');
  diplomat.companions6.folk[0].trial=2;
  ok(conflict5(diplomat,diplomat.realms5,0).strength===before.strength+2,'martial governor');
  diplomat.companions6.folk[0].loyalty=0;
  ok(conflict5(diplomat,diplomat.realms5,0).strength===before.strength,'disloyalty');
 }
 // All civic and military responses must have a distinct, observable local outcome.
 const branches=new Set();
 for(let id=0;id<15;id++)for(const op of ['relief','decree']){
  const r=JSON.parse(snapshot),v=r.living6;
  v.event.id=id;v.recent=[id];v.event.realm=1;v.event.lot=2;
  const terms=crisisTerms6(r,r.realms5,v);
  const name=op==='relief'?terms.benefit:terms.penalty;
  ok(name,'missing stated consequence '+id+' '+op);
  ok(sign(r,op)&&validLiving6(r)&&validRealms5(r),'consequence invalidated save '+id+' '+op);
  branches.add(name);
 }
 ok(branches.size>=25,'repeated policy effects');
 const autocrat=open();
 autocrat.realms5.owner.fill(3);autocrat.realms5.garrison.fill(3);autocrat.realms5.peers.forEach(p=>{p.trust=4;p.pact=true});
 autocrat.saga.books.forEach(b=>b.story=8);
 for(let n=0;n<45;n++)win(autocrat);
 ok(autocrat.realms5.owner.some(o=>o!==3)&&autocrat.living6.court.some(r=>r.loss),'perfect empire still evolves');
 const history=[];
 for(let style=0;style<4;style++){
  let s=open();const patterns=new Set(),events=new Set(),alliances=new Set(),rulers=new Set();
  for(let n=0;n<1200;n++){
   win(s);
   const c=s.realms5,w=s.living6,realm=n%3;
   if(w.event){
    events.add(w.event.id);ok(sign(s,['parley','decree','relief'][style===3?n%2:style]),'verdict '+n);
   }else if(style===0){
    if(!c.peers[realm].pact)act(s,'envoy',realm);
   }else if(style===1){
    const f=conflict5(s,c,realm),choice=f.tactics.indexOf(Math.max(...f.tactics));act(s,'deploy',realm,choice);
   }else if(style===2)act(s,'trade',realm);
   else act(s,'rally',0,agenda5(c));
   ok(validLiving6(s)&&validRealms5(s),'invalid state '+style+' '+n);
   if(n%47===0){s=JSON.parse(JSON.stringify(s));ok(checkSave(s),'checkpoint '+n)}
   patterns.add(c.owner.join(''));alliances.add(w.pact);rulers.add(w.court.map(r=>r.heir).join(''));
  }
  const measure={style,territory:patterns.size,events:events.size,alignments:alliances.size,rulers:rulers.size};
  ok(events.size>=6&&patterns.size>=6&&alliances.size>=3,'stagnation '+JSON.stringify(measure));
  history.push(measure);
 }
 // Mix raiding, volunteering, investing and elections to hit saves at arbitrary order boundaries.
 let mix=open(),attempts=0;
 const roll=roll23(1277181);
 for(let n=0;n<1800;n++){
  win(mix);
  for(let t=0;t<3;t++){
   const c=mix.realms5,w=mix.living6,k=Math.floor(roll()*6),i=Math.floor(k/2);
   const choices=[['deploy',i,n%3],['raid',i],['envoy',i],['scout',i],['break',i],['fund',i,agenda5(c)],
    ['rally',i,agenda5(c)],['accord',i,cession5(c,i)],['fortify',i,k],['calm',i,k],['dispatch',i,i],['trade',i]];
   const op=choices[Math.floor(roll()*choices.length)];
   const original=JSON.stringify(mix);
   const changed=w.event&&roll()<.64?sign(mix,['decree','relief','parley'][n%3]):act(mix,...op);
   if(changed)attempts++;
   else ok(original===JSON.stringify(mix),'rejected order altered state '+op);
   ok(validRealms5(mix)&&validLiving6(mix),'mixed state '+n+' '+op);
  }
  if(n%31===0){mix=JSON.parse(JSON.stringify(mix));ok(checkSave(mix),'mixed checkpoint '+n)}
 }
 ok(attempts>=1200,'insufficient accepted orders');
 const long=open();long.saga.books.forEach(b=>b.story=8);
 const tales=new Set();
 for(let n=0;n<1200;n++){win(long);if(long.living6.event){tales.add(long.living6.event.id);sign(long,'relief')}}
 ok(tales.size===crisisBook6.length,'missing late incidents '+tales.size);
 return {history,incidents:tales.size,mixedOrders:attempts};
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.stack));
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do^="r5:'+k+':"]:visible').first().tap();
  const shot=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/living6-'+name+'.png'})};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  console.log(JSON.stringify(await ev(exerciseLiving)));
  await ev('state=fresh();state.chapter=2;state.sound=false;state.gold=state.food=state.wood=state.stone=150;refresh();management(0);action("station:service")');
  await p.locator('.dais5 summary').tap();await tap('envoy');
  await ev('state.victories++;save()');await p.reload();
  assert(await ev('checkSave(state)&&!!state.living6.event'));
  await ev('management(0);action("station:service")');await p.locator('.dais5 summary').tap();await tap('world');
  await shot('aid');
  for(const [width,height] of [[320,568],[360,780],[430,840],[740,360]]){
   await p.setViewportSize({width,height});
   assert.deepEqual(await ev(`(()=>{
    const problems=[],c=document.querySelector('.dais5');
    if(c.scrollWidth>c.clientWidth+1||modal.firstElementChild.scrollWidth>modal.firstElementChild.clientWidth+1)problems.push('width');
    for(const b of c.querySelectorAll('button')){
     b.scrollIntoView({block:'center'});
     const r=b.getBoundingClientRect();
     if(r.height<42||r.width<40||r.left<0||r.right>innerWidth||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))problems.push(b.dataset.do);
    }return problems;
   })()`),[]);
  }
  await p.setViewportSize({width:360,height:780});await tap('relief');await shot('courts');
  await tap('dispatch:0:1');
  await p.reload();
  assert(await ev('checkSave(state)&&state.living6.peaceful===1&&!state.living6.event&&state.living6.dispatch===1'));
  await ev('state.town.push({t:"granary",x:8,z:-4,l:1,at:Date.now()});if(!lvl(state,"farm"))state.town.push({t:"farm",x:4,z:-4,l:1,at:Date.now()});state.victories++;refresh()');
  assert(await ev('!!root3.getObjectByName("crane6")&&!!root3.getObjectByName("depot6")'));
  await shot('depot');
  assert.deepEqual(errors,[]);
  console.log('PASS 7800 active turns, invalid states, peace and war, interrupted decision, four touch layouts, workshop equipment');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
