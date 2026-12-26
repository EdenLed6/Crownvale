'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v4.1/web/index.html':'web/index.html')).href);
  const ev=x=>p.evaluate(x),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  await ev('state=fresh();state.chapter=10;state.sound=false;refresh();action("hero")');
  assert.equal(await p.locator('[data-do="hr:relics"]').count(),1);
  await tap('hr:relics');
  assert.equal(await p.locator('.relicRow42').count(),20);
  assert.equal(await p.locator('.relicRow42:not([disabled])').count(),0);
  const stats=await p.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)};
   const old=state,base=heroStats(state),out={awards:0,foes:0,forms:0,skills:0,invalid:0};
   ok(validCombat42(old)&&checkSave(old),'legacy valid');
   const tested=new Set();
   for(let region=0;region<20;region++)for(const boss of [0,1]){
    const n=bestiaryFoe(region,0,1,0,0,boss),q=bestiaryFoe(region,1,1,1,0);
    const j={x:0,z:2.1,nodes:[n,q]};
    for(const phase of [2,3]){
     n.beast.phase=phase;n.beast.turn=0;
     const {code}=bestiaryPlan(n.beast);
     ok(Object.hasOwn(terrainWards42,code),'signature '+region);
     bestiaryWind(j,n,code);
     ok(bestiaryThreat(j,n)&&bestiaryValid(n),'telegraph '+code);
     const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));bestiaryWarning(n,ring);
     ok(ring.geometry.attributes.position.count>0&&Number.isFinite(ring.scale.x),'geometry');
     j.x=12;ok(!bestiaryThreat(j,n),'clear '+code);j.x=0;
     tested.add(code);out.foes++;
    }
   }
   out.forms=tested.size;
   ok(tested.size===10,'terrain coverage');
   const squad=fresh();startExpanse(squad,0,1);
   const battle=squad.journey;
   battle.grid.fill(1);battle.fog.fill(1);battle.x=battle.z=0;
   const lead=bestiaryFoe(0,0,1,0,1),wing=bestiaryFoe(0,0,1,0,3);
   battle.nodes=[lead,wing];let motion;
   const drift=(x,z,speed)=>{motion=[x,z,speed]};
   ok(!bracket42(battle,wing,3,0,-1,drift,2.42),'no flank without a committed ally');
   bestiaryWind(battle,lead,'B');
   ok(bracket42(battle,wing,3,0,-1,drift,2.42)&&motion[0]!==0,'no coordinated flank');
   lead.z=26;ok(!bracket42(battle,wing,3,0,-1,drift,2.42),'hidden ally');
   const initial=state;
   state=squad;
   try{
    for(const code of tested){
     lead.z=1;lead.x=0;lead.open=0;battle.x=0;battle.z=3.1;
     bestiaryWind(battle,lead,code);
     if(code==='rock')battle.x+=.4;
     battle.cool=battle.roll=0;battle.counter=battle.ward=battle.might=battle.haste=2;
     battle.stamina=90;
     wardImpact42(squad,lead,0,true);
     ok(battle.stamina===90&&!battle.cool&&!battle.roll,'protected hit '+code);
     wardImpact42(squad,lead,1,true);
     ok(battle.x!==0&&battle.x!==.4||battle.z!==3.1||battle.stamina!==90||battle.cool||battle.roll||!battle.ward||!battle.might,'impact '+code);
     wardImpact42(squad,lead,0,false);ok(lead.open>0,'position reward '+code);
    }
    autoGather={run:true};battle.counter=1.6;
    ok(!readyArt42(battle),'automated technique');
   }finally{autoGather=null;state=initial}
   state=fresh();state.sound=false;
   for(let region=0;region<20;region++)for(const tier of [1,3,5,1]){
    ok(startExpanse(state,region,tier),'start');
    const j=state.journey,n=j.nodes.find(q=>q.role==='lord');
    for(const q of j.nodes){
     if(q.site!=null){q.done=true;if(q.angle)q.turn=q.angle}
     if(q.role==='guard'){q.done=true;q.hp=0}
    }
    j.found=3;j.x=n.x;j.z=n.z;
    const prior=state.armory42?.ranks[region]||0;
    ok(hitEnemy(state,n,900000)>0,'kill');
    ok(j.cleared&&state.armory42.ranks[region]===Math.max(prior,relicRank42(tier)),'earn');
    ok((j.relic42===region)===(prior<relicRank42(tier)),'one receipt');
    ok(!hitEnemy(state,n,900000)&&!pinRelic42(state,region),'duplicate or pin in combat');
    ok(checkSave(JSON.parse(JSON.stringify(state))),'live save '+region+' '+tier);
    if(j.relic42!=null)out.awards++;
    state.journey=null;
   }
   ok(validCombat42(state)&&checkSave(state),'restored');
   for(const fn of [
     s=>s.armory42.kits[0]=[1,1],s=>s.armory42.kits[1][0]=20,s=>s.armory42.kits.pop(),
     s=>s.armory42.ranks[2]=4,s=>s.armory42.ranks.pop(),s=>s.armory42.ranks[0]=.5,
     s=>s.outlands[2]=0,s=>s.armory42=null,s=>s.armory42.kits[0]=null,
     s=>{s.armory42.kits[0]=[1,-1];s.armory42.ranks[1]=0}
   ]){
    const bad=structuredClone(state);fn(bad);
    ok(!checkSave(bad),'invalid input '+out.invalid);out.invalid++;
   }
   for(let i=0;i<10;i++){
    const before=JSON.stringify(heroStats(state));
    ok(pinRelic42(state,2*i)&&pinRelic42(state,2*i+1)&&relicPair42(relicKit42(state))===i,'pair '+i);
    ok(!pinRelic42(state,(2*i+2)%20),'no silent overwrite');
    ok(JSON.stringify(heroStats(state))!==before,'stat delta '+i);
    pinRelic42(state,2*i);pinRelic42(state,2*i+1);
    ok(before===JSON.stringify(heroStats(state)),'reversible');
   }
   for(let w=0;w<6;w++){
    const s=fresh();const item=heroCatalog.find(p=>p.weapon===w);
    s.hero.bag.push({id:item.id,gem:-1,enchant:-1});heroKit(s).wear[0]=item.id;
    depart(s,0);const j=s.journey,n=monster(0,0,1,false),other=monster(0,0,0,false);j.nodes=[n,other];
    j.counter=1;j.cool=.4;j.stamina=20;
    const result=counter42(s,n,20);
    ok([result===28&&j.guard===.4,n.open===2.2,other.hp===other.max-15,n.slow===4,j.cool===0&&j.haste===2,other.hp<other.max&&j.stamina===35][w],'technique '+w);
    ok(counter42(s,n,20)===20&&!readyArt42(j),'double technique');
    out.skills++;
   }
   refresh();action('hero');return out;
  });
  assert.deepEqual(stats,{awards:60,foes:80,forms:10,skills:6,invalid:10});
  await tap('hr:relics');
  const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/combat42-'+name+'.png'})};
  await photo('relics');
  const hp=await ev('health(state)');
  await tap('hr:relic:0');await tap('hr:relic:1');
  assert.equal(await ev('health(state)'),hp+16);
  await photo('pair');
  await tap('hr:back');await photo('bag');
  await tap('hr:kit:1');assert.equal(await ev('health(state)'),hp);
  await tap('hr:kit:0');await p.reload();
  assert.equal(await ev('health(state)'),hp+16);
  await ev('state.sound=false;action("hero");action("hr:relics")');
  for(const [width,height] of [[320,480],[568,320],[412,915]]){
   await p.setViewportSize({width,height});
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1&&[...modal.querySelectorAll(".relicRow42")].every(b=>b.offsetHeight>=44)'));
  }
  await p.setViewportSize({width:360,height:780});
  await p.evaluate(()=>{
   state=fresh();state.chapter=10;state.sound=false;depart(state,0);
   const j=state.journey;j.room='hunt';const room=current(j);room.seen=true;j.nodes=room.nodes;
   j.x=0;j.z=.45;
   const n=threat(j);n.x=0;n.z=-.72;n.rest=1.8;
   j.counter=1.65;j.cool=0;refresh();fieldHUD();
  });
  await p.waitForFunction('document.querySelector(".strike").dataset.technique42==="Riposte"');
  await photo('riposte');
  await tap('act');
  assert(await ev('state.journey.tempo42>0&&state.journey.nodes.some(n=>enemy(n)&&n.hp<n.max)'));
  await p.evaluate(()=>{
   state=fresh();state.sound=false;Math.random=roll23(72);startExpanse(state,1,1);
   const j=state.journey,n=j.nodes.find(q=>q.role==='lord');
   j.found=3;
   for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x;j.z=n.z;
   n.hp=Math.ceil(n.max*.63);n.rest=0;
   recenter(j.x,j.z);refresh();
  });
  await p.waitForFunction('state.journey.nodes.some(q=>q.role==="lord"&&q.wind>0&&q.beast.phase===2)');
  await photo('ward');
  assert(await ev('checkSave(state)'));
  await ev("window.crownPause()");await p.reload();
  assert(await ev('state.journey.nodes.some(q=>q.role==="lord"&&q.beast.phase===2)'));
  assert.deepEqual(errors,[]);
  console.log('PASS relics, phases, weapon counters, save and touch',stats);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
