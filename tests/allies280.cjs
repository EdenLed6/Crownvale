'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const ev=expr=>p.evaluate(expr),tap=a=>p.locator('[data-do="'+a+'"]:visible').first().tap({timeout:4500});
  const shot=async label=>{if(process.env.SHOTS280)await p.screenshot({path:path.join(process.env.SHOTS280,'ally-'+label+'.png')})};
  await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
  await ev(`closePanel();state=fresh();state.chapter=10;state.sound=false;
  for(let i=0;i<4;i++)Object.assign(state.saga.books[i],{story:8,choice:i%2,bond:[0,1]});
  state.saga.followers=[0,1];refresh()`);
  await tap('bag');await tap('hr:companions');
  assert.match(await p.locator('.crewMember270').first().innerText(),/Tracks/i,'Explain field help next to recruited allies');
  assert.equal(await p.locator('.crewVoice280').count(),4);
  assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1'));
  await shot('roster');await tap('close');
  await ev('depart(state,0,true);refresh()');
  await p.waitForFunction('companionModels270.some(a=>a.signal?.t==="track")',null,{timeout:4300});
  assert(await ev('companionModels270.find(a=>a.r===0).model.visible&&!state.journey.tracked'));
  await shot('trail');
  assert(await ev(`(()=>{
   const j=state.journey,a=companionModels270.find(e=>e.r===0);
   allyMark280(a,j.nodes.find(n=>n.t==='track'),'Tracks');tickAllies280(state,j,.08);const lit=a.flare?.visible;
   j.cleared=true;tickAllies280(state,j,.1);j.cleared=false;
   return lit&&!a.flare?.visible&&!a.signal;
  })()`),'A completed expedition must retire its trail light');
  assert(await ev(`(()=>{
   const s=fresh();s.chapter=2;s.explorations={wood:1};startWild(s,'wood',true);
   const j=s.journey,t=j.nodes.find(n=>n.trail===0);
   const ahead=j.nodes.find(n=>n.trail===1);
   j.x=t.x;j.z=t.z+9;
   ahead.x=j.x+1.5;ahead.z=j.z;
   return !inSight(j,t)&&allyTrail280(j,j,5)===t&&!t.done&&j.hunt.signs===0;
  })()`),'Tracker senses the current hunt trail outside sight without collecting it or exposing later clues');
  assert(await ev(`(()=>{
   const j=state.journey,n={t:'wolf',x:0,z:2,hp:38,max:40,armored:true};
   j.nodes.push(n);
   for(let i=0;i<5;i++)tickAllies280(state,j,.1);
   j.nodes.pop();return n.hp===38;
  })()`),'Guard must respect sealed armor');
  assert(await ev(`(()=>{
   const j=state.journey,crew=companionModels270.find(a=>a.r===1),n={t:'wolf',x:0,z:2,hp:40,max:40};
   j.nodes.push(n);
   for(let i=0;i<5;i++)tickAllies280(state,j,.1);
   if(n.hp!==40)return false;
   n.hp=37;
   for(let i=0;i<5;i++)tickAllies280(state,j,.1);
   const after=n.hp;
   for(let i=0;i<60;i++)tickAllies280(state,j,.1);
   j.nodes.pop();
   return after<37&&after>0&&n.hp===after&&n.cover280===1&&crew.r===1;
  })()`),'Guard backs up a real attack once per enemy');
  await ev(`(()=>{const j=state.journey;
   j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;
   j.x=0;j.z=0;refresh()})()`);
  await tap('act');
  await p.waitForFunction('state.journey.nodes.find(enemy).cover280===1',null,{timeout:3800});
  const hp=await ev('state.journey.nodes.find(enemy).hp');
  await p.reload();
  assert.deepEqual(await ev('[state.journey.nodes.find(enemy).cover280,state.journey.nodes.find(enemy).hp]'),[1,hp]);
  await ev('state.journey=null;state.saga.followers=[2,3];depart(state,0);state.journey.hp=20;refresh()');
  await p.waitForFunction('state.journey.hp>20',null,{timeout:4500});
  const healed=await ev('state.journey.hp');
  assert(await ev('state.journey.healer280===2&&checkSave(state)'));
  await p.reload();
  assert.deepEqual(await ev('[state.journey.hp,state.journey.healer280]'),[healed,2]);
  assert(await ev(`(()=>{
   const j=state.journey;
   j.hp=20;for(let i=0;i<8;i++)tickAllies280(state,j,.1);
   if(j.hp!==20)return false;
   delete j.healer280;j.oath=true;j.id=3;
   for(let i=0;i<8;i++)tickAllies280(state,j,.1);
   if(j.hp!==20)return false;
   if(validAllies280({journey:{healer280:7}}))return false;
   return validAllies280({journey:{}})&&validAllies280({});
  })()`),'No duplicate healing or healing on Empty Flask');
  await ev(`state.journey=null;depart(state,0);const j28=state.journey;
    j28.room='cache';j28.nodes=j28.rooms.cache.nodes;j28.rooms.cache.seen=true;
    const n28=j28.nodes.find(n=>n.t==='chest');
    j28.x=n28.x;j28.z=n28.z;n28.pins={angle:0,target:22,wear:0,reinforced:false};refresh();lockPanel(n28)`);
  assert.match(await p.locator('.lockOffer').innerText(),/Edda/);
  assert(await ev('allyLock280(state).margin>0'));
  await tap('pickLock');await shot('lock');
  assert(await ev('state.journey.nodes.some(n=>n.t==="chest"&&n.pins&&!n.done)'));
  assert(await ev('20+2*lockTraining(state)<22&&20+2*lockTraining(state)+allyLock280(state).margin>=22'));
  const button=await p.locator('#turnLock').boundingBox();
  const cd=await p.context().newCDPSession(p);
  await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:button.x+button.width/2,y:button.y+button.height/2,id:0}]});
  try{await p.waitForFunction('state.journey.nodes.find(n=>n.t==="chest").done',null,{timeout:4500})}
  finally{await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
  assert.match(await p.locator('#modal').innerText(),/Lock opened/i);
  assert(await ev(`(()=>{
   const s=structuredClone(state);s.saga.followers=[-1,-1];
   if(allyLock280(s))return false;
   const before=ally280(s,0);s.saga.books[0].choice=1;
   return ally280(s,0).strength===before.strength+1&&ally280(s,0).reaction!==before.reaction;
  })()`),'Regional decisions must change dialogue and strength');
  assert(await ev(`(()=>{
   const start=(id,party)=>{
    closePanel();state.journey=null;state.saga.followers=party;createVale280(state,id);
    refresh();animateWorld(9);
    return state.journey;
   };
   const beat=j=>{for(let i=0;i<8;i++)tickAllies280(state,j,.1)};
   let j=start(1,[1,3]),v=j.vale280;
   v.alarm=42;const guard=v.foes[1];guard.x=j.x;guard.z=j.z-1;
   beat(j);
   if(guard.hp!==guard.max||guard.alert||v.alarm>=42||v.diversion280!==3)return false;
   v.alarm=42;beat(j);
   if(v.alarm!==42||!checkSave(state))return false;
   guard.hp-=1;guard.alert=1;
   beat(j);
   if(guard.hp>=guard.max-1||guard.cover280!==1||v.alarm!==42)return false;
   j=start(3,[1,2]);const mage=j.vale280.foes.find(n=>n.kind==='mage');
   mage.x=j.x;mage.z=j.z-1;mage.hp=14;mage.alert=2;
   j.hp=20;beat(j);
   if(mage.hp!==14||j.hp<=20)return false;
   j=start(0,[0,1]);j.vale280.phase=1;j.z=5;beat(j);
   return companionModels270.find(e=>e.r===0).signal?.name==='Boot print'&&j.vale280.phase===1;
  })()`),'Vale allies respect stealth, wounds, noncombat objectives and the protected mage');
  await shot('vale');
  assert.deepEqual(errors,[]);
  console.log('PASS companion field aid, policy reactions, no early attacks, single guard strike, healer reload, oath and pick assist');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
