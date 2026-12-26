'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:780}}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve(process.argv.includes('--before')?'backup-v4.2/web/index.html':'web/index.html')).href);
  const ev=x=>p.evaluate(x),tap=a=>p.locator('[data-do="'+a+'"]:visible').last().tap();
  assert.equal(await ev('typeof armDuel43'),'function','bosses lack a reachable counter position');
  const stats=await p.evaluate(()=>{
   const ok=(v,m)=>{if(!v)throw Error(m)};
   const seen=new Set(),cases={bosses:0,rays:0,shapes:0,pairs:0};
   state=fresh();state.sound=false;startExpanse(state,0,1);
   const j=state.journey;
   j.fog.fill(1);j.grid.fill(1);j.found=3;
   const ring=new T.Mesh(dangerGeo,warnMat);ring.add(new T.Mesh(outlineGeo,warningEdge));
   const signatures=new Set();
   for(let region=0;region<20;region++)for(const boss of [0,1]){
    const n=bestiaryFoe(region,0,5,0,0,boss);j.nodes=[n];
    const list=[];
    for(const phase of [1,2,3]){
     const angle=(region-boss*3)/2.1;
     const sin=Math.sin(angle),cos=Math.cos(angle);
     n.beast.phase=phase;n.beast.turn=phase===1?0:1;
     j.x=2*sin;j.z=2*cos;n.hp=Math.floor(n.max*[0,1,.5,.24][phase]);n.rest=n.wind=0;
     bestiaryTick(state,n,.01,0,0);
     const key=n.beast.form43;
     ok(Number.isInteger(key)&&n.wind>=1.3&&bestiaryValid(n),'boss wind '+region+' '+boss+' '+phase);
     ok(bestiaryThreat(j,n),'unthreatened start');
     list.push(key);seen.add(key);
     bestiaryWarning(n,ring);ring.updateMatrixWorld(true);
     const [name,rects,px,pz]=duels43[key];
     const place=(x,z)=>{j.x=n.beast.aimX+x*cos+z*sin;j.z=n.beast.aimZ-x*sin+z*cos};
     for(let i=0;i<100;i++){
      place((i%10-4.45)*.689,(Math.floor(i/10)-4.61)*.654);
      const ray=new T.Raycaster(new T.Vector3(j.x,5,j.z),new T.Vector3(0,-1,0));
      ok(!!ray.intersectObject(ring,false).length===bestiaryThreat(j,n),'paint mismatch '+name+' '+angle+' '+i);
      cases.rays++;
     }
     place(px,pz);j.counter=j.guard=j.tempo42=n.open=0;j.cool=.61;
     ok(!bestiaryThreat(j,n),'unsafe counter '+name);
     const hp=j.hp;
     bestiaryTick(state,n,n.wind,0,0);
     ok(hp===j.hp&&j.counter>0&&n.open>0&&!j.cool,'counter bonus '+name);
     ok(n.beast.form43===undefined,'stale attack');
     bestiaryWind(j,n,'B');bestiaryWarning(n,ring);ok(!ring.userData.star43.visible,'stale opening');
    }
    signatures.add(list.join());cases.bosses++;
   }
   cases.shapes=seen.size;
   ok(signatures.size===40,'copied battle sequences '+signatures.size);
   const lord=bestiaryFoe(2,0,3,0,-1,0);
   j.nodes=[lord];j.grid.fill(0);j.grid[fieldCell(0,0)]=1;j.x=j.z=0;
   ok(!armDuel43(j,lord,0),'painted across cliff');
   j.grid.fill(1);
   ok(armDuel43(j,lord,0),'missing attack');
   for(const bad of [-1,10,1.4,'0',null]){
    const clone=structuredClone(lord);clone.beast.form43=bad;
    ok(!bestiaryValid(clone),'invalid attack '+bad);
   }
   const hp=j.hp;
   bestiaryTick(state,lord,lord.wind,0,0);
   ok(j.hp<hp,'hazard did not land');
   for(const defense of ['immune','shield','fog','retreat']){
    j.x=j.z=0;j.hp=100;j.counter=0;j.cool=0;
    armDuel43(j,lord,1);
    if(defense==='fog')j.x=29;
    if(defense==='retreat'){j.x=-2.5;j.z=2.5}
    bestiaryTick(state,lord,lord.wind,defense==='immune'?2:0,defense==='shield'?2:0);
    ok(j.hp===100&&!lord.wind&&lord.beast.form43===undefined,'defense '+defense);
    ok((j.counter>0)===(defense==='shield'),'free bonus '+defense);
   }
   const base=fresh();base.sound=false;base.chapter=10;
   base.armory42={ranks:Array(20).fill(1),kits:[[-1,-1],[-1,-1],[-1,-1]]};
   base.outlands=Array(20).fill(1);
   ok(checkSave(base),'base save');
   ok(!chooseBond43(base,'bond43:counter'),'unearned switch');
   for(let pair=0;pair<10;pair++){
    const s=structuredClone(base);
    pinRelic42(s,pair*2);pinRelic42(s,pair*2+1);
    const before=JSON.stringify(heroStats(s));
    ok(chooseBond43(s,'bond43:counter')&&validCombat42(s)&&JSON.stringify(heroStats(s))!==before,'passive stacks '+pair);
    ok(!chooseBond43(s,'bond43:wrong'),'invalid mode');
    s.hero.active=1;ok(!chooseBond43(s,'bond43:counter'),'kit bleed');s.hero.active=0;
    depart(s,0);
    ok(!chooseBond43(s,'bond43:passive'),'mid fight switch');
    const field=s.journey,foe=monster(0,0,1,false),other=monster(0,1,0,false);
    field.nodes=[foe,other];field.x=pair===1?4:0;field.z=0;
    field.stamina=5;field.hp=10;field.guard=0;field.roll=1;field.counter=1;field.heroCD=Array(14).fill(2);
    foe.hp=1;
    autoGather={run:true};
    ok(counter42(s,foe,100)===100&&!field.tempo42,'automated bonus');
    autoGather=null;
    const value=counter42(s,foe,100);
    ok([field.hp>10,value===189,field.roll===0,field.ward===2,field.heroCD.every(v=>v===.5),
        other.slow===3&&foe.slow===3,value===182,field.stamina===25,field.guard===.8,value===203][pair],'active counter '+pair);
    ok(counter42(s,foe,100)===100,'double activation');
    if(pair===0){
     field.oath=true;field.id=3;field.hp=8;field.tempo42=0;
     counter42(s,foe,100);ok(field.hp===8,'oath broken');
    }
    s.journey=null;
    ok(chooseBond43(s,'bond43:passive')&&JSON.stringify(heroStats(s))===before,'revert');
    chooseBond43(s,'bond43:counter');pinRelic42(s,pair*2);
    ok(!s.armory42.modes43[0]&&checkSave(s),'mode on single relic');
    cases.pairs++;
   }
   for(const modes of [null,{},[false],['true',false,false],[true,false,false]]){
    const s=structuredClone(base);s.armory42.modes43=modes;
    ok(!checkSave(s),'invalid modes');
   }
   state=base;refresh();action('hero');
   return cases;
  });
  assert.equal(stats.bosses,40);assert.equal(stats.rays,12000);assert.equal(stats.shapes,10);
  assert.equal(stats.pairs,10);
  const photo=async name=>{if(process.argv.includes('--shots'))await p.screenshot({path:'qa/duels43-'+name+'.png'})};
  await tap('hr:relics');await tap('hr:relic:0');await tap('hr:relic:1');
  const life=await ev('health(state)');
  await tap('bond43:counter');
  assert.equal(await ev('health(state)'),life-16);
  await photo('choice');
  for(const [width,height] of [[320,480],[568,320],[412,915]]){
   await p.setViewportSize({width,height});
   assert(await ev('modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1&&[...modal.querySelectorAll(".duelMode43 button")].every(b=>b.offsetHeight>=44)'));
  }
  await p.reload();assert.equal(await ev('health(state)'),life-16);
  await ev('state.sound=false;action("hero");action("hr:relics")');
  await tap('bond43:passive');assert.equal(await ev('health(state)'),life);
  await p.setViewportSize({width:360,height:780});
  await p.evaluate(()=>{
   closePanel();state=fresh();state.chapter=10;state.sound=false;Math.random=roll23(72);startExpanse(state,1,1);
   const j=state.journey,n=j.nodes.find(q=>q.role==='lord');
   j.found=3;
   for(const q of j.nodes)if(q.site!=null)q.done=true;
   j.x=n.x-2;j.z=n.z;n.rest=0;
   for(const key of [1,2,3,6,8,0,4,5,7,9])if(armDuel43(j,n,key))break;
   if(n.beast.form43==null||!checkSave(state))throw Error('save warning');
   recenter(j.x,j.z);refresh();save();
  });
  await p.waitForFunction('actors.find(a=>a.n.role==="lord")?.ring?.userData?.star43?.visible');
  await photo('star');
  await ev('window.crownPause()');await p.reload();
  assert(await ev('!!state.journey?.nodes.some(n=>n.beast?.form43!=null&&n.wind>0)&&checkSave(state)'));
  await tap('close');
  const center=()=>p.evaluate(()=>{
   const {ring,n}=actors.find(a=>a.n.role==='lord');
   const [,,x,z]=duels43[n.beast.form43];
   const pt=ring.localToWorld(new T.Vector3(x,-z,.022)).project(cam);
   return {x:(pt.x+1)*innerWidth/2,y:(1-pt.y)*innerHeight/2,id:1};
  });
  const c=await p.context().newCDPSession(p);
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
  const first=await center();
  await send('touchStart',first);
  await send('touchMove',{...first,x:first.x+36});
  await send('touchEnd');
  assert(await ev('goal===null&&!pointers.size'),'drag started a move');
  const second={x:first.x+81,y:first.y+25,id:2};
  await send('touchStart',first,second);
  await send('touchMove',first,{...second,x:second.x+27});
  await send('touchEnd');
  assert(await ev('goal===null&&!pointers.size'),'pinch started a move');
  const target=await center();
  await p.touchscreen.tap(target.x+14,target.y-9);
  await p.waitForFunction(()=>state.journey.nodes.some(n=>n.moveName==='★ Hold'&&n.wind>0));
  await photo('hold');
  await p.waitForFunction(()=>state.journey.counter>0);
  assert(await ev('state.journey.hp===health(state)&&state.journey.nodes.some(n=>n.open>0)'));
  assert(await ev('reachable(state.journey)?.role==="lord"'),'no attack target from counter star');
  const contrast=await p.evaluate(()=>{
   const badge=getComputedStyle(document.querySelector('.strike'),':after');
   const l=rgb=>rgb.match(/[0-9]+/g).slice(0,3).map(v=>v/255).reduce((sum,v,i)=>
    sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),.05);
   const a=l(badge.backgroundColor),b=l(badge.color);
   return Math.max(a/b,b/a);
  });
  assert(contrast>=4.5,'counter badge contrast '+contrast.toFixed(2));
  await photo('counter');
  await tap('act');
  assert(await ev('state.journey.tempo42>0&&state.journey.nodes.some(n=>n.role==="lord"&&n.hp<n.max)'));
  assert.deepEqual(errors,[]);console.log('PASS warden formations and relic skills',stats);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
