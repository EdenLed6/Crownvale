'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap({timeout:6000});
  const check=async(expr,label)=>{if(!await ev(expr))errors.push(label)};
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v2.5/web/index.html':'web/index.html')).href);
  await ev('state.sound=false;document.fonts.ready');
  const bad=await p.evaluate(()=>{
   const fixtures=[
    ['duplicate street cells',s=>s.trim=[{x:4,z:-8,t:'lamp'},{x:4,z:-8,t:'road'}]],
    ['building outside playable land',s=>s.town[1].x=10000],
    ['two buildings on one site',s=>s.town.push({...s.town[1]})],
    ['missing district purchase',s=>s.town[1].x=18],
    ['malformed writ counts',s=>s.writs=[0,0,-1,0]],
    ['duplicate districts',s=>s.districts=['east','east']],
    ['invalid secret',s=>s.domain.secrets=[12]]
   ];
   const accepted=[];
   for(const [label,breakSave] of fixtures){
    const s=fresh();breakSave(s);
    try{unpackVale(JSON.stringify(s));accepted.push(label)}
    catch(e){if(!/kingdom/.test(e.message))throw e}
   }
   return accepted;
  });
  errors.push(...bad.map(msg=>'Invalid import accepted: '+msg));
  console.log('Import failures',bad);
  const badPin=await p.evaluate(()=>{
   const old=fresh();old.chapter=7;old.blade=1;
   state=unpackVale(JSON.stringify(old));
   try{screen();return nextStep(state).op}
   catch(err){return err.message}
  });
  if(badPin!=='plan:forge')errors.push('Missing Smithy recovery failed: '+badPin);
  await ev('state=fresh();state.sound=false;state.town[0].l=2;state.targetPlan="b:4";give(state,cost(1000,1000,1000,1000));state.steel=60;refresh()');
  await tap('build');
  await p.touchscreen.tap(...await ev('screenAt(3.95,.7,1.65)'));
  await check('townEditor.selected===2','Workshop picked a different roof');
  await tap('swatch:2');await tap('turn:2');
  await check('state.town[2].paint===2&&state.town[2].turn===1','Edit controls did not affect the picked site');
  await tap('removeAsk:2');await tap('removeYes:2');
  await check('state.town.length===4&&state.targetPlan==="b:3"&&state.town[3].t==="market"','Removal orphaned a different site pin');
  await tap('undoMark');
  await check('state.town.length===5&&state.targetPlan==="b:4"','Undo did not restore site pin');
  await tap('districts');await tap('annex:east');
  await check('state.districts.includes("east")&&state.steel===59&&!annex(state,"east")','Duplicate annex accepted');
  await tap('streets');await ev('setStreet({x:18,z:1})');
  await check('tryStroke([{x:18,z:1}])===false&&state.trim.length===1','Identical stroke should be a no-op');
  await tap('build');await tap('plan:mill');
  await ev('recenter(18,1)');
  await p.touchscreen.tap(...await ev('screenAt(18.1,0,1.1)'));
  await check('placement.x===18&&placement.z===1&&plotHint(18,1,"").includes("Replaces 1")','Placement did not snap or warn about paving');
  await tap('put');await tap('doneBuild');
  await check('state.town.length===6&&state.trim.length===0&&state.town[5].x===18','Paid building did not replace the tile');
  await check('(()=>{const saved=unpackVale(localStorage.getItem(key));return saved.districts.includes("east")&&saved.town[5].x===18&&saved.town[5].z===1&&saved.targetPlan==="b:4"})()','Completed district purchase and pin lost on import');
  const issues=await p.evaluate(()=>{
   const issues=[],ok=(result,msg)=>{if(!result)issues.push(msg)};
   const s=state;
   s.writs=[1,2,0,1];s.medals=[1,0,0,0];s.domain.secrets.push(1);
   ok(checkSave(s),'Valid writ, district, secret or medal rejected');
   ok(west(1)<river(1)&&river(1)<east(1)&&Math.abs(east(1)-west(1)-2.84)<1e-6,'River boundaries');
   ok(snapPlot({x:999,z:999}).x===999&&plot(s,999,999)==='Outside the valley','Out of bounds placement');
   ok(newEraStep(s)==='','Premature frontier');
   catalog('homes');ok(townEditor.filter==='homes'&&hud.querySelector('[data-do="plan:house"]'),'Catalog selection');
   estates();ok(townEditor.page==='districts'&&hud.querySelector('.estates'),'District menu');
   s.wood=0;s.steel=0;
   buildingOffer('forge');ok(hud.innerText.includes('36 timber'),'Unavailable plan missing cost');
   ok(affordText({wood:3,steel:1}).includes('Earn starsteel')&&!affordText({wood:0}),'Shortage callouts');
   finishWorkshop(true);
   s.town.push({t:'forge',l:1,x:9,z:-8,at:Date.now()});
   s.chapter=2;screen();
   ok(nextStep(s).op==='smith'&&pins.querySelector('[data-do="inspect:6"]'),'Sword objective points to wrong building');
   s.wood=0;s.targetPlan='b:0';ok(pinnedGoal().includes('Need'),'Missing site deficit');
   s.targetPlan='r:0';ok(pinnedGoal().includes('Need'),'Missing study deficit');
   ok(stationIndex('forge')===6,'Station fallback');
   s.chapter=10;s.boss=true;s.wood=1000;s.steel=60;
   ok(newEraStep(s).includes('/96'),'Frontier missing');
   ok(passJudgment(s,'witness')&&!passJudgment(s,'watch')&&effect(s,'ink')===2,'Reversible verdict');
   s.town.push({t:'academy',l:1,x:10,z:0,at:Date.now()},{t:'council',l:1,x:10,z:6,at:Date.now()},{t:'granary',l:1,x:-3,z:9,at:Date.now()});
   s.domain.ink=5;s.domain.ore=3;
   const gold=s.gold;
   ok(research(s,0)&&s.domain.ink===4&&s.gold===gold-3&&!s.targetPlan&&!research(s,0)&&scholarYield(s,'food')===1,'Research debit or yield');
   ok(refine(s,1)&&!refine(s,1)&&s.domain.bars===1&&s.domain.ore===0&&s.wood===995,'Refine debit or duplicate');
   s.trim=[{x:3,z:0,t:'road'}];
   ok(unpackVale(JSON.stringify(s)).trim[0].t==='road','Valid road rejected after research');
   ok(roadNetwork(s)>0&&charterCount(s)>=2&&charterLink().includes('Claim'),'Charter or road links');
   ok(!enact(s,0),'Policy unlocked early');
   recordDeed(s,'History visible');refresh();
   return issues;
  });
  errors.push(...issues);
  await tap('realm');await tap('inspect:0');await tap('station:service');await tap('sealCity:1');
  await check('state.charters.includes(1)&&!sealCharter(state,1)','Charter could be collected twice');
  await tap('close');await tap('realm');await tap('inspect:8');await tap('station:service');
  await ev("modal.querySelectorAll('.fold')[1].open=true");
  await tap('plusCrew:0');await tap('policy:0');
  await check('state.policy===0&&state.domain.workers[0]===1&&modal.querySelectorAll(".fold")[1].open&&modal.innerText.includes("History visible")','Crew or policy update lost expanded history');
  await tap('close');
  const rewards=await p.evaluate(()=>{
   const issues=[],s=state;
   s.saga.books[0].city.push(0);
   if(!marchOpen(s,0))issues.push('Start route');
   for(const i of [31,25,19,18,13,7,8,2,3,4,5,11,17])if(!marchDo(s.march,'claim',i))issues.push('Route cell '+i);
   const bars=s.domain.bars,steel=s.steel;
   if(!marchReward(s)||marchReward(s)||s.domain.bars!==bars+3||s.steel!==steel+5||!marchValid(s))issues.push('Road reward');
   const j=s.journey={loot:cost(),xp:0,saga:{region:0}};
   const coins=s.gold,linked=roadNetwork(s);
   civicVictory(s,j);
   if(s.gold!==coins+effect(s,'gold')+linked*2+1||j.loot.food<6||j.insight<7)issues.push('Civic payout');
   s.journey=null;
   briefing(0);
   if(!modal.querySelector('[data-do="zone:0"]'))issues.push('Briarwood briefing');
   closePanel();
   return issues;
  });
  errors.push(...rewards);
  await ev('depart(state,0);refresh()');
  await tap('door:'+await ev('pathTo(state.journey,"camp")'));
  await p.waitForFunction('state.journey.room==="camp"',null,{timeout:8000});
  await tap('target:0');await tap('pledge:steel');
  await check('state.journey.boon==="steel"','Failed to accept camp blessing');
  await check('(()=>{const j=state.journey,old=state.steel;j.cleared=true;return awardSteel(state,j)&&state.steel===old+1&&!awardSteel(state,j)&&steelYield({legend:true})===4&&steelYield({trial:true})===6})()','Victory reward not unique');
  assert.deepEqual(errors,[]);
  console.log('PASS city editing, district, pin, service, fold, study, civic and route awards, chapter recovery and camp touch');
 }finally{await browser.close()}
})();
