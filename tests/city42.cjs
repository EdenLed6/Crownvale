'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
 p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.stack));
 const tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap(),ev=s=>p.evaluate(s);
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv.includes('--before')?'backup-v4.1/web/index.html':'web/index.html')).href);
 await ev('document.fonts.ready');await ev('state.sound=false');
 const photo=async tag=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/city42-'+tag+'.png'})};
 await ev('state.chapter=2;state.victories=1;refresh()');
 await tap('travel');await tap('quests175');await tap('tales');
 assert.equal(await p.locator('[data-do="wake42"]').count(),1,'New linked campaign missing');
 await tap('wake42');
 const piece=async n=>p.locator('[data-piece="'+n+'"]').tap();
 await photo('scene');
 await piece(0);await piece(1);await piece(2);
 assert.equal(await ev('state.city42.trail'),'');
 await piece(1);await p.reload();await ev("action('wake42')");
 assert.equal(await ev('state.city42.trail'),'1');
 await piece(2);await piece(0);await photo('choice');
 await p.locator('[data-side="1"]').tap();
 assert.equal(await ev("modal.innerText.split(wakeStories42[0].choices[0][1]).length"),2,'duplicated treaty receipt');
 assert.deepEqual(await ev('[state.city42.treaties,state.xp,checkSave(state)]'),[[1],60,true]);
 await ev('closePanel();refresh()');
 assert.equal(await ev("cityScenery.filter(n=>n.name==='ferry42').length"),1);
 await ev('focus={x:river(3),z:3};zoom=1.9;updateCam();redrawScene()');await photo('boat');
 await ev('management(0)');await tap('station:service');
 await p.locator('.cargoHouse42 summary').tap();await photo('cargo');
 await tap('pack42:0');
 assert.deepEqual(await ev('[state.food,state.city42.cargo]'),[16,0]);
 await tap('refund42:0');assert.equal(await ev('state.food'),24);
 await tap('pack42:0');await p.reload();await ev("management(0);action('station:service')");
 await tap('ship42:0');
 assert.deepEqual(await ev('[state.wood,state.gold,state.city42.loads,state.city42.cargo,checkSave(state)]'),[52,21,1,null,true]);
 await ev("management(4)");await tap('station:service');await photo('trade');
 await tap('deal42:0');assert.deepEqual(await ev('[state.food,state.gold,state.city42.deals]'),[8,25,1]);
 assert(await ev('!trade42(state,0)&&!trade42(state,1)&&!loadAction42(state,0,false)'));
 const stats=await p.evaluate(()=>{
  const ok=(v,msg)=>{if(!v)throw Error(msg)};
  const base=()=>{const s=fresh();s.chapter=10;s.victories=6;s.explorations={wood:1};s.outlands=Array(20).fill(0);s.outlands[0]=1;s.districts=['east'];s.town[0].l=2;return s};
  for(let route=0;route<32;route++){
   const s=base();
   ok(!witness42(s,1,true)&&!witness42(s,40),'decline forged vote');
   for(let k=0;k<5;k++){
    if(k===1){ok(!witness42(s,0),'unearned vote');ok(loadAction42(s,0,false)&&loadAction42(s,0,true),'shipment')}
    if(k===4)ok(charter42(s,'east',0),'charter');
    for(const pos of wakeStories42[k].key){
     ok(witness42(s,+pos),'clue '+k+' '+storyNeed42(s));ok(!witness42(s,+pos),'repeat');
     ok(validCity42(JSON.parse(JSON.stringify(s))),'progress validation');
    }
    if(k===2||k===4){
     ok(!witness42(s,1,true),'gate bypass');
     for(const op of k===2?[0,2,1]:[0,1,0,1,2,1,0,1]){
      ok(adjustRiver42(s,op),'switch '+op);
      ok(checkSave(s),'puzzle validation');
     }
     ok(!adjustRiver42(s,0),'sealed gate');
    }
    const side=1+(route>>k&1);
    ok(witness42(s,side,true)&&!witness42(s,side,true),'vote');
    ok(checkSave(s),'valid route '+route+' at '+k);
   }
   ok(s.xp===300&&fleet42(s,1)+fleet42(s,2)===5&&!witness42(s,0),'duplicate story');
   ok(trader42(s).discount===fleet42(s,1),'allegiance');
  }
  const s=base();s.town[1].x=18;s.town[1].z=0;
  ok(!charter42(s,'west',0)&&charter42(s,'east',0),'unearned district');
  ok(loadPlan42(s,0).n===7,'missing local bonus');
  ok(loadAction42(s,0,false)&&!charter42(s,'east',2)&&!loadAction42(s,0,false),'stale cargo');
  ok(cancelLoad42(s,0)&&!cancelLoad42(s,0)&&s.food===24,'duplicate refund');
  ok(!loadAction42(s,1,false),'missing buildings');
  for(const p of cargo42)for(const t of [p.a,p.b])if(!lvl(s,t))s.town.push({x:5,z:5,t,l:1});
  for(let i=0;i<4;i++){
   Object.assign(s,cost(100,100,100,100));
   const {p,n}=loadPlan42(s,i),bag=['ink','ore'].includes(p.out)?s.domain:s,before=bag[p.out];
   ok(loadAction42(s,i,false)&&loadAction42(s,i,true)&&!loadAction42(s,i,true),'process '+i);
   ok(bag[p.out]===before+n,'receipt '+i);
  }
  for(let i=0;i<6;i++){
   Object.assign(s,cost(100,100,100,100));
   ok(trade42(s,i)&&!trade42(s,i),'trader '+i);
  }
  for(const bad of [{dial:7},{loads:-1},{deals:19},{marks:{west:1}},{trail:'11'},{trail:'012'},{cargo:4},{treaties:[0]},{treaties:[1,1,1,1,1,2]}])
   ok(!validCity42({...s,city42:{...s.city42,...bad}}),'bad save '+JSON.stringify(bad));
  s.journey={};
  ok(!trade42(s,6)&&!loadAction42(s,1,false)&&!charter42(s,'east',2)&&!witness42(s,1),'remote order');
  return '32 choices, 9 invalid saves, all cargo and merchant recipes, anti-replay and location checks';
 });
 console.log('PASS',stats);
 for(const stage of [2,4]){
  await p.evaluate(i=>{
   closePanel();state=fresh();state.sound=false;state.chapter=10;state.victories=6;state.explorations={wood:1};state.outlands=Array(20).fill(0);state.outlands[0]=1;state.districts=['east'];state.town[0].l=2;
   state.city42={...blankCity42(),loads:1,treaties:Array(i).fill(1),marks:{east:0},trail:wakeStories42[i].key};
   save();screen();wakePanel42();
  },stage);
  const order=stage===2?[0,2,1]:[0,1,0,1,2,1,0,1];
  await photo('lock'+stage);
  for(const [idx,k] of order.entries()){
   await p.locator('[data-dial="'+k+'"]').tap();
   if(idx===1){
    const prev=await ev("state.city42.dial");
    await p.reload();await ev("action('wake42')");
    assert.equal(await ev("state.city42.dial"),prev);
   }
  }
  await p.locator('[data-side="2"]').tap();
  assert.deepEqual(await ev('[state.city42.treaties.at(-1),state.city42.treaties.length,checkSave(state)]'),[2,stage+1,true]);
 }
 await ev("closePanel();management(0);council(true)");
 await tap('charter42:east:2');
 assert.equal(await ev("state.city42.marks.east"),2);
 await ev('state.districts=Object.keys(districts);council(true)');
 await tap('charter42:cliff:1');
 assert(await ev(`(()=>{const r=modal.querySelector('[data-do="charter42:cliff:1"]').closest('.district42').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0})()`),'new district scrolled away');
 await photo('district');
 console.log('PASS lantern and lock puzzle touch, mid-puzzle reload, district assignment');
 for(const [width,height] of [[320,568],[360,780],[568,320],[412,915]]){
  await p.setViewportSize({width,height});
  const issues=await p.evaluate(()=>{
   const list=[];
   Object.assign(state,{chapter:10,districts:Object.keys(districts),victories:7,city42:blankCity42()});
   for(const show of [()=>wakePanel42(),()=>{management(0);council(true)},()=>{management(4);market()}]){
    show();
    const card=modal.firstElementChild;
    if(card.scrollWidth>card.clientWidth+1)list.push('overflow '+card.scrollWidth+' '+card.clientWidth);
    for(const button of card.querySelectorAll('.wake42 button,.stall42 button,.cargoHouse42 button')){
     button.scrollIntoView({block:'center'});
     const r=button.getBoundingClientRect();
     if(r.height<44||r.width<44||!button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))list.push(button.textContent+' '+[r.x,r.y,r.width,r.height]);
    }
   }
   return list;
  });
  assert.deepEqual(issues,[],'Layout '+width+' '+JSON.stringify(issues));
 }
 console.log('PASS 12 layouts, campaign and trade touch, mid-case and mid-shipment reload');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
