'use strict';
// Endurance route through the settlement exports. Reads map geometry to plan a path, sends player inputs only.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const real=require('./realtime28.cjs'),serve=require('../tools/serve.cjs');
const tag=process.env.CROWNVALE_RUN||'fieldplay28';
(async()=>{
 const server=serve().listen(0,'127.0.0.1'),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 p.setDefaultTimeout(12000);
 const errors=[],ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s),el=k=>p.locator('[data-do="'+k+'"]:visible').last(),tap=k=>el(k).tap();
 const snap=name=>p.screenshot({path:'qa/'+tag+'-'+name+'.png'});
 p.on('pageerror',e=>errors.push(e.message));
 const inputs={hops:0,attacks:0,rolls:0,art:0,sites:0,tonics:0};
 async function motion(){
  return p.evaluate(()=>{
   const j=state.journey;
   if(!j)return {event:'defeat'};
   if(j.cleared)return {event:'victory'};
   if(j.hp<health(state)*.45&&state.potion)return {event:'heal'};
   const a=reachable(j);
   if(document.querySelector('.dodge.counter')&&!j.roll)return {event:'evade'};
   if(a)return {event:enemy(a)?'strike':'act'};
   const next=j.nodes.filter(n=>activeField(j,n)&&(n.role||n.site!=null||enemy(n)&&inSight(j,n)&&dist(n,j)<6));
   const {dist:d}=fieldFlood(j.grid,fieldCell(j.x,j.z)),cell=n=>fieldCell(n.x,n.z);
   next.sort((a,b)=>d[cell(a)]-d[cell(b)]);
   const target=next[0];if(!target)return {event:'missing'};
   if(target.site!=null&&inSight(j,target)){
    const pin=pinList.find(v=>v.n===target)?.el;
    const box=pin?.getBoundingClientRect();
    if(box?.height&&pin.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)))return {event:'pin',cmd:pin.dataset.do};
   }
   let k=cell(target);
   while(d[k]>2)k=adj23(k).find(q=>d[q]===d[k]-1);
   let pos=fieldPoint(k);
   if(enemy(target)&&inSight(j,target))pos=target;
   while(true){
    const [x,y]=screenAt(pos.x,0,pos.z);
    for(const [dx,dy] of [[0,0],[-22,0],[22,0],[0,22],[0,-22]])if(document.elementFromPoint(x+dx,y+dy)===canvas&&Math.hypot(pos.x-j.x,pos.z-j.z)>.2)return {event:'walk',x:x+dx,y:y+dy};
    if(!d[k])return {event:'obscured',x,y};
    pos=fieldPoint(k=adj23(k).find(q=>d[q]===d[k]-1));
   }
  });
 }
 async function run(arc){
  const file=arc?'province28-'+arc:'opening28-chapter10';
  const data=fs.readFileSync('qa/'+file+'-save.json','utf8');
  await tap('settings');await tap('records');await p.locator('#saveText').fill(data);await tap('readSave');await tap('commitSave');
  assert(await ev('modal.hidden&&state.chapter===10&&storageOK'));
  const r=Math.min(11,arc),select=await ev('sagaList(state,'+r+',"contract")');
  const i=select.find(i=>arc?i%2:!(i%2)),key=r+':contract:'+i;
  assert(Number.isInteger(i));
  await snap('city'+arc);
  const before=await ev('state.hero.wins');
  await tap('travel');await tap('quests175');await tap('sagas');await tap('sagaList:'+r+':contract');
  if(i%4)await tap('sagaList:'+r+':contract:'+i%4);
  await tap('sagaShow:'+key);await snap('choice'+arc);
  await tap('sagaPreview:'+key+':outdoor');
  const command='sagaField:'+key;
  await tap(command);await real.travel(p,command);
  console.log('Arrival',arc,key,await ev('fieldGoal(state.journey)'));
  await snap('field'+arc);
  const began=Date.now();let reloaded=false,old=-1;
  for(let n=0;n<1200;n++){
   const action=await motion();
   if(n%40===0)console.log(n,action,await ev('state.journey&&[state.journey.x,state.journey.z,reachable(state.journey)?.t,state.journey.hp]'));
   if(action.event==='victory'){
    await tap('leave');assert(await ev('modal.textContent.includes("Contract secured")'));await snap('reward'+arc);await tap('close');
    await p.reload();await wait('window.gameBack&&modal.hidden');
    assert(await ev('!state.journey&&state.hero.wins==='+ (before+1)+'&&state.saga.books['+r+'].contract.includes('+i+')'));
    console.log('Victory',arc,Math.round((Date.now()-began)/1000),JSON.stringify(inputs));return true;
   }
   if(action.event==='defeat'){console.log('Defeat',arc,n);await snap('defeat'+arc);await tap('close');return false}
   if(action.event==='heal'){await tap('drink');inputs.tonics++}
   else if(action.event==='evade'){await tap('evade');inputs.rolls++}
   else if(action.event==='strike'){
    if(await ev('!state.journey.heroCD?.[1]&&!state.journey.might&&(state.journey.stamina??100)>=30')){await tap('hr:cast:1');inputs.art++}
    await tap('act');inputs.attacks++;
    await wait('!state.journey||state.journey.cleared||!state.journey.cool||document.querySelector(".dodge.counter")||!enemy(reachable(state.journey)||{})');
   }else if(action.event==='act'){
    await tap('act');inputs.sites++;
   }else if(action.event==='pin'){
    await tap(action.cmd);inputs.sites++;await wait('!goal||!state.journey');
   }else if(action.event==='walk'){
    await p.touchscreen.tap(action.x,action.y);inputs.hops++;
    await wait('!state.journey||state.journey.cleared||!goal||document.querySelector(".dodge.counter")||!!reachable(state.journey)');
   }else throw Error(JSON.stringify(action));
   const current=await ev('state.journey?.found');
   if(current!==old){old=current;console.log('Sites',current,'steps',n)}
   if(current===1&&!reloaded){
    await tap('status');await snap('map'+arc);await p.reload();await wait('window.gameBack&&!modal.hidden');
    assert(await ev('state.journey?.commission?.index==='+i+'&&state.journey.found===1'));
    await tap('close');reloaded=true;
   }
  }
  throw Error('Field navigation stalled '+arc);
 }
 try{
  await real.observe(p,tag);
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await wait('navigator.serviceWorker.controller&&window.gameBack');await p.context().setOffline(true);await p.reload();
  const stages=process.argv.length>2?process.argv.slice(2).map(Number):[0,4,8,12];
  for(const arc of stages)assert(await run(arc),'Expedition lost '+arc);
  assert.deepEqual(errors,[]);
  console.log('PASS',stages,inputs);
 }catch(e){
  console.error(e,errors);await snap('failure');
  console.error(await ev("JSON.stringify({task:document.getElementById('taskLine')?.textContent,menu:modal.innerText.slice(0,150),x:state.journey?.x,z:state.journey?.z,goal,hp:state.journey?.hp,toast:$('toast').innerText})"));
  process.exitCode=1;
 }finally{await browser.close();server.close()}
})();
