'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(6500);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const ev=x=>p.evaluate(x);
  assert.equal(await ev('typeof wardStep174'),'function','terrain attacks need reachable counter windows');
  const stats=await p.evaluate(()=>{
   const ok=(pass,label)=>{if(!pass)throw Error(label)};
   state=fresh();state.sound=false;state.chapter=10;startExpanse(state,0,1);
   const j=state.journey;
   j.grid.fill(1);j.fog.fill(1);j.found=3;
   const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));
   const types=new Set(),weapons=new Set();
   let tests=0;
   for(let region=0;region<20;region++)for(let boss=0;boss<2;boss++)for(const phase of [2,3]){
    const n=bestiaryFoe(region,0,5,0,0,boss),b=n.beast;
    j.nodes=[n];b.phase=phase;
    const {code}=bestiaryPlan(b),angle=region+phase+boss;
    types.add(code);
    j.x=2.3*Math.sin(angle);j.z=2.3*Math.cos(angle);
    bestiaryWind(j,n,code);
    const target=wardStep174(j,n);
    ok(target&&n.wind>=1.3&&bestiaryValid(n),'reachable '+code);
    ok(bestiaryThreat(j,n),'initial danger '+code);
    for(let a=0;a<32;a++){
     ok(!bestiaryThreat({x:target.x+.7*Math.sin(a),z:target.z+.7*Math.cos(a)},n),'overlap '+code);
    }
    ring.position.set(0,.2,0);ring.scale.setScalar(n.range);
    bestiaryWarning(n,ring);ring.updateMatrixWorld(true);
    const mark=ring.userData.ward174;
    const pos=mark.getWorldPosition(new T.Vector3());
    ok(mark.visible&&dist(pos,target)<.001,'render position '+code);
    const x=j.x,z=j.z;
    j.x=target.x;j.z=target.z;
    const copy=wardStep174(j,structuredClone(n));
    ok(copy&&dist(target,copy)<1e-7,'retargeted on reload '+code);
    j.tempo42=1.7;j.counter=0;j.cool=.6;j.stamina=10;j.haste=0;j.roll=1;
    const hp=j.hp;
    bestiaryTick(state,n,n.wind,0,0);
    ok(hp===j.hp&&readyArt42(j)&&!j.cool&&n.open>0,'counter '+code);
    const prizes={roots:j.stamina===28,rot:j.stamina===28,rock:n.open===2.8,lance:n.open===2.8,drag:!j.roll,veil:!j.roll,
     gale:j.haste===1.1,ash:j.haste===1.1,rift:n.slow===3.2,glass:n.slow===3.2};
    ok(prizes[code],'regional effect '+code);
    const w=tests%6;
    heroKit(state).wear[0]=heroCatalog.find(i=>i.slot===0&&i.weapon===w).id;
    state.hero.bag=[{id:heroKit(state).wear[0],gem:-1,enchant:-1}];
    ok(heroWeapon(state)===w&&heroReach(state)>=dist(j,n),'reach '+code+' '+w);
    ok(counter42(state,n,10)>0&&!readyArt42(j),'consume '+w);
    weapons.add(w);
    bestiaryWind(j,n,'B');bestiaryWarning(n,ring);
    ok(!mark.visible,'stale marker');
    j.x=x;j.z=z;tests++;
   }
   return [tests,types.size,weapons.size];
  });
  assert.deepEqual(stats,[80,10,6]);
  await p.evaluate(()=>{
   const ok=(v,m)=>{if(!v)throw Error(m)};
   const j=state.journey;
   j.nodes=[];j.x=0;j.z=2.2;const n=bestiaryFoe(0,0,2,0,0,0);
   j.nodes=[n];n.beast.phase=2;
   bestiaryWind(j,n,'roots');
   const spot=wardStep174(j,n);
   j.grid.fill(0);j.grid[fieldCell(j.x,j.z)]=1;
   ok(!wardStep174(j,structuredClone(n)),'counter through wall');
   j.grid.fill(1);j.hp=100;j.counter=0;j.tempo42=1.4;j.cool=.5;j.stamina=15;
   autoGather={run:true};
   try{
    const hit=bestiaryTick(state,n,n.wind,0,0);
    ok(hit>0&&j.hp<100,'Auto swallowed damage');
    bestiaryWind(j,n,'roots');Object.assign(j,spot);
    bestiaryTick(state,n,n.wind,0,0);
    ok(!j.counter&&j.stamina===3,'Auto earned a manual counter');
   }finally{autoGather=null}
   j.x=0;j.z=2.2;j.counter=0;
   bestiaryWind(j,n,'roots');j.z=29;
   bestiaryTick(state,n,.1,0,0);
   ok(!n.wind&&!j.counter,'fog');
   state=fresh();state.chapter=10;state.sound=false;Math.random=roll23(72);
   startExpanse(state,1,1);
   const run=state.journey,foe=run.nodes.find(q=>q.role==='lord');
   run.found=3;
   for(const q of run.nodes)if(q.site!=null)q.done=true;
   run.x=foe.x-2;run.z=foe.z;foe.rest=0;foe.beast.phase=2;
   bestiaryWind(run,foe,'roots');
   ok(wardStep174(run,foe)&&checkSave(state),'saved marker');
   recenter(run.x,run.z);refresh();save();
   window.crownPause();
  });
  await p.reload();
  assert(await ev('checkSave(state)&&state.journey.nodes.some(n=>n.wind&&n.beast?.code==="roots")'));
  await p.locator('[data-do="close"]:visible').last().tap();
  await p.waitForFunction(()=>actors.some(a=>a.ring?.userData.ward174?.visible&&a.ring.visible));
  const center=await p.evaluate(()=>{
   const mark=actors.find(a=>a.ring?.userData.ward174?.visible).ring.userData.ward174;
   const pt=mark.getWorldPosition(new T.Vector3()).project(cam);
   return [(pt.x+1)*innerWidth/2,(1-pt.y)*innerHeight/2];
  });
  await p.touchscreen.tap(...center);
  await p.waitForFunction(()=>goal!==null||state.journey.counter>0);
  if(process.env.SHOTS174)await p.screenshot({path:require('node:path').join(process.env.SHOTS174,'combat174.png')});
  await p.waitForFunction(()=>state.journey.counter>0);
  assert(await ev('readyArt42(state.journey)&&state.journey.hp===health(state)'));
  await p.locator('#hud .strike').tap();
  assert(await ev('state.journey.tempo42>0'));
  assert.deepEqual(errors,[]);
  console.log('PASS 80 regional warden phases, ten terrain tells and six counter arts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
