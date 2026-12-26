'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 const shot=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/tactics7-'+tag+'.png'})};
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
 const start='closePanel();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,7,3);refresh()';
 await ev(start);await tap('hr:plan5');
 const press=key=>p.locator('[data-school7="'+key+'"]').tap();
 await p.locator('.school7 summary').tap();
 await press('choose:0');
 assert(await ev('selected7(state)===0&&checkSave(state)'));
 await press('auto:0');
 assert(await ev('!state.schools7.auto[0]'));
 await press('auto:0');
 for(const [width,height] of [[320,480],[360,780],[740,360]]){
  await p.setViewportSize({width,height});
  assert(await ev("Array.from(document.querySelectorAll('.school7 button')).every(b=>b.offsetHeight>=44&&b.getBoundingClientRect().right<=innerWidth)"),'small button '+width);
 }
 await p.setViewportSize({width:360,height:780});
 await shot('style');
 await tap('close');
 await ev('window.crownPause()');await p.reload();
 assert(await ev('selected7(state)===0&&checkSave(state)'));
 await tap('close');
 await ev(`(()=>{
  const s=state,j=s.journey;
  const n=j.nodes.find(q=>q.beast&&!q.role);
  n.x=j.x;n.z=j.z-.74;
  n.rest=4.9;
  const c=combatState7(j);
  setupBattle5(j);
  c.charge=3;
  study7(s,'auto',0);
  s.outlands??=Array(20).fill(0);s.outlands[1]=1;s.schools7.marks[0]|=2;
  refresh();
 })()`);
 await tap('hr:plan5');await p.locator('.school7 summary').tap();
 await press('branch:1');await press('ready:0');
 assert(await ev("state.journey.combat7.armed&&checkSave(state)"),'manual arming');
 await shot('armed');await tap('close');
 await tap('act');
 const proof=await ev(`(()=>{
  const j=state.journey,n=j.nodes.find(q=>q.beast&&!q.role);
  const hit=n.max-n.hp;
  return [hit,j.combat7.spent,j.guard,j.ward,checkSave(state)];
 })()`);
 assert(proof[0]>0&&proof[1]===1&&proof[2]>0&&proof[3]>0&&proof[4],'attack '+JSON.stringify(proof));
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 await shot('sigil');
 const results=await p.evaluate(()=>{
  const ok=(v,k)=>{if(!v)throw Error(k)};
  const counts={strokes:0,builds:0,regions:0,patterns:0};
  try{
   for(let id=0;id<3;id++)for(let trait=0;trait<3;trait++){
    const s=state=fresh();s.chapter=10;s.sound=false;startExpanse(s,7,3);
    const j=s.journey;
    ok(validTactics7(s)&&j.formation7,'new campaign');
    ok(!study7(s,'choose',3),'unknown style');
    ok(study7(s,'choose',id),'pick');
    ok(!study7(s,'branch',1),'locked trait');
    if(trait){s.outlands??=Array(20).fill(0);s.outlands[0]=1;s.schools7.marks[id]=1;ok(study7(s,'branch',trait),'trait')}
    const n=j.nodes.find(q=>q.beast&&!q.role);
    ok(n,'no beast');n.x=j.x;n.z=j.z-.5;
    const q=j.nodes.find(v=>v!==n&&v.beast&&!v.role);
    q.x=j.x+.55;q.z=n.z;
    ok(study7(s,'auto',id),'manual');
    ok(!study7(s,'ready',id),'premature arming');
    const old=structuredClone(s);delete old.schools7;delete old.journey.combat7;delete old.journey.formation7;
    ok(checkSave(old)&&selected7(old)===-1,'old v6');
    const tampered=structuredClone(s);tampered.schools7.marks[2]=1<<17;ok(!checkSave(tampered),'unearned medals');
    const c=j.combat7;
    for(let i=0;i<10;i++){
     strikeBattle5(s,n,100,0);tickBattle5(s,.65,0);
    }
    ok(c.charge===3&&!c.spent,'holding '+JSON.stringify(c));
    ok(study7(s,'ready',id),'arm');
    ok(checkSave(s),'manual save '+id+'-'+trait);
    delete j.battle5;c.lock=.5;c.flash=.4;combatState7(j);
    ok(!c.lock&&!c.flash,'stale transient after changing floors');
    const before=q.hp;j.roll=.5;j.cool=.75;j.stamina=0;
    const hit=strikeBattle5(s,n,100,0);
    ok(hit>100&&c.spent===(1<<id)&&c.charge===0&&!c.armed,'cast');
    if(id===0)ok(j.ward>0&&q.open>0&&(trait!==1||j.guard>0)&&(trait!==2||j.stamina>0),'bastion');
    if(id===1)ok(n.slow>0&&j.roll===0&&(trait!==1||j.cool<.5)&&(trait!==2||q.slow>0),'harrier');
    if(id===2)ok(trait===2?q.rest>1:q.hp<before,'tempest');
    ok(checkSave(s),'post-cast '+id+'-'+trait);
    ok(!awardSchool7(s,j),'early medal');
    for(const v of j.nodes){
     if(v.site!=null){v.done=true;v.turn=v.angle}
     if(v.role==='guard'||v.role==='lord'){v.done=true;v.hp=0}
    }
    j.found=3;resolveField(s);
    ok((s.schools7.marks[id]&(1<<7))&&!awardSchool7(s,j),'medal');
    ok(checkSave(s),'resolved '+id+'-'+trait);
    counts.builds++;
   }
   const clans=new Set();
   for(let i=0;i<20;i++)for(let tier=1;tier<=5;tier++){
    const s=fresh();s.chapter=10;s.sound=false;startExpanse(s,i,tier);
    const j=s.journey,f=j.formation7;
    ok(!!f===(tier>=3)&&checkSave(s),'formation '+i+' x '+tier);
    counts.regions++;
    if(!f)continue;
    clans.add(f.style);
    ok(!validTactics7({...s,journey:{...j,formation7:{...f,volley:2}}}),'bad sequence');
    j.found=3;j.grid.fill(1);j.x=j.z=0;j.hp=100000;j.cool=0;
    const friend=bestiaryFoe(i,0,tier,.4,1.4),ally=bestiaryFoe(i,1,tier,0,2);
    j.nodes=[friend,ally];ally.hp=1;bestiaryWind(j,ally,'H');
    let moved=0;
    ok(advancePack7(j,friend,1.45,0,-1,()=>moved++,1)&&moved,'support');
    if(f.style===2)ok(f.aided&&ally.hp>1,'mend');
    ally.slow=1;
    ok(!commander7(j,friend),'snare breaks order');
    for(let boss=0;boss<2;boss++)for(let phase=1;phase<=3;phase++)for(const range of [1,3.6]){
     const n=bestiaryFoe(i,0,tier,0,range,boss);
     j.nodes=[n];j.counter=0;j.x=j.z=0;n.beast.phase=phase;
     for(let k=0;k<3;k++)readStrike7(s,n,false);
     ok(readStrike7(s,n,true)>.3&&!f.read&&n.open,'break');
     n.open=0;
     for(let k=0;k<3;k++)strikeBattle5(s,n,100,0);
     ok(f.read===3&&warbandWind7(j,n,range)&&bestiaryValid(n),'opening');
     bestiaryTick(s,n,n.wind,0,n.wind+.1);
     ok(!f.volley&&j.counter>0&&bestiaryValid(n),'parry');
     n.open=0;j.counter=0;n.z=1;
     for(let k=0;k<3;k++)readStrike7(s,n,false);
     ok(warbandWind7(j,n,1),'repeat');
     bestiaryTick(s,n,n.wind,0,0);
     ok(f.volley===2&&warbandWind7(j,n,dist(n,j))&&bestiaryValid(n),'return '+f.style);
     bestiaryTick(s,n,n.wind,n.wind+.1,0);
     ok(!f.volley&&validTactics7(s)&&bestiaryValid(n),'evade');
     f.volley=2;f.sequence=f.style;n.slow=1;
     bestiaryTick(s,n,.05,0,0);
     ok(!f.volley,'interrupt during recovery');
     counts.patterns++;
    }
   }
   ok(clans.size===5,'styles');
   for(let k=0;k<3;k++){
    const s=fresh();s.chapter=10;s.hero.active=k;startExpanse(s,7,3);
    const j=s.journey,n=bestiaryFoe(7,4,3,j.x,j.z-.5);
    j.nodes=[n];study7(s,'choose',k);
    const c=j.combat7;
    for(let a=0;a<5000;a++){
     strikeBattle5(s,n,80,0);
     tickBattle5(s,.64,0);
     ok(validTactics7(s),'loop '+a);
     counts.strokes++;
    }
    ok(c.spent===(1<<k),'automatic');
    c.charge=4;ok(!validTactics7(s),'overflow');
   }
   return counts;
  }finally{state=fresh();state.sound=false;refresh()}
 });
 assert.deepEqual(errors,[]);
 console.log(results);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
