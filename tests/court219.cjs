'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:760}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 const ev=s=>p.evaluate(s),tap=q=>p.locator(q).first().tap();
 await p.goto(require('node:url').pathToFileURL(path.resolve('web/index.html')).href);
 assert.equal(await ev('typeof courtReturn219'),'function');
 const r=await ev(`(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)};
 let treaties=0,turns=0;const endings=new Set();
 for(let path=0;path<4;path++){
  let s=fresh();s.gold=1000;
  const fight=()=>({cleared:true,hp:12,expanse:turns%20,wild:'expanse'});
  for(let i=0;i<90;i++){
   const j=fight(),old=JSON.stringify(s);
   courtReturn219(s,j,false);ok(old===JSON.stringify(s),'unpaid failure');
   courtReturn219(s,j,true);turns++;
   const v=s.court219;
   const snap=JSON.stringify(v);
   courtReturn219(s,j,true);ok(snap===JSON.stringify(v),'double turn');
   if(v.pending>=0){
    const n=v.pending,prior=s.gold;s.gold=0;
    ok(!resolveCourt219(s,n,0),'overdraft');s.gold=prior;
    ok(!resolveCourt219(s,n,7),'stale option');
    ok(resolveCourt219(s,n,path===0?0:path===1?1:path===2?2:i%3),'decision');
    ok(!resolveCourt219(s,n,0),'double pay');treaties++;
   }
   ok(validCourt219(s)&&checkSave(s),'round trip '+i);s=JSON.parse(JSON.stringify(s));
  }
  endings.add(s.court219.history.join(','));
  ok(s.court219.history.length===12,'incomplete arc');
  const old=s.court219;
  for(const bad of [null,{},[],{...old,turn:-1},{...old,land:[-1]},{...old,history:[8]},{...old,pending:999}])ok(!validCourt219({court219:bad}),'bad save');
 }
 return {treaties,turns,endings:endings.size}})()`);
 assert.equal(r.endings,4);console.log(r);
 for(const [width,height] of [[320,568],[390,844],[736,360],[412,915]]){
  await p.setViewportSize({width,height});
  await ev("closePanel();state=fresh();state.sound=false;courtReturn219(state,{cleared:true,hp:10,expanse:0,wild:'expanse'},true);refresh();openPane('realm')");
  await tap('[data-do="court219:open"]');
  assert.equal(await ev("modal.firstChild.scrollWidth<=modal.firstChild.clientWidth+1"),true);
  await tap('.ruling219 button[data-do$="-1"]');
  assert.match(await p.locator('.ruling219+.dispatch219').innerText(),/Aster .*0 → -2.*Veyr .*0 → 1/);
  await tap('.confirm219');
  assert.match(await p.locator('.calm219').innerText(),/2 expedition wins/i);
  assert.equal(await ev('state.court219.history.length'),1);
  await ev("closePanel();questPanel()");await tap('[data-tab161=available]');
  await tap('[data-kind189=investigation]');await tap('[data-track=case0]');
  assert.equal(await ev('state.trackedQuest'),'case0');
  await p.reload();assert.equal(await ev('state.court219.history.length'),1);
 }
 assert.deepEqual(errors,[]);console.log('PASS four political histories, mobile layouts, filtering, decisions and reload');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
