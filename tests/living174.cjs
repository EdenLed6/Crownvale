'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(6000);
  const ev=x=>page.evaluate(x),tap=k=>page.locator('[data-do="'+k+'"]:visible').last().tap();
  async function shot(k){if(process.env.SHOTS174)await page.screenshot({path:path.join(process.env.SHOTS174,'pacts-'+k+'.png'),animations:'disabled'})}
  await page.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('state.sound=false;state.chapter=10;state.works13=blankWorks13();state.works13.levels[0]=1;refresh()');
  await tap('realm');await tap('works13:open');
  assert.equal(await page.locator('.pact172').count(),1,'First public work should open a regional dilemma');
  await page.locator('.pact172 summary').tap();await shot('choice');
  await tap('works13:pact-0');await tap('close');await page.reload();
  assert.equal(await ev('state.works13.pacts172[0]'),-1);
  await ev('worksBoard13(0)');await tap('works13:pact-1');assert.equal(await ev('state.works13.pacts172[0]'),-2);
  await tap('works13:pact-1');assert.equal(await ev('state.works13.pacts172[0]'),0);
  await tap('works13:pact-0');await tap('close');
  await ev('startExpanse(state,0,1);refresh()');await tap('status');
  assert.match(await page.locator('#modal').innerText(),/Reed boats/i);await shot('field');
  await ev('closePanel();state.journey=null;refresh()');
  const count=await ev(`(()=>{
   const check=(v,t)=>{if(!v)throw Error(t)};
   const s=state,w=s.works13;
   check(worksAction13('pact-2')===false,'locked district');
   const old=structuredClone(s);delete old.works13.pacts172;
   check(checkSave(old),'legacy');w.levels.fill(1);
   for(const code of [null,[],[0,0,0,0,3],[2,2,2,1,1.5]]){w.pacts172=code;check(!validWorks13(s),'bad pact')}
   const effects=new Set();
   for(let i=0;i<10;i++){
    const act=i>>1,p=pacts172[i],k=i%2+1;
    w.pacts172=[0,0,0,0,0];w.pacts172[act]=-k;
    check(validWorks13(s),'active');
    const off={expanse:pacts172[i^1].region,tier:3};
    embarkWorks13(s,off);check(!off.pact172,'unselected territory');
    const underground={expanse:p.region,tier:3,under43:true};
    embarkWorks13(s,underground);check(!underground.pact172,'underground');
    const bare={expanse:p.region,tier:3};
    embarkWorks13({...s,works13:blankWorks13()},bare);check(!bare.pact172,'no promise');
    check(stakes14(s,{expanse:p.region,under43:true}).some(r=>r.kind==='pact'&&!r.eligible),'underworld');
    check(stakes14(s,{expanse:p.region}).some(r=>r.kind==='pact'&&r.eligible),'preview');
    check(startExpanse(s,p.region,1),'launch');
    const j=s.journey,q=j.pact172;
    check(q&&q.i===i&&checkSave(s),'journey '+i);
    check(!q.used&&!q.done,'no aid during pledge');
    const bad=structuredClone(s);bad.journey.pact172.i=i^1;
    check(!validWorks13(bad),'cross-region promise');
    const resume=unpackVale(JSON.stringify(s));check(resume.journey.pact172.i===i,'restore in progress');
    check(!worksReturn13(s,j,false)&&w.pacts172[act]<0,'no progress');
    check(leaveField14(s,j).includes(p.name),'exit');
    const n=pactSite172(j);j.x=n.x;j.z=n.z;
    for(let tick=0;tick<20;tick++)tickPact172(s,j,.1);
    check(!q.done,'precondition '+i);
    j.nodes.filter(n=>n.role==='guard').forEach(n=>n.done=true);j.clock+=1;j.fog.fill(1);j.found=3;j.kills=4;j.hp=health(s);j.walk=false;j.cleared=true;
    for(let tick=0;tick<20;tick++)tickPact172(s,j,.1);
    check(q.done,'ritual '+i);
    check(leaveField14(s,j).includes('Seal pact'),'withdraw '+i);
    j.hp=0;check(!worksReturn13(s,j,false)&&w.pacts172[act]<0,'defeat');j.hp=health(s);
    const xp=s.xp;
    check(worksReturn13(s,j,false).includes(p.name)&&w.pacts172[act]===k,'credit');
    check(!worksReturn13(s,j,false)&&s.xp===xp+45,'duplicate');s.journey=null;
    check(!worksAction13('pact-'+(i^1)),'committed choice cannot be undone');
    check(unpackVale(JSON.stringify(s)).works13.pacts172[act]===k,'sealed');
    check(startExpanse(s,p.region,1),'revisit');
    const r=s.journey;r.found=3;r.hp=10;r.kills=2;
    const stray={...r,expanse:pacts172[i^1].region,pact172:{...r.pact172}};
    tickPact172(s,stray,.1);check(!stray.pact172.used,'cross-region aid');
    tickPact172(s,r,.1);
    check(r.pact172.used&&!r.pact172.done,'regional aid');
    check(r.hp>10||r.immune>0||r.haste>0||i===2&&r.hazards.length===4,'measurable effect '+i);
    const hp=r.hp,grace=r.immune,h=r.haste,haz=r.hazards.length;
    tickPact172(s,r,.1);check(hp===r.hp&&grace===r.immune&&h===r.haste&&haz===r.hazards.length,'repeat aid');
    effects.add(p.gift);s.journey=null;
   }
   return effects.size;
  })()`);
  assert.equal(count,10);await ev('refresh();worksBoard13(16)');await page.locator('.pact172 summary').tap();await shot('sealed');
  for(const [width,height] of [[320,568],[568,320],[360,780]]){
   await page.setViewportSize({width,height});
   assert(await ev('modal.querySelector(".guild13").scrollWidth<=modal.querySelector(".guild13").clientWidth+1'),'overflow '+width);
  }
  await ev(`closePanel();state=fresh();state.sound=false;state.chapter=10;
   state.works13=blankWorks13();state.works13.levels[0]=1;
   state.works13.pacts172=[-1,0,0,0,0];
   state.town.push({t:'mill',l:1,at:Date.now(),x:8,z:-5});
   startExpanse(state,0,1);
   {const j=state.journey,n=pactSite172(j);
    j.fog.fill(1);j.x=n.x;j.z=n.z;
    recenter(j.x,j.z);refresh();
    for(let i=0;i<15;i++)updateField(j,.1);
    if(!j.pact172.done||!checkSave(state))throw Error('field did not seal');
   }`);
  await tap('leave');assert.match(await page.locator('#modal').innerText(),/Reed boats · Seal pact/);
  await shot('exit');await tap('confirmLeave');
  assert.equal(await ev('restore().works13.pacts172[0]'),1);
  assert.match(await page.locator('#modal').textContent(),/Ferry families/);
  await page.reload();
  assert(await ev("state.works13.pacts172[0]===1&&root3.children.some(c=>c.name==='Civic works')"));
  assert.deepEqual(errors,[]);console.log('PASS five districts, ten paths, first-use controls, commitments, eligibility, death, reload, regional effects and three layouts');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
