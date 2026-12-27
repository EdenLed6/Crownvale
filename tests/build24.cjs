'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const ev=q=>p.evaluate(q),tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap();
  const errors=[],check=(ok,msg)=>{if(!ok)errors.push(msg)};
  p.on('pageerror',e=>errors.push(e.message));
  const shot=async n=>{if(process.argv.includes('--captures')){await p.waitForFunction('!hud.querySelector("[data-model]")');await p.screenshot({path:'qa/build24-'+n+'.png'})}};
  p.setDefaultTimeout(5000);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await require('./classic16.cjs')(p);
  await ev('state.sound=false;state.town[0].l=2;give(state,cost(1000,1000,1000,1000));state.steel=60;save();document.fonts.ready');
  const initial=await ev('JSON.stringify([state.town,state.trim,state.districts,state.wood,state.stone,state.gold,state.steel,state.xp])');
  await tap('build');await tap('plan:mill');await tap('put');await tap('build');await tap('plan:quarry');
  await shot('pending');
  check(await p.locator('[data-do=doneBuild]').isDisabled(),'Done silently abandons a pending building');
  await tap('undoMark');
  check(await ev('!placement&&state.town.length===6&&state.town[5].t==="mill"'),'Undo skips the pending plan and destroys the previous purchase');
  await tap('design');await tap('undoMark');await tap('redoMark');
  check(await ev('townEditor.selected===5&&styling===5&&state.town[5].t==="mill"'),'Redo edits the wrong site after restoring a purchase');
  await tap('districts');await tap('annex:east');await tap('undoMark');
  check(await ev('!districtAt(focus.x,focus.z)&&!state.districts.includes("east")'),'Undo annex strands the camera outside owned land');
  await tap('redoMark');
  check(await ev('districtAt(focus.x,focus.z)==="east"&&state.districts.includes("east")'),'Redo annex restores the correct plot');
  await tap('cancelStreets');
  check(await ev('focus.x===0&&focus.z===0'),'Cancel leaves camera on unowned land');
  await p.reload();
  assert.equal(await ev('JSON.stringify([state.town,state.trim,state.districts,state.wood,state.stone,state.gold,state.steel,state.xp])'),initial);
  await tap('build');await tap('streets');
  await ev('recenter(8,7)');
  const bar=await p.locator('.benchStock').boundingBox();
  await p.touchscreen.tap(bar.x+bar.width/2,bar.y+bar.height/2);
  check(await ev('state.trim.length===0'),'Touching the resource bar edits streets underneath it');
  await tap('draw:line');
  check(await ev('tryStroke(streetPath({x:-11,z:-10},{x:-11,z:-5},"z"))===null'),'A road built lengthwise along the river is impassable');
  await ev('setStreet({x:8,z:-7});setStreet({x:11,z:-7});setStreet({x:12,z:-7})');
  check(await p.locator('[data-do=finishStreets]').isDisabled(),'Done silently abandons a line in progress');
  await ev('gameBack()');
  check(await ev('!!townEditor&&!lineStart&&state.trim.some(p=>p.x===11&&p.z===-7)'),'Back during a line discards all previous edits');
  await ev('if(townEditor)action("cancelStreets")');
  await p.setViewportSize({width:568,height:320});
  await tap('build');await shot('landscape');
  const priority=await ev(`(()=>{
   modelArt.clear();screen();cancelAnimationFrame(modelFrame);
   const rail=hud.querySelector('.plans');rail.scrollLeft=rail.scrollWidth;
   fillModelTiles();
   return !rail.lastElementChild.querySelector('canvas').hasAttribute('data-model')
  })()`);
  check(priority,'Plans visible after horizontal scrolling must draw before hidden plans');
  await tap('streets');await shot('tools');
  await tap('cancelStreets');
  check(await ev('!placement&&!townEditor&&!brush&&!gridLayer'),'Editor state leaks after cancellation');
  assert.deepEqual(errors,[]);
  console.log('PASS touch masking, pending tools, street routing, camera, resource and reload safety');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

