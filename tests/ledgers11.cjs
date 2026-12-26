'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
 const result=await page.evaluate(()=>{
  const check=(v,n)=>{if(!v)throw Error(n)};
  let routes=0,wilds=0,rooms=0;
  const init=()=>{state=fresh();state.chapter=10;state.sound=false;return state};
  for(let i=0;i<20;i++)for(let tier=1;tier<=5;tier++)for(const below of (halls43[i]?[false,true]:[false]))for(const repeat of [0,1]){
   const s=init();s.outlands=Array(20).fill(0);s.outlands[i]=repeat;
   const guide=tripSpec11(s,'land:'+i,tier,below);
   check(startExpanse(s,i,tier,below),'departure');
   const j=s.journey,lord=j.nodes.find(n=>n.role==='lord');
   const snapshot=()=>[s.steel,s.domain.ore,s.domain.ink,s.xp];
   const before=snapshot();
   resolveField(s);check(String(before)===String(snapshot()),'premature reward');
   for(const n of j.nodes)if(n.role==='guard'||n.role==='lord'||n.site!=null){n.done=true;if(n.hp)n.hp=0}
   j.found=3;
   resolveField(s);
   const after=snapshot(),{steel,ore,ink,xp}=guide.earn;
   check(j.cleared&&j.steelEarned===steel&&j.ore===ore&&j.insight===ink&&after[3]-before[3]>=xp,'mismatch '+i+' '+tier);
   resolveField(s);check(String(after)===String(snapshot()),'duplicate');
   routes++;
  }
  for(const k of allWildKeys)for(const repeat of [0,1]){
   const s=init();s.explorations={[k]:repeat};const g=tripSpec11(s,'wild:'+k);
   const capture=()=>[s.xp,s.domain.ink];
   startWild(s,k);const before=capture();
   check(finishWild(s),'wild clear');
   const after=capture();check(after[0]-before[0]===g.earn.xp&&after[1]-before[1]===(g.earn.ink||0),'wild '+k);
   check(!finishWild(s)&&String(after)===String(capture()),'wild repeat');
   wilds++;
  }
  for(let id=0;id<4;id++){
   const s=init();depart(s,id);const j=s.journey;
   const before=s.steel;check(!awardSteel(s,j)&&before===s.steel,'early payout');
   j.cleared=true;awardSteel(s,j);awardSteel(s,j);
   check(s.steel-before===tripSpec11(s,'zone:'+id).earn.steel,'zone '+id);rooms++;
  }
  for(let index=0;index<lanterns11.length;index++){
   const [w,i]=lanterns11[index],s=init();s.explorations={[w]:1};s.routes=['land:'+i,'wild:'+w];
   const t=routeInfo(s.routes[0],s).fast;
   startExpanse(s,i,3);const j=s.journey;
   check(checkSave(s)&&!j.lit11,'fresh '+i);
   lampCheck11(s,j);check(!j.lit11,'free objective '+i);
   j.found=3;
   if(i===6){j.land42.boon=2;j.found=1}
   if(i===3||i===7){j.found=0;j.nodes.filter(n=>n.stash).forEach(n=>n.done=true)}
   if(i===14){j.found=2;j.fog.fill(1)}
   if(i===15)j.land42.boon=0;
   if(i===19){j.land42.boon=1;j.cleared=true}
   lampCheck11(s,j);check(j.lit11===1,'condition '+i);
   if(i===6||i===14)check(!lampMet11(j),'pending transport');
   j.found=3;
   check(!settleLamp11(s,j,true),'defeat');
   const xp=s.xp;s.journey=null;
   check(settleLamp11(s,j,false)&&s.xp===xp+40,'settle '+i);
   check(!settleLamp11(s,j,false)&&s.xp===xp+40,'duplicate '+i);
   check(routeInfo(s.routes[0],s).fast<t&&lampLit11(s,s.routes[1]),'ride '+i);
   check(lampLit11(unpackVale(JSON.stringify(s)),s.routes[0]),'restore '+i);
  }
  const s=init();
  s.lamps11=4096;check(!checkSave(s),'invalid lamp');
  delete s.lamps11;startExpanse(s,3,1);startItinerary11(s,s.journey);
  check(checkSave(s),'valid ticket');s.activeMs=12300;
  const ticket=s.journey.itinerary11;
  ticket.xpBefore=s.xp+1;check(!checkSave(s),'impossible starting XP');
  delete ticket.xpBefore;check(checkSave(s),'old ticket');
  ticket.xpBefore=s.xp;s.xp+=32;
  const j=s.journey;s.journey=null;endItinerary11(s,j,false);endItinerary11(s,j,false);
  check(j.xp===32,'direct field reward counted once');
  check(s.log11.length===1&&s.log11[0].seconds===12,'time');
  check(unpackVale(JSON.stringify(s)).log11.length===1,'ledger save');
  s.log11[0].style='<bad>';check(!checkSave(s),'unsafe history');
  const farm=init();farm.outlands=Array(20).fill(0);farm.outlands[0]=10;
  farm.routes10={v:1,recent:[[0,0,0,0,2]]};
  const recent=[];
  for(let i=0;i<60;i++){
   const into=suggest10(farm);
   check(into>=0&&regions23[into].job!=='tracks','no alternative to farm');
   const action=regions23[into].job;
   check(!(recent.at(-1)===action&&recent.at(-2)===action),'same recommendation three times');
   recent.push(action);
   check(pickTrips11(farm,'ore').some(g=>g.key==='land:0'),'lost intentional farm');
   startExpanse(farm,0,1);startItinerary11(farm,farm.journey);
   const j=farm.journey;farm.journey=null;endItinerary11(farm,j,false);
  }
  check(farm.log11.length===32&&new Set(recent).size>=3&&checkSave(farm),'bounded history');
  const scout=init();scout.outlands=Array(20).fill(0);scout.outlands[0]=1;
  const past=[[0,0,0,0,2]];scout.routes10={v:1,recent:past};scout.log11=[];
  for(let t=0;t<60;t++){
   const next=suggest10(scout);
   check(next>=0&&regions23[next].job!==regions23[past[0][0]].job,'stale tip');
   const best=Math.max(...regions23.map((r,i)=>scout.outlands[i]?r.risk:0));
   check(regions23[next].risk<=best+1,'unsafe jump');
   scout.outlands[next]++;
   past.unshift([next,0,0,0,2]);if(past.length>10)past.pop();
   scout.log11.unshift({target:'land:'+next});if(scout.log11.length>32)scout.log11.pop();
  }
  const missed=regions23.filter((r,i)=>!scout.outlands[i]).map(r=>r.name);
  check(!missed.length,'invisible destinations '+missed.join(', '));
  return {routes,wilds,rooms,arcs:lanterns11.length,offers:recent.length};
 });
 assert.deepEqual(errors,[]);console.log('PASS advertised base payout, repeat and conditional road settlement fixtures',result);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
