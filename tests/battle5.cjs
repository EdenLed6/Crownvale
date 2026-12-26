'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 const shot=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/battle5-'+tag+'.png'})};
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 const start=`closePanel();state=fresh();state.chapter=10;state.sound=false;state.town.push({t:"stable",l:1,x:12,z:12,at:Date.now()});startExpanse(state,7,1);refresh()`;
 await ev('document.fonts.ready');await ev(start);
 assert.equal(await p.locator('.tactics5').count(),1,'tactical pause missing');
 await tap('hr:plan5');await p.locator('.skills91 summary').tap();
 const stamp=await ev('state.journey.clock');
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 assert.equal(await ev('state.journey.clock'),stamp,'simulation ran during planning');
 await shot('plan');
 await tap('hr:order5:ride');
 assert(await ev('state.journey.battle5.ride>0&&checkSave(state)'));
 await shot('mount');
 await ev('window.crownPause()');await p.reload();
 assert(await ev('state.journey.battle5.ride>0&&checkSave(state)'));
 await tap('close');
 const direction=await ev("['w','a','d','s'].find((k,i)=>state.journey.grid[fieldId([0,-1,1,0][i],[11,12,12,13][i])])");
 assert(direction,'no walkable exit');
 await p.keyboard.down(direction);
 await p.waitForFunction(()=>state.journey.battle5.run>=3);
 await p.keyboard.up(direction);
 await shot('gallop');
 await ev('closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,0);refresh()');
 await tap('hr:plan5');await p.locator('.skills91 summary').tap();await tap('hr:order5:snare');
 assert(await ev('state.journey.battle5.snare>0&&checkSave(state)'));
 await shot('snare');
 await ev(start);
 for(const [width,height] of [[320,480],[360,780],[412,915],[568,320],[844,390]]){
  await p.setViewportSize({width,height});
  for(const left of [false,true]){
   await ev(`state.access43={left:${left}};screen()`);
   await tap('hr:plan5');await p.locator('.skills91 summary').tap();
   const bad=await ev(`(()=>{const el=modal.firstElementChild;
    const issues=el.scrollWidth>el.clientWidth+1?['overflow']:[];
    for(const b of el.querySelectorAll('.order5')){
     b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();
     if(r.height<44||r.width<44||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))issues.push(b.dataset.do);
    }
    return issues;
   })()`);
   assert.deepEqual(bad,[],width+' '+height+' left='+left);
   await tap('close');
  }
 }
 await p.setViewportSize({width:320,height:480});
 await ev(start);
 await ev(`(()=>{
  state.hunts=1;state.calling5=emptyCalling5();state.calling5.kits[0]={paths:[2,8],item:4};
  const j=state.journey,foes=j.nodes.filter(n=>n.beast&&!n.elite).slice(0,2);
  foes.forEach((n,i)=>{n.x=j.x+(i?.8:-.8);n.z=j.z-.5;n.rest=4});
  refresh();
 })()`);
 await tap('hr:plan5');await p.locator('.skills91 summary').tap();
 const foe=p.locator('.aim5 button').nth(1);
 const target=await foe.getAttribute('data-do');
 await foe.tap();
 assert.equal(await p.locator('.chosen5').getAttribute('data-do'),target);
 assert(await ev("document.querySelector('.foe5').textContent.includes('power')"));
 assert(await ev('modal.firstElementChild.scrollWidth===modal.firstElementChild.clientWidth'));
 await shot('target');
 await tap('hr:order5:hunt');
 assert(await ev('state.journey.battle5.hunt>0&&checkSave(state)'));
 assert.equal(await ev('state.journey.battle5.huntId'),+target.split(':')[2]);
 await shot('pack');
 assert(await ev(`(()=>{
  const occupied=pinList.filter(m=>m.hit&&!m.el.hidden&&dist(state.journey,m.n)<2).map(m=>m.el.getBoundingClientRect());
  return occupied.length>=2&&occupied.every((r,i)=>occupied.slice(i+1).every(s=>s.left>=r.right||s.right<=r.left||s.bottom<=r.top||s.top>=r.bottom));
 })()`),'nearby enemy labels collide');
 await tap('hr:plan5');await p.locator('.skills91 summary').tap();
 assert(await ev("document.querySelector('[data-do=\\\"hr:order5:hunt\\\"]').disabled"));
 await tap('close');
 const checks=await p.evaluate(()=>{
  const passed=[];
  const check=(v,name)=>{if(!v)throw Error(name);passed.push(name)};
  const fixture=(paths=[],item=-1)=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;
   const s=state;s.calling5=emptyCalling5();s.calling5.kits[0]={paths,item};
   depart(s,0);const j=s.journey;
   j.x=j.z=0;
   const n=monster(0,0,1,false),m=monster(0,0,-1,false);
   j.nodes=[n,m];
   return {s,j,n,m};
  };
  {
   const {s,j,n,m}=fixture([0],1),hp=j.hp;
   check(!j.battle5&&validBattle5(s),'legacy migration');
   check(!battleOrder5(s,'ride')&&!battleOrder5(s,'hunt',n)&&!battleOrder5(s,'unknown'),'command gates');
   check(battleOrder5(s,'brace',n)&&!battleOrder5(s,'coat'),'stamina lock');
   check(!intercept5(s,m,.01)&&!intercept5(s,n,2.21),'rear and late strikes');
   n.shell=5;windUp(j,n);n.wind=.04;advance(s,.05);
   check(j.hp===hp&&n.open>2.8&&!n.shell&&j.battle5.fire>0&&j.counter>0&&!j.battle5.brace,'guard break');
   check(strikeBattle5(s,n,100,0)===160&&strikeBattle5(s,n,100,0)===100,'single stored riposte');
   windUp(j,m);m.wind=.04;advance(s,.05);
   check(j.hp<hp,'single block');
   for(const [k,v] of [['snare',13],['oilId',-2],['room',[]],['lastZ',NaN],['run',4]]){
    const old=j.battle5[k];j.battle5[k]=v;
    check(!validBattle5(s),'malformed '+k);j.battle5[k]=old;
   }
   j.room='other';tickBattle5(s,.02,0);
   check(!j.battle5,'clear stale targets');
  }
  {
   const {s,j,n,m}=fixture([7],2);
   check(battleOrder5(s,'snare'),'armed');
   n.shell=5;tickBattle5(s,.03,0);
   check(n.open===4&&n.slow===6&&!n.shell&&!m.slow,'single target snare');
   tickBattle5(s,1.5,0);
   check(battleOrder5(s,'coat')&&strikeBattle5(s,n,100,1)===100,'apply oil');
   check(strikeBattle5(s,m,100,1)===100&&strikeBattle5(s,n,100,1)===210&&strikeBattle5(s,n,100,1)===100,'ignite exposed target once');
   check(evade(j,{x:1,z:0})&&j.immune>.6&&j.x>3.25,'phase step');
  }
  {
   const {s,j,n}=fixture([5,9]);
   j.hp-=5;
   check(tonic(s)&&j.battle5.coat===10&&strikeBattle5(s,n,100,5)===185&&!j.battle5.oil,'alchemical ignition');
   j.stamina=3;check(!battleOrder5(s,'veil')&&j.stamina===3,'stamina floor');
  }
  {
   const {s,j,n}=fixture([1,4]);
   n.z=3;n.face=0;n.rest=0;
   check(battleOrder5(s,'veil')&&j.battle5.veil===7,'ranger vanish');
   advance(s,.1);check(n.z===3&&!n.walk&&!n.wind,'skip unseen pursuit');
   check(strikeBattle5(s,n,100,3)===245&&!j.battle5.veil,'rear bow ambush');
   advance(s,.1);check(n.z<3,'pursuit resumes');
  }
  {
   const {s,j,n}=fixture([8],4);
   check(!battleOrder5(s,'hunt',{...n}),'stale enemy rejected');
   check(battleOrder5(s,'hunt',n)&&j.battle5.hunt===6&&unaware5(j,n,1),'wolf distraction');
   n.done=true;tickBattle5(s,.05,0);check(!j.battle5.hunt,'retire companion');
  }
  {
   const {s,j}=fixture();
   const boss=bestiaryFoe(0,0,4,0,1,0),ally=bestiaryFoe(0,0,4,1,1);
   j.nodes=[boss,ally];j.tier=4;boss.beast.phase=3;bestiaryWind(j,boss,'B');
   check(rallyForce5(j,boss)>boss.force&&strikeBattle5(s,boss,100,1)===72,'rally and guard link');
   ally.slow=1;check(rallyForce5(j,boss)===boss.force&&strikeBattle5(s,boss,100,1)===100,'break rally');
   battleOrder5(s,'brace',boss);boss.wind=.01;
   const hp=j.hp;
   check(!bestiaryTick(s,boss,.02,0,0)&&j.hp===hp&&j.counter&&boss.open>0,'regional brace');
   j.battle5.lock=0;ally.z=3;ally.rest=0;
   battleOrder5(s,'veil');bestiaryTick(s,ally,.02,0,0);
   check(!ally.wind&&!ally.walk,'concealment in regional battle');
  }
  return passed;
 });
 console.log('PASS',checks.length,'combat and state assertions');
 assert.deepEqual(errors,[]);
 console.log('PASS tactical pause, touch orders, mounted movement, save resume, 10 layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
