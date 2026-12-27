const assert=require('node:assert/strict'),{chromium}=require('playwright'),sharp=require('sharp');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1.25});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
 const ev=s=>p.evaluate(s),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),shot=async name=>await p.screenshot({path:'qa/v2-'+name+'.png',animations:'disabled'});
 try{
  await p.goto(require('node:url').pathToFileURL(require('path').resolve('Crownvale.html')).href);
  await require('./classic16.cjs')(p);await p.evaluate(()=>document.fonts.ready);
  await ev('state.town.push({t:"academy",x:8,z:6,l:1,at:1},{t:"council",x:10,z:-5,l:1,at:1});refresh()');await tap('realm');await tap('inspect:5');await tap('station:service');await shot('research');await tap('goBack');assert(await ev('modal.innerText.includes("Upgrades")'));
  await tap('inspect:6');await tap('station:service');await tap('plusCrew:0');await tap('goBack');await tap('inspect:5');await tap('station:service');await tap('vaults');assert(await ev('activeService()==="academy"&&!modal.querySelector(`[data-do="work"]`)'));await tap('vaultOpen:9');await tap('vaultHint');await shot('vault');
  await tap('vaultStep:'+await ev('vaultHint(state.vault)'));await p.reload();
  assert.equal(await ev('state.vault.moves'),1);await tap('realm');await tap('inspect:5');await tap('station:service');await tap('vaults');await tap('vaultOpen:9');
  for(let i=0;i<32&&!await ev('vaultWin(state.vault)');i++)await tap('vaultStep:'+await ev('vaultHint(state.vault)'));
  await tap('vaultClaim');await tap('close');await tap('realm');await tap('inspect:5');await tap('station:service');await tap('studyPay:0');
  assert(await ev('state.domain.known[0]===0&&state.domain.ink===2&&state.domain.workers[0]===1'));
  await tap('close');await tap('settings');await tap('records');await ev("document.addEventListener('copy',()=>{window.export15=document.activeElement.value},{once:true})");
  await tap('copySave');
  const code=await ev('window.export15');
  if(!code||JSON.parse(code).town.length!==await ev('state.town.length'))throw Error('Invalid copied kingdom');
  await p.locator('#saveText').fill('{"bad":true}');await tap('readSave');assert.equal(await ev('state.domain.known.length'),1);
  await p.locator('#saveText').fill(code);await tap('readSave');await tap('commitSave');assert(await ev('checkSave(state)'));
  await ev('state.chapter=2;state.saga.books[0].city.push(0);refresh()');
  await tap('realm');await tap('inspect:6');await tap('station:service');await tap('marchList');assert(await ev('activeService()==="council"&&!modal.querySelector(`[data-do^="sagaList"]`)'));await tap('march:0');await tap('marchCell:26');await tap('marchCamp:26');await shot('road');await p.reload();assert(await ev('state.march.camp.includes(26)'));
  await ev('action("march:0")');await tap('close');
  for(const [width,height] of [[320,568],[568,320],[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   await tap('build');await tap('category:homes');
   assert(await ev('modal.hidden&&document.querySelector(".benchTabs .active").textContent==="homes"&&document.querySelector(".plans [data-do$=house]")&&document.querySelector(".benchDrawer").getBoundingClientRect().width<=innerWidth+1'));
   await tap('doneBuild');
   for(const a of ['realm','work','march:0','learn:2','inspect:0','ranks:0','records','vaults','vaultOpen:8']){
    const overflow=await ev('action("'+a+'");modal.firstChild.scrollWidth-modal.firstChild.clientWidth');
    assert(overflow<=1,a+' '+width+' overflow '+overflow);await ev('closePanel()');
   }
  }
  assert.deepEqual(errors,[]);
  const names=['research','vault','road'];
  const parts=await Promise.all(names.map(async(n,i)=>({input:await sharp('qa/v2-'+n+'.png').resize(330,714).png().toBuffer(),left:i*336,top:0})));
  await sharp({create:{width:1002,height:714,channels:3,background:'#15151f'}}).composite(parts).png().toFile('qa/Crownvale-2.0.png');
  console.log('PASS real touch vault to research, resume, workers, navigation, import rejection, restore, road camp and 4 screen profiles');
 }catch(e){console.error(errors);console.error(await ev('document.body.innerText.slice(0,400)'));throw e}finally{await b.close()}
})()
