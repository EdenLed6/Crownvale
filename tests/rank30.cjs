'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const old=process.argv.includes('--before'),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true});
  const errors=[],ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.9/web/index.html':'web/index.html')).href);
  await require('./classic16.cjs')(p);
  const shot=async name=>{if(!old&&process.argv.includes('--captures'))await p.screenshot({path:'qa/role30-'+name+'.png',animations:'disabled'})};
  await ev('document.fonts.ready');await ev('state.sound=false;refresh()');
  await tap('realm');await tap('inspect:2');await tap('station:ranks');
  assert.equal(await p.locator('[data-do="station:ranks"]').innerText(),'Roles');
  assert.equal(await p.locator('.dvRank').count(),0);
  assert.equal(await p.locator('.roleStep').count(),3);
  assert.ok(await p.locator('[data-do="school:2:trade"]').isDisabled());
  assert.match(await p.locator('.roles').innerText(),/level 4/i);await shot('locked');
  await ev('closePanel();state.town[0].l=8;state.town[2].l=3;state.gold=state.stone=state.wood=state.food=state.steel=1000;state.domain.bars=300;refresh()');
  await tap('realm');await tap('inspect:2');
  assert.match(await p.locator('.roleGain').innerText(),/Unlock/i);
  await tap('up:2');await tap('station:ranks');
  const base=await ev('[effect(state,"gold"),health(state),state.gold]');
  await shot('choose');await tap('school:2:trade');
  assert.deepEqual(await ev('[effect(state,"gold"),health(state),state.gold]'),[base[0]+2,base[1],base[2]]);
  assert.ok(await p.locator('[data-do="school:2:trade"]').isDisabled());
  await ev('state.gold=19;stationSelect("ranks")');
  assert.ok(await p.locator('[data-do="school:2:guard"]').isDisabled());
  assert.match(await p.locator('.roles').innerText(),/20/);
  await ev('state.gold=20;stationSelect("ranks")');
  await tap('school:2:guard');await shot('assigned');
  assert.deepEqual(await ev('[effect(state,"gold"),health(state),state.gold]'),[base[0],base[1]+4,0]);
  await ev('save()');await p.reload();
  assert.deepEqual(await ev('[state.town[2].school,health(state),state.gold]'),['guard',base[1]+4,0]);
  await ev('state.town[2].l=7;state.gold=1000;management(2)');
  assert.match(await p.locator('.roleGain').innerText(),/4\s*→\s*8/);await shot('upgrade');
  const hp=await ev('health(state)');await tap('up:2');
  // Cottage +4, improved sentries +4 and crossing 45 XP adds 5.
  assert.deepEqual(await ev('[health(state),effect(state,"health"),level(state)]'),[hp+13,8,2]);
  await tap('station:ranks');await shot('eighth');
  assert.match(await p.locator('[data-do="school:2:guard"]').innerText(),/\+8 HP/);
  await ev('state.town[2].l=12;stationSelect("ranks")');
  assert.match(await p.locator('[data-do="school:2:guard"]').innerText(),/\+12 HP/);
  assert.equal(await p.locator('.roleStep.reached').count(),3);
  const prior=await ev('[state.gold,state.town[2].school]');
  await ev('management(2);action("school:2:trade")');
  assert.deepEqual(await ev('[state.gold,state.town[2].school]'),prior,'Stale tap debited a role outside its panel');
  await ev('closePanel();state=fresh();state.town[2].l=4;state.town[2].school="trade";state.town[3].l=8;state.town[3].school="guard";refresh();upgrades()');
  await shot('list');
  assert.equal(await ev('effect(state,"gold")'),2);
  assert.equal(await ev('effect(state,"health")'),8);
  assert.equal(await ev('(()=>{const s=fresh(),a=structuredClone(s);s.town[2].l=a.town[2].l=12;s.town[2].school="trade";for(const x of [s,a]){x.journey={saga:{region:0},loot:cost(),xp:0};civicVictory(x,x.journey)}return s.gold-a.gold})()'),6);
  await ev('closePanel();state=fresh();state.chapter=2;state.town.push({t:"forge",l:1,x:7,z:2,at:1},{t:"barracks",l:1,x:-7,z:2,at:1});refresh();smithy()');
  assert.match(await p.locator('.craftRow').first().innerText(),/0\s*→\s*6/);
  await tap('craft:blade');
  assert.match(await p.locator('.craftRow').first().innerText(),/Smithy.*2/);
  await shot('forge');
  await ev('state.xp=45;state.food=state.gold=300;trainingPanel()');
  assert.match(await p.locator('[data-do="train:valor"]').innerText(),/0\s*→\s*3/);
  assert.match(await p.locator('[data-do="train:grace"]').innerText(),/1\.8\s*→\s*1\.6s/);
  await tap('train:valor');
  assert.match(await p.locator('[data-do="train:valor"]').innerText(),/3\s*→\s*6/);
  assert.ok(await p.locator('[data-do="train:valor"]').isDisabled());await shot('training');
  await ev('state.hunts=2;legendPanel()');
  assert.match(await p.locator('.huntPreview').innerText(),/504/);
  assert.doesNotMatch(await p.locator('.card').innerText(),/\brank\b|Forge a sword/i);
  await shot('wolf');
  await ev('state.hunts=99;legendPanel()');
  assert.match(await p.locator('.huntPreview').innerText(),/1134/);
  await ev('state.chapter=10;state.medals=[0,1,2,3];trialsPanel()');
  for(let id=0;id<4;id++){
   await ev('showLevels270('+id+')');
   assert.equal(await p.locator('.bars270 b:nth-last-child(-n+3)').count(),3);
   assert.equal(await p.locator('.bars270 b:nth-last-child(-n+3).earned').count(),id);
  }
  for(const [width,height] of [[320,568],[390,844],[640,360]]){
   await p.setViewportSize({width,height});
   const issues=await ev(`(()=>{
    const failures=[];
    for(const l of [1,3,4,7,8,11,12]){
     const b=state.town[2];b.l=l;b.school=l>=4?'trade':'';
     management(2);stationSelect('ranks');
     const box=modal.firstChild;
     if(box.scrollWidth>box.clientWidth+1)failures.push('width '+l);
     for(const c of box.querySelectorAll('.roleOption')){
      if(c.scrollWidth>c.clientWidth+1||c.clientHeight<44)failures.push('target '+l);
     }
    }
    return failures;
   })()`);
   assert.deepEqual(issues,[],'width '+width);
  }
  assert.deepEqual(errors,[]);console.log('PASS roles, milestone benefits, supply limits, switch price, reload, gear, training, hunt, trials and touch layouts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
