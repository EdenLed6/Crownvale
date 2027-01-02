'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  const errors=[],ev=code=>p.evaluate(code),tap=k=>p.locator('[data-do="'+k+'"]:visible').last().tap({timeout:7000});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
  await ev("document.fonts.ready");
  await ev("state=fresh();state.sound=false;state.chapter=10;refresh();worldAtlas()");
  await tap('oaths');
  const rows=await p.locator('#modal .row').evaluateAll(a=>a.map(b=>b.dataset.do));
  assert.deepEqual(rows,['oathBrief:0','oathBrief:1','oathBrief:2','oathBrief:3','levels270'],'Pledges first, local challenges last');
  assert.doesNotMatch(await p.locator('[data-do="levels270"]').innerText(),/free|no food/i);
  await p.setViewportSize({width:320,height:568});
  assert(await ev('modal.firstChild.scrollHeight<=modal.firstChild.clientHeight+1'),'All pledges and local link fit on small portrait screens');
  await tap('levels270');
  const content=async key=>p.locator('[data-do="'+key+'"]').innerText();
  assert.match(await content('step270:0'),/Free/);
  assert.match(await content('previewTrial15:0'),/Star 1/i);
  assert.match(await p.locator('.board281').innerText(),/Chapter 10/i);
  assert.doesNotMatch(await p.locator('.board281').innerText(),/Level [456]/i);
  assert.match(await content('oathBrief:0'),/18 food/i);
  await tap('previewTrial15:0');
  assert.match(await p.locator('#modal').innerText(),/6 starsteel.*3 ore.*80 XP/i);
  await ev('gameBack()');
  assert.equal(await p.locator('#steps270').getAttribute('data-zone'),'0');
  await tap('oathBrief:0');
  assert.match(await p.locator('#modal').innerText(),/1 starsteel.*3 ore.*25 XP/i);
  assert.match(await p.locator('#modal').innerText(),/bonus.*60 XP/i);
  assert.match(await content('swear:0'),/18 food/i);
  await ev('gameBack()');
  for(const [width,height] of [[320,568],[360,740],[568,320]]){
   await p.setViewportSize({width,height});
   assert.deepEqual(await ev(`(()=>{
    const issues=[];
    for(let i=0;i<4;i++){
     showLevels270(i);
     for(const button of modal.querySelectorAll('.board281 button')){
      if(button.scrollWidth>button.clientWidth+1||button.offsetHeight<44)issues.push(button.dataset.do);
     }
    }
    return issues;
   })()`),[],'Local challenge buttons at '+width);
  }
  const result=await ev(()=>{
   const verify=(ok,msg)=>{if(!ok)throw Error(msg)};
   const setup=()=>{const s=fresh();s.sound=false;s.chapter=10;s.food=18;return s};
   state=setup();steelBoard();
   verify(modal.innerText.includes('3 ore + 5 timber + 4 stone'),'all Smithy inputs');
   verify(purposes11.ore[2].includes('3 ore + 5 timber + 4 stone'),'Find shows full cost');
   const forge=setup();forge.town.push({t:'forge',l:1,x:8,z:8,at:0});
   forge.domain.ore=3;forge.wood=5;forge.stone=4;
   const bars=forge.domain.bars;
   verify(refine(forge,1)&&!forge.wood&&!forge.stone&&!forge.domain.ore&&forge.domain.bars===bars+1,'Smithy cost');
   const clear=s=>{
    const j=s.journey;j.room='lair';j.nodes=current(j).nodes;current(j).seen=true;
    for(const n of j.nodes)n.done=true;
    finishRoom(s);
   };
   for(let id=0;id<4;id++){
    state=setup();
    oathBrief(id);
    verify(modal.innerText.includes((id+1)+' starsteel · 3 ore · 25 XP'),'base preview '+id);
    verify(modal.innerText.includes(oathPay(id).steel+' starsteel'),'bonus preview '+id);
    for(const broken of [false,true]){
     const s=setup();
     verify(swear(s,id)&&s.food===0,'fare '+id);
     const j=s.journey;
     if(id===1)for(const room of ['hunt','vault'])for(const n of j.rooms[room].nodes)if(enemy(n))n.done=true;
     j.broken=broken;
     const xp=s.xp,steel=s.steel,ore=s.domain.ore;
     clear(s);
     verify(j.cleared&&!!j.oathReward===!broken,'award '+id);
     verify(s.steel-steel===id+1+(broken?0:oathPay(id).steel)&&s.domain.ore-ore===3&&s.xp-xp===(broken?25:85),'oath payout '+id);
     verify(!oathAward(s)&&!awardSteel(s,j),'no duplicate '+id);
    }
   }
   state=setup();sagaBrief(0,'contract',28);
   const offer=modal.innerText.match(/Optional last room \+(\d+) steel \+(\d+) XP/i);
   verify(offer,'optional room preview');
   const s=setup();verify(sagaLaunch(s,0,'contract',28),'contract launch');
   const j=s.journey,m=j.saga;
   for(const key of m.targets){
    j.rooms[key].seen=true;
    for(const n of j.rooms[key].nodes)n.done=true;
   }
   m.solved=true;
   const full=structuredClone(s);
   verify(earlyAction280(s,j),'early return');
   clear(full);
   verify(full.steel-s.steel===+offer[1]&&full.xp-s.xp===+offer[2],'optional preview and payout differ');
   state=setup();state.medals=[3,2,1,0];state.steps270=[0,1,2,3];showLevels270(0);
   verify(modal.querySelector('[data-do="previewTrial15:0"]').disabled&&!modal.querySelector('[data-do="step270:0"]').disabled,'stars complete before short levels');
   showLevels270(3);
   verify(!modal.querySelector('[data-do="step270:3"]')&&!modal.querySelector('[data-do="previewTrial15:3"]').disabled,'short levels complete before stars');
   return true;
  });
  assert(result);
  assert.deepEqual(errors,[]);
  console.log('PASS four oaths, eight payout states, independent stars and levels, optional room reward, three viewports');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
