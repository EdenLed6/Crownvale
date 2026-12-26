'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const ev=str=>p.evaluate(str),tap=x=>p.locator('[data-do="'+x+'"]:visible').last().tap();
  const shot=async f=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/watch13-'+f+'.png'})};
  assert(await ev("state=fresh();watchAction13('0-0');!state.watch13"));
  await ev('state.works13=blankWorks13();state.works13.levels.fill(1,0,4);state.sound=false;refresh()');
  await tap('realm');await tap('works13:open');
  await p.locator('details.watch13 summary').tap();await tap('watch13:0-1');await shot('choice');
  assert.equal(await ev('restore().watch13.side'),1);
  await tap('close');await tap('travel');await tap('find11');
  await tap('see11:land:10');assert.equal(await ev('atlas23.tier'),4,'suggested watch should open at eligible risk');await tap('risk:4');await shot('road');
  assert.match(await p.locator('.worldSheet').innerText(),/Dodge two attacks/);
  await tap('venture');await require('./follow-road.cjs')(p,'wild:wood');
  assert(await ev('!!state.journey.watch13'));await tap('status');await shot('watch');
  const result=await ev(`(()=>{
   const verify=(a,m)=>{if(!a)throw Error(m)};
   const rows=[];
   for(let policy=0;policy<3;policy++){
    const seen=new Set(),places=new Set(),goals=new Set(),rules=new Set(),pairs=new Set();
    let last,repeat=0,chain=1,longest=1;
    for(let t=0;t<365;t++){
     const side=policy===2?((t*17+Math.floor(t/3))%2):policy,o=watchOffer13(t,side);
     const key=[o.region,o.duty,o.rule].join('/');
     if(last?.region===o.region)repeat++;
     chain=last?.duty===o.duty?chain+1:1;longest=Math.max(longest,chain);
     last=o;seen.add(key);places.add(o.region);goals.add(o.duty);rules.add(o.rule);pairs.add(o.duty+'/'+o.rule);
    }
    rows.push([seen.size,places.size,goals.size,rules.size,pairs.size,repeat,longest]);
   }
   const s=state;s.journey=null;let checks=0;
   for(let turn=0;turn<365;turn++){
    const side=turn%2,o=watchOffer13(turn,side);
    s.watch13={turn,side};
    verify(startExpanse(s,o.region,o.tier),'launch');
    let j=s.journey,r=j.watch13;
    verify(validWatch13(s)&&r.duty===o.duty,'load');
    verify(unpackVale(JSON.stringify(s)).journey.watch13.rule===r.rule,'roundtrip');
    verify(!settleWatch13(s,j),'early');
    if(r.rule===0){j.clock=0;verify(fieldVision(j)===7,'fog')}
    if(r.rule===2){s.potion=2;j.hp=1;tonic(s);verify(j.hp===24,'red rain');watchDodge13(j,true);verify(j.hp===36,'restore')}
    if(r.rule===3){j.roll=0;watchDodge13(j,false);verify(j.roll===1,'ground')}
    if(r.duty===0)j.fog.fill(1);
    if(r.duty===1)j.kills=4;
    if(r.duty===2){watchDodge13(j,true);watchDodge13(j,true)}
    if(r.duty===3)j.cleared=true;
    if(r.duty===4)for(const n of j.nodes.filter(x=>x.stash).slice(0,4)){j.x=n.x;j.z=n.z;n.done=true;tickWatch13(j)}
    if(r.duty===5)j.found=3;
    tickWatch13(j);verify(r.done,'progress '+r.duty);
    const old=s.domain.bars;
    j.hp=0;verify(!settleWatch13(s,j),'dead');j.hp=1;
    verify(settleWatch13(s,j)&&s.domain.bars===old+2,'reward');
    verify(!settleWatch13(s,j),'duplicate');
    s.journey=null;verify(validWatch13(s)&&s.watch13.turn===turn+1,'persist');checks++;
   }
   s.watch13.side=3;verify(!validWatch13(s),'bad side');s.watch13.side=-1;
   return {rows,checks};
  })()`);
  console.log('Watches [unique region/duty/rule, regions, goals, rules, pairs, adjacent same land, longest duty run]',result);
  assert.equal(result.checks,365);
  for(const [seen,places,goals,rules,pairs,repeat,longest] of result.rows){
   assert(seen>=300);assert.equal(places,20);assert.equal(goals,6);assert.equal(rules,5);
   assert.equal(pairs,30);assert.equal(repeat,0);assert(longest<=3);
  }
  assert.deepEqual(errors,[]);console.log('PASS 365 simulated returns, save gates, field rules, touch selection');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
