const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:412,height:915}});
 p.setDefaultTimeout(3400);
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('web/index.html')).href);
 await p.evaluate('document.fonts.ready');
 await p.evaluate("closePanel();state=fresh();state.sound=false;state.chapter=3;state.trackedQuest='pale';refresh();worldAtlas()");
 const target=p.locator('.focus175');
 await target.hover();await target.focus();await p.keyboard.press('Enter');
 assert.equal(await p.locator('.go229[data-credit229=yes]').getAttribute('data-do'),'wolf11');
 await p.evaluate('gameBack()');
 assert.equal(await p.locator('.worldSheet').count(),0);
 await p.evaluate('closePanel();questPanel();selectTab161("available")');
 const filter=p.locator('[data-kind189=campaign]');
 await filter.hover();await filter.focus();await p.keyboard.press('Enter');await p.keyboard.press('Tab');
 assert.equal(await p.evaluate('document.activeElement.dataset.kind189'),'investigation');
 await p.keyboard.press('Space');assert.equal(await p.locator('.letters219 .storyPin229:visible').count(),0);
 await p.evaluate("closePanel();state=fresh();state.sound=false;state.chapter=10;depart(state,0);const j=state.journey;j.room='cache';j.nodes=current(j).nodes;current(j).seen=true;const n=j.nodes.find(n=>n.t==='chest');j.x=n.x;j.z=n.z;refresh();lockPanel(n);window.vibes=0;window.CrownHaptics={tick(){vibes++}};state.shell9={pulse:false}");
 await p.locator('[data-do=pickLock]').click();await p.locator('#tryPick151').click();assert.equal(await p.evaluate('window.vibes'),0);await p.locator('#turnLock').click();
 await p.evaluate('state.shell9.pulse=true');await p.locator('#tryPick151').click();assert.equal(await p.evaluate('window.vibes'),1);
 console.log('PASS keyboard, hover, back and haptic preference bridge');
 }finally{await browser.close()}
})()
