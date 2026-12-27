const followRoad=require('./follow-road.cjs');
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright'),sharp=require('sharp');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(10000);
 const ev=expr=>p.evaluate(expr),tap=async a=>{await p.locator('[data-do="'+a+'"]:visible').last().tap();await followRoad(p,a)};
 const screen=async name=>{
  if(!process.argv.includes('--store'))return;
  const png=await p.screenshot({animations:'disabled'}),path='store/'+name+'.png';
  const info=await sharp(png).removeAlpha().png().toFile(path);
  assert.deepEqual([info.width,info.height,info.channels],[1080,1920,3]);
 };
 try{
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('Crownvale.html')).href);
  await require('./classic16.cjs')(p);
 await ev('document.fonts.ready');await screen('01-valley');
 await tap('quest');await screen('02-chronicle');assert.equal(await p.locator('#modal [data-do^="plan:"]').count(),0);await tap('close');await tap('build');await tap('plan:mill');await tap('put');await tap('doneBuild');await tap('home');
 await tap('quest');await tap('claim');await tap('close');await tap('travel');await tap('brief:0');await tap('zone:0');
 assert.equal(await ev('visited(state.journey)'),1);
 await screen('03-entrance');
 await tap('leave');await tap('close');assert(await ev('!!state.journey'));
 await tap('door:E');await p.waitForFunction('state.journey.room==="camp"');
 await tap('target:0');await p.waitForFunction('!modal.hidden');
 await screen('04-camp');await tap('pledge:guard');
 await ev('window.crownPause()');assert(await ev('!modal.hidden'));await p.reload();
 assert(await ev('state.journey.boon==="guard"&&state.journey.room==="camp"&&current(state.journey).nodes===state.journey.nodes'));
 await tap('close');await tap('door:W');await p.waitForFunction('state.journey.room==="entry"');
 await tap('door:N');await p.waitForFunction('state.journey.room==="hunt"');
 await screen('05-guard');await tap('status');
 assert.equal(await ev('document.querySelectorAll(".known,.you").length'),3);
 await tap('leave');await tap('confirmLeave');await tap('close');await tap('bag');assert.equal(await p.locator('[data-do=training]').count(),0);await tap('close');
 await ev('state.town.push({t:"barracks",x:10,z:5,l:1,at:Date.now()});refresh()');await tap('realm');await tap('inspect:'+await ev('state.town.findIndex(b=>b.t==="barracks")'));await tap('station:service');
 await tap('train:grace');assert.equal(await ev('rankOf(state,"grace")'),1);
 await tap('close');await tap('realm');await tap('inspect:0');assert(await ev('modal.innerText.includes("Level 2")'));
 await tap('close');await tap('settings');await p.locator('[data-section151=about]>summary').tap();await tap('privacy');await tap('licenses');
 assert(await ev('document.querySelector(".legal").textContent.length>8000'));
 await tap('close');
 const fixture=fs.readFileSync('tests/legacy-field.js','utf8');
 const legacy=await ev('(()=>{'+fixture+';const v=fresh();delete v.alpha;delete v.victories;v.chapter=1;v.wolves=1;oldField(v,0);return JSON.stringify(v)})()');
 await p.addInitScript(v=>localStorage.setItem('crownvale-v1',v),legacy);
 await p.reload();assert(await ev('state.wolves===1&&state.journey&&!state.journey.rooms&&!modal.hidden'));
 await tap('leave');await tap('close');assert(await ev('state.wolves===1&&state.chapter===1'));
 assert.deepEqual(errors,[]);
 console.log('PASS independent journal, fog, camp, exit warning, pause and restore, training, upgrades, license text and 1.0 field migration');
 }catch(e){console.log(await ev('document.body.innerText.slice(0,450)'));console.log(errors);throw e}
 finally{await b.close()}
})()
