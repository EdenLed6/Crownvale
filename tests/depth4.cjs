'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6500);
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const ev=s=>p.evaluate(s);
  const report=await p.evaluate(()=>{
   const shapes=new Set();let steps=0,count=0;
   for(let n=0;n<32;n++){
    const s=fresh();s.chapter=10;s.visits=n%8;depart(s,n>>3);
    const j=s.journey;
    for(const [k,r] of Object.entries(j.rooms)){
     j.room=k;j.nodes=r.nodes;
     const plan=floorPlan(j,r);shapes.add(JSON.stringify(plan.outline));
     const ends=[...r.nodes,...Object.keys(r.exits).map(d=>({...gateAt(d),door:d}))];
     for(const t of ends){
      const goal={...t};clipChamber(j,goal);
      if(dist(goal,t)>.01)throw Error('Blocked object '+[k,t.t,t.x,t.z]);
      if(t.door&&hallRise(j,t)){
       const other=j.rooms[r.exits[t.door]];
       if(Math.sign(hallRise(j,t))!==Math.sign(hallLevel(other)-hallLevel(r)))throw Error('Wrong rise');
       steps++;
      }
      for(const origin of ends){
       const u={...origin};
       for(let i=0;i<150&&dist(t,u)>.08;i++){
        moveTo(u,t.x-u.x,t.z-u.z,.116);clipChamber(j,u);
       }
       if(dist(u,t)>.08)throw Error('Stuck path '+[k,t.t,t.door,origin.t,origin.door,u.x,u.z]);
       count++;
      }
     }
    }
   }
   const s=fresh();s.chapter=10;
   if(!sagaLaunch(s,0,'contract',6))throw Error('Saga start');
   const j=s.journey;
   let sites=0;
   for(let i=0;i<120;i++){
    Object.assign(j.saga,{region:i%12,objective:Math.floor(i/12),seed:7003+i,floor:0,floors:1});
    sagaFloor(s,j);
    for(const [k,r] of Object.entries(j.rooms)){
     j.room=k;j.nodes=r.nodes;
     for(const node of r.nodes){
      const pos={x:node.x,z:node.z};clipChamber(j,pos);
      if(dist(pos,node)>.01)throw Error('Clipped saga actor '+[k,r.kind,node.t,node.x,node.z,pos.x,pos.z]);
      sites++;
     }
    }
   }
   return {count,steps,shapes:shapes.size,sites};
  });
  console.log('Path checks',report);assert(report.shapes>=6&&report.steps>48);
  await ev('state=fresh();state.sound=false;depart(state,0);recenter();refresh();animateWorld(1)');
  const shot=async key=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/depth4-'+key+'.png'})};
  await shot('entry');
  await p.locator('[data-do="door:E"]').tap();
  await p.waitForFunction('state.journey.room==="camp"');
  await shot('camp');
  const walk=async i=>{
   const [x,y]=await ev('(()=>{const a=reliefTargets(state.journey)['+i+'];return screenAt(a.x,0,a.z)})()');
   await p.touchscreen.tap(x,y);
   await p.waitForFunction('dist(state.journey,reliefTargets(state.journey)['+i+'])<.28');
  };
  await walk(1);assert.equal(await ev('current(state.journey).relief||0'),0);
  await walk(0);await walk(1);await walk(2);
  assert.equal(await ev('current(state.journey).relief'),3);
  await shot('opened');
  const old=await ev('state.xp');
  await walk(3);
  assert.equal(await ev('current(state.journey).relief'),4);
  await ev('stepRelief(state);save()');
  assert.equal(await ev('state.xp'),old+6);
  await p.reload();await p.waitForFunction('window.gameBack&&!modal.hidden');
  assert(await ev('current(state.journey).relief===4&&checkSave(state)'));
  assert(await ev('(()=>{const s=structuredClone(state);current(s.journey).relief=5;return !checkSave(s)})()'));
  await ev('closePanel();Object.values(state.journey.rooms).forEach(r=>r.seen=true);status()');
  await shot('map');
  await ev('closePanel();const j4=state.journey;j4.room="hunt";j4.nodes=current(j4).nodes;j4.x=0;j4.z=2;refresh();animateWorld(1)');
  await shot('stairs');
  await ev('const j4=state.journey;j4.room="lair";j4.nodes=current(j4).nodes;current(j4).seen=true;refresh();animateWorld(1)');
  await shot('crown');
  const rocks=await p.evaluate(()=>{
   const g=root3.children.find(o=>o.userData.fixed&&o.userData.batched),v=g.geometry.attributes.position;
   let intrusions=0;
   for(let i=0;i<v.count;i++)if(Math.abs(v.getX(i))<2.3&&v.getZ(i)<-4&&v.getZ(i)>-5&&v.getY(i)>.08&&v.getY(i)<1)intrusions++;
   return intrusions;
  });
  assert.equal(rocks,0,'Bedrock protrudes across the boss carpet');
  assert.deepEqual(errors,[]);
  console.log('PASS physical doors, offset chambers, raised paths, hidden stair puzzle by touch, save and reward');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
