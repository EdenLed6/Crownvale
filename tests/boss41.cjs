'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6500);
  const root=process.argv.includes('--before')?'backup-v4.0/web':'web';
  await p.goto(require('url').pathToFileURL(require('path').resolve(root,'index.html')).href);
  const result=await p.evaluate(()=>{
   window.arena41=(id,key,legend=false)=>{
    const s=fresh();s.chapter=10;depart(s,id,legend);
    const j=s.journey;j.tracked=j.rune=true;j.room=key;current(j).seen=true;j.nodes=current(j).nodes;
    const n=threat(j);j.x=n.x;j.z=n.z+1.88;n.rest=0;
    return {s,j,n};
   };
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const names=[],moves=[],prizes=[];
   for(const args of [[0,'lair'],[0,'lair',true],[1,'vault'],[2,'vault'],[3,'vault'],[3,'lair']]){
    let {s,j,n}=arena41(...args);
    windUp(j,n);
    check(n.duel?.aim,'missing aimed attack '+args);
    names.push(bossName41(j,n));moves.push(n.moveName);
    check(threatened(j,n),'miss at attack start');
    check(checkSave(JSON.parse(JSON.stringify(s))),'rejected fight save '+args);
    const bad=JSON.parse(JSON.stringify(s));bad.journey.nodes.find(t=>t.duel).duel.cd=-1;
    check(!checkSave(bad),'invalid cooldown accepted');
    const x=j.x,z=j.z;
    j.x=n.x+3.7;j.z=n.z-3.3;
    check(!threatened(j,n),'attack follows target');
    check(advance(s,n.wind)===0,'miss dealt damage');
    j.x=x;j.z=z;windUp(j,n);
    check(advance(s,n.wind)>0,'direct hit missed');
    const aim=JSON.stringify(n.duel.aim);
    hitEnemy(s,n,Math.ceil(n.max*.6));
    check(n.enraged&&JSON.stringify(n.duel.aim)===aim,'phase changed active warning');
    windUp(j,n);
    check(n.chain,'no phase two chain');
    hitEnemy(s,n,n.max*4);check(n.done&&s.trophies41.length===1,'missing trophy');
    const before=JSON.stringify(s);
    hitEnemy(s,n,100);
    check(before===JSON.stringify(s),'double claim');
    const kind=s.trophies41[0],spec=rivals41[kind];
    prizes.push(kind);
    check(bossReceipt41(j,n).includes(spec.bonus),'missing reward receipt');
    const r=arena41(...args);
    r.j.hp-=30;
    const hp=r.j.hp;
    windUp(r.j,r.n);check(!react41(r.s,r.n),'reaction before warning lit');
    r.n.wind*=.63;
    const feedback=react41(r.s,r.n);
    check(feedback&&!r.n.wind&&!r.n.chain&&r.n.duel.cd===spec.cd,'missed interrupt');
    const specific={pack:r.n.slow>0,pale:r.j.counter>0&&r.n.duel.exposed>0,alchemist:r.j.hp>hp,quarry:r.n.duel.exposed>2,fire:r.n.duel.spark>0,captain:r.n.rest>2&&r.j.counter>0};
    check(specific[kind],'no special effect for '+kind);
    windUp(r.j,r.n);r.n.wind*=.45;check(!react41(r.s,r.n),'cooldown bypass');
    bossTick41(r.n,7);r.s.trophies41=[kind];
    check(react41(r.s,r.n)&&r.n.duel.cd===spec.cd-1,'trophy benefit missing');
    const bag=()=>JSON.stringify([r.s.domain,r.s.potion,r.s.food]);
    const bagBefore=bag();
    r.n.done=true;bossPrize41(r.s,r.n);
    check(!bossReceipt41(r.j,r.n)&&bagBefore===bag(),'duplicate trophy payout '+kind);
    // A bow reaches farther than the ordinary guard's detection radius.
    const far=arena41(...args);far.j.z=far.n.z+6.3;
    hitEnemy(far.s,far.n,2);const at=far.n.z;
    advance(far.s,.05);
    check(far.n.z>at||far.n.wind>0,'boss ignores ranged attacks '+kind);
    const duel=arena41(...args);
    for(let frame=0;frame<1200&&!duel.n.done&&duel.j.hp>0;frame++){
     advance(duel.s,.05);
     if(reactionReady41(duel.n))react41(duel.s,duel.n);
     else if(combatCue(duel.j).includes('Dodge!'))evade(duel.j);
     if(!duel.j.cool)attack(duel.s,duel.n);
    }
    check(duel.n.done&&duel.j.hp>0,'timed reactions could not win '+kind);
   }
   const ordinary=arena41(0,'hunt');windUp(ordinary.j,ordinary.n);
   check(!ordinary.n.duel,'regular fight unexpectedly changed');
   return {names,moves,prizes};
  });
  for(const values of Object.values(result))assert.equal(new Set(values).size,6);
  const button=p.locator('.bossAct41');
  for(const [id,key] of [[0,'lair'],[1,'vault'],[2,'vault'],[3,'vault'],[3,'lair']]){
   const name=await p.evaluate(([id,key])=>{
    const {s,j,n}=arena41(id,key);
    state=s;n.enraged=true;n.hp=Math.floor(n.max*.4);windUp(j,n);refresh();
    return bossKind41(j,n);
   },[id,key]);
   await p.waitForFunction(()=>actors.some(a=>a.ring?.userData.aim41?.visible));
   if(process.argv.includes('--shots'))await p.screenshot({path:'qa/boss41-'+name+'.png'});
   const reached=await button.evaluate(el=>{
    const r=el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   });
   assert.ok(reached,'blocked reaction '+name);
  }
  await p.evaluate(()=>{
   closePanel();
   const {s,j,n}=arena41(0,'lair',true);
   state=s;windUp(j,n);refresh();
  });
  await button.waitFor({state:'visible'});
  if(process.argv.includes('--shots'))await p.screenshot({path:'qa/boss41.png'});
  await p.waitForFunction(()=>document.querySelector('.bossAct41')?.classList.contains('ready'));
  await button.tap();
  await p.waitForFunction(()=>threat(state.journey)?.duel?.cd>0);
  const cd=await p.evaluate(()=>threat(state.journey).duel.cd);
  assert.ok(cd>0);
  // Android only gives a compatibility click to the first finger.
  const center=async(selector,id)=>{
   const r=await p.locator(selector).boundingBox();
   return {x:r.x+r.width/2,y:r.y+r.height/2,id};
  };
  const strike=await center('.strike',1),counter=await center('.bossAct41',2);
  const c=await p.context().newCDPSession(p);
  const fingers=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints});
  await p.evaluate(()=>{
   const j=state.journey,n=threat(j);
   n.duel.cd=0;windUp(j,n);n.wind=n.windTotal*.78;fieldHUD();
  });
  await fingers('Start',strike);await fingers('Start',strike,counter);
  await fingers('End',counter);
  const dual=await p.evaluate(()=>[buttonHeld,threat(state.journey)?.duel?.cd]);
  await fingers('End');
  assert.ok(dual[0]&&dual[1]>0,'second finger failed to react while holding Strike: '+dual);
  await p.evaluate(()=>{hitEnemy(state,threat(state.journey),9999);fieldHUD()});
  assert.equal(await button.count(),0);
  await p.evaluate(()=>save());
  await p.reload();
  assert.ok(await p.evaluate(()=>state.trophies41?.includes('pale')&&state.journey?.cleared),'trophy lost on reload');
  assert.deepEqual(errors,[]);
  console.log('boss41 passed',result,'reaction cooldown',cd);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
