'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,userAgent:'Android',viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const shot=async name=>{if(process.env.SHOTS209)await p.screenshot({path:path.join(process.env.SHOTS209,'arms-'+name+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  await p.evaluate('document.fonts.ready');
  assert.equal(await p.evaluate('typeof familiar209'),'function','Weapon companion missing');
  const stats=await p.evaluate(()=>{
   const ok=(condition,label)=>{if(!condition)throw Error(label)};
   state=fresh();state.chapter=10;state.sound=false;heroInit(state);
   const kit=heroKit(state);
   ok(!familiar209(state),'No free effect');
   const birds=new Set();let pairs=0,orders=0,paid=0,dodged=0,manualLoss=0,autoLoss=0;
   for(const weapon of heroCatalog.filter(n=>n.slot===0)){
    kit.wear[0]=weapon.id;kit.wear[7]=-1;
    const c=familiar209(state);ok(!c.paired&&c.cool===9,'weapon cooldown');birds.add(c.bird);
    for(const charm of heroCatalog.filter(n=>n.slot===7)){
     const peek=familiar209(state,charm);
     kit.wear[7]=charm.id;
     const worn=familiar209(state);
     ok(peek.bird===worn.bird&&worn.bird===charm.set%3&&peek.cool===worn.cool,'preview');
     ok(worn.paired===(charm.set===weapon.set)&&worn.cool===(worn.paired?6:9),'paired');pairs++;
    }
   }
   ok(birds.size===3,'bird diversity');
   kit.wear.fill(-1);
   for(const id of [0,1,2,10,11,12])state.hero.bag.push({id,gem:-1,enchant:-1});
   startExpanse(state,0,5);
   const j=state.journey;
   j.grid.fill(1);j.fog.fill(1);j.found=3;delete j.formation7;delete j.watch13;
   Object.assign(j,{x:0,z:1.7,hp:5000,ward:0,guard:0,immune:0});
   for(const id of [0,1,2,10,11,12]){
    kit.wear[0]=id;
    const n=bestiaryFoe(0,1,5,0,0),q=bestiaryFoe(0,0,5,1,0),far=bestiaryFoe(0,1,5,6,7);
    Object.assign(j,{nodes:[n,q,far],ward:0,cool:0});delete j.wing209;
    ok(attack(state,n)>0,'ordinary attack');
    if(j.shot){ok(!j.wing209,'shot triggered before landing');heroAdvance(state,.23)}
    const bird=familiar209(state).bird;
    ok(j.wing209===9&&(bird===0?j.ward===1:bird===1?j.cool===0:n.slow===2&&q.slow===2&&!far.slow),'bird effect '+id);
    heroAdvance(state,.25);hitEnemy(state,n,1);ok(j.wing209===8.75,'double cooldown');
    heroAdvance(state,10);ok(j.wing209===undefined,'stuck bird');
    n.hp=1;hitEnemy(state,n,4);ok(n.done&&!j.wing209,'no surviving target');
   }
   for(const invalid of [-1,10,null,0,'6',NaN])ok(!validWing209({wing209:invalid}),'invalid bird');
   kit.wear[0]=-1;
   const wounded=bestiaryFoe(0,0,5,0,0),flanker=bestiaryFoe(0,1,5,0,-3);
   j.nodes=[wounded,flanker];wounded.hp=Math.floor(wounded.max*.35);
   bestiaryTick(state,wounded,.08,0,0);bestiaryTick(state,flanker,.08,0,0);
   ok(wounded.z<0&&flanker.z>-3&&flanker.x!==0&&wounded.beast.relay209>0&&flanker.beast.relay209<0,'ambush');
   ok(j.nodes.every(n=>bestiaryValid(structuredClone(n))),'relay save');
   for(const invalid of [-2,2,null,'0'])ok(!validPack209({...wounded.beast,relay209:invalid}),'invalid pack');
   flanker.slow=1;wounded.open=1;
   for(let i=0;i<34;i++)for(const n of j.nodes)bestiaryTick(state,n,.05,0,0);
   ok(wounded.beast.relay209===0&&flanker.beast.relay209===0,'reinforcement loop');
   for(const tier of [1,2,3,4,5])for(let region=0;region<20;region++)for(const boss of [0,1])for(const phase of [2,3]){
    for(const skilled of [false,true]){
     const n=bestiaryFoe(region,0,tier,0,0,boss),ally=bestiaryFoe(region,1,tier,1,0);
     Object.assign(j,{x:0,z:2,nodes:[n,ally],hp:5000,tier,ward:0,guard:0,haste:0,immune:0,counter:0,stamina:100});
     Object.assign(n.beast,{phase,turn:phase});n.rest=0;n.hp=Math.floor(n.max*(phase===2?.5:.2));
     autoGather=skilled?null:{run:true};
     if(tier<3){ok(!openOrder209(j,n,2),'changed easy fight');continue}
     bestiaryTick(state,n,.02,0,0);
     const kind=order209(n);
     ok(n.wind>1.5&&kind>=0&&bestiaryValid(structuredClone(n))&&bestiaryThreat(j,n),'order save '+[region,boss,phase]);
     orders++;
     if(skilled){
      if(kind===0)j.z=.75;
      if(kind===1)hitEnemy(state,n,5);
      if(kind>=2)j.x=2;
     }
     const hit=n.wind?bestiaryTick(state,n,n.wind,0,0):0;
     ok(bestiaryValid(n),'post threat');
     if(skilled){
      manualLoss+=hit;
      ok(!hit&&n.open>0,'missed safe window '+kind);dodged++;
      if(kind===0)ok(j.haste>0,'haste');
      if(kind===2)ok(n.rest>=2,'stun');
      if(kind===3)ok(ally.slow===3,'pinned');
     }else{ok(hit>0,'auto hit ignored '+kind);paid++;autoLoss+=hit}
    }
   }
   const n=bestiaryFoe(0,0,4,0,0,0);
   Object.assign(n.beast,{phase:2,turn:2});
   ok(!openOrder209({...j,under43:true},n,2),'underground');
   ok(openOrder209(j,n,2),'fog setup');
   j.z=26;bestiaryTick(state,n,.01,0,0);ok(!n.wind&&bestiaryValid(n),'fog wind');
   autoGather=null;
   let saved=0,linked=0;
   Math.random=roll23(21);
   for(let region=0;region<20;region++)for(const tier of [3,4,5]){
    state=fresh();state.sound=false;state.chapter=10;startExpanse(state,region,tier);
    const run=state.journey;
    ok(checkSave(state),'region start '+region);
    for(const q of run.nodes){
     if(q.beast?.boss!==-1)continue;
     const path=fieldFlood(run.grid,q.homeCell).list;
     const place=path.find(k=>{
      const pt=fieldPoint(k);
      return dist(pt,q)<=fieldScale+.001&&dist(pt,q)>.8&&bestiarySight({...run,...pt},q);
     });
     if(place==null)continue;
     const pt=fieldPoint(place);run.x=(pt.x+q.x)*.5;run.z=(pt.z+q.z)*.5;
     q.hp=Math.floor(q.max*.3);
     bestiaryTick(state,q,.05,0,0);
     if(q.beast.relay209>0){
      const ally=run.nodes.find(v=>v.beast?.relay209<0);
      ok(ally&&ally.beast.alarm>0,'ally missing '+region);linked++;break;
     }
    }
    ok(checkSave(structuredClone(state)),'region end '+region);saved++;
   }
   ok(linked>0,'no reinforcement pairs on generated terrain');
   return {pairs,orders,paid,dodged,autoLoss,manualLoss,saved,linked};
  });
  assert.equal(stats.pairs,675);assert.equal(stats.orders,480);
  const tap=async selector=>p.locator(selector+':visible').first().tap();
  await p.evaluate(()=>{
   state=fresh();state.sound=false;heroInit(state);
   for(const id of [0,9,19,29])state.hero.bag.push({id,gem:-1,enchant:-1});
   heroChange(state,'equip',0);
   refresh();heroAction('hero');
  });
  await tap('.wing209 summary');
  assert.match(await p.locator('.wing209').innerText(),/Brass owl/);
  await shot('owl');
  await tap('.gearTile[data-gear="19"]');
  assert.match(await p.locator('.wing209').innerText(),/If worn · Fen kite/);
  await tap('[data-do="hr:equip:19"]');
  assert.equal(await p.evaluate('familiar209(state).bird'),1);
  await p.evaluate("heroAction('hr:home')");
  for(const [width,height] of [[320,480],[568,320],[390,844],[360,780]]){
   await p.setViewportSize({width,height});
   const summary=p.locator('.wing209 summary');
   await summary.scrollIntoViewIfNeeded();
   assert(await summary.evaluate(el=>{
    const box=el.getBoundingClientRect();
    return box.left>=0&&box.right<=innerWidth&&box.height>=44&&el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2))&&el.scrollWidth<=el.clientWidth+1;
   }),'covered bird card '+width);
  }
  await shot('kite');
  await p.evaluate(()=>{
   closePanel();state.chapter=10;Math.random=roll23(72);
   startExpanse(state,1,5);
   const j=state.journey,n=j.nodes.find(v=>v.role==='lord');
   j.found=3;for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x-.78;j.z=n.z;
   n.beast.phase=2;n.beast.turn=2;n.hp=Math.floor(n.max*.5);
   if(!openOrder209(j,n,.78)||!checkSave(state))throw Error('Invalid order save');
   recenter(j.x,j.z);refresh();save();window.crownPause();
  });
  await p.reload();
  assert(await p.evaluate(()=>checkSave(state)&&state.journey.nodes.some(n=>n.beast&&order209(n)===1)));
  await tap('[data-do="close"]');
  await p.waitForFunction(()=>document.querySelector('#hud .strike')?.dataset.edge179==='Interrupt!');
  await shot('ambush');
  await tap('#hud .strike');
  assert(await p.evaluate(()=>{
   const j=state.journey,n=j.nodes.find(v=>v.role==='lord'),a=actors.find(v=>v.n===j);
   return j.wing209>0&&a.obj.wing209?.wings.length===2&&!n.wind&&n.open>0&&checkSave(state);
  }),'interrupted spell and active bird');
  await shot('interrupted');
  assert(await p.evaluate(()=>{
   const obj=new T.Group(),run=state.journey;
   mountWing209({...state,motion6:true},obj);
   const points=()=>obj.wing209.body.position.toArray().concat(obj.wing209.wings.map(w=>w.rotation.z));
   flyWing209(obj,{...run,wing209:8.7},.5);
   const a=points();
   flyWing209(obj,{...run,wing209:2},1.4);
   const b=points();
   obj.traverse(o=>{if(o.geometry)o.geometry.dispose()});
   return a.every((v,i)=>v===b[i]);
  }),'reduced motion did not stop familiar swoop');
  assert.deepEqual(errors,[]);
  console.log('PASS mobile charm selection, reloaded spell interrupt, animated familiar and enemy maneuvers',stats);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
