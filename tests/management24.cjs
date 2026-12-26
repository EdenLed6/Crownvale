'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
  const errors=[],failures=[];
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const check=async(s,label)=>{if(!await ev(s))failures.push(label)};
  const shot=async name=>process.argv.includes('--captures')&&p.screenshot({path:'qa/v24-'+name+'.png',animations:'disabled'});
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
  await p.goto(require('node:url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev(`state.sound=false;state.chapter=4;state.town.push({t:'forge',x:7,z:3,l:1,at:1},{t:'barracks',x:8,z:8,l:1,at:1},{t:'alchemist',x:7,z:-4,l:1,at:1});
   state.xp=1000;state.hero.marks=1;state.hero.skills=[0];state.hero.bag=[{id:0,gem:-1,enchant:-1},{id:10,gem:-1,enchant:-1}];
   state.domain.known=[...Array(120).keys()];state.gold=100;refresh()`);
  await tap('quest');await shot('wall');
  await check('modal.innerText.includes("0/2")','Highkeep II omits both keepsakes');
  await tap('close');
  await ev('state.town[0].l=4;state.town[6].l=4;state.town[2].l=8;refresh()');
  const station=async i=>{await tap('realm');await tap('inspect:'+i);await tap('station:service')};
  await station(5);await tap('hr:catalog');await p.locator('#hrFilter').fill('Gull');await tap('hr:item:10');await shot('pattern');
  await check('modal.querySelectorAll(".dvBack").length===1','Duplicate Back arrows for gear');
  await tap('hr:confirm:10');await ev('gameBack()');
  await check("activeService()==='forge'&&!!modal.querySelector('.hrCompare')",'Back from salvage loses item');
  await tap('close');
  await station(6);await tap('hr:tree');await tap('hr:forget:0');await ev('gameBack()');
  await check("activeService()==='barracks'&&!!modal.querySelector('.hrTree')",'Back from retraining loses tree');
  await tap('close');
  await tap('realm');await tap('inspect:2');await tap('station:ranks');await shot('specialize');
  await check('modal.querySelector(\x60[data-do="school:2:trade"]\x60).innerText.includes("+4")','Level 8 shows rank 4 specialization value');
  await tap('raze:2');await ev('gameBack()');
  await check("modal.querySelector('.sitePanel')?.dataset.mode==='ranks'",'Back from removal abandons ranks');
  await tap('close');
  await p.setViewportSize({width:640,height:360});
  await ev("state.town[2].l=12;openPane('inspect:2')");await tap('station:ranks');
  await check('modal.querySelector(\x60[data-do="school:2:guard"]\x60).innerText.includes("+12 HP")','Maximum specialty value');
  await tap('school:2:guard');await tap('raze:2');await ev('gameBack()');
  await check("modal.querySelector('.sitePanel')?.dataset.mode==='ranks'&&state.town[2].school==='guard'",'Roof selection loses ranks after cancel');
  if(!await ev('modal.hidden'))await tap('close');
  await ev("state.chapter=9;state.town[0].l=2;state.explorations={wood:1,coast:1};refresh()");
  await tap('quest');await check('modal.innerText.includes("2/3")','Highkeep III missing final keepsake');await tap('close');
  await p.setViewportSize({width:320,height:568});
  await station(7);await shot('recipes');
  await check("modal.querySelector('.row:not([disabled]) small').innerText.trim().endsWith('1 tonic')",'Single tonic count missing');
  await tap('close');
  await check(`(()=>{
   const invalid=change=>{const s=fresh();change(s);return !checkSave(s)};
   return invalid(s=>s.domain.workers[2]=99)&&invalid(s=>s.domain.workers=[3,2,1])&&invalid(s=>s.town[1].school='guard')&&invalid(s=>s.blade=99)&&invalid(s=>s.coat=99)&&invalid(s=>s.training={grace:2})
  })()`,'Invalid bonuses accepted on import');
  await check(`(()=>{
   const s=fresh();s.town[0].l=2;s.chapter=0;s.town.push({t:'mill',x:4,z:-7,l:1,at:0});
   give(s,cost(1000,1000,1000,1000));s.steel=10;s.journey={};
   const before=JSON.stringify(s);
   return !upgrade(s,1)&&!claim(s)&&!construct(s,'house',10,-7)&&!collect(s,5)&&before===JSON.stringify(s)
  })()`,'Town actions mutated an active journey');
  await check(`(()=>{
   const s=fresh(),n=bestiaryFoe(0,2,1,0,0,-1),before=n.hp;n.beast.mutation=2;
   s.journey={wild:"expanse",expanse:0,grid:Array(841).fill(1),fog:Array(841).fill(0),hazards:[],id:0,x:0,z:1.2,hp:health(s),found:3,clock:0,loot:cost(),xp:0,kills:0,nodes:[n],cleared:true,
    shot:.1,mark:{damage:20,index:0,slow:false}};
   heroAdvance(s,.1);
   return before-n.hp===10&&pins.querySelector('.pop')?.textContent==='-10'
  })()`,'Defended projectile popup reports unmitigated damage');
  assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
  console.log('PASS management navigation, specialties, quest prerequisites, workshop output, import guards and journey isolation');
 }finally{await browser.close()}
})();
