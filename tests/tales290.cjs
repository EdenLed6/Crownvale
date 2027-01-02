'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
  const errors=[],ev=q=>p.evaluate(q),tap=sel=>p.locator(sel+':visible').first().tap(),act=id=>tap('[data-do="'+id+'"]');
  p.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  const check=async(sel,...parts)=>{
   const text=await p.locator(sel).innerText();
   for(const part of parts)assert(text.toLowerCase().includes(part.toLowerCase()),sel+' missing '+part+' in '+text);
  };
  await ev("state=fresh();state.sound=false;refresh();openPane('travel');openPane('tales')");
  assert.deepEqual(await p.locator('#modal h3').allTextContents(),['Side quests','Investigations']);
  assert.deepEqual(await p.locator('#modal button[data-do]').evaluateAll(bs=>bs.map(b=>b.dataset.do).filter(id=>!['goBack','close'].includes(id))),
   ['nine','legend','tales189:board','wake42','inquiry:0','inquiry:1','inquiry:2','vale:open']);
  await check('[data-do="inquiry:0"]','Kit','Hearth Inn','Clues 0/6');
  await check('[data-do="vale:open"]','Nell','Briarwood');
  await act('vale:open');await act('vale:brief:0');
  await check('#modal','Nell','Briarwood');
  await ev("closePanel();openPane('travel');openPane('brief:0')");
  await check('.enter219','Brindle Inn','lamplighter','35 XP');
  for(const [width,height] of [[320,568],[568,320],[360,740]]){
   await p.setViewportSize({width,height});
   await ev("closePanel();state=fresh();state.sound=false;state.trackedQuest='case0';caseFiles(state)[0].mask=63;refresh();casePanel(0)");
   await check('.dossier','Kit','Clues','Rescue');
   await tap('[data-solve]');await tap('[data-answer="1"]');
   await check('.dossier','6/6','Rescue 1/5','Thimble Row');
   await tap('[data-rescue=cloth1]');await tap('[data-rescue=left]');
   await p.reload();await ev('openPane("quest")');
   await check('[data-objective260="case0"]','Cart road','Rescue 2/5','6/6');
   await ev("closePanel();openPane('travel')");
   await check('[data-place179="case0"]','Rescue 2/5','Cart road');
   assert(await ev("(()=>{const el=modal.querySelector('.atlasTask small');return el.scrollWidth<=el.clientWidth+1})()"),'Rescue direction clipped');
   await act('quests175');await check('[data-id175="case0"]','Rescue 2/5','Cart road','6/6');
   await ev("closePanel();openPane('travel');openPane('find11');openPane('purpose11:tale')");
   await check('.special11','Kit','Cart road','Rescue 2/5','6/6');
   await ev("closePanel();openPane('tales')");
   await check('[data-do="inquiry:0"]','Rescue 2/5','Cart road','6/6');
   await act('inquiry:0');await check('.dossier','Cart road','6/6','Rescue 2/5','1/3');
   assert(await ev("checkSave(state)&&modal.firstElementChild.scrollWidth<=modal.firstElementChild.clientWidth+1"));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS Tales order, three inn labels, rescue stages and saved progress at 320x568, 568x320, 360x740');
 }finally{await browser.close()}
})()
