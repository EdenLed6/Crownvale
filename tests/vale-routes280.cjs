'use strict';
// Walk at normal game speed under a deterministic frame clock. Do not alter health, flags, destinations or foes.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(require('url').pathToFileURL(require('path').resolve('web/index.html')).href);
  const results=await p.evaluate(()=>{
   const out=[],check=(test,msg)=>{if(!test)throw Error(msg)};
   const round=s=>check(checkSave(JSON.parse(JSON.stringify(s))),'invalid checkpoint');
   const start=id=>{
    closePanel();state=fresh();state.sound=false;
    check(createVale280(state,id),'start');refresh();round(state);
    return state.journey;
   };
   const seconds=dt=>{for(let t=0;t<dt;t+=.05)tickVale280(state,state.journey,.05)};
   const walk=(j,x,z,attack=false)=>{
    goal={x,z};
    for(let i=0;i<210&&dist(j,{x,z})>.15&&j.hp>0&&!j.vale280.failed;i++){
     tickVale280(state,j,.05);
     if(attack&&valeStrikeTarget280(j))strikeVale280(j);
    }
    check(dist(j,{x,z})<.2,'walk '+[x,z,j.x,j.z,j.hp]);round(state);
   };
   for(const variant of [0,1])for(let id=0;id<5;id++){
    const j=start(id),v=j.vale280;
    const use=()=>valeAction280('vale:use');
    const visit=(i,fight=false)=>{const [x,z]=sites280[id][i];walk(j,x,z,fight);use()};
    check(!payVale280(state,j,0),'early award');
    if(id===0){for(let i=0;i<5;i++)visit(i,true);seconds(.7);use()}
    if(id===1){
     visit(variant?0:1);
     if(!variant)for(let i=0;i<5&&!v.phase;i++){seconds(.5);use()}
     check(v.phase===1,'captain');visit(2);
    }
    if(id===2){
     visit(0);
     for(let k=0;k<530&&v.progress<1&&!v.failed;k++){
      const lead=v.carts.find(c=>c.hp);
      goal={x:lead.x,z:lead.z-1.25};
      tickVale280(state,j,.05);
      if(valeStrikeTarget280(j))strikeVale280(j);
      else if(k%24===0&&v.progress<1)use();
     }
     visit(1,true);
    }
    if(id===3){
     visit(variant?1:0);visit(variant?0:1);
     walk(j,-1,-10);
     if(variant){for(let k=0;k<8&&!v.ready;k++){valeAction280('vale:hit');seconds(.5)}}
     else use();
    }
    if(id===4){
     visit(0);visit(1);visit(2);
     for(let k=0;k<780&&!v.failed&&!v.ready;k++){
      const foe=v.foes.filter(n=>n.hp).sort((a,b)=>b.z-a.z)[0];
      if(foe)goal={x:foe.x,z:foe.z};
      tickVale280(state,j,.05);strikeVale280(j);
     }
    }
    check(v.ready&&v.choice===(id===1||id===3?variant:-1),'win '+[id,v.phase,v.choice,v.failed,j.hp,v.progress,v.gate]);round(state);
    const before=state.xp;
    if(v.choice>=0)check(!payVale280(state,j,1-variant),'wrong outcome');
    check(payVale280(state,j,variant),'receipt');
    check(state.xp===before+rewards280[id]&&!payVale280(state,j,variant),'duplicate');
    round(state);out.push([id,variant,Math.round(v.time),j.hp]);
   }
   const j=start(4);
   for(let i=0;i<3;i++){const [x,z]=sites280[4][i];walk(j,x,z);valeAction280('vale:use')}
   seconds(41);
   check(j.vale280.failed&&!payVale280(state,j,0),'idle gate should fail');
   valeAction280('vale:retry');check(state.journey!==j&&!state.journey.vale280.failed,'retry');
   check(!checkSave({...state,journey:{...state.journey,vale280:{...state.journey.vale280,ready:true,phase:3,bits:3}}}),'unearned victory');
   return out;
  });
  assert.deepEqual(errors,[]);assert.equal(results.length,10);console.log('PASS 10 field outcomes, receipts, save checkpoints, failure, retry',JSON.stringify(results));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
