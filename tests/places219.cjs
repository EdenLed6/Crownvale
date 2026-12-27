'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{resolve}=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  await p.goto(pathToFileURL(resolve('web/index.html')).href);
  const ev=src=>p.evaluate(src),tap=q=>p.locator(q).first().tap();
  await ev("state.sound=false;refresh();worldAtlas();atlasPreview('zone:0')");
  assert.equal(await p.locator('[data-do="enter219"]').count(),1,'Missing inn access in Briarwood');
  const flow=await p.evaluate(()=>{
   let issues=[],length=0;
   for(const [i,plan] of ['ABCX','ABX','ABCX','ABX','ABX','ABX','ABCX','ACBX','ABX','CAX'].entries()){
    const s=fresh();s.places219=road219.initial(i);const v=s.places219;
    for(const c of plan){
    const p=road219.find(i,c),path=road219.route(v,p);
    if(!path.length)issues.push([i,c,'blocked']);length+=path.length;
    Object.assign(v,p);
    if(!road219.valid(s))issues.push([i,c,'invalid']);
    if(c==='X'){if(!road219.cross(s))issues.push([i,c,'rejected'])}
    else if(!road219.act(s,'ABC'.indexOf(c)))issues.push([i,c,'reject']);
    }
   }
   return {issues,length}
  });
  assert.deepEqual(flow.issues,[]);assert.ok(flow.length>200);
  const enter=async()=>{await tap('[data-do="enter219"]');await tap('[data-do="lens219"]')};
  const reach=async c=>{
   const pt=await p.evaluate(c=>{
    const a=road219.find(state.places219.i,c),v=roadView219,h=v.set.camera.top*2;
    return [innerWidth/2+(a.x-v.cx)*innerHeight/h,innerHeight/2+(a.z-v.cz)*.8*innerHeight/h];
   },c);
   await p.touchscreen.tap(...pt);
   await p.waitForFunction(k=>roadView219?.active===k&&!roadView219.path.length,'ABCX'.indexOf(c),{timeout:12000});
   await tap('[data-do="use219"]');
  };
  await enter();await reach('A');
  assert.equal(await ev("state.places219.m"),1);
  await ev("gameBack()");await p.reload();
  await ev("state.sound=false;refresh();worldAtlas();atlasPreview('zone:0')");
  assert.equal(await ev("state.places219.m"),1);
  await enter();for(const c of 'BCX')await reach(c);
  assert.equal(await ev("state.places219.i"),1);
  assert.equal(await ev("state.food"),28);
  assert.equal(await p.locator('#hud [data-stock=food] b').textContent(),'28','Inn payout must appear without opening another menu');
  const issues=await p.evaluate(()=>{
   const box=roadView219.box,issues=[];
   for(let i=0;i<10;i++){
    const v=state.places219=road219.initial(i);setPlace219(box);
    if(!renderer.info.render.triangles||!road219.valid(state))issues.push(i);
    if(road219.cross(state)||road219.valid({places219:{...v,m:91}}))issues.push([i,'bypass']);
   }
   const v=state.places219=road219.initial(1);setPlace219(box);
   v.x=6;v.z=5;v.t=.5;v.h=1;framePlaces219(.04,2);
   if(state.places219.h!==3)issues.push('guard');
   const fork=fresh();fork.gold=2;
   const trade=fork.places219=road219.initial(4);Object.assign(trade,road219.find(4,'C'));
   road219.act(fork,2);
   if(fork.gold!==2||road219.ready(trade))issues.push('credit');
   fork.gold=3;road219.act(fork,2);road219.act(fork,2);
   if(fork.gold!==0||!road219.ready(trade))issues.push('toll');
   const lock=road219.initial(3);
   if(road219.route(lock,road219.find(3,'X')).length)issues.push('sluice bypass');
   const clock=state.places219=road219.initial(6);setPlace219(box);
   clock.t=13.99;framePlaces219(.04,2);
   if(clock.h!==2)issues.push('cold');
   const palace=state.places219=road219.initial(8);setPlace219(box);
   Object.assign(palace,{m:1,ward:true,t:.42,x:6,z:5});framePlaces219(.04,2);
   if(palace.h!==3||palace.ward)issues.push('cloak');
   for(const [key,end] of [['A','witness'],['B','refuge']]){
    const s=fresh(),q=s.places219=road219.initial(9);
    const xp=s.xp,gold=s.gold,steel=s.steel;
    for(const c of ['C',key]){
     Object.assign(q,road219.find(9,c));const k='ABC'.indexOf(c);
     if(!road219.act(s,k)||road219.act(s,k))issues.push([end,c]);
    }
    Object.assign(q,road219.find(9,'X'));
    if(!road219.cross(s)||road219.cross(s)||s.places219.end!==end||!checkSave(s)||
     s.gold!==gold+(key==='B'?12:0)||s.steel!==steel+(key==='A'?3:0)||s.xp!==xp+125)issues.push(end);
   }
   return issues;
  });
  assert.deepEqual(issues,[]);
  for(const [width,height] of [[320,568],[360,760],[390,844],[640,360]]){
   await p.setViewportSize({width,height});
   assert.equal(await ev(`[...document.querySelectorAll('.places219 button')].every(el=>{
    const r=el.getBoundingClientRect();return r.height>=40&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   })`),true,'controls '+width);
  }
  await ev("state.places219=road219.initial(0);setPlace219(roadView219.box)");
  const phone=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>phone.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
  await touch('touchStart',320,177);await touch('touchMove',320,121);
  await p.waitForFunction(()=>state.places219.z<8.4);
  await touch('touchEnd');
  await p.waitForFunction(()=>roadView219.touch===null);
  assert.equal(await ev("road219.valid(state)&&roadView219.path.length===0"),true);
  await ev("const next=road219.initial(9);state.places219=Object.assign(next,road219.find(9,'X'),{m:6});setPlace219(roadView219.box)");
  await tap('[data-do="use219"]');
  assert.equal(await ev("state.places219.end"),'refuge');
  assert.equal(await p.locator(".end219").count(),1);
  await tap('[data-do="exit219"]');
  assert.equal(await ev("roadView219==null"),true);
  console.log("Lantern Road · touch, resume, routes, guards and layout checked",flow.length);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
