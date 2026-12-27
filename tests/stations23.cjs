'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const shot=async name=>process.argv.includes('--captures')&&p.screenshot({path:'qa/v23-'+name+'.png',animations:'disabled'});
  const fixture=require('node:path').resolve('tests/kingdom-v22.json');
  if(process.argv.includes('--export-v22')){
   const old=await browser.newPage();
   await old.goto(require('node:url').pathToFileURL(require('path').resolve('backup-v2.2/Crownvale.html')).href);
   const save=await old.evaluate(()=>{
    Object.assign(state,{sound:false,policy:0,charters:[0],potion:6,steel:2,chapter:10,xp:200});
    state.training={grace:1};state.town[0].l=3;state.domain.known=[0];state.domain.workers=[1,0,0];
    state.hero.marks=1;state.hero.skills=[0];give(state,cost(900,900,900,900));
    if(!checkSave(state))throw Error('Bad 2.2 fixture');
    return JSON.stringify(state);
   });
   require('node:fs').writeFileSync(fixture,save);await old.close();
  }
  const legacy=require('node:fs').readFileSync(fixture,'utf8');
  await p.goto(require('node:url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  await ev('document.fonts.ready');
  await tap('bag');
  assert.deepEqual(await ev('[...modal.querySelectorAll("button")].map(b=>b.dataset.do).filter(k=>!/^hr:|^close$/.test(k))'),[],'No crafting or other pages in Bag');
  await shot('bag');await tap('close');
  assert(await ev(`(()=>{
    const s=fresh();Object.assign(s,cost(1000,1000,1000,1000),{xp:150,charters:[0]});
    s.domain.ink=99;s.hero.marks=2;const before=JSON.stringify(s);
    return !craft(s,'potion')&&!craft(s,'blade')&&!train(s,'grace')&&!research(s,0)&&!enact(s,0)&&!heroChange(s,'learn',0)&&!assignHands(s,0,1)&&before===JSON.stringify(s)
  })()`),'Missing stations must block mutation');
  await ev(`state.sound=false;state.domain.ink=50;state.xp=100;state.hero.marks=2;state.charters=[0];state.town[0].l=3;
   ['alchemist','forge','barracks','academy','council','carpenter'].forEach((t,i)=>state.town.push({t,x:10-i*4,z:-9,l:1,at:Date.now()}));give(state,cost(600,600,600,600));refresh()`);
  const station=async i=>{await tap('realm');await tap('inspect:'+i);await tap('station:service')};
  await tap('bag');assert(await ev(`(()=>{const before=JSON.stringify(state);
   for(const a of ['craft:potion','craft:blade','train:grace','studyPay:0','policy:0','plusCrew:0','buy:wood'])action(a);
   return before===JSON.stringify(state)})()`),'Reject actions outside service tabs');await tap('close');
  await station(5);await shot('brew');const before=await ev('state.potion');await tap('craft:potion');assert.equal(await ev('state.potion'),before+1);
  assert.equal(await ev('modal.querySelector("h2").innerText'),'Alchemist');await tap('close');assert(await ev('modal.hidden'));
  await station(6);await shot('smithy');await tap('craft:blade');assert.equal(await ev('state.blade'),1);await tap('close');
  await station(7);await tap('train:grace');await tap('hr:tree');await tap('hr:learn:0');await tap('close');
  await station(8);await tap('studyPay:0');await tap('close');
  await station(9);await tap('plusCrew:0');await tap('policy:0');await tap('close');
  await station(4);await tap('buy:wood');await tap('close');await p.reload();
  assert(await ev('state.training.grace===1&&state.hero.skills.includes(0)&&state.domain.known.includes(0)&&state.policy===0&&state.domain.workers[0]===1&&state.blade===1&&state.potion===4'));
  await ev('state.domain.known=[0,1,2,3,4];openPane("realm")');await tap('inspect:1');await tap('station:service');
  const bread=await ev('state.food');await tap('convert:4');assert.equal(await ev('state.food'),bread+11);await tap('close');
  assert(await ev("(()=>{state.domain.known=Array.from({length:120},(_,i)=>i);state.town.push({t:'quarry',l:1,x:-9,z:9,at:1});management(8);action('station:service');action('study:2');return modal.querySelector('.dvCard').innerText.includes('Discovered')})()"),'Completed branch stays browsable');
  for(const [branch,site] of [1,11,4,5,10,5].entries()){
   const id=20*branch+4;
   assert(await ev(`(()=>{const r=artisanRecipes().find(x=>x.i===${id});
    management(6);action('station:service');const before=JSON.stringify(state);action('convert:'+r.i);
    if(before!==JSON.stringify(state))return false;
    management(${site});action('station:service');
    return activeService()===r.site&&modal.querySelectorAll('[data-do^="convert:"]').length===(r.site==='alchemist'?8:4)
   })()`),'Research recipe at owner only '+id);
   const [g,val]=await ev('Object.entries(artisanRecipes().find(x=>x.i==='+id+').out)[0]');
   const n=await ev('state.'+g);await tap('convert:'+id);assert.equal(await ev('state.'+g),n+val);
  }
  for(const [width,height] of [[320,568],[390,844],[640,360],[844,390]]){
   await p.setViewportSize({width,height});
   const broken=await ev(`[0,1,4,5,6,7,8,9,10].flatMap(i=>{
    management(i);action('station:service');const c=modal.firstChild;
    return c.scrollWidth>c.clientWidth+1||c.querySelector('[data-do="market"],[data-do="bag"],[data-do="travel"],[data-do="realm"]')?[state.town[i].t]:[];
   })`);
   assert.deepEqual(broken,[],width+'px station escape or overflow');
  }
  await p.evaluate(code=>{state=unpackVale(code);refresh()},legacy);
  assert(await ev('checkSave(state)&&state.potion===6&&state.policy===0&&state.domain.workers[0]===1&&state.domain.known.includes(0)&&state.training.grace===1&&state.hero.skills.includes(0)&&!craft(state,"potion")'));
  assert(await ev('!lockReason(fresh(),"alchemist",0)'));
  await p.setViewportSize({width:390,height:844});
  for(const t of ['alchemist','academy','barracks','council','forge']){
   await tap('build');await tap('plan:'+t);await tap('put');await tap('doneBuild');
   assert.equal(await ev('lvl(state,"'+t+'")'),1);
  }
  await p.reload();await station(5);await tap('craft:potion');assert.equal(await ev('state.potion'),7);await tap('close');
  assert.deepEqual(errors,[]);console.log('PASS station ownership, missing building refusals, 9 local services, recipes, persistence, 4 phone sizes, v2.2 import and 5 recovered stations');
 }finally{await browser.close()}
})();
