'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6500);
  const ev=x=>p.evaluate(x),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const snap=async k=>{if(process.env.SHOTS174)await p.screenshot({path:path.join(process.env.SHOTS174,k+'.png'),animations:'disabled'})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('state.sound=false;state.chapter=1;worldAtlas()');await tap('brief:0');
  assert.equal(await p.locator('.source174').count(),1,'Tracked hunt must show the local production find');
  await snap('find174');
  await ev("closePanel();depart(state,0);state.journey.cleared=true;homecoming()");
  assert.deepEqual(await ev('state.cargo174'),[1,0,0]);
  await ev("closePanel();state.town.push({t:'alchemist',x:-7.5,z:5,l:1,at:1},{t:'academy',x:8,z:-5,l:1,at:1});state.domain.ink=1;refresh()");
  await tap('jobs16');await p.locator('.crew17 summary').tap();await tap('jobs16:crewAdd-0');
  await p.locator('.supply174 summary').tap();
  assert.match(await p.locator('.supply174').innerText(),/Seed bank/);
  assert(await p.locator('[data-do="jobs16:make-0"]').isDisabled());
  await tap('close');await tap('learn');await tap('study:0');await tap('studyPay:0');
  await ev("state.jobs16.at-=3600000;state.jobs16.queue[0].start-=3600000;save()");await p.reload();
  assert(await ev('state.domain.known.includes(0)&&state.cargo174[0]===1'));
  await tap('jobs16');await p.locator('.supply174 summary').tap();
  const food=await ev('state.food'),doses=await ev('state.potion');
  await snap('supply174');await tap('jobs16:make-0');await ev('action("jobs16:make-0")');
  assert.deepEqual(await ev('[state.food,state.potion,state.cargo174[0]]'),[food-4,doses+2,0]);
  await p.reload();assert.equal(await ev('state.potion'),doses+2);
  assert.deepEqual(await ev('state.houses174'),[1,0,0],'The first tonic shipment opens the quarantine story');
  await ev("state.chapter=2;state.sound=false;refresh();worldAtlas()");await tap('brief:1');
  assert.match(await p.locator('.source174').innerText(),/Lantern/);
  await ev("closePanel();depart(state,1);state.journey.hp=1;refresh()");await tap('objective151');
  assert.match(await p.locator('#modal').innerText(),/Last Lantern/);
  await snap('fieldtask174');await ev('closePanel();state.journey.cleared=true;homecoming()');
  assert.equal(await ev('state.houses174[0]'),1,'Failed rescue has no credit');
  await ev('closePanel();depart(state,1);state.journey.cleared=true;homecoming()');
  assert.equal(await ev('state.houses174[0]'),2);
  await ev('closePanel();refresh()');await tap('jobs16');await p.locator('.supply174 summary').tap();
  await p.locator('[data-do="jobs16:choose-0"]').scrollIntoViewIfNeeded();
  await snap('lantern174');
  const hp=await ev('health(state)');
  await tap('jobs16:choose-0');assert.equal(await ev('health(state)'),hp);
  await tap('jobs16:agree-0');assert.equal(await ev('health(state)'),hp+12);
  await p.reload();assert.equal(await ev('health(state)'),hp+12);
  await ev('action("jobs16:agree-1")');assert.equal(await ev('state.houses174[0]'),3);
  await ev('closePanel();refresh()');await tap('quest');await p.locator('[data-tab161=completed]').tap();assert.match(await p.locator('.receipts161').innerText(),/Lantern/);
  await ev(`(()=>{
    for(const [i,trip] of [{id:1},{wild:'coast',run:1,hunt:{kind:0}},{id:3}].entries()){
     const s=fresh();s.houses174=[0,0,0];s.houses174[i]=1;
     houseReturn174(s,{...trip,cleared:true,hp:1000},true);
     if(s.houses174[i]!==2)throw Error('Unreachable on revisit '+i);
     for(let branch=0;branch<2;branch++){
      const copy=structuredClone(s);
      if(!chooseHouse174(copy,2*i+branch)||chooseHouse174(copy,2*i+1-branch))throw Error('duplicate');
      if(i===0&&branch){copy.journey={hp:1};if(tonicAmount15(copy)!==tonicAmount15({...copy,houses174:[]})+10)throw Error('healer')}
      if(i===1){copy.posts17=[0,1,0];if(branch?postYield17(copy,1)!==3:lockTraining(copy)!==1)throw Error('smith')}
      if(i===2&&(branch?amount174(copy,2)!==2:power(copy)!==power(s)+4))throw Error('mine');
     }
    }
   })()`);
  const cases=await ev(`(()=>{
   const check=(ok,name)=>{if(!ok)throw Error(name)},s=fresh();
   for(const c of [null,[],[0,1],[-1,0,0],[0,0,4],[1,0,.2],[0,1,'0'],[1,2,3,0]]){s.cargo174=c;check(!checkSave(s),'malformed cargo')}
   delete s.cargo174;for(const bad of [[4,9,2],[0,1],null,'0']){s.houses174=bad;check(!checkSave(s),'bad guild')}delete s.houses174;check(checkSave(s),'17.0 migration');
   for(const [i,k] of ['zone:0','wild:wood','zone:2'].entries()){
    const site=chains174[i],stock=posts17[i][1],result=site.out;
    const city=fresh();city.domain.known=[posts17[i][3]];city.posts17=[0,0,0];city.posts17[i]=1;
    city.town=[city.town[0],{t:'academy',l:1,x:0,z:9}, {t:posts17[i][0],l:1,x:5,z:0},{t:site.site,l:1,x:12,z:0}];
    if(i===2)city.town.push({t:'forge',l:1,x:-5,z:0});
    for(let t=0;t<9;t++)award174(city,k);
    check(city.cargo174[i]===3,'stock cap');check(!linked174(city,i),'strict radius');
    city.town[3].x=10;check(linked174(city,i),'cluster');
    city[stock]=0;check(!process174(city,i)&&city.cargo174[i]===3,'poor');
    city[stock]=15;city.journey={};check(!process174(city,i),'trip');city.journey=null;
    if(i===1){city.lockpicks=999;check(!process174(city,i),'inventory full');city.lockpicks=0}
    const t=i===2?city.domain:city,old=t[result]||0;
    check(process174(city,i)&&t[result]===old+site.n&&city[stock]===11,'product '+i);
   }
   return Object.keys(trailTable).map(k=>[k,cargoIndex174(k)]);
  })()`);
  assert(cases.every(([,i])=>Number.isInteger(i)&&i>=0&&i<3));
  for(const size of [[320,568],[568,320],[390,844]]){
   await p.setViewportSize({width:size[0],height:size[1]});
   await ev('state.cargo174=[2,2,2];workPanel16();modal.querySelector(".supply174").open=true');
   assert(await ev('Array.from(modal.querySelectorAll(".supply174, .supply174 button")).every(n=>n.scrollWidth<=n.clientWidth+1)'));
  }
  assert.deepEqual(errors,[]);console.log('PASS',cases.length,'sources, 3 supply chains, research, adjacency, caps, save validation, duplicate payment and 3 phone sizes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
