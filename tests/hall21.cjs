const {chromium}=require('playwright'),assert=require('node:assert/strict'),sharp=require('sharp');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true});
 const errors=[],parts=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(6000);
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
 async function shot(){parts.push({input:await p.screenshot({animations:'disabled'}),left:parts.length*365,top:0})}
 try{
  await p.goto(require('url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
  await require('./classic16.cjs')(p);await ev('document.fonts.ready');
  await ev('state.town.push({t:"academy",x:8,z:6,l:1,at:1},{t:"council",x:10,z:-5,l:1,at:1});state.chapter=4;state.steel=80;give(state,cost(600,600,600,600));state.explorations={wood:1,coast:1};refresh()');
  await tap('realm');await shot();await tap('inspect:0');await tap('up:0');
  assert(await ev('!modal.hidden&&modal.querySelector("h2").textContent==="Highkeep"&&state.town[0].l===2'),'purchase lost selection');
  assert(await ev('modal.querySelector(".receipt").innerText.includes("2")&&modal.querySelector(".dvBack")!==null'));await shot();
  await ev('gameBack()');assert.equal(await ev('modal.querySelector("h2").innerText'),'Upgrades');
  await tap('inspect:5');await tap('station:service');await tap('learn:4');await ev('gameBack()');assert.equal(await ev('modal.querySelector("h2").innerText'),'Upgrades');
  await tap('inspect:6');await tap('station:service');await tap('plusCrew:0');await ev('gameBack()');assert.equal(await ev('modal.querySelector("h2").innerText'),'Upgrades');
  await tap('inspect:1');await tap('up:1');await tap('goBack');await tap('inspect:2');await tap('up:2');await tap('close');await p.reload();
  assert(await ev('state.town.slice(0,3).every(b=>b.l===2)&&state.domain.workers[0]===1'));
  await tap('realm');await tap('inspect:5');await tap('station:service');await shot();
  await ev('closePanel();state=fresh();refresh()');await tap('realm');
  assert((await ev('modal.innerText')).split(/\s+/).length<48);
  await tap('inspect:0');assert(await ev('modal.querySelector("[data-do=\\"up:0\\"]").disabled'));await ev('gameBack();state.town.push({t:"academy",x:8,z:6,l:1,at:1},{t:"council",x:10,z:-5,l:1,at:1});upgrades()');await tap('inspect:6');await tap('station:service');await shot();
  await ev('closePanel();state.town.forEach(b=>b.at=Date.now()-301000);openPane("realm");openPane("inspect:1")');await tap('get:1');assert(await ev('modal.querySelector("h2").innerText==="Windmill"'));
  await ev('closePanel();for(const t of buildingOrder)state.town.push({t,l:11,x:2,z:3,at:Date.now()});openPane("realm");modal.firstChild.scrollTop=280;openPane("inspect:13");gameBack()');
  assert.equal(await ev('modal.firstChild.scrollTop'),280);
  for(const width of [320,390,640]){
   await p.setViewportSize({width,height:width===640?360:600});
   assert.deepEqual(await ev('state.town.flatMap((b,i)=>{management(i);let p=modal.firstChild;return p.scrollWidth>p.clientWidth+1?[b.t]:[]})'),[]);
  }
  assert.deepEqual(errors,[]);await sharp({create:{width:1455,height:760,channels:3,background:'#15151f'}}).composite(parts).png().toFile('qa/Upgrade-2.1.png');
  console.log('PASS persistent purchases, receipt, back, scroll, collection, worker, save, locks and 36 building layouts');
 }finally{await browser.close()}
})();
