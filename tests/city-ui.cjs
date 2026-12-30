const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(10000);
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 try{
  await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--source')?'web/index.html':'Crownvale.html')).href);
  await require('./classic16.cjs')(p);
  await p.evaluate(()=>document.fonts.ready);
  await tap('build');await p.screenshot({path:'qa/plans.png'});await tap('plan:stable');
  assert(await ev('hud.innerText.includes("Highkeep 2")&&modal.hidden'));
  await tap('cancel');await tap('doneBuild');
  await tap('realm');await tap('inspect:0');assert.equal(await p.locator('#modal [data-do="steel"]').count(),0);await tap('close');
  await tap('travel');await tap('brief:0');assert.match(await p.locator('.worldSheet .pay11').innerText(),/starsteel/i);await tap('oaths');await tap('levels270');assert.match(await p.locator('#steps270').innerText(),/ore/i);
  await tap('close');await tap('dismissWorld');await tap('close');await tap('travel');await tap('brief:0');
  assert(await ev('modal.innerText.includes("steel")'));
  await tap('close');
  await tap('build');await tap('plan:mill');await tap('put');await tap('build');await tap('plan:garden');
  assert(await ev('(()=>{const a=placement;animateWorld(1);const p=screenAt(a.x,1,a.z);ground(...p);return ray.intersectObjects(root3.children.filter(o=>o.userData.build!=null),true).length===0})()'),'The suggested garden must not be hidden behind another building');
  assert(await ev('(()=>{startConstruction(5);animateConstruction(100);animateConstruction(99);return construction.target.scale.y>=.19})()'),'A restarted frame clock cannot invert the building');
  assert(await ev('!root3.getObjectByName("townTrees").visible'));await tap('rotatePlan');assert.equal(await ev('placement.turn'),1);await tap('cancel');assert(await ev('townEditor&&modal.hidden'));await tap('doneBuild');assert(await ev('root3.getObjectByName("townTrees").visible'));
  await ev('state=fresh();state.chapter=4;state.steel=80;give(state,cost(600,600,600,600));state.explorations={wood:1,coast:1};refresh()');
  await tap('realm');await tap('inspect:0');await tap('up:0');assert.equal(await ev('state.town[0].l'),2);assert(await ev('!modal.hidden&&!!modal.querySelector(".receipt")'));await tap('close');
  await tap('build');await tap('districts');await tap('annex:east');assert(await ev('state.districts.includes("east")'));
  await tap('build');await tap('plan:stable');await tap('put');assert(await ev('townEditor.selected===5'));
  await tap('dye:5');await tap('turn:5');await tap('doneBuild');
  assert(await ev('state.town[5].paint===1&&state.town[5].turn===1'));
  await tap('realm');await tap('inspect:0');await tap('station:service');await tap('sealCity:1');await tap('close');
  await tap('build');await tap('plan:council');await tap('put');await tap('doneBuild');
  await tap('realm');await tap('inspect:6');await tap('station:service');await tap('policy:0');await tap('close');
  await tap('build');await tap('streets');
  const point=await ev('recenter(state.town[5].x,state.town[5].z);screenAt(state.town[5].x-3,0,state.town[5].z)');await p.touchscreen.tap(...point);
  assert.equal(await ev('state.trim[0]?.t'),'road');
  await tap('brush:lamp');await p.touchscreen.tap(...point);assert.equal(await ev('state.trim[0]?.t'),'lamp');
  await tap('undoMark');assert.equal(await ev('state.trim[0]?.t'),'road');
  await tap('finishStreets');await p.reload();
  assert(await ev('state.trim[0].t==="road"&&state.districts[0]==="east"&&state.policy===0&&state.town[5].paint===1&&state.town[5].turn===1'));
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   for(const op of ['districts','charters','build','steel','inspect:5','realm']){
    const excess=await ev('action("'+op+'");(townEditor?hud:modal).firstChild.scrollWidth-(townEditor?hud:modal).firstChild.clientWidth');
    assert(excess<=1,op+' at '+width+' overflows '+excess);await ev('townEditor?action("doneBuild"):closePanel()');
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS city touch, level up, annex, construct, paint, turn, council, decor, undo, reload, 4 viewports');
 }finally{await browser.close()}
})();
