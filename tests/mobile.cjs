const realtime=process.argv.includes('--realtime')?require('./realtime28.cjs'):null;
const followRoad=realtime?.travel||require('./follow-road.cjs');
const tag=process.env.CROWNVALE_RUN||'session28';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),create=require('../tools/serve.cjs');
(async()=>{
 const server=create().listen(0,'127.0.0.1');
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 page.setDefaultTimeout(18000);
 const errors=[];page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
 const ev=src=>page.evaluate(src),wait=src=>page.waitForFunction(src);
 const el=a=>page.locator('[data-do="'+a+'"]:visible').last();
 const start=performance.now();
 let lastChapter=start,snapshot=false,dodges=0;
 const expected={clears:0,hunts:0,convoys:0};
 const elapsed=()=>((performance.now()-start)/1000).toFixed(1);
 const stats=()=>ev('({chapter:state.chapter,keep:lvl(state,"keep"),buildings:state.town.length,upgrades:state.town.reduce((n,b)=>n+b.l-1,0),sword:state.blade,mail:state.coat,discoveries:state.domain.known.length,insight:state.domain.ink,loot:state.hero.bag.length,rankFive:state.town.filter(b=>b.l>=5).length,mastered:state.town.filter(b=>b.l===12).length,charters:charterCount(state),stars:starTotal(state),wood:state.wood,stone:state.stone,food:state.food,gold:state.gold,steel:state.steel,keepsakes:landTotal(state),hunts:state.hunts,clears:state.victories})');
 const tap=async a=>{
  if(!snapshot&&performance.now()-start>=600000){
   snapshot=true;
   assert(await ev('state.town.some(b=>b.l<5)&&charterCount(state)<20'));
   console.log('Ten-minute snapshot',elapsed()+'s',JSON.stringify(await stats()));
  }
  await el(a).tap();await followRoad(page,a);
 };
 try{
 if(realtime)await realtime.observe(page,tag);
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const opening16=process.argv.includes('--timed-opening');
 if(!opening16)await require('./classic16.cjs')(page);
 await wait('window.gameBack && navigator.serviceWorker.controller');
 await page.context().setOffline(true);
 await page.reload();
 assert.equal(await ev('state.chapter'),0);assert(await ev('renderer.info.render.triangles>10000'));
 console.log('PASS offline service worker and 3D');
 await tap('all');await tap('build');await tap('plan:mill');
 const pt=await ev('screenAt(0,0,-1)');await page.touchscreen.tap(...pt);
 assert(await el('put').isDisabled());
 await tap('cancel');await tap('doneBuild');await tap('build');await tap('plan:mill');await tap('put');await tap('doneBuild');
 async function claim(index){
  if(await ev('modal.hidden'))await tap('quest');
  await tap('claim');assert.equal(await ev('state.chapter'),index);
  const now=performance.now();
  console.log('chapter',index,elapsed()+'s elapsed',((now-lastChapter)/1000).toFixed(1)+'s chapter',JSON.stringify(await stats()));
  lastChapter=now;
  await tap('close');
 }
 if(opening16){
  await tap('jobs16');await tap('jobs16:add-1');await tap('close');
  assert(await ev('timed16(state)&&state.jobs16.queue[0].hands===2&&!lvl(state,"mill")'));
 }else await claim(1);
 await tap('home');await tap('travel');await tap('brief:0');await tap('zone:0');
 async function approach(type){
  const target=await ev('state.journey.nodes.findIndex(n=>n.t==="'+type+'"&&!n.done)');
  assert(target>=0);
  await tap('target:'+target);
  await wait('state.journey.nodes['+target+'].done||!modal.hidden');
 }
 await approach('track');await page.reload();assert(await ev('state.journey.tracked'));await tap('close');
 console.log('PASS hunt restored');
 async function door(key){
  const d=await ev('Object.keys(current(state.journey).exits).find(d=>current(state.journey).exits[d]==="'+key+'")');
  assert(d,'No passage to '+key);
  await tap('door:'+d);
  await wait('state.journey.room==="'+key+'"');
 }
 async function fight(field=false){
  if(!field){
   await tap('act');
   await wait('!goal && (reachable(state.journey)?.hp||!threat(state.journey))');
  }
  const [a,d]=await Promise.all(['act','evade'].map(k=>el(k).boundingBox()));
  const before=await ev('state.journey.kills');
  await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();
  try{
   for(let turn=0;turn<40;turn++){
    // Hold Strike while tapping Dodge in response to the visible warning.
    const cue=await wait(`(()=>{
     const j=state.journey;
     if(!modal.hidden||!j)return 'interrupted';
     if(j.kills>${before})return 'won';
     const text=document.querySelector(j.wild?'#taskLine':'.area').textContent;
     if(text.includes('Dodge!')&&!j.roll)return 'dodge';
     if(j.hp<55&&state.potion)return 'heal';
     return false;
    })()`);
    const event=await cue.jsonValue();await cue.dispose();
    if(event==='won')break;
    assert.notEqual(event,'interrupted','Defeated or unexpected popup');
    if(event==='dodge'){await page.touchscreen.tap(d.x+d.width/2,d.y+d.height/2);dodges++}
    else await tap('drink');
   }
  }finally{await page.mouse.up()}
  assert(await ev('modal.hidden&&state.journey.hp>0'));
  assert.equal(await ev('state.journey.kills'),before+1);
  if(!field)assert(await ev('!threat(state.journey)'));
 }
 async function keyRoute(){
  await door('hunt');await fight();await door('trial');await approach('rune');await door('hunt');
  assert(await ev('!threat(state.journey)&&state.journey.rune'));
  await door('lair');
 }
 async function returnFromDungeon(kind='story'){
  assert(await ev('state.journey.cleared&&state.journey.steelEarned>0'));
  expected.clears++;
  if(kind==='legend')expected.hunts++;
  if(kind==='convoy')expected.convoys++;
  await tap('leave');await tap('close');
  const result=await stats();
  assert.equal(result.clears,expected.clears);
  assert.equal(result.hunts,expected.hunts);
  assert.equal(await ev('state.convoys||0'),expected.convoys);
 }
 await door('camp');await approach('camp');await tap('pledge:steel');await door('entry');
 await keyRoute();await fight();assert(dodges>0,'Opening hunt needs an active dodge');
 if(opening16)assert(await ev('!complete()&&state.chapter===0&&state.journey.cleared'));
 else assert(await ev('complete()'));
 await returnFromDungeon();
 if(opening16){
  assert(await ev('state.chapter===0&&state.jobs16.queue[0].work<=420000&&checkSave(state)'));
  await page.reload();assert(await ev('state.jobs16.queue[0].hands===2&&state.victories===1'));
  assert.deepEqual(errors,[]);console.log('PASS offline timed sawmill, active hunt, quest work bonus and reload');return;
 }
 await claim(2);
 async function build(t){
  await fund('price("'+t+'",0)');
  await tap('build');await tap('plan:'+t);await tap('put');await tap('doneBuild');await tap('home');
  assert.equal(await ev('lvl(state,"'+t+'")'),1);
 }
 async function make(){
  await fund('craftCost(state,"blade")');
  await tap('realm');await tap('inspect:6');await tap('station:service');await tap('craft:blade');await tap('close');
 }
 await build('forge');await make();assert(!await ev('complete()'));
 await build('granary');await claim(3);
 async function shrine(id){
  await tap('travel');await tap('brief:'+id);await tap('zone:'+id);await keyRoute();
  await approach('shrine');
  assert.equal(await ev('modal.hidden'),false);
 }
 await shrine(1);
 for(const i of [0,1,2,3])await tap('seal:'+i);
 await tap('solve');assert(!await ev('state.seals'));
 await tap('clear');for(const i of [2,1,0,3])await tap('seal:'+i);
 await tap('solve');await returnFromDungeon();await claim(4);
 await tap('all');await build('quarry');
 async function paleHunt(){
  const before=await stats();
  await tap('travel');await tap('quests175');await tap('tales');await tap('legend');await tap('startHunt');
  await approach('track');await keyRoute();await fight();
  assert(await ev('state.journey.trophy&&state.journey.cleared'));
  await returnFromDungeon('legend');
  const after=await stats();
  assert.equal(after.hunts,before.hunts+1);assert.equal(after.steel,before.steel+4);
  console.log('PASS pale hunt',after.hunts,elapsed()+'s');
 }
 async function convoy(trial=false){
  const before=await stats();
  await tap('travel');
  if(trial){await tap('brief:0');await tap('oaths');await tap('levels270');await tap('previewTrial15:0');await tap('trial:0')}
  else{await tap('brief:0');await tap('zone:0')}
  await door('camp');await approach('camp');await tap('pledge:forage');
  await approach('wood');await door('entry');await approach('track');
  for(const type of ['wood','stone','food'])await approach(type);
  await door('cache');
  for(const type of ['wood','stone','food'])await approach(type);
  async function chest(){
   await approach('chest');await tap('safeGold');await tap('close');
  }
  await chest();await door('vault');await fight();
  await chest();await approach('stone');
  await door('cache');await door('entry');await keyRoute();
  assert(await ev('visited(state.journey)===7&&state.journey.kills===2&&!state.journey.convoy'));
  await fight();
  assert(await ev('state.journey.convoy&&state.journey.kills===3'));
  await returnFromDungeon('convoy');
  const after=await stats();
  assert.equal(after.steel,before.steel+(trial?6:1));
  if(trial)assert.equal(after.stars,before.stars+1);
  assert(after.wood>=before.wood+15&&after.stone>=before.stone+15&&after.gold>=before.gold+3&&after.food>=before.food+3);
  console.log('PASS seven-room Briarwood convoy',expected.convoys,elapsed()+'s',JSON.stringify(after));
 }
 async function fund(expression){
  const c=await ev(expression);
  const required=Math.max(0,Math.ceil(((c.steel||0)-await ev('state.steel'))/4));
  for(let i=0;i<required;i++)await paleHunt();
  for(let runs=0;;runs++){
   const stock=await stats(),orders=['wood','stone','food'].map(g=>[g,Math.max(0,Math.ceil((c[g]-stock[g])/10))]);
   const trade=orders.reduce((sum,[,n])=>sum+5*n,0);
   if(stock.gold>=c.gold+trade){
    if(trade){
     await tap('realm');await tap('inspect:4');await tap('station:service');
     for(const [g,n] of orders)for(let i=0;i<n;i++)await tap('buy:'+g);
     await tap('close');
    }
    break;
   }
   assert(runs<6,'Excessive supply trips for '+expression);
   await convoy();
  }
  assert(await ev('canPay(state,'+expression+')'),'Cannot afford '+expression);
 }
 async function upgrade(i){
  const before=await ev('state.town['+i+'].l');
  await fund('price(state.town['+i+'].t,'+before+')');
  await tap('realm');await tap('inspect:'+i);await tap('up:'+i);assert(await ev('!modal.hidden&&!!modal.querySelector(".receipt")'));await tap('close');await tap('home');
  assert.equal(await ev('state.town['+i+'].l'),before+1);
 }
 async function field(k){
  await tap('travel');await tap('outdoors');await tap('wildBrief:'+k);await tap('wild:'+k);
  await wait('state.journey&&document.getElementById("taskLine").textContent.length>0');
  for(let step=0;step<85;step++){
   const info=await ev(`({win:state.journey.cleared,hp:state.journey.hp,mode:document.querySelector('.strike').dataset.mode,dialog:modal.hidden?'':modal.querySelector('h2').textContent})`);
   if(info.win)break;
   if(info.dialog==='The stolen noon'){
    const clues=await page.locator('.pzRule').evaluateAll(rows=>rows.map(r=>r.getAttribute('aria-label').split('.')[0]));
    const [second,third]=clues[0].split(' just before ');
    const [last]=clues[1].split(' is last'),[first,after]=clues[2].split(' before ');
    assert.equal(after,third);assert.equal(new Set([first,second,third,last]).size,4);
    for(const token of [first,second,third,last]){
     await page.locator('.pzChoice[aria-label$=", '+token+'"]').tap();
    }
    await tap('solveSky');continue;
   }
   assert(!info.dialog,JSON.stringify(info));
   if(info.mode==='wolf'||info.mode==='boar')await fight(true);
   else{
    await tap('act');await wait('!goal||!modal.hidden');
   }
  }
  assert(await ev('state.journey.cleared'));
  await tap('leave');await tap('close');
  assert.equal(await ev('state.explorations.'+k),1);
  console.log('PASS',k,elapsed()+'s');
 }
 await field('wood');await field('coast');await upgrade(0);await claim(5);
 await shrine(2);assert(await el('solve').isDisabled());
 await tap('light:0');await tap('light:2');await tap('solve');await returnFromDungeon();await claim(6);
 await tap('all');await build('tower');assert(!await ev('complete()'));await build('stable');await claim(7);
 await tap('all');await upgrade(6);
 await tap('all');await make();await claim(8);
 await tap('travel');await tap('brief:3');await tap('zone:3');await keyRoute();
 const prior=dodges;
 await fight();assert(dodges>prior,'Orrek requires a dodge');await returnFromDungeon();await claim(9);
 await field('dunes');await tap('all');await upgrade(0);await claim(10);
 await build('academy');
 // Local chest reserves change the trade balance. Earn any missing research coins in play.
 await fund('cost(0,0,0,studies[0].gold)');
 const studyGold=await ev('state.gold-studies[0].gold');
 assert(studyGold>=0);
 await tap('realm');await tap('inspect:11');await tap('station:service');await tap('studyPay:0');assert.equal(await ev('state.gold'),studyGold);assert.equal(await ev('state.domain.known.length'),1);await tap('close');
 await tap('bag');await tap('hr:slot:0');await tap('hr:item:0');await tap('hr:equip:0');await tap('close');
 assert.equal(await ev('heroKit(state).wear[0]'),0);
 console.log('First session',elapsed()+'s',JSON.stringify(await stats()));
 await page.reload();assert.equal(await ev('state.chapter'),10);
 assert.equal(await ev('lvl(state,"keep")'),3);assert.deepEqual(errors,[]);
 assert.equal(await ev('landTotal(state)'),3);
 assert(expected.hunts>=2&&expected.convoys>=1&&expected.clears>=6);
 assert.equal(expected.clears,4+expected.hunts+expected.convoys);
 assert.equal(await ev('state.hunts'),expected.hunts);
 assert.equal(await ev('state.victories'),expected.clears);
 assert.equal(await ev('state.convoys'),expected.convoys);
 assert(await ev('state.boss&&state.blade===2&&lvl(state,"stable")===1&&lvl(state,"granary")===1'));
 console.log('PASS full campaign through mobile controls offline, victory persisted',elapsed()+'s',dodges,'dodge taps');
 if(realtime)await realtime.exportTown(page,tag+'-chapter10');
 if(process.argv.includes('--ten-minutes')||process.env.CROWNVALE_TEN==='1'){
  const projects=[
   async()=>{await build('council');await tap('realm');await tap('inspect:0');await tap('station:service');await tap('sealCity:0');await tap('goBack');await tap('inspect:12');await tap('station:service');await tap('policy:0');await tap('close')},
   ...['garden','barracks','abbey','guild'].map(t=>()=>build(t)),
   ...['east','north','south','west'].map(d=>async()=>{
    await fund('districts.'+d+'[4]');
    await tap('build');await tap('districts');await tap('annex:'+d);await tap('doneBuild');await tap('home');
    assert(await ev('state.districts.includes("'+d+'")'));
   }),
   ...[1,2,3].map(()=>()=>convoy(true)),
   ()=>upgrade(0),
   ...Array.from({length:14},(_,i)=>()=>upgrade(i+1)),
   ...Array.from({length:14},(_,i)=>()=>upgrade(i+1))
  ];
  for(const play of projects){
   if(snapshot)break;
   await play();
   if(realtime)await realtime.exportTown(page,tag);
   console.log('City project',elapsed()+'s',JSON.stringify(await stats()));
  }
  assert(snapshot,'Planned city projects ran out before the 10 minute sample');
  assert.deepEqual(errors,[]);
  console.log('PASS active ten-minute route, late milestones still ahead');
 }
 }catch(err){
  console.error(err.message);
  console.error(await ev('JSON.stringify({chapter:state.chapter,stock:goods.map(k=>state[k]),hero:state.journey&&[state.journey.x,state.journey.z,state.journey.hp],goal,foes:state.journey?.nodes.filter(enemy),dialog:modal.innerText.slice(0,150),note:$("toast").innerText})').catch(e=>e.message));
  await page.screenshot({path:'tools/fail.png'});process.exitCode=1;
 }finally{await browser.close();server.close()}
})()
