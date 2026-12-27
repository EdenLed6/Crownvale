'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6000);
  const ev=x=>p.evaluate(x),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const snapshot=async k=>{if(process.env.SHOTS17)await p.screenshot({animations:'disabled',path:path.join(process.env.SHOTS17,k+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await tap('jobs16');
  assert.equal(await p.locator('.crew17').count(),1,'Work must expose production jobs');
  await p.locator('.crew17 summary').tap();
  await tap('jobs16:crewAdd-0');
  assert.deepEqual(await ev('[freeHands(state),state.posts17]'),[4,[1,0,0]]);
  assert(await p.locator('[data-do="jobs16:crewAdd-0"]').isDisabled());
  assert(await ev('modal.querySelector(".crew17").open && modal.querySelector(".crew17").scrollWidth<=modal.querySelector(".crew17").clientWidth+1'));
  await snapshot('crew17');
  await p.reload();assert.deepEqual(await ev('state.posts17'),[1,0,0]);
  const before=await ev('state.food');
  await ev('state.sound=false;depart(state,0);homecoming()');
  assert.equal(await ev('state.food'),before);
  await ev('closePanel();depart(state,0);state.journey.cleared=true;homecoming(true)');
  assert.equal(await p.locator('.paid17').count(),0);
  const food=await ev('state.food');
  await ev('closePanel();depart(state,0);state.journey.cleared=true;homecoming();homecoming()');
  assert.equal(await ev('state.food'),food+1);
  assert.match(await p.locator('.paid17').innerText(),/Workers/);
  await snapshot('provisions17');
  await ev('closePanel();refresh()');await tap('jobs16');await p.locator('.crew17 summary').tap();
  await tap('jobs16:crewSub-0');assert.equal(await ev('freeHands(state)'),5);
  await ev(`(()=>{
    const check=(b,n)=>{if(!b)throw Error(n)},s=fresh();initJobs16(s);
    for(const x of [Array(3),[0,1],null,'',[2,0,0],[0,1,0],[-1,0,0],[0,0.5,0]]){s.posts17=x;check(!validDomain(s),'bad roster '+x)}
    delete s.posts17;check(validDomain(s),'legacy roster');
    check(!postWorker17(s,1,1)&&!postWorker17(s,0,-1),'missing or negative');
    s.town[1].l=3;s.town[0].l=3;
    for(const t of ['mill','quarry'])s.town.push({t,x:9,z:t==='mill'?9:-9,l:3,at:Date.now()});
    check(postWorker17(s,0,1)&&postWorker17(s,1,1)&&postWorker17(s,2,1),'first workers');
    check(postWorker17(s,0,1)&&postWorker17(s,1,1)&&!postWorker17(s,2,1),'shared cap');
    check(removalBlocked161(s,s.town[1]),'staffed site removal');
    check(!queueJob16(s,{kind:'build',t:'house',x:-9,z:9}),'cannot overcommit');
    recall161(s);check(freeHands(s)===1,'recall');
    check(validDomain(s),'valid');
    const a=postYield17(s,0);s.domain.known=[0];check(postYield17(s,0)===a+1,'research gain');
    s.journey={};check(!postWorker17(s,0,-1),'journey lock');
   })()`);
  assert.deepEqual(errors,[]);console.log('PASS worker assignments, reload, recall, reserve, research, automatic queue protection, retreat, defeat and victory');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
