'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6000);
 const ev=s=>page.evaluate(s),tap=a=>page.locator('[data-do="'+a+'"]:visible').last().tap();
 const shot=async f=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/works13-'+f+'.png'})};
 await page.goto(pathToFileURL(require('path').resolve('web/index.html')).href);
 await ev('document.fonts.ready');await ev("state=fresh();state.sound=false;refresh()");
 await tap('realm');await shot('hall');await tap('works13:open');await shot('start');
 assert.equal(await page.locator('.guild13 main h3').innerText(),'Hartwalk · I');
 await tap('works13:take-0');await tap('close');
 assert.equal(await ev('restore().works13.focus'),0);
 await tap('travel');await tap('find11');
 const pick=page.locator('[data-do="see11:land:0"]');
 assert.match(await pick.innerText(),/Hartwalk/);await shot('find');await pick.tap();
 assert.match(await page.locator('.worldSheet').innerText(),/beacons/);
 assert.doesNotMatch(await page.locator('.worldSheet').innerText(),/Different trip/);
 await tap('venture');
 assert.match(await page.locator('.roadAim41').innerText(),/Hartwalk/);
 assert.doesNotMatch(await page.locator('.roadScene').innerText(),/Different trip/);
 await require('./follow-road.cjs')(page,'zone:0');
 assert.equal(await ev('state.journey.survey13.id'),0);
 await tap('status');await shot('field');assert.match(await page.locator('#modal').innerText(),/Hartwalk/);
 await ev("state.journey=null;refresh()");
 const test=await ev(`(()=>{
  const s=state;
  if(!startExpanse(s,0,1))throw Error('field');
  let j=s.journey;
  const q=j.survey13,n=nextSite13(j,workSpec13(s,0));
  n.done=true;n.spentBefore=true;
  j.x=n.x;j.z=n.z;
  tickWorks13(s,j,.1);
  return q.n
 })()`);
 assert.equal(test,1,'survey point stays usable after a cache was depleted');
 const result=await ev(`(()=>{
  const check=(v,why)=>{if(!v)throw Error(why)};
  const s=state;let j=s.journey;
  j.hp=0;check(!worksReturn13(s,j,false)&&!s.works13.proof,'death');
  s.journey=null;
  check(worksAction13('take-19')===false,'locked act');
  check(worksAction13('build-0')===false,'unearned');
  let passes=0,resumes=0,modes=new Set();
  for(let a=0;a<3;a++)for(let i=0;i<20;i++){
   s.works13.levels.fill(a);
   for(let k=0;k<i;k++)s.works13.levels[k]=a+1;
   s.works13.focus=i;s.works13.proof=0;
   const p=workSpec13(s,i);modes.add(p.mode);
   check(structures[p.t]&&regions23[p.region],p.title);
   if(p.tier>1){
    check(startExpanse(s,p.region,p.tier-1)&&!s.journey.survey13,'low risk');s.journey=null
   }
   check(startExpanse(s,p.region,p.tier),'launch');
   j=s.journey;
   check(j.survey13?.id===i&&validWorks13(s),'pin '+p.title);
   check(unpackVale(JSON.stringify(s)).journey.survey13.id===i,'resume');resumes++;
   const q=j.survey13;
   const visit=()=>{
    const n=nextSite13(j,p);check(n,'point');
    const pos=fieldCell(n.x,n.z);
    check(fieldFlood(j.grid,fieldCell(j.x,j.z)).dist[pos]>=0,'no path');
    j.x=n.x;j.z=n.z;j.walk=false;tickWorks13(s,j,.1);
   };
   if(p.mode===2){j.kills=1;visit();check(!q.n,'kill constraint');j.kills=0}
   if(p.mode===3){j.fog.fill(0);visit();check(!q.n,'map');j.fog.fill(1)}
   if(p.mode===5){j.hp=1;visit();check(!q.n,'low hp');j.hp=health(s)}
   if(p.mode===9){visit();check(!q.n,'lord');j.cleared=true}
   if([6,7].includes(p.mode)){
    visit();check(q.n===1,'first light');if(p.mode===6)j.clock=q.until+1;else j.hp--;
    visit();check(!q.n,'lost signal');
   }
   for(let k=0;k<p.target;k++){
    visit();
    if(p.mode===4){
     check(q.n===k,'hold');
     for(let t=0;t<20;t++)tickWorks13(s,j,.1);
    }
    check(q.n===k+1,'step '+p.title);
   }
   if(p.mode===8){check(!surveyed13(j,p),'need objective');j.found=3}
   check(worksReturn13(s,j,false)&&s.works13.proof&(1<<i),'secure');
   check(!worksReturn13(s,j,false),'duplicate');
   s.journey=null;passes++;
  }
  const bad=f=>{const t=structuredClone(s);f(t);check(!validWorks13(t),'invalid accepted')};
  bad(t=>t.works13.levels[9]=4);bad(t=>t.works13.focus=20);bad(t=>t.works13.proof=1<<20);
  state=fresh();state.sound=false;state.works13=blankWorks13();state.works13.proof=3;
  check(!workReady13(state,workSpec13(state,0)),'mill required');
  state.town.push({t:'mill',x:6,z:5,l:1,at:Date.now()});
  const old=state.gold;
  worksAction13('build-0');
  check(state.gold===old-3&&grade13(state,0)===1&&state.works13.proof===2,'construction');
  check(worksAction13('build-0')===false&&state.gold===old-3,'double');
  check(restore().works13.levels[0]===1,'reload');
  const fake={expanse:1,hp:1};
  const food=state.food;
  worksReturn13(state,fake,true);worksReturn13(state,fake,true);
  check(state.food===food+1,'passive');
  state.works13.levels.fill(1);state.works13.proof=0;
  check(startExpanse(state,1,2),'district launch');
  j=state.journey;j.hp-=30;
  const cache=j.nodes.find(n=>n.stash);
  j.x=cache.x;j.z=cache.z;
  useField(j,cache);check(j.hp===health(state)-18,'cache heal');
  check(tonic(state)&&j.immune===2,'ward');
  j.immune=0;j.hp--;check(tonic(state)&&!j.immune,'once');
  const sight=fieldVision(j);
  j.found=1;check(fieldVision(j)>sight+2,'works visibility');
  state.journey=null;state.council13=newMarch13();
  councilReturn13(state,{expanse:0,wild:'expanse',tier:1,hp:1},true);
  check(state.council13.seals===2,'diplomatic boost');
  state.chapter=2;state.journey=null;state.council13=newMarch13();
  councilReturn13(state,{expanse:0,wild:'expanse',tier:3,hp:1},true);
  check(state.council13.seals===3&&validCouncil13(state),'elite seal + district bonus can be saved');
  return {passes,resumes,modes:modes.size}
 })()`);
 assert.deepEqual(result,{passes:60,resumes:60,modes:10});
 await shot('built');
 for(const [width,height] of [[262,534],[320,568],[390,844],[568,320]]){
  await page.setViewportSize({width,height});await ev('worksBoard13(4)');
  assert(await ev("document.querySelector('.guild13').scrollWidth<=document.querySelector('.guild13').clientWidth+1"),width+' overflow');
 }
 assert.deepEqual(errors,[]);console.log('PASS Great works',result,'reachability, constraints, build, save, 4 widths');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
