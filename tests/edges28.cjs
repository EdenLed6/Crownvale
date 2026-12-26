'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  const cases=await p.evaluate(()=>{
   const passed=[],ok=(v,msg)=>{if(!v)throw Error(msg);passed.push(msg)};
   const reset=()=>{closePanel();goal=null;state=fresh();state.chapter=10;refresh();return state};
   const s=reset();watchPanel(0);ok(modal.hidden,'early watch refusal');
   ok(!sagaLaunch(s,0,'contract',1,-1,false,true),'direct invalid launch');
   const land=regions23[0];regions23[0]=null;
   try{ok(!startCommission(s,0,0)&&!s.journey,'missing terrain')}finally{regions23[0]=land}
   ok(startCommission(s,0,0),'field');
   const j=s.journey;
   j.found=3;j.nodes.find(n=>n.role==='lord').done=true;j.cleared=true;
   const funds=s.gold,wins=s.hero.wins;
   ok(!completeCommission(s,j),'missing field victory');
   s.saga.books[0].contract.push(0);
   ok(!completeCommission(s,j)&&funds===s.gold&&wins===s.hero.wins,'stale contract');
   s.journey=null;
   Object.assign(s.saga.books[0],{story:8,choice:0});
   ok(startWatch(s,0,0),'launch');refresh();status();
   ok(modal.innerText.includes('55%'),'watch rule visible');closePanel();
   const trip=s.journey;
   trip.saga.floor=2;trip.cleared=true;sagaLanding(trip,'lair');trip.nodes.forEach(n=>n.done=true);
   trip.saga.stages[0]=99;
   ok(!sagaClear(s,trip)&&!s.saga.books[0].watch,'corrupt victory');
   s.journey=null;s.bells=12;
   ok(belfry(s).includes('All twelve'),'last bell');
   const n={beast:{mutation:1},x:0,z:0},other={beast:{},x:2,z:0};
   bestiaryDamage({journey:{nodes:[n,other]}},n,100);
   ok(n.beast.called&&other.beast.alarm===4,'beast alarm');other.beast.alarm=0;
   bestiaryDamage({journey:{nodes:[n,other]}},n,100);ok(other.beast.alarm===0,'one alarm');
   reset();action('startHunt');ok(state.journey?.legend&&state.journey.road,'hunt shortcut');
   reset();startWild(state,'dunes');refresh();interact(null);ok(!!goal,'scouting');
   const d=state.journey;d.code=[];action('solveSky');ok($('toast').textContent.includes('grind'),'bad sky');
   reset();depart(state,0);refresh();
   const a=state.journey,node={t:'wood',x:a.x,z:a.z,done:false};a.nodes.push(node);const wood=state.wood;
   interact(node);ok(state.wood>wood,'loose supplies');action('act');
   a.nodes.push({t:'shrine',x:a.x,z:a.z});action('solve');ok($('toast').textContent.includes('silent'),'incorrect shrine');
   return passed;
  });
  assert.deepEqual(errors,[]);console.log('PASS',cases);
 }finally{await b.close()}
})();
