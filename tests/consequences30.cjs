'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve((process.argv.includes('--before')?'backup-v2.9/':'')+'web/index.html')).href);
 const ev=s=>p.evaluate(s),snap=n=>p.screenshot({path:'qa/consequences30-'+n+'.png'});
 const old=await ev(`(()=>{
  state=fresh();state.chapter=3;state.steel=12;state.sound=false;const stock=state.wood;
  depart(state,0,true);const j=state.journey;
  j.nodes.push({t:'wolf',legend:false,wind:.01,damage:50,range:4,x:j.x,z:j.z,hp:9,moveName:'Rend'});
  j.hp=1;loot(state,cost(12,8,1,5),80);refresh();tick(.05);
  return {stock,wood:state.wood,steel:state.steel,xp:state.xp,label:modal.innerText}
 })()`);
 console.log(old);assert.equal(old.wood,old.stock+9);assert.equal(old.steel,12);assert.ok(old.xp>=80);
 assert.match(old.label,/Rend/);assert.match(old.label,/Briarwood/);
 await p.waitForFunction('!!endingScene?.finished');await snap('defeat');
 assert(await ev('checkSave(state)&&!state.journey&&state.lostPacks["zone:0"].wood===3'));
 await p.reload();
 assert(await ev(`(()=>{
 const key='zone:0',before=state.wood;
 if(!state.lostPacks[key]||!checkSave(state))return false;
 for(const bad of [{...state.lostPacks,[key]:cost(-1)},{wrong:cost(20)},{[key]:cost(1.2)},{[key]:{wood:1}}])if(checkSave({...state,lostPacks:bad}))return false;
 depart(state,1);startRoad();roadAction('turnHome');
 depart(state,0,true);startRoad();roadAction('turnHome');
 if(state.wood!==before||!state.lostPacks[key])return false;
 depart(state,0,true);startRoad();roadAction('walkRoad');tickRoad(20);
 return state.wood===before+3&&!state.lostPacks[key]&&state.journey.loot.wood===0&&checkSave(state);
 })()`));
 await p.reload();
 assert(await ev('state.wood==='+ (old.stock+12)+'&&!state.lostPacks["zone:0"]'));
 for(const [width,height] of [[390,844],[320,568],[844,390]]){
  await p.setViewportSize({width,height});
  for(const kind of ['victory','boss','lost','empty','return']){
   const report=await p.evaluate(kind=>{
    closePanel();state=fresh();state.chapter=3;state.sound=false;depart(state,0,kind==='boss');
    const j=state.journey;
    if(kind!=='empty')loot(state,cost(64,8,8,10),180);
    j.cleared=['victory','boss'].includes(kind);j.trophy=kind==='boss';j.kills=3;
    if(j.cleared){j.steelEarned=4;j.heroReward='Silver glaive'}
    const fell=kind==='lost'||kind==='empty';if(fell)j.hp=0;
    homecoming(fell);
    const card=modal.querySelector('.card'),btn=card.querySelector('.cta');
    btn.scrollIntoView({block:'nearest'});
    return {fits:card.scrollWidth<=card.clientWidth+1&&btn.getBoundingClientRect().bottom<=innerHeight+1,
     stage:!!endingScene,valid:!!checkSave(state),loss:!!state.lostPacks?.['zone:0'],label:card.innerText};
   },kind);
   assert(report.fits&&report.valid,JSON.stringify([width,kind,report]));
   assert.equal(report.stage,kind!=='return');assert.equal(report.loss,kind==='lost');
   if(kind==='empty')assert.match(report.label,/Nothing lost/);
   if(kind==='boss')assert.match(report.label,/Pale Fang/);
   if(kind==='boss'&&width===390){await p.waitForFunction('endingScene?.finished');await snap('boss')}
   await p.locator('#modal .cta[data-do=close]').tap();assert(await ev('!endingScene&&modal.hidden'));
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS defeat cause, secured XP and steel, reload, canceled trip, one recovery, malformed saves, 15 return layouts');
 }finally{await b.close()}
})();
