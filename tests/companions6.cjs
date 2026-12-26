'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
function installHouseFixtures(){
 window.newFamily=(chapter=7)=>{
  const s=fresh();s.sound=false;s.chapter=10;s.stories5=emptyStories5();
  Object.assign(s,{wood:900,food:900,stone:900,gold:900});
  s.saga.books.slice(0,11).forEach(b=>Object.assign(b,{story:8,choice:0}));
  for(let i=0;i<3;i++){
   caseFiles(s)[i].mask=63;resolveCase(s,i,1);
   for(let n=0;n<chapter;n++)history5(s.stories5,i).push(n%2+1);
  }
  return s;
 };
 window.solveHouse=(i,vow)=>{
  const r=houseGame6(i,{vow}),queue=[[r.start,[]]],seen=new Set();
  for(const [v,path] of queue){
   if(r.done(v))return path;
   const k=JSON.stringify(v);if(seen.has(k))continue;seen.add(k);
   for(let n=0;n<r.n;n++){const next=r.step(v,n);if(next!==undefined)queue.push([next,[...path,n]])}
  }
  throw Error('Unreachable verdict '+[i,vow]);
 };
 window.enlist=(s,i,n,city=false)=>{
  const path=houseBook6[i].paths[n-1];
  for(const k of path[0])if(!householdMove6(s,'inspect',i,k))throw Error('read');
  if(!householdMove6(s,'vow',i,n))throw Error('enlist');
  if(city){
   if(!realmAction5(s,'fund',0,path[3],s.realms5?.seq||0))throw Error('fund');
   resolveCompanions6(s);
  }else{
   const j=s.journey={expanse:0,tier:2,hp:health(s),cleared:true,under43:i===1&&n===2,season5:{grant:1,paid:true},front43:{paid:true},grid:[1],fog:[1]};
   if(companionJourney6(s,j,true).length||s.companions6.folk[i].service)throw Error('death');
   if(!companionJourney6(s,j,false).length||companionJourney6(s,j,false).length)throw Error('duplicate service');
   s.journey=null;
  }
 };
}
function exerciseHouse(){
 const ok=(v,m)=>{if(!v)throw Error(m)},solved=[];
 const old=fresh(),copy=JSON.stringify(old);resolveCompanions6(old);
 ok(validCompanions6(old)&&!governor6(old)&&copy===JSON.stringify(old),'legacy');
 for(let i=0;i<3;i++)for(const n of [1,2]){
  const path=solveHouse(i,n);solved.push(path);
  for(const verdict of [1,2])for(const city of [false,true]){
   const s=newFamily(),act=(op,k=0)=>householdMove6(s,op,i,k);
   ok(!act('vow',1)&&!act('govern',-1)&&!act('turn',0),'gates');
   enlist(s,i,n,city);
   const p=s.companions6.folk[i];
   ok(p.service===(city?2:1)&&checkSave(s),'service '+[i,n,city]);
   ok(!act('trial',verdict)&&!act('vow',n)&&act('govern',-1)&&!act('govern',-1),'appointment');
   ok(governor6(s).policy===n&&sagaFollower(s,housePath6(i,p)[4])===2,'additional role');
   ok(!act('turn',17)&&!act('undo')&&act('turn',path[0])&&act('undo')&&act('turn',path[0])&&act('reset'),'undo');
   for(const k of path)ok(act('turn',k)&&checkSave(s),'solve');
   ok(!act('heir',verdict)&&act('trial',verdict)&&!act('trial',verdict),'verdict');
   ok(governor6(s).policy===verdict&&householdVotes6(s).reduce((a,b)=>a+b)===3,'political change');
   for(let k=0;k<5;k++)affectGovernor6(s,i,3-verdict);
   ok(!act('heir',verdict)&&governor6(s).loyalty===0&&sagaFollower(s,housePath6(i,p)[4])===0,'strike');
   for(let k=0;k<5;k++)affectGovernor6(s,i,verdict);
   ok(act('heir',verdict)&&!act('heir',verdict)&&checkSave(s)&&succession6(s).includes(houseBook6[i].name),'heir');
   ok(householdVotes6(s).reduce((a,b)=>a+b)===12,'inheritance');
   for(const bad of [a=>a.folk[i].moves=[],a=>a.heir=4,a=>a.folk[i].seen=0,a=>a.folk[i].loyalty=-1,
     a=>a.folk[i].moves.push(99),a=>a.folk[i].service=0,a=>a.folk[i].vow=3]){
    const fake=structuredClone(s);bad(fake.companions6);ok(!checkSave(fake),'invalid '+bad);
   }
  }
 }
 const local=newFamily();enlist(local,0,1,true);
 ok(householdMove6(local,'govern',0,-1),'appoint governor');
 const loyalty=governor6(local).loyalty;
 ok(realmAction5(local,'envoy',0,0,local.realms5.seq)&&governor6(local).loyalty===loyalty+1,'actual diplomacy');
 const away=local.journey={hp:1};
 ok(!householdMove6(local,'inspect',1,2)&&!companionJourney6(local,away,false).length,'adventuring');
 local.journey=null;
 const completed=newFamily();
 completed.saga.books[11].story=8;completed.saga.books[11].choice=0;completed.saga.ending=1;
 enlist(completed,0,1,true);householdMove6(completed,'govern',0,-1);
 for(const k of solveHouse(0,1))householdMove6(completed,'turn',0,k);
 householdMove6(completed,'trial',0,1);householdMove6(completed,'heir',0,1);
 ok(completed.saga.ending===1&&checkSave(completed),'legacy ending');
 const late=newFamily(1);enlist(late,0,1);
 ok(!householdMove6(late,'govern',0,-1),'no child governor');
 const household=newFamily();enlist(household,0,2);enlist(household,1,2);
 const before=household.companions6.folk[1].loyalty;
 for(const k of solveHouse(0,2))householdMove6(household,'turn',0,k);
 householdMove6(household,'trial',0,1);
 ok(household.companions6.folk[1].loyalty===before-1,'cross-family conflict');
 return solved;
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  page.setDefaultTimeout(4500);const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const run=s=>page.evaluate(s);
  const photo=async name=>{if(process.argv.includes('--shots'))await page.screenshot({path:'qa/companions6-'+name+'.png'})};
  const tap=(op,i,n)=>page.locator('[data-house="'+[op,i,n].join(':')+'"]').tap();
  const open=async()=>{
   await page.locator('.book5>summary').tap();await page.locator('.house6>summary').tap();
  };
  const center=()=>page.locator('.house6').evaluate(el=>el.scrollIntoView({block:'center'}));
  await page.goto(require('url').pathToFileURL(require('path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  await run(installHouseFixtures);
  const paths=await run(exerciseHouse);
  console.log('PASS 24 household histories, 168 invalid saves, oath conditions, influence, loyalty, cross-family conflict and inheritance',JSON.stringify(paths));
  await run('state=newFamily(1);refresh();questPanel()');
  await open();await tap('inspect',0,0);await tap('inspect',0,3);await center();await photo('clues');
  await tap('vow',0,1);await page.reload();await run(installHouseFixtures);
  assert(await run('state.companions6.folk[0].vow===1&&checkSave(state)'));
  for(const [width,height,i,n] of [[320,568,0,1],[360,740,1,2],[390,844,2,1],[720,350,1,1],[412,860,0,2],[320,480,2,2]]){
   await page.setViewportSize({width,height});
   await run('closePanel();state=newFamily();enlist(state,'+i+','+n+',true);refresh();questPanel()');
   await open();await tap('tab',i,0);await tap('govern',i,-1);
   const path=paths[i*2+n-1];
   await page.locator('.sceneGame6').evaluate(el=>el.scrollIntoView({block:'center'}));await photo('board'+i+n);
   assert.equal(await page.locator('.sceneGame6 .tile6 svg').count(),16);
   assert(!await run('[...modal.querySelectorAll(".house6 button")].some(el=>el.getBoundingClientRect().height<44)'));
   assert(await run('modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1'));
   await tap('turn',i,path[0]);await page.reload();await run(installHouseFixtures);
   assert(await run('state.companions6.folk['+i+'].moves.length===1&&checkSave(state)'));
   await run('questPanel()');await open();
   for(const k of path.slice(1))await tap('turn',i,k);
   await tap('trial',i,n);
   await page.locator('.house6 section summary').tap();await tap('heir',i,n);
   await center();await photo('inherit'+i+n);
   assert(await run('state.companions6.heir==='+i+'&&checkSave(state)'));
  }
  assert.deepEqual(errors,[]);console.log('PASS six mobile layouts, touch, investigations, interrupted hearings, succession');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
