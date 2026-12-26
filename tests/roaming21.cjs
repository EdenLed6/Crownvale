const followRoad=require('./follow-road.cjs');
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rules(){
 const s=fresh();
 assert(!startWild(s,'wood',true),'Bounties require first exploration');
 s.explorations={wood:1,coast:1,dunes:1};
 for(const k of wildKeys){
  const routes=new Set,quarries=new Set;
  for(let i=1;i<=12;i++){
   s.explorations[k]=i;
   assert(startWild(s,k,true));
   const j=s.journey,before=s.steel;
   assert(!finishWild(s),'Unfinished hunts cannot be cashed in');
   const path=j.nodes.filter(n=>n.trail!=null);
   routes.add(path.map(n=>[n.x,n.z]).join('/'));
   assert.equal(path.length,3);
   assert(!wildActive(j,path[1]));
   const bad=structuredClone(s);bad.journey.nodes.find(n=>n.trail===2).trail=1;assert(!checkSave(bad));
   for(let q=0;q<3;q++){
    const n=wildObjective(j).n;
    assert.equal(n.trail,q);
    Object.assign(j,{x:n.x,z:n.z});updateWild(j,.1);assert(wildUse(s,n));assert(!wildUse(s,n));
    assert(checkSave(structuredClone(s)));
    if(i%2===0&&q===0){assert(flushQuarry(s));assert(!flushQuarry(s));break}
   }
   const prey=wildObjective(j).n;
   assert(prey.quarry);quarries.add(prey.heroName);assert(!finishWild(s));
   const x=prey.x,z=prey.z;updateWild(j,.42);assert(Math.hypot(prey.x-x,prey.z-z)>0,'The beast should roam');
   const [jx,jz]=[prey.x,prey.z+1];
   Object.assign(j,{x:jx,z:jz});prey.hp=1;attack(s,prey);
   assert(prey.done);assert.equal(s.steel,before);
   assert(wildObjective(j).n.trail==null,'An abandoned sign must never mask the next objective');
   assert(!finishWild(s),'Beast slain still requires the land objective');
   const use=n=>{j.x=n.x;j.z=n.z;updateWild(j,.1);return wildUse(s,n)};
   if(k==='wood'){
    for(const n of allNodes(j,'wisp'))use(n);
    const deer=findNode(j,'stag');
    for(let f=0;f<90;f++){j.x=deer.x;j.z=deer.z;updateWild(j,.1)}
    use(findNode(j,'treeheart'));
   }else if(k==='coast'){
    for(const n of allNodes(j,'beacon'))use(n);
    use(findNode(j,'wreck'));const land=findNode(j,'landing');use(land);
    for(let f=0;f<95;f++)updateWild(j,.1);
    use(land);
   }else{
    for(const n of allNodes(j,'relic').filter(n=>n.trail==null))use(n);
    for(const n of allNodes(j,'obelisk'))use(n);
    use(findNode(j,'orrery'));
    assert(!finishWild(s),'Reading every pillar without solving cannot earn steel');
    j.code=j.pattern.map(i=>skyHue.indexOf(allNodes(j,'obelisk')[i].hue));assert(alignSky(s));
   }
   assert(j.cleared);assert.equal(s.steel,before+(i%2===0?5:3));assert(!finishWild(s));
   assert(checkSave(JSON.parse(JSON.stringify(s))));s.journey=null;
  }
  assert(routes.size>=8);assert(quarries.size>=3);
 }
 console.log('PASS 36 hunts, variant routes, moving prey, early summons, double claim, joint objective, save validation');
}
async function browserTest(){
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errs=[];
  p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(6000);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const ev=txt=>p.evaluate(txt),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap();
  const shot=async name=>{if(process.argv.includes('--captures'))await p.screenshot({path:'qa/v21-'+name+'.png'})};
  await ev('state.explorations={wood:1,coast:1,dunes:1};state.chapter=2;save()');
  await tap('travel');await tap('outdoors');
  assert.equal(await p.locator('.roamOffer').count(),3);
  assert.equal(await p.locator('[data-do="wildBrief:wood"]').count(),1);
  await tap('wildBrief:wood');await shot('quarry');
  await p.locator('#roamHunt').tap();await followRoad(p,'roamHunt');assert(await ev('!!state.journey?.hunt'));
  await shot('tracks');
  await ev('(()=>{const j=state.journey,n=wildObjective(j).n;j.x=n.x;j.z=n.z;updateWild(j,.1);interact(n)})()');
  await p.reload();assert(await ev('state.journey.hunt.signs===1'));
  await p.locator('#roamRush').tap();assert(await ev('wildObjective(state.journey).n.quarry'));
  await tap('status');await shot('bounty');
  assert.deepEqual(errs,[]);
  console.log('PASS mobile hunt launch, clue, save, atlas ambush and live target');
 }finally{await b.close()}
}
(async()=>{
 if(!process.argv.includes('--ui'))eval(['rules','legends','progress','dungeon','wild','hunt','hero'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n')+'\n('+rules.toString()+')()');
 if(!process.argv.includes('--logic'))await browserTest()
})().catch(e=>{console.error(e);process.exitCode=1});
