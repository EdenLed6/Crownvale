'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const ev=src=>p.evaluate(src),pin=a=>p.locator('#modal [data-do="'+a+'"]:visible').first(),tap=a=>pin(a).tap();
  const shot=async name=>{if(process.env.ATLAS161_DIR)await p.screenshot({path:path.join(process.env.ATLAS161_DIR,'map161-'+name+'.png')})};
  const mark=a=>pin(a).getAttribute('data-quest161');
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev('document.fonts.ready');
  await ev('state=fresh();state.sound=false;state.chapter=1;worldAtlas()');
  assert.equal(await mark('brief:0'),'primary','Campaign target needs a gold diamond');
  assert.equal(await mark('brief:1'),null,'Locked pin marked as accessible');
  assert.deepEqual(await ev(`[{}, {legend:true}, {trial:1}, {saga:{region:0}}, {wild:'wood'}, {expanse:0}].map(x=>questMatches161(state,activeQuest(state),{id:0,...x}))`),[true,false,false,false,false,false]);
  await shot('primary');await tap('brief:0');
  assert.match(await p.locator('.questList161').innerText(),/pack leader/i);
  assert.match(await p.locator('.atlasFacts.pay11').innerText(),/Starsteel/);
  assert.equal(await p.locator('.goods161 [data-loot161="chest"]').count(),1,'Available chest missing');
  assert(await ev(`(()=>{
   const s=structuredClone(state);
   s.depleted={zone0:['cache-3','vault-0']};
   const before=JSON.stringify(s);
   const view=lootPreview161(s,{id:0});
   return before===JSON.stringify(s)&&!view.includes('data-loot161="chest"')&&view.includes('data-loot161="wood"')
  })()`),'Depleted chest or changed save');
  assert(await ev(`(()=>{const s={...state,get hero(){throw Error('Loot preview should not initialize hero stats')}};
   return lootPreview161(s,{id:0}).includes('data-loot161="chest"')})()`));
  await shot('credit');await tap('dismissWorld');
  await ev('state.alpha=true;worldAtlas()');
  assert.equal(await mark('brief:0'),'ready');
  await tap('brief:0');assert.match(await p.locator('.questList161').innerText(),/Claim/i);
  await ev(`state=fresh();Object.assign(state,{chapter:2,trackedQuest:'pale',jobs41:{done:[],pins:['job0-0-0','job0-1-0']}});worldAtlas()`);
  assert.equal(await mark('tales'),'primary');assert.equal(await mark('quests175'),null,'Only Tales should carry the primary quest badge');await tap('quests175');assert(await pin('tales').isVisible());await tap('dismissWorld');
  assert.equal(await mark('brief:0'),'secondary');
  assert.equal(await mark('outdoors'),'secondary');
  await shot('mixed');await tap('brief:0');
  const content=await p.locator('.questList161').innerText();
  assert.match(content,/Pale King/);assert.match(content,/Defeat 2 foes/);
  assert.equal(await p.locator('.questList161 [data-matches161="pale"]').count(),0);
  await shot('separate');
  for(const [width,height] of [[320,480],[568,320],[360,780]]){
   await p.setViewportSize({width,height});
   const hit=await ev(`(()=>{const b=modal.querySelector('[data-do="zone:0"]'),r=b.getBoundingClientRect(),m=modal.querySelector('.worldSheet');
     return r.height>=44&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&m.scrollWidth<=m.clientWidth+1})()`);
   assert(hit,'Obstructed departure or horizontal overflow '+width);
  }
  await tap('dismissWorld');await tap('outdoors');
  const op=await ev('orderGuide41(state,"job0-1-0").areas[0].replace("wild:","wildBrief:")');
  assert.equal(await mark(op),'secondary');
  await ev('state.explorations={wood:1};worldAtlas("wild")');
  await tap(op);assert.match(await p.locator('.questList161').innerText(),/Chart 25%/);
  assert.match(await p.locator('.questList161').innerText(),/Explore only/);
  assert(await ev("!questMatches161(state,orderGuide41(state,'job0-1-0'),{wild:'wood',hunt:{}})"));
  assert.equal(await p.locator('.goods161 [data-loot161="wood"]').count(),1);
  await shot('hunt');
  await ev(`state=fresh();state.chapter=2;state.trackedQuest='pale';worldAtlas()`);
  assert.equal(await mark('brief:0'),'offer');
  assert.equal(await p.locator('.cvPin.questArea').count(),0);
  await tap('brief:0');assert.match(await p.locator('.questList161').innerText(),/Different trip.*Tales.*Pale King/);
  await shot('pale');
  await ev('state=fresh();state.chapter=4;state.town.push({t:"quarry",x:6,z:4,l:1,at:1});state.explorations={wood:1};worldAtlas("wild")');
  assert.equal(await mark('wildBrief:coast'),'primary');assert.notEqual(await mark('wildBrief:wood'),'primary');
  await tap('wildBrief:coast');assert.match(await p.locator('.questList161').innerText(),/keepsakes/i);
  await ev("state=fresh();state.chapter=10;state.trackedQuest='pale';worldAtlas()");
  const sweep=await ev(`(()=>{
   const before=JSON.stringify(state),issues=[];let tested=0;
   for(const mode of ['royal','wild','lands']){
    worldAtlas(mode);
    for(const [key] of atlasPlaces(mode)){
     if(!key.includes(':'))continue;
     atlasPreview(key);tested++;
     const sheet=modal.querySelector('.worldSheet'),goods=sheet.querySelector('.goods161');
     if(sheet.scrollWidth>sheet.clientWidth+1||(!key.startsWith('land:')&&!goods)||sheet.innerText.includes('undefined'))issues.push(key);
    }
   }
   return {tested,issues,same:before===JSON.stringify(state)}
  })()`);
  assert.deepEqual(sweep,{tested:36,issues:[],same:true});
  await ev(`state=fresh();state.chapter=2;state.trackedQuest='pale';state.jobs41={done:[],pins:[],accepted:['job0-0-0']};worldAtlas()`);
  assert.equal(await mark('brief:0'),'secondary');
  await tap('brief:0');assert.match(await p.locator('.questList161').innerText(),/Accepted/);
  assert.deepEqual(errors,[]);
  console.log('PASS primary, secondary, offers, reward, locked, Pale King, parallel goals, three screen sizes, 36 route previews, depleted chests, wild hunt exception and keepsakes');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
