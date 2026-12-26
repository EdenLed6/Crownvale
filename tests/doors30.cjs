'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const old=process.argv.includes('--before'),tag='qa/doors30'+(old?'-before':'');
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
  const errors=[],ev=s=>p.evaluate(s),wait=s=>p.waitForFunction(s,undefined,{timeout:6000});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(old?'backup-v2.9/web/index.html':'web/index.html')).href);
  await ev('closePanel();state=fresh();state.sound=false;state.chapter=2;depart(state,0,true);recenter();refresh();animateWorld(1)');
  await p.screenshot({path:tag+'-entry.png'});
  const entry=await p.evaluate(()=>{
   const entry=[...pins.querySelectorAll('.gate')];
   const visible=entry.filter(el=>el.textContent||getComputedStyle(el).backgroundImage!=='none'||getComputedStyle(el).backgroundColor!=='rgba(0, 0, 0, 0)').length;
   const names=[...pins.querySelectorAll('.little')].map(e=>e.getAttribute('aria-label'));
   const treeCount=actors.filter(({n,obj})=>n.t==='wood'&&obj.userData.source!=='timber').length;
   status();
   const unseen=modal.querySelectorAll('.fog,[data-do^="door:"]').length;
   const spoils=modal.querySelector('.mapgrid').textContent.includes('?');
   closePanel();
   return {visible,names,treeCount,unseen,spoils,exits:entry.length};
  });
  console.log('entrance',entry);
  assert.equal(entry.visible,0);assert.equal(entry.unseen,0);assert.equal(entry.spoils,false);assert.equal(entry.exits,3);assert.equal(entry.treeCount,0);
  assert(entry.names.includes('Salvaged planks')&&entry.names.includes('Bread basket'));
  const tapDoor=async(d,next)=>{
   const [x,y]=await ev('screenAt(cardinal["'+d+'"][0]*5.35,.24,cardinal["'+d+'"][1]*5.35)');
   await p.touchscreen.tap(x,y);await wait('state.journey.room==="'+next+'"');
  };
  await tapDoor('E','camp');
  await ev('status()');
  assert.equal(await p.locator('.mapgrid .cell').count(),2);
  assert.equal(await p.locator('.mapgrid [data-do="door:W"]').count(),1);
  await ev('closePanel();save()');await p.reload();await wait('window.gameBack&&!modal.hidden');
  await ev('closePanel()');
  assert.equal(await ev('state.journey.room'),'camp');
  const cd=await p.context().newCDPSession(p),stick=await p.locator('.stick').boundingBox();
  const x=stick.x+stick.width/2,y=stick.y+stick.height/2;
  for(const [type,points] of [['Start',[{x,y,id:1}]],['Move',[{x:x-43,y,id:1}]]])await cd.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points});
  await wait('state.journey.room==="entry"');await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await tapDoor('W','cache');
  await p.screenshot({path:tag+'-cache.png'});
  const result=await p.evaluate(()=>{
   const models=new Set(),reserves=new Set(),tally={rooms:0,stock:0,forests:0,treasuries:0};
   for(let id=0;id<4;id++){
    state=fresh();state.chapter=10;depart(state,id);
    const j=state.journey;
    reserves.add(j.rooms.cache.nodes.find(n=>n.t==='chest').reserve);
    for(const [key,r] of Object.entries(j.rooms)){
     j.room=key;j.nodes=r.nodes;r.seen=true;tally.rooms++;
     for(const n of r.nodes){
      if(!['stone','food','wood','chest'].includes(n.t))continue;
      const source=roomSupply(j,n);
      if(!source||!source.name||!source.kind||!source.action)throw Error('Missing source '+id+' '+key);
      if(['tree','bush'].includes(source.kind))throw Error('Indoor vegetation');
      const model=prop(n);
      if(model.userData.source!==source.kind||!model.geometry.attributes.position.count)throw Error('Bad model '+source.kind);
      model.geometry.dispose();models.add(source.kind);
      if(n.t==='chest'&&key==='vault')tally.treasuries++;
      Object.assign(j,{x:n.x,z:n.z});
      const got=harvest(state,n,20);
      if(!got||got[n.t==='chest'?'gold':n.t]<=0||harvest(state,n,20))throw Error('Stock issue '+id+' '+key);
      if(n.t==='chest'&&j.fieldFind!==[undefined,'archive',undefined,'armory'][id])throw Error('Wrong field find '+id);
      tally.stock++;
     }
    }
   }
   if(reserves.size!==4)throw Error('Identical cache reserve across zones');
   for(const id of [1,3]){
    state=fresh();state.chapter=10;depart(state,id);
    const j=state.journey;
    j.room='cache';j.nodes=current(j).nodes;current(j).seen=true;
    const n=j.nodes.find(n=>n.t==='chest');
    j.x=n.x;j.z=n.z;refresh();lockPanel();resolveChest(false);
    if(!modal.innerText.includes(id===1?'Field manual':'Short sword'))throw Error('Missing item receipt');
    if(!checkSave(JSON.parse(JSON.stringify(state))))throw Error('Find save failed');
    closePanel();j.room='hunt';j.nodes=current(j).nodes;current(j).seen=true;
    const foe=threat(j);j.x=foe.x;j.z=foe.z;
    const base=structuredClone(state);delete base.journey.fieldFind;
    if(id===1){
     foe.wind=base.journey.nodes[0].wind=.01;
     const after=advance(state,.02),before=advance(base,.02);
     if(before-after!==2)throw Error('Manual damage '+after+'/'+before);
    }else{
     const after=attack(state,foe),before=attack(base,threat(base.journey));
     if(after-before!==3)throw Error('Sword damage '+after+'/'+before);
    }
   }
   state=fresh();state.chapter=2;
   if(!sagaLaunch(state,0,'story',0))throw Error('Saga setup');
   const j=state.journey;
   tally.forests+=j.nodes.filter(n=>['tree','bush'].includes(roomSupply(j,n)?.kind)).length;
   recenter();refresh();status();
   if(modal.querySelector('.fog,.sagaMap [data-do^="door:"]')||modal.querySelector('.sagaMap').innerText.includes('?'))throw Error('Uncharted saga exits on map');
   closePanel();
   for(let i=0;i<32;i++){
    state=fresh();state.chapter=2;state.visits=i;
    if(!sagaLaunch(state,0,'story',0))throw Error('Saga setup '+i);
    const route=state.journey,secret=route.rooms.hollow;
    if(!secret)continue;
    const from=Object.values(secret.exits)[0],room=route.rooms[from];
    const d=Object.keys(room.exits).find(d=>room.exits[d]==='hollow');
    const track=room.nodes.find(n=>n.t==='track');
    route.room=from;room.seen=true;route.nodes=room.nodes;
    route.x=track.x;route.z=track.z;recenter();refresh();
    const target=()=>pins.querySelector('[data-do="door:'+d+'"]');
    if(visiblePassage(route,d)||target()||passageAt(route,gateAt(d)))throw Error('Secret exposed');
    interact(track);
    if(!visiblePassage(route,d)||!target()||passageAt(route,gateAt(d))!==d)throw Error('Secret stayed closed');
    tally.secret=d;break;
   }
   if(!tally.secret)throw Error('No secret room tested');
   return {models:[...models],...tally};
  });
  console.log(result);assert.equal(result.rooms,28);assert.equal(result.treasuries,4);assert(result.stock>=40&&result.models.length>=10&&result.forests>0);
  assert.deepEqual(errors,[]);console.log('PASS physical tap, joystick, resume, discovered map, indoor loot and forest');
 }finally{await b.close()}
})();
