'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:760},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=x=>p.evaluate(x),tap=s=>p.locator(s).first().tap();
  const shot=async label=>{if(process.argv.includes('--shots'))await p.screenshot({path:'../run219/guild-'+label+'.png'})};
  await ev("state.sound=false;refresh();management(stationIndex('market'))");
  assert.equal(await p.locator('.guild219').count(),1,'No production at Bazaar');
  await tap('.guild219 summary');
  await tap('.guild219 [data-do="citizen190:g-0-send"]');
  assert.equal(await ev('state.guild219.rows[0].raw'),1);
  await p.reload();
  assert.equal(await ev('state.guild219.rows[0].raw'),1);
  await ev("management(stationIndex('farm'))");await tap('.guild219 summary');
  await shot('input');
  await ev("citizenReturn190(state,{id:0,cleared:true,hp:40},true);citizenReturn190(state,{id:1,cleared:true,hp:40},true);refresh();management(stationIndex('market'))");
  await tap('.guild219 summary');await shot('order');
  await tap('.guild219 [data-do="citizen190:g-0-train"]');
  assert.equal(await ev("state.guild219.rows[0].career"),1);
  await ev("citizenAction190('g-0-train')");
  assert.equal(await ev("state.guild219.rows[0].career"),1);
  await ev("closePanel();refresh();visit190(1,stationIndex('farm'))");
  assert.match(await p.locator('.interior190').innerText(),/Lune/);
  await shot('memory');
  await ev('closePanel();refresh();animateWorld(1)');
  assert(await ev("cityScenery.some(a=>a.name==='Apprentice219')"));
  await shot('learner');
  assert(await ev(`(()=>{
   const learner=cityScenery.find(a=>a.name==='Apprentice219');
   const first=learner.position.clone();animateWorld(2);
   if(first.distanceTo(learner.position)<.1)return false;
   state.motion6=true;animateWorld(3);
   const still=learner.position.clone();animateWorld(4);state.motion6=false;
   return learner.userData.worker==='Lune'&&still.equals(learner.position);
  })()`),'walker and reduced motion');
  const facts=await p.evaluate(()=>{
   const ok=(v,key)=>{if(!v)throw Error(key)};
   const next=()=>({id:0,cleared:true,hp:18});
   const win=s=>shiftGuild219(s,next(),true);
   function stock(){
    const s=fresh();s.domain.ore=100;s.gold=500;s.food=500;s.wood=500;s.stone=500;
    for(const t of buildingOrder)if(!lvl(s,t))s.town.push({t,x:8,z:2,l:1,at:1});
    return s;
   }
   const stories=[];
   for(let i=0;i<6;i++)for(const career of ['school','shop']){
    let s=stock(),q=trades219[i],missing=stock();
    missing.town=missing.town.filter(b=>b.t!==q.finish);
    ok(!trade219(missing,i,'send')&&!trade219(missing,i,'buy')&&!missing.guild219,'missing shop');
    const old=q.input==='ore'?s.domain.ore:s[q.input];
    ok(trade219(s,i,'send'),'load');
    ok(old-(q.input==='ore'?s.domain.ore:s[q.input])===q.units,'payment');
    const before=JSON.stringify(s);
    for(const j of [{hp:0,cleared:true},{hp:10,road:true,cleared:true},{hp:5,cleared:false}])shiftGuild219(s,j,true);
    shiftGuild219(s,next(),false);
    ok(before===JSON.stringify(s),'death, abandoned trip or defeat paid');
    const j=next();shiftGuild219(s,j,true);shiftGuild219(s,j,true);
    ok(s.guild219.rows[i].mid===1&&!guildStock219(s,i),'replay');
    s=JSON.parse(JSON.stringify(s));ok(validGuild219(s),'intermediate restore');
    const held=s.town;s.town=s.town.filter(b=>b.t!==q.finish);win(s);
    ok(!guildStock219(s,i)&&s.guild219.rows[i].mid===1,'missing workshop discard');
    s.town=held;win(s);ok(guildStock219(s,i)===1,'finish');
    ok(trade219(s,i,'train')&&!trade219(s,i,'train'),'train once');
    const g=s.gold,rate=prices219(s,i);
    ok(trade219(s,i,'buy')&&g-s.gold===rate.ask,'import');
    win(s);
    ok(trade219(s,i,career)&&!trade219(s,i,'shop')&&!trade219(s,i,'school'),'one career');
    ok(guildMemory219(s,q.mentor).includes(q[career]),'remember');
    trade219(s,i,'send');win(s);
    ok(!!guildStock219(s,i)===(career==='school'),'school tempo');
    if(career==='shop')win(s);
    ok(guildStock219(s,i)&&guildAid219(s,i)&&!guildAid219(s,i),'relief');
    ok(guildMemory219(s,q.mentor).includes('frontier'),'remember aid');
    trade219(s,i,'buy');win(s);
    const earnings=prices219(s,i),gold=s.gold;
    ok(trade219(s,i,'sell')&&s.gold-gold===earnings.sale&&prices219(s,i).sale===earnings.sale-1,'falling price');
    ok(!trade219(s,i,'sell')&&!trade219(s,i,'x'),'duplicate sale');
    ok(validGuild219(s),'completed restore');
    stories.push(q.good+' '+career);
   }
   const s=fresh();
   s.food=0;s.gold=0;
   ok(!trade219(s,0,'send')&&!trade219(s,0,'buy')&&!s.guild219,'empty wallet');
   s.food=45;s.gold=40;
   ok(trade219(s,0,'send')&&trade219(s,0,'buy')&&!trade219(s,0,'send'),'cap');
   const first=prices219(s,0);win(s);win(s);win(s);
   ok(guildStock219(s,0)===2&&!prices219(s,0).wanted&&prices219(s,0).sale+3===first.sale,'parallel batches and price');
   const links=stock();links.trim=[{x:0,z:1,t:'road'},{x:0,z:2,t:'road'},{x:0,z:3,t:'road'}];
   links.town.push({t:'house',x:1,z:3,l:1,at:1},{t:'farm',x:-1,z:3,l:1,at:1});
   ok(prices219(links,0).roads,'paved link');
   for(const bad of [null,[],{},0,{...s.guild219,pick:-1},{...s.guild219,turn:-1},{...s.guild219,rows:[]}]){
    ok(!validGuild219({guild219:bad}),'bad store');
   }
   for(const bad of [{stock:73},{raw:-1},{mid:4.5},{career:3},{sold:4},{last:5}])ok(!validGuild219({guild219:{...s.guild219,rows:[{...bare219(),...bad},...s.guild219.rows.slice(1)]}}),'invalid batch');
   const aid=stock();trade219(aid,0,'buy');win(aid);moveCourt219(aid);
   aid.gold=0;
   const neutral=prices219(aid,0).ask;
   ok(resolveCourt219(aid,0,0)&&!guildStock219(aid,0)&&aid.gold===0,'court accepts goods');
   ok(!resolveCourt219(aid,0,0)&&prices219(aid,0).ask===neutral-1,'favor lowers tariff');
   aid.court219.favor[0]=0;aid.court219.grain[0]=0;
   ok(prices219(aid,0).ask===neutral+1,'famine raises tariff');
   const setup=stock();trade219(setup,0,'send');win(setup);win(setup);trade219(setup,0,'train');trade219(setup,0,'buy');win(setup);
   state=setup;state.sound=false;refresh();management(stationIndex('market'));
   return stories.length;
  });
  for(const [width,height] of [[320,568],[640,360],[360,760],[412,915]]){
   await p.setViewportSize({width,height});
   await ev("management(stationIndex('market'))");
   await tap('.guild219 summary');
   for(const i of [1,2,3,4,5,0]){
    await tap('.guild219 [data-do="citizen190:g-'+i+'-tab"]');
    const result=await ev("(()=>{const d=modal.querySelector('.guild219');return [d.dataset.trade,d.scrollWidth<=d.clientWidth+1,[...d.querySelectorAll('button')].every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)]})()");
    assert.deepEqual(result,[String(i),true,true],'layout '+[width,height,i]+' '+result);
   }
   if(width===360)await shot('career');
  }
  await tap('.guild219 [data-do="citizen190:g-0-school"]');
  assert.equal(await ev('state.guild219.rows[0].career'),2);
  console.log('PASS production, saved inputs, 6 chains, '+facts+' careers, scarcity, roads, blocked supply, sales, aid, apprenticeship, 4 layouts');
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
