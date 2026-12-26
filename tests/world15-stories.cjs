'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}}),errors=[];
  p.setDefaultTimeout(3500);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap();
  const shot=async k=>{if(process.env.WORLD15_DIR)await p.screenshot({path:path.join(process.env.WORLD15_DIR,'world15-'+k+'.png')})};
  await ev('state.chapter=2;state.explorations={wood:1};worldAtlas();finder11("keepsake")');
  assert.equal(await p.locator('.pick11 .relic15').count(),3);
  assert.equal(await p.locator('.pick11 .relic15.owned').count(),1);
  await shot('keepsakes');await tap('see11:wild:wood');assert.match(await p.locator('#roamHunt').innerText(),/Starsteel/);
  await ev('closePanel();state.outlands=Array(20).fill(1);worldAtlas("lands");atlasPreview("land:0")');
  await shot('bonus');assert.match(await p.locator('.conditional15').innerText(),/30 XP/);
  assert.ok(await ev('modal.querySelector(".conditional15").getBoundingClientRect().bottom<=modal.querySelector(".atlasScroll91").getBoundingClientRect().bottom'));
  assert.equal(await p.locator('.side11 summary .badge15').count(),1);
  await p.locator('.side11 summary').tap();
  for(const n of ['mill','inn','pennant'])assert.ok(await p.locator('.side11 .'+n+'15:visible').count());
  await ev('closePanel();casePanel(0)');assert.equal(await p.locator('.caseIdentity15 .quilt15').count(),1);await shot('quilt');
  await ev('closePanel();state.log11=[{key:"zone:0",kind:"change",target:"",style:"zone/0",seconds:4,mission:"Pack Leader",xp:20,result:2}];questPanel()');
  await shot('journal');await p.locator('[data-section15="history"]').tap();
  assert.ok(await p.locator('.ledgerEntry11').first().isVisible());
  await ev('closePanel();questPanel()');await p.locator('[data-section15="nearby"]').tap();await shot('nearby');
  assert.ok(await p.locator('.journal14').isVisible());
  assert.ok(await ev('[...modal.querySelectorAll("summary")].every(x=>!x.clientHeight||x.getBoundingClientRect().height>=44)'));
  assert.deepEqual(errors,[]);
  console.log('PASS illustrated keepsakes, alternative hunt, reward groups, three story identities, Journal shortcuts');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
