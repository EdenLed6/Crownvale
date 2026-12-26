'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  const shot=async n=>{if(process.env.SHOTS15)await p.screenshot({path:path.join(process.env.SHOTS15,n+'.png'),animations:'disabled'})};
  await p.goto(require('url').pathToFileURL(path.resolve('web','index.html')).href);
  await ev('document.fonts.ready');
  assert.equal(await p.locator('[data-do=build] .mill15').count(),1);
  assert.equal(await p.locator('.fresh15').count(),0);
  await p.locator('[data-stock=ore]').tap();assert.equal(await p.locator('.stockEntry.chosen15').getAttribute('data-good'),'ore');await tap('close');
  await ev("state.chapter=2;refresh()");assert.equal(await p.locator('.fresh15').count(),1);
  await tap('realm');await tap('close');await ev('refresh()');assert.equal(await p.locator('.fresh15').count(),0);
  await ev("state.chapter=0;refresh()");
  await tap('settings');await p.locator('[data-section151=about]>summary').tap();await tap('privacy');await tap('licenses');
  assert.equal(await p.locator('.legal > span').count(),3);await tap('license15:2');await tap('close');
  await tap('settings');await tap('records');assert.equal(await p.locator('#saveText').inputValue(),'');await shot('records');
  await p.locator('#saveText').fill('bad');await tap('readSave');assert(await ev('!loadedVale'));await tap('emptySave');
  await p.locator('#saveText').fill(await ev('JSON.stringify(state)'));await tap('readSave');await shot('previewSave');await tap('records');assert(await ev('!loadedVale'));await tap('close');
  await ev('state.sound=false;action("nine")');const start=await ev('state.tiles.slice()');
  await tap('digit:1');assert.notDeepEqual(await ev('state.tiles'),start);await tap('undoNine15');assert.deepEqual(await ev('state.tiles'),start);await shot('nine');
  await ev('closePanel();state=fresh();state.chapter=10;state.sound=false;depart(state,0);refresh()');
  for(let i=0;i<12;i++){
   await ev('openVault('+i+',true)');
   assert(await ev("Array.from(modal.querySelectorAll('.dvBoard button')).every(t=>/row .*column/.test(t.getAttribute('aria-label')))"));
   if(i===2)assert(!await ev("modal.querySelector('.dvBoard').innerHTML.includes('Knight')"));
   if(i===6)await tap('vaultReplay15');
   if([0,1,3,5,9,11].includes(i)){
    const trace=await ev(`(()=>{const t=modal.querySelectorAll('.dvBoard button'),v=state.vault,old=JSON.stringify(v);
     t[4].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
     const out=[...t].flatMap((b,n)=>b.dataset.after15?[n]:[]);
     t[4].dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}));
     return [out,JSON.stringify(v)===old,!modal.querySelector('[data-after15]')];})()`);
    assert.deepEqual(trace,[({1:[4,7],3:[1,3,4,5,7],9:[4,5,7],11:[4,5,7]})[i]||[4],true,true]);
   }
   if(i===8||i===5)await shot('vault'+i);
   await tap('close');
  }
  await ev("state=fresh();state.sound=false;state.chapter=2;depart(state,0,true);recenter(state.journey.x,state.journey.z);refresh()");
  await shot('wolf');assert.match(await p.locator('.area').innerText(),/Pale king/i);await tap('vitals15');assert(await p.locator('[data-do=dose15]').isDisabled());await tap('close');
  await ev('state.journey.hp=25;state.path42={first:"near",locks:false,caution:true};dangerPause42(state.journey)');
  const gained=await ev('tonicAmount15(state)'),doses=await ev('state.potion');await tap('heal15');
  assert.deepEqual(await ev('[state.journey.hp,state.potion]'),[25+gained,doses-1]);
  await ev('state.journey.cleared=true;expeditionHUD41(state.journey)');assert(await p.locator('.won15').count());
  await ev("state=fresh();state.chapter=10;state.sound=false;startExpanse(state,0,1);recenter(state.journey.x,state.journey.z);refresh()");await tap('status');await shot('area');
  assert(await ev("Number(document.querySelector('.chartView').dataset.zoom)>1"));
  assert(await ev(`(()=>{const j=state.journey,[x,y]=chartContext(j).pos(j),c=modal.querySelector('.chartLayer').getBoundingClientRect(),v=modal.querySelector('.chartView').getBoundingClientRect();return Math.abs(c.top+c.height*y/320-v.top-v.height/2)<v.height*.2&&Math.abs(c.left+c.width*x/320-v.left-v.width/2)<v.width*.2})()`),'keep the player near the center while revealing the first area');
  await p.locator('.chartReset').tap();await tap('close');await tap('status');assert.equal(await ev("Number(document.querySelector('.chartView').dataset.zoom)"),1);
  await ev('closePanel();state=fresh();state.chapter=10;state.sound=false;state.works13=blankWorks13();state.works13.levels.fill(1,0,4);state.works13.focus=4;refresh();worksBoard13(4)');
  await p.locator('.watch13 summary').tap();await tap('watch13:0-1');assert.equal(await ev('state.works13.focus'),4);await tap('keep15');assert.equal(await ev('state.works13.focus'),4);
  await tap('watch13:0-1');await tap('watch13:accept-0-1');assert.deepEqual(await ev('[state.works13.focus,state.watch13.side]'),[-1,1]);await shot('watch');
  await tap('works13:take-4');await tap('works13:confirm-4');assert.deepEqual(await ev('[state.works13.focus,state.watch13.side]'),[4,-1]);
  assert.deepEqual(errors,[]);console.log('PASS save preview, licenses, undo, 12 accessible boards, health, hunt, zoom and reversible project/watch swaps');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
