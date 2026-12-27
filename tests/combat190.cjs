'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const stats=await p.evaluate(()=>{
   const ok=(v,s)=>{if(!v)throw Error(s)};
   state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,5);
   const j=state.journey; j.grid.fill(1);j.fog.fill(1);j.found=3;delete j.formation7;
   const setup=(region,boss,phase,tier=5)=>{
    const n=bestiaryFoe(region,0,tier,0,0,boss);
    Object.assign(j,{nodes:[n],tier,x:0,z:2,hp:5000,cool:0,roll:0,guard:0,immune:0,ward:0,counter:0});
    n.beast.phase=phase;n.hp=Math.ceil(n.max*(phase===2?.5:.2));n.rest=0;
    bestiaryWind(j,n,bestiaryPlan(n.beast).code);
    return n;
   };
   const n=setup(0,0,2);
   bestiaryTick(state,n,n.wind,0,0);
   ok(n.wind>0&&n.beast.pulse190===1,'Missing second-phase hazard');
   for(const tier of [1,2,3]){
    const q=setup(0,0,2,tier);
    bestiaryTick(state,q,q.wind,0,0);
    ok(!q.wind&&!q.beast.pulse190,'early stage changed');
   }
   const ring=new T.Mesh(dangerGeo,warnMat);
   ring.add(new T.Mesh(outlineGeo,warningEdge));
   const signatures=new Set();let rays=0,pulses=0,totalAuto=0,totalManual=0;
   for(let region=0;region<20;region++)for(let boss=0;boss<2;boss++){
    const sequence=[];
    for(const phase of [2,3]){
     const lord=setup(region,boss,phase);
     const b=lord.beast;
     const angle=(region+boss*20)*.231;
     j.x=Math.sin(angle)*2;j.z=Math.cos(angle)*2;
     const initial=j.hp;
     autoGather={run:true};
     bestiaryTick(state,lord,lord.wind,0,0);
     for(let k=1;k<phase;k++){
      ok(b.pulse190===k&&lord.wind>=1.2&&bestiaryValid(lord),'pulse '+region+'/'+boss+'/'+phase+'/'+k);
      ok(!b.reply190&&autoArms179(),'unearned auto chance');
      sequence.push(pattern190(b));pulses++;
      const copy=structuredClone(lord);
      ok(bestiaryValid(copy)&&bestiaryThreat(j,copy),'lost warning');
      for(const key of [-1,0,2.5,3,'1',null]){
       copy.beast.pulse190=key;ok(!bestiaryValid(copy),'bad pulse '+key);
      }
      for(const force of [0,1,9999,NaN]){
       const bad=structuredClone(lord);bad.force=force;
       ok(!bestiaryValid(bad),'bad hazard force');
      }
      bestiaryWarning(lord,ring);ring.updateMatrixWorld(true);
      for(let i=0;i<81;i++){
       const p={x:j.x+((i%9)-4.13)*.79,z:j.z+(Math.floor(i/9)-4.06)*.79};
       const ray=new T.Raycaster(new T.Vector3(p.x,5,p.z),new T.Vector3(0,-1,0));
       ok(!!ray.intersectObject(ring,false).length===bestiaryThreat(p,lord),'warning mismatch '+pattern190(b)+'/'+i);rays++;
      }
      const before=j.hp;const hit=bestiaryTick(state,lord,lord.wind,0,0);
      ok(j.hp===before-hit&&hit>0,'auto immune '+region);
     }
     totalAuto+=initial-j.hp;
     ok(!b.pulse190&&!b.reply190&&!lord.wind&&bestiaryValid(lord),'stale hazard');
     autoGather=null;
     const q=setup(region,boss,phase);
     bestiaryTick(state,q,q.wind,0,2);
     ok(q.beast.reply190&&q.wind,'guard failed to open');
     const hero=heroCatalog.find(item=>item.slot===0&&item.weapon===(region+boss)%6);
     state.hero.bag=[{id:hero.id,gem:-1,enchant:-1}];heroKit(state).wear[0]=hero.id;
     j.z=1.38;j.shot=0;
     ok(attack(state,q)>0,'counter missed '+region);
     if(j.shot){ok(q.wind&&j.mark.reply190,'premature bolt');heroAdvance(state,.24)}
     ok(!q.wind&&!q.beast.reply190&&!q.beast.pulse190&&q.rest>=1.4,'interrupt missed '+region);
     totalManual+=initial-j.hp;
    }
    signatures.add(sequence.join('/'));
   }
   ok(signatures.size===40&&totalManual===0,'duplicate sequence or damage');
   const bolt=setup(0,0,2),bow=heroCatalog.find(item=>item.slot===0&&item.weapon===3);
   state.hero.bag=[{id:bow.id,gem:-1,enchant:-1}];heroKit(state).wear[0]=bow.id;
   bestiaryTick(state,bolt,bolt.wind,0,2);bolt.hp=1;
   ok(attack(state,bolt)>0&&j.mark.reply190&&validArms189(state),'counter bolt missing');
   const prevSave=save;let validAtKill=false;
   try{save=()=>{validAtKill=validArms189(state)};heroAdvance(state,.24)}finally{save=prevSave}
   ok(bolt.done&&validAtKill,'invalid fatal counter autosave');
   const cast=setup(0,0,3);bestiaryTick(state,cast,cast.wind,0,2);
   ok(!bestiaryValid({...cast,beast:{...cast.beast,reply190:2.2}}),'invalid opening');
   cast.wind=.2;j.roll=1;j.guard=0;
   ok(combatCue(j).endsWith('Move'),'dodge on cooldown');
   j.guard=.25;ok(combatCue(j).endsWith('Safe'),'guard still active');
   j.guard=j.roll=0;ok(combatCue(j).endsWith('Dodge!'),'dodge available');
   const follower=bestiaryFoe(0,0,5,1,0);
   j.nodes.push(follower);follower.rest=0;
   const before=follower.x; bestiaryTick(state,follower,.06,0,0);
   ok(!follower.wind&&follower.x!==before,'guard did not screen');
   j.z=29;bestiaryTick(state,cast,.01,0,0);ok(!cast.wind&&!cast.beast.pulse190&&!cast.beast.reply190,'invisible pulse');
   return {pulses,patterns:signatures.size,rays,totalAuto,totalManual};

  });
  await p.evaluate(()=>{
   state=fresh();state.chapter=10;state.sound=false;Math.random=roll23(72);
   startExpanse(state,1,5);
   const j=state.journey,n=j.nodes.find(v=>v.role==='lord');
   j.found=3;
   for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x-.78;j.z=n.z;
   n.beast.phase=2;
   n.hp=Math.floor(n.max*.5);
   bestiaryWind(j,n,bestiaryPlan(n.beast).code);
   bestiaryTick(state,n,n.wind,0,2);
   if(!checkSave(state)||!n.beast.reply190)throw Error('Interrupted save invalid');
   const d=structuredClone(state),trip=d.journey;
   Object.assign(trip,fieldPoint(trip.deep6.sites[0]));
   if(!dive6(d,trip,0)||!checkSave(d))throw Error('Invalid cave retreat save');
   recenter(j.x,j.z);refresh();save();window.crownPause();
  });
  await p.reload();
  assert(await p.evaluate(()=>checkSave(state)&&state.journey.nodes.some(n=>n.beast?.pulse190===1)));
  await p.locator('[data-do="close"]:visible').last().tap();
  const btn=p.locator('#hud .strike');
  await p.waitForFunction(()=>document.querySelector('#hud .strike')?.dataset.edge179==='Interrupt!');
  assert.match(await btn.evaluate(el=>getComputedStyle(el,'::after').content),/Interrupt!/,'Counter prompt hidden by defense buff');
  if(process.env.SHOTS190)await p.screenshot({path:require('node:path').join(process.env.SHOTS190,'combat-interrupt.png')});
  await btn.tap();
  assert(await p.evaluate(()=>{
   const n=state.journey.nodes.find(v=>v.role==='lord');
   return !n.wind&&!n.beast.reply190&&n.hp<Math.floor(n.max*.5)&&n.rest>0&&checkSave(state);
  }));
  assert.deepEqual(errors,[]);console.log('PASS saved counter and touch interrupt',stats);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
