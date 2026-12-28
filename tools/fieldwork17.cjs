'use strict';
// Run from an extracted APK directory. The fixture supplies sites and two wins.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:360,height:780}});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(10000);
  const ev=s=>p.evaluate(s),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap();
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev(`state.sound=false;state.town[0].l=3;state.gold=300;state.steel=300;state.stone=300;state.wood=300;state.food=200;state.domain.ink=3;
    for(const t of ['academy','mill','quarry']){
     const cells=Array.from({length:361},(_,i)=>[i%19-9,Math.floor(i/19)-9]);
     if(!cells.some(([x,z])=>construct(state,t,x,z)))throw Error(t+' '+lockReason(state,t,0));
    }refresh()`);
  assert(await ev("['academy','farm','mill','quarry'].every(t=>lvl(state,t))&&checkSave(state)"));
  await tap('jobs16');await p.locator('.crew17 summary').tap();
  for(const n of [0,1,2])await tap('jobs16:crewAdd-'+n);
  assert.deepEqual(await ev('state.posts17'),[1,1,1]);
  await tap('close');
  const win=()=>ev('depart(state,0);state.journey.cleared=true;homecoming()');
  const stock=()=>ev('[state.food,state.wood,state.stone]');
  const first=await stock();await win();
  assert.deepEqual(await stock(),first.map(n=>n+1));
  await ev('closePanel();refresh()');await tap('learn');await tap('study:0');await tap('studyPay:0');
  assert(await ev('state.jobs16.queue[0].study===0&&freeHands(state)===1'));
  await ev('state.jobs16.at-=3600000;state.jobs16.queue[0].start-=3600000;save()');
  await p.reload();await p.locator('[data-do=jobs16]').waitFor();
  assert(await ev('state.domain.known.includes(0)&&freeHands(state)===2&&checkSave(state)'));
  assert.deepEqual(await stock(),first.map(n=>n+1),'no passive crew grants');
  await tap('jobs16');await p.locator('.crew17 summary').tap();
  const windmill=p.locator('.crew17 .post229[aria-label="Windmill"]');
  assert.equal(await windmill.count(),1);
  assert.equal(await windmill.locator('strong').innerText(),'Windmill 1/1 · 4 min');
  assert.equal(await windmill.locator('.line229 span').innerText(),'+2 food / expedition win');
  if(process.env.SHOTS17)await p.screenshot({animations:'disabled',path:path.join(process.env.SHOTS17,'research17.png')});
  await tap('close');await win();
  assert.deepEqual(await stock(),first.map((n,i)=>n+(i===0?3:2)));
  const restored=await ev('unpackVale(JSON.stringify(state)).posts17');
  assert.deepEqual(restored,[1,1,1]);assert.deepEqual(errors,[]);
  console.log('PASS Baker, sawyer and mason paid 1 each. First Seed bank study survived simulated offline time. Second win paid 2, 1, 1. Save import preserved all three assignments.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
