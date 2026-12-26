'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6500);
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.env.CROWNVALE_QA_INDEX||'web/index.html')).href);
  const ev=f=>page.evaluate(f),tap=q=>page.locator(q+':visible').last().tap();
  assert(await ev(()=>typeof tickMission8==='function'),'field contracts loaded');
  const results=await ev(()=>{
   const demand=(v,msg)=>{if(!v)throw Error(msg)};
   let wins=0;
   for(let i=0;i<20;i++)for(let kind=0;kind<4;kind++)for(let tier=1;tier<=5;tier++){
    const s=fresh();s.chapter=10;startExpanse(s,i,tier);
    const j=s.journey;demand(j.deep6&&checkSave(s),'legacy '+i);
    demand(!beginMission8(s,-1)&&!beginMission8(s,4)&&beginMission8(s,kind)&&!beginMission8(s,kind),'commit once');
    const a=j.mission8;
    demand(checkSave(s)&&!orderMission8(s,'act'),'not at a post');
    demand(validMissions8(JSON.parse(JSON.stringify(s))),'reload');
    demand(!validMissions8({...s,journey:{...j,mission8:{...a,step:4}}}),'reject invalid stage');
    for(let step=0;step<3;step++){
     const pos=missionPoint8(j);
     demand(j.grid[fieldCell(pos.x,pos.z)]&&fieldFlood(j.grid,fieldCell(j.x,j.z)).dist[fieldCell(pos.x,pos.z)]>0,'reachable');
     Object.assign(j,pos);
     if(kind===0){
      a.alarm=1;demand(!orderMission8(s,'act'),'alarm');
      tickMission8(s,1.1,0);
     }
     if(kind===2){
      a.fuel=0;j.stamina=0;demand(!orderMission8(s,'act')&&!orderMission8(s,'fuel'),'cold');
      j.stamina=100;demand(orderMission8(s,'fuel')&&!orderMission8(s,'fuel'),'one fuel');
     }
     demand(orderMission8(s,'act')&&!orderMission8(s,'act'),'action once');
     if(kind===3){
      tickMission8(s,5,0);demand(a.step===step&&!a.fuse,'failed fuse');
      demand(orderMission8(s,'act'),'retry');
      demand(!dive6(s,j,0),'no disappearing into a shaft');
      const escape=j.deep6.sites.map(fieldPoint).find(p=>dist(p,pos)>missionRadius8(j)&&
       (step===2||dist(p,missionPoint8({...j,mission8:{...a,step:step+1}}))>1));
      Object.assign(j,escape);
      tickMission8(s,5,0);
     }
     demand(a.step===step+1&&checkSave(s),'step '+step+' mode '+kind);
    }
    demand(!awardMission8(s,j),'premature pay');
    for(const n of j.nodes){
     if(n.site!=null){n.done=true;n.turn=n.angle}
     if(n.role==='guard'||n.role==='lord'){n.done=true;n.hp=0}
    }
    j.found=3;resolveField(s);
    demand(j.cleared&&a.paid&&!awardMission8(s,j)&&checkSave(s),'one payout '+i+'-'+kind+'-'+tier);
    s.journey=null;startExpanse(s,i,tier);
    demand(beginMission8(s,kind)&&s.journey.mission8.support&&checkSave(s),'local ally on return');
    const r=s.journey,m=r.mission8,point=missionPoint8(r);
    Object.assign(r,point);
    const dest=fieldPoint(adj23(fieldCell(point.x,point.z)).find(k=>r.grid[k]));
    Object.assign(r,dest);
    if(kind===0){
     m.angle=Math.atan2(r.x-point.x,r.z-point.z)+Math.PI;
     setupBattle5(r).veil=1;tickMission8(s,.01,0);demand(!m.alarm,'veil blocks sweep');
     r.battle5.veil=0;tickMission8(s,.01,0);demand(m.alarm&&m.faults===1,'second sweep');
    }else if(kind===1){
     Object.assign(r,point);
     const guardian=r.nodes.find(n=>n.beast);
     Object.assign(guardian,dest);
     demand(!orderMission8(s,'act'),'shelter contested');
     for(const n of r.nodes)if(n.beast)Object.assign(n,fieldPoint(r.deep6.sites[0]));
     demand(orderMission8(s,'act'),'shelter secured');
     tickMission8(s,.01,1);r.stamina=35;
     demand(orderMission8(s,'mend')&&!m.hits&&!orderMission8(s,'mend'),'restore heart');
     for(let n=0;n<4;n++)tickMission8(s,.01,1);
     demand(m.step===0&&m.faults===1,'evacuation fallback');
    }else if(kind===2){
     Object.assign(r,point);m.x=point.x;m.z=point.z;
     tickMission8(s,.01,1);demand(Math.abs(m.fuel-.8*m.cap)<.01,'embers lost');
     m.used=true;m.fuel=0;demand(orderMission8(s,'rekindle')&&m.fuel>0&&!m.used,'restart');
    }else{
     Object.assign(r,point);demand(orderMission8(s,'act'),'start double siege');
     Object.assign(r,fieldPoint(r.deep6.sites[0]));tickMission8(s,6,0);
     demand(!m.step&&m.faults===1,'signal lost');
     Object.assign(r,point);demand(orderMission8(s,'act'),'retry double siege');
     const safe=fieldFlood(r.grid,fieldCell(point.x,point.z)).list.map(fieldPoint).find(q=>dist(q,point)>missionRadius8(r)&&dist(q,point)<=7.5);
     Object.assign(r,safe);tickMission8(s,6,0);demand(m.step===1,'signal held');
    }
    demand(checkSave(s),'variant save '+i+'-'+kind+'-'+tier);
    wins++;
   }
   return wins;
  });
  assert.equal(results,400);
  assert(await ev(()=>{
   const s=fresh();s.chapter=10;startExpanse(s,3,5);beginMission8(s,0);
   const j=s.journey,n=j.nodes.find(n=>n.role==='lord');
   Object.assign(n,{x:j.x,z:j.z-1});
   if(readStrike7(s,n,false)!==0||readStrike7(s,n,false)>=0||j.formation7.read!==3)return false;
   n.z=j.z-3;if(readStrike7(s,n,false)<=0)return false;
   n.z=j.z-1;readStrike7(s,n,false);readStrike7(s,n,false);
   return readStrike7(s,n,true)>.3&&j.formation7.read===0;
  }),'adaptive guard and counters');
  await ev(()=>{closePanel();state=fresh();state.chapter=10;state.sound=false;startExpanse(state,7,3);refresh()});
  const plan=()=>tap('[data-do="hr:plan5"]'),shot=async name=>{
   if(process.argv.includes('--shots'))await page.screenshot({path:'qa/missions8-'+name+'.png'});
  };
  await plan();await tap('.duty8 summary');
  for(const [width,height] of [[320,480],[740,360],[360,780]]){
   await page.setViewportSize({width,height});
   assert(await ev(()=>Array.from(document.querySelectorAll('.duty8 button')).every(b=>b.offsetHeight>=44&&b.getBoundingClientRect().right<=innerWidth&&b.scrollWidth<=b.clientWidth+1)),'layout '+width);
  }
  await shot('offers');await tap('[data-duty8="3"]');
  assert(await ev(()=>state.journey.mission8.kind===3&&checkSave(state)&&modal.hidden));
  assert.match(await page.locator('.tactics5').getAttribute('aria-label'),/Siege/);
  const controller=await page.context().newCDPSession(page);
  const {x,y,dx,dz}=await ev(()=>{
   const j=state.journey,b=document.querySelector('.stick').getBoundingClientRect();
   const p=missionTrail8(j).p;
   return {x:b.x+b.width/2,y:b.y+b.height/2,dx:Math.sign(p.x-j.x),dz:Math.sign(p.z-j.z)};
  });
  await controller.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+27*dx,y:y+27*dz}]});
  await page.waitForFunction(()=>dist(state.journey,fieldPoint(fieldId(0,12)))>1.3);
  await controller.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert(await ev(()=>!stick&&state.journey.mission8.step===0&&checkSave(state)),'movement, release, no implicit order');
  await ev(()=>{const j=state.journey;Object.assign(j,missionPoint8(j));surveyField(j);recenter(j.x,j.z);fieldHUD()});
  await plan();
  assert(await ev(()=>{
   const j=state.journey,stored=JSON.parse(localStorage.getItem(key)).journey;
   return j.x===stored.x&&j.z===stored.z&&j.mission8.kind===stored.mission8.kind;
  }),'Plan must commit coordinates before app replacement');
  await shot('plant');
  await tap('[data-duty8="act"]');
  assert(await ev(()=>state.journey.mission8.fuse>0&&checkSave(state)));
  await page.waitForFunction(()=>root3.getObjectByName('contract8')?.visible);
  await shot('blast');await ev(()=>window.crownPause());await page.reload();
  assert(await ev(()=>state.journey.mission8.fuse>0&&checkSave(state)));
  await tap('[data-do="close"]');
  await ev(()=>{const j=state.journey;Object.assign(j,fieldPoint(j.deep6.sites[0]))});
  await page.waitForFunction(()=>state.journey.mission8.step===1);
  assert(await ev(()=>checkSave(state)),'resumed and escaped');
  assert.deepEqual(errors,[]);console.log('missions8 OK',results);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
