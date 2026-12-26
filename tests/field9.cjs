'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(6000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ev=fn=>p.evaluate(fn),tap=q=>p.locator(q+':visible').last().tap(),shot=async n=>{
   if(process.argv.includes('--shots'))await p.screenshot({path:'qa/field9-'+n+'.png'});
  };
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  await ev(()=>{
   state.sound=false;state.chapter=10;startExpanse(state,7,3);refresh();
   window.at9=()=>{const j=state.journey;Object.assign(j,missionPoint8(j));surveyField(j);recenter(j.x,j.z);fieldHUD()};
   beginMission8(state,3);at9();
  });
  assert.equal(await p.locator('.strike').innerText(),'Arm','post needs a direct action');
  await shot('arm');await tap('.strike');
  assert(await ev('!!state.journey.mission8.fuse&&checkSave(state)&&modal.hidden'),'direct arm');
  assert.equal(await p.locator('.strike').innerText(),'Dash');
  await shot('escape');await tap('.strike');
  await p.waitForFunction('outside9(state.journey)');
  assert(await ev('outside9(state.journey)&&checkSave(state)'),'evade with legal steps');
  await shot('safe');await ev('state.journey.mission8.fuse=.05');
  await p.waitForFunction('state.journey.mission8.step===1');
  await ev('save()');await p.reload();
  assert(await ev('state.journey.mission8.step===1&&checkSave(state)'));
  await ev("closePanel();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,8,4);refresh()");
  for(const [width,height] of [[320,480],[320,568],[360,740],[640,320],[390,844],[360,780]]){
   await p.setViewportSize({width,height});
   for(const count of [4,2])for(const left of [true,false])for(const size of [1,2,0]){
    const issues=await p.evaluate(([left,size,count])=>{
     heroKit(state).bar=count===4?[0,1,2,3]:[0,1,-1,-1];screen();
     ensureShell9(state).scale=size;applyAccess43();
     if(Number(document.documentElement.dataset.controls9)!==size)return ['settings'];
     document.documentElement.classList.toggle('left43',left);
     const b=document.querySelector('.take9'),r=b.getBoundingClientRect();
     if(!r.width)return ['absent'];
     const overlap=[];
     for(const q of document.querySelectorAll('#hud button,#hud .stick')){
      if(q===b)continue;
      const s=q.getBoundingClientRect();
      if(s.width&&Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>2&&Math.min(r.right,s.right)-Math.max(r.left,s.left)>2)overlap.push(q.className);
     }
     if(r.height<44||r.width<44||r.x<0||r.right>innerWidth)overlap.push('size');
     const active=Array.from(document.querySelectorAll('#hud button,#hud .stick')).filter(q=>q.getBoundingClientRect().width>0);
     for(const q of active){
      const qr=q.getBoundingClientRect();
      if(qr.width<44||qr.height<44||qr.top<0||qr.bottom>innerHeight||qr.x<0||qr.right>innerWidth)overlap.push(q.className+' edge '+JSON.stringify(qr));
      for(const w of active.slice(active.indexOf(q)+1)){
       const wr=w.getBoundingClientRect();
       if(Math.min(qr.bottom,wr.bottom)-Math.max(qr.top,wr.top)>2&&Math.min(qr.right,wr.right)-Math.max(qr.left,wr.left)>2)overlap.push([q.className,w.className]);
      }
     }
     return overlap;
    },[left,size,count]);
    assert.deepEqual(issues,[],'contract control '+width+' left '+left+' size '+size+' '+issues);
   }
  }
  await shot('arrival');await tap('.take9');await shot('offers');await tap('[data-duty8="1"]');
  assert(await ev('modal.hidden&&state.journey.mission8.kind===1'));
  const real=await ev(()=>{
   state=fresh();state.chapter=1;state.sound=false;startExpanse(state,7,3);refresh();
   const j=state.journey,n=j.nodes.find(q=>q.role==='lord');
   for(const q of j.nodes)if(q.site!=null){q.done=true;if(q.angle)q.turn=q.angle}
   Object.assign(j,{x:n.x,z:n.z,found:3});n.hp=Math.floor(n.max*.59);
   surveyField(j);recenter(j.x,j.z);advance(state,.01);fieldHUD();
   return [!!j.trial9,checkSave(state),j.deep6.age,n.beast.phase,j.trial9?.kind];
  });
  assert(real[0]&&real[1]&&real[3]===2,'live challenge '+real);
  await shot('trial');await tap('.tactics5');
  await ev('save()');await p.reload();
  assert(await ev('!!state.journey.trial9&&checkSave(state)'),'boss resume');
  const summary=await ev(()=>{
   const ok=(v,m)=>{if(!v)throw Error(m)};
   let posts=0,pacts=0;
   for(let i=0;i<20;i++)for(let t=1;t<=5;t++)for(let v=0;v<=1;v++){
    const s=fresh();s.chapter=10;
    if(v){s.outlands=Array(20).fill(1);s.beacons8=Array(20).fill(8)}
    startExpanse(s,i,t);const j=s.journey;
    ok(beginMission8(s,3),'offer');
    for(let k=0;k<3;k++){
     Object.assign(j,missionPoint8(j));
     const route=safeRoute9(j);
     ok(route.length>=2&&route.length<=30,'route '+[i,t,k,route.length]);
     let last=fieldCell(j.x,j.z);
     for(const id of route){
      ok(j.grid[id]&&adj23(last).includes(id),'wall');last=id;
     }
     ok(outside9(j,fieldPoint(last)),'zone');
     ok(orderMission8(s,'act'),'arm');
     Object.assign(j,fieldPoint(last));tickMission8(s,8,0);ok(j.mission8.step===k+1,'clear');posts++;
    }
    if(t<2)continue;
    const n=j.nodes.find(n=>n.role==='lord');
    Object.assign(j,{x:n.x,z:n.z,found:3});surveyField(j);
    for(const phase of [2,3]){
     const kind=(i+v+phase)%4;n.beast.phase=phase;
     beginTrial9(s,n,phase,kind);
     const a=j.trial9;ok(a&&validField9(s),'start');
     const bad=structuredClone(s);bad.journey.trial9.time=100;ok(!validField9(bad),'reject');
     ok(validField9(JSON.parse(JSON.stringify(s))),'restore');
     if(kind===3){const broken=structuredClone(s);delete broken.journey.nodes[a.index].beast.code;ok(!validField9(broken),'reject missing attack')}
     if(kind===0){hitEnemy(s,n,2);hitEnemy(s,n,2);ok(a.hits===2,'two hits')}
     if(kind===1){
      const {x,z}=j,cell=fieldCell(x,z),p=fieldPoint(adj23(cell).find(v=>j.grid[v]));Object.assign(j,p);tickTrial9(s,.3);Object.assign(j,{x,z});
     }
     if(kind===2)tickTrial9(s,1.31);
     if(kind===3){n.wind=0;bestiaryImpact(s,n,false,true)}
     tickTrial9(s,4);
     ok(!j.trial9&&n.open>0&&validField9(s),'win '+kind);
     n.open=j.counter=0;
     beginTrial9(s,n,phase,0);tickTrial9(s,4);
     ok(!j.trial9&&!n.open&&n.rest>0,'fail');
     pacts++;
    }
   }
   return {posts,pacts};
  });
  assert.deepEqual(errors,[]);console.log('PASS field contracts, escape, touch, handedness, trials',summary);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
